from __future__ import annotations

import logging
import os
import tempfile
import time
from collections.abc import Callable
from datetime import date, timedelta
from pathlib import Path

from pydantic import BaseModel, Field, ValidationError

from backend.atomic_io import atomic_replace
from backend.schemas import ActivityDay, AiStateEnvelope, DailySummary, DailyTopTrack, FocusDay, MediaState

DAILY_STATS_PATH = Path(__file__).resolve().parents[1] / '.cache' / 'daily_stats.json'
LOG = logging.getLogger(__name__)


class _FocusTotals(BaseModel):
    # Keep the minute fields readable by older AirDesk versions. New sessions
    # retain sub-minute precision until the day's total is displayed.
    focus_minutes: int = 0
    focus_sessions: int = 0
    focus_by_label: dict[str, int] = Field(default_factory=dict)
    focus_ms: int | None = None
    focus_by_label_ms: dict[str, int] = Field(default_factory=dict)
    seen_focus_ids: list[str] = Field(default_factory=list)

    def add(self, duration_ms: int, label: str, session_id: str | None) -> None:
        if self.focus_ms is None:
            self.focus_ms = self.focus_minutes * 60_000
            self.focus_by_label_ms = {k: v * 60_000 for k, v in self.focus_by_label.items()}
        self.focus_ms += duration_ms
        self.focus_minutes = (self.focus_ms + 30_000) // 60_000
        self.focus_sessions += 1
        self.focus_by_label_ms[label] = self.focus_by_label_ms.get(label, 0) + duration_ms
        self.focus_by_label[label] = (self.focus_by_label_ms[label] + 30_000) // 60_000
        if session_id:
            self.seen_focus_ids.append(session_id)


class _StoredStats(_FocusTotals):
    date: str
    songs_played: int = 0
    listening_seconds: float = Field(default=0.0, ge=0, allow_inf_nan=False)
    tracks: list[DailyTopTrack] = Field(default_factory=list)
    ai_completed: int = 0
    ai_by_provider: dict[str, int] = Field(default_factory=dict)
    focus_history: dict[str, _FocusTotals] = Field(default_factory=dict)
    activity_history: dict[str, ActivityDay] = Field(default_factory=dict)
    seen_ai_keys: list[str] = Field(default_factory=list)


def _local_date() -> str:
    return date.today().isoformat()


class DailyStatsCollector:
    def __init__(self, path: Path | None = None, date_fn: Callable[[], str] | None = None) -> None:
        self.path = DAILY_STATS_PATH if path is None else path
        self._date_fn = _local_date if date_fn is None else date_fn
        self._dirty = False
        try:
            self._stats = _StoredStats.model_validate_json(self.path.read_bytes())
        except FileNotFoundError:
            self._stats = _StoredStats(date=self._date_fn())
        except (OSError, ValidationError):
            LOG.warning('Could not read daily stats; starting with empty counters', exc_info=True)
            self._stats = _StoredStats(date=self._date_fn())
        self._seen_ai = dict.fromkeys(self._stats.seen_ai_keys[-256:])
        self._seen_focus = set(self._stats.seen_focus_ids)
        for day in self._stats.focus_history.values():
            self._seen_focus.update(day.seen_focus_ids)
        self._tracks = {(track.title, track.artist): track.count for track in self._stats.tracks}
        self._reset_playback()
        self._saved_listening_minutes = self._listening_minutes
        self._rollover()

    @property
    def _listening_minutes(self) -> int:
        return int(self._stats.listening_seconds // 60)

    def _reset_playback(self) -> None:
        self._active_track: tuple[str, str] | None = None
        self._counted = False
        self._last_media_save: float | None = None
        self.break_media()

    def break_media(self) -> None:
        """End continuous playback without counting a paused track twice on resume."""
        self._last_poll: float | None = None
        self._dwell = 0.0
        self._last_position: int | None = None
        self._last_duration = 0
        self._last_source = ''

    def _rollover(self) -> bool:
        today = self._date_fn()
        if today == self._stats.date:
            return False
        history = self._stats.focus_history
        if self._stats.focus_sessions or self._stats.focus_minutes:
            history[self._stats.date] = _FocusTotals(**self._stats.model_dump(include=set(_FocusTotals.model_fields)))
        current = history.pop(today, _FocusTotals())
        # Keep only totals for the previous six calendar days. A day without
        # a sample (e.g. PC off) is different from a measured zero.
        activity = self._stats.activity_history
        activity[self._stats.date] = ActivityDay(
            songs_played=self._stats.songs_played, listening_minutes=self._listening_minutes,
            ai_completed=self._stats.ai_completed,
        )
        cutoff = (date.fromisoformat(today) - timedelta(days=6)).isoformat()
        self._stats = _StoredStats(
            date=today, focus_history=history, **current.model_dump(),
            activity_history={day: totals for day, totals in activity.items() if cutoff <= day < today},
        )
        self._tracks.clear()
        self._reset_playback()
        self._saved_listening_minutes = 0
        # Keep dedup keys: completed tasks may still be in the next day's envelope.
        self._dirty = True
        # A quiet day may have no other writes before the next restart.
        self.flush()
        return True

    def record_media(self, media: MediaState, now_mono: float | None = None) -> bool:
        rolled_over = self._rollover()
        title = media.title.strip()
        if not (media.is_available and media.is_playing and title):
            self.break_media()
            return rolled_over

        now = time.monotonic() if now_mono is None else now_mono
        if self._last_media_save is None:
            self._last_media_save = now
        gap = 0.0 if self._last_poll is None else max(0.0, now - self._last_poll)
        delta = min(3.0, gap)
        self._last_poll = now
        previous_minutes = self._listening_minutes
        if delta:
            self._stats.listening_seconds += delta
            self._dirty = True

        track = (title, media.artist.strip())
        # Only a continuous end-to-start transition looks like a natural loop.
        # A seek in the middle, a source change or a wake must not count again.
        looped = (
            self._last_position is not None and 0 < gap <= 3.0
            and media.source_app == self._last_source
            and media.duration_ms == self._last_duration and media.duration_ms >= 25_000
            and 0 <= media.duration_ms - self._last_position <= 3000
            and 0 <= media.position_ms <= 3000
            and abs(media.duration_ms - self._last_position + media.position_ms - gap * 1000) <= 1000
        )
        self._last_position = media.position_ms
        self._last_duration = media.duration_ms
        self._last_source = media.source_app
        if track != self._active_track or looped:
            self._active_track = track
            self._dwell = 0.0
            self._counted = False
        else:
            self._dwell += delta

        if not self._counted and self._dwell >= 25.0:
            self._counted = True
            self._stats.songs_played += 1
            self._tracks[track] = self._tracks.get(track, 0) + 1
            self._dirty = True
            self.flush()
            self._last_media_save = now
            return True

        minutes = self._listening_minutes
        if minutes > self._saved_listening_minutes and now - self._last_media_save >= 60.0:
            self.flush()
            self._last_media_save = now
        return rolled_over or minutes != previous_minutes

    def record_ai(self, envelope: AiStateEnvelope) -> bool:
        rolled_over = self._rollover()
        changed = False
        for task in envelope.tasks:
            if task.status != 'completed':
                continue
            key = f'{task.id}:{task.started_at or task.updated_at}'
            if key in self._seen_ai:
                continue
            self._seen_ai[key] = None
            self._stats.ai_completed += 1
            by_provider = self._stats.ai_by_provider
            by_provider[task.provider] = by_provider.get(task.provider, 0) + 1
            changed = True
        if changed:
            while len(self._seen_ai) > 256:
                del self._seen_ai[next(iter(self._seen_ai))]
            self._dirty = True
            self.flush()
        return rolled_over or changed

    def record_focus(self, minutes: int, label: str | None = None) -> bool:
        """Compatibility for clients that only send whole minutes."""
        return self._store_focus(self._date_fn(), max(1, min(240, minutes)) * 60_000, label, None)

    def record_session(self, session_id: str, duration_ms: int, ended_at: int, label: str | None = None) -> bool:
        day = date.fromtimestamp(ended_at / 1000).isoformat()
        return self._store_focus(day, duration_ms, label, session_id)

    def _store_focus(self, day: str, duration_ms: int, label: str | None, session_id: str | None) -> bool:
        self._rollover()
        if session_id and session_id in self._seen_focus:
            return True
        label = (label or '').strip()[:16] or '专注'
        # Persist the ID and its counters in one atomic replace. A failed write
        # must not appear in a snapshot or suppress a later retry.
        previous = self._stats
        self._stats = previous.model_copy(deep=True)
        totals = self._stats if day == self._stats.date else self._stats.focus_history.setdefault(day, _FocusTotals())
        totals.add(duration_ms, label, session_id)
        self._dirty = True
        if not self.flush():
            self._stats = previous
            return False
        if session_id:
            self._seen_focus.add(session_id)
        return True

    def summary(self) -> DailySummary:
        self._rollover()
        # Six direct lookups even after years of use. Include late uploads
        # immediately; the active day already has its own counters below.
        today = date.fromisoformat(self._stats.date)
        history = {}
        for offset in range(6, 0, -1):
            key = (today - timedelta(days=offset)).isoformat()
            day = self._stats.focus_history.get(key)
            if day is not None:
                history[key] = FocusDay(minutes=day.focus_minutes, sessions=day.focus_sessions)
        top_track = None
        if self._tracks:
            title, artist = top = max(self._tracks, key=self._tracks.__getitem__)
            top_track = DailyTopTrack(title=title, artist=artist, count=self._tracks[top])
        return DailySummary(
            date=self._stats.date, songs_played=self._stats.songs_played,
            listening_minutes=self._listening_minutes, top_track=top_track,
            ai_completed=self._stats.ai_completed, ai_by_provider=dict(self._stats.ai_by_provider),
            focus_minutes=self._stats.focus_minutes, focus_sessions=self._stats.focus_sessions,
            focus_history=history,
            activity_history=self._stats.activity_history,
            focus_by_label=dict(sorted(self._stats.focus_by_label.items(), key=lambda item: -item[1])[:12]),
        )

    def flush(self) -> bool:
        if not self._dirty:
            return True
        self._stats.tracks = [DailyTopTrack(title=title, artist=artist, count=count)
                              for (title, artist), count in self._tracks.items()]
        self._stats.seen_ai_keys = list(self._seen_ai)
        tmp = None
        try:
            self.path.parent.mkdir(parents=True, exist_ok=True)
            with tempfile.NamedTemporaryFile(mode='w', encoding='utf-8', delete=False,
                                             dir=self.path.parent) as file:
                tmp = Path(file.name)
                file.write(self._stats.model_dump_json())
                file.flush()
                os.fsync(file.fileno())
            atomic_replace(tmp, self.path)
            self._dirty = False
            self._saved_listening_minutes = self._listening_minutes
            return True
        except OSError:
            LOG.warning('Could not save daily stats', exc_info=True)
            return False
        finally:
            if tmp is not None:
                try:
                    tmp.unlink(missing_ok=True)
                except OSError:
                    LOG.warning('Could not remove daily stats temporary file', exc_info=True)
