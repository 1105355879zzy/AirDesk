from __future__ import annotations

import asyncio
import ctypes
import threading
import json
import os
import sqlite3
import struct
from contextlib import closing
import time
from datetime import datetime, timedelta, timezone
from pathlib import Path
from types import SimpleNamespace

import httpx
import pytest
from fastapi.testclient import TestClient
from starlette.websockets import WebSocketDisconnect

from backend import atomic_io
from backend.collectors import media_collector, netease_probe
from backend.collectors.ai_monitor import (
    COMPLETED_DISPLAY_MS, AiMonitor, _concise_summary, _extract_clean_topic, parse_antigravity_event, parse_codex_event,
)
from backend.collectors.daily_stats import DailyStatsCollector
from backend.collectors.lyrics_provider import LyricsProvider, parse_lrc
from backend.collectors.media_collector import MAX_HD_COVER_BYTES, MediaCollector
from backend.collectors.netease_probe import (
    NetEaseProbe, NetEaseReading, load_liked_song_ids, lookup_local_metadata, upcoming_track_metas, upcoming_tracks,
)
from backend.collectors.system_collector import SystemCollector
from backend.collectors.tablet_battery import BatterySession, parse_battery
from backend.collectors.weather_collector import WeatherCollector
from backend.main import AirDesk, _socket_frame, create_app, get_or_create_lan_pin, is_loopback_host
from backend.schemas import (
    AiEventInput, AiStateEnvelope, AiTaskState, DailySummary, DailyTopTrack, LyricLine,
    MediaState, SystemMetrics, TabletEcoOptions, WeatherState,
)
from backend.tablet_power import TabletPowerManager, restore_connected_sync
from backend.usb_manager import UsbManager, parse_devices


@pytest.fixture(autouse=True)
def isolated_default_daily_stats(monkeypatch, tmp_path):
    monkeypatch.setattr('backend.collectors.daily_stats.DAILY_STATS_PATH', tmp_path / 'default_daily_stats.json')


def test_atomic_replace_retries_permissions_then_succeeds(monkeypatch, tmp_path):
    src, dst = tmp_path / 'new', tmp_path / 'current'
    calls, delays = [], []

    # Keep the retry schedule deterministic even if Windows locks a real file.
    def replace(source, target):
        calls.append((source, target))
        if len(calls) <= 2:
            raise PermissionError('transient file lock')

    monkeypatch.setattr(atomic_io, 'os', SimpleNamespace(replace=replace))
    monkeypatch.setattr(atomic_io, 'time', SimpleNamespace(sleep=delays.append))
    atomic_io.atomic_replace(src, str(dst))
    assert calls == [(src, str(dst))] * 3
    assert delays == [0.015, 0.030]


def test_atomic_replace_publishes_complete_file(tmp_path):
    src, dst = tmp_path / 'new', tmp_path / 'current'
    src.write_text('new', encoding='utf-8')
    dst.write_text('old', encoding='utf-8')
    atomic_io.atomic_replace(src, str(dst))
    assert dst.read_text(encoding='utf-8') == 'new'
    assert not src.exists()


@pytest.mark.parametrize(('error', 'expected_delays'), [
    (PermissionError('persistent file lock'), [0.015, 0.030, 0.060, 0.120, 0.2, 0.2]),
    (FileNotFoundError('missing source'), []),
])
def test_atomic_replace_propagates_errors(monkeypatch, error, expected_delays):
    calls, delays = [], []

    def replace(source, target):
        calls.append((source, target))
        raise error

    monkeypatch.setattr(atomic_io, 'os', SimpleNamespace(replace=replace))
    monkeypatch.setattr(atomic_io, 'time', SimpleNamespace(sleep=delays.append))
    with pytest.raises(type(error)) as raised:
        atomic_io.atomic_replace('new', 'current')
    assert raised.value is error
    assert calls == [('new', 'current')] * (len(expected_delays) + 1)
    assert delays == expected_delays


def test_daily_stats_counts_dwell_and_caps_sleep_delta(tmp_path):
    path = tmp_path / 'daily_stats.json'
    date_fn = lambda: '2026-04-10'
    stats = DailyStatsCollector(path, date_fn)
    playing = MediaState(is_available=True, is_playing=True, title='Skip')
    for now in range(25):
        assert not stats.record_media(playing, now)
    assert not path.exists()
    assert stats.summary().songs_played == 0

    playing = playing.model_copy(update={'title': ' Paper Satellites ', 'artist': ' Northbound Signals '})
    for now in range(25, 50):
        assert not stats.record_media(playing, now)
    assert stats.record_media(playing, 50)  # Exactly 25 seconds on this track.
    assert stats.summary().top_track == DailyTopTrack(title='Paper Satellites', artist='Northbound Signals')
    assert DailyStatsCollector(path, date_fn).summary().songs_played == 1  # Saved immediately.

    assert not stats.record_media(playing, 1000)  # A long gap adds only three seconds.
    assert stats.summary().listening_minutes == 0
    for now in (1003, 1006):
        assert not stats.record_media(playing, now)
    assert stats.record_media(playing, 1007)
    assert DailyStatsCollector(path, date_fn).summary().listening_minutes == 1  # Periodic save.

    assert not stats.record_media(MediaState(), 1008)
    for now in range(2000, 2026):
        assert not stats.record_media(playing, now)
    assert stats.summary().songs_played == 1  # Pausing does not re-count the same play.
    assert stats.summary().listening_minutes == 1
    stats.flush()
    assert json.loads(path.read_text(encoding='utf-8'))['listening_seconds'] == 85


def test_daily_stats_deduplicates_ai_and_rolls_over(tmp_path):
    path = tmp_path / 'daily_stats.json'
    today = '2026-04-10'
    date_fn = lambda: today
    stats = DailyStatsCollector(path, date_fn)
    completed = AiTaskState(id='task1', provider='codex', label='Codex', status='completed',
                            summary='', started_at=10, updated_at=20)
    working = completed.model_copy(update={'id': 'task2', 'status': 'working'})
    envelope = AiStateEnvelope(tasks=[completed, working, completed])
    assert stats.record_ai(envelope)
    assert not stats.record_ai(envelope)
    assert stats.summary().ai_by_provider == {'codex': 1}
    stats.record_focus(300)
    stats.record_focus(0, '  编码  ')
    playing = MediaState(is_available=True, is_playing=True, title='Paper Satellites')
    for now in range(86):
        stats.record_media(playing, now)

    restarted = DailyStatsCollector(path, date_fn)
    envelope.tasks[0] = completed.model_copy(update={'updated_at': 30})
    assert not restarted.record_ai(envelope)
    assert restarted.summary() == DailySummary(
        date=today, songs_played=1, listening_minutes=1, top_track=DailyTopTrack(title='Paper Satellites'),
        ai_completed=1, ai_by_provider={'codex': 1}, focus_minutes=241,
        focus_sessions=2, focus_by_label={'专注': 240, '编码': 1},
    )

    today = '2026-04-11'
    history = {'2026-04-10': {'minutes': 241, 'sessions': 2}}
    activity = {'2026-04-10': {'songsPlayed': 1, 'listeningMinutes': 1, 'aiCompleted': 1}}
    assert stats.summary() == DailySummary(date=today, focus_history=history, activity_history=activity)
    assert not stats.record_media(playing, 86)
    assert not stats.record_ai(envelope)
    new_run = completed.model_copy(update={'started_at': 40, 'updated_at': 50})
    assert stats.record_ai(AiStateEnvelope(tasks=[new_run]))
    assert DailyStatsCollector(path, date_fn).summary() == DailySummary(
        date=today, ai_completed=1, ai_by_provider={'codex': 1}, focus_history=history, activity_history=activity,
    )


def test_week_activity_legacy_restart_gaps_and_calendar_cutoff(tmp_path):
    path = tmp_path / 'daily.json'
    path.write_text(json.dumps({
        'date': '2026-12-29', 'songs_played': 3, 'listening_seconds': 479.5,
        'tracks': [{'title': 'private track'}], 'ai_completed': 5, 'ai_by_provider': {'custom': 5},
    }), encoding='utf8')
    today = '2027-01-04'
    stats = DailyStatsCollector(path, lambda: today)
    assert stats.flush()
    stats = DailyStatsCollector(path, lambda: today)
    assert stats.summary().model_dump(by_alias=True)['activityHistory'] == {
        '2026-12-29': {'songsPlayed': 3, 'listeningMinutes': 7, 'aiCompleted': 5},
    }
    assert 'private track' not in path.read_text(encoding='utf8')
    today = '2027-01-05'
    assert stats.summary().model_dump(by_alias=True)['activityHistory'] == {
        '2027-01-04': {'songsPlayed': 0, 'listeningMinutes': 0, 'aiCompleted': 0},
    }


def test_idle_midnights_persist_without_filling_powered_off_days(tmp_path, monkeypatch):
    path = tmp_path / 'daily.json'
    today = '2026-04-10'
    stats = DailyStatsCollector(path, lambda: today)
    stats.record_focus(25)
    writes = []
    original = atomic_io.atomic_replace

    def replace(src, dst):
        original(src, dst)
        writes.append(dst)

    monkeypatch.setattr('backend.collectors.daily_stats.atomic_replace', replace)
    for today in ('2026-04-11', '2026-04-12'):
        for _ in range(4):
            stats.record_media(MediaState())
            stats.summary()
    assert len(writes) == 2

    # Simulate an abrupt exit after two quiet days, then a day powered off.
    today = '2026-04-14'
    restored = DailyStatsCollector(path, lambda: today).summary()
    assert sorted(restored.activity_history) == ['2026-04-10', '2026-04-11', '2026-04-12']
    assert restored.activity_history['2026-04-11'].listening_minutes == 0
    assert restored.focus_history['2026-04-10'].minutes == 25


def test_daily_stats_loads_legacy_focus_minutes_and_tracks_new_sessions(tmp_path):
    path = tmp_path / 'daily_stats.json'
    today = '2026-04-10'
    path.write_text(json.dumps({'date': today, 'songs_played': 3, 'focus_minutes': 50}), encoding='utf-8')
    stats = DailyStatsCollector(path, lambda: today)
    assert stats.summary() == DailySummary(date=today, songs_played=3, focus_minutes=50)

    stats.record_focus(10)
    stats.record_focus(5, '  ')
    stats.record_focus(12, '  ' + '编' * 20 + '  ')
    stats.record_focus(8, '编' * 16)
    assert DailyStatsCollector(path, lambda: today).summary() == DailySummary(
        date=today, songs_played=3, focus_minutes=85, focus_sessions=4,
        focus_by_label={'专注': 15, '编' * 16: 20},
    )


def test_daily_stats_bounds_focus_label_distribution(tmp_path):
    stats = DailyStatsCollector(tmp_path / 'daily_stats.json', lambda: '2026-04-10')
    for index in range(13):
        stats.record_focus(index + 1, f'label{index}')
    summary = stats.summary()
    assert summary.focus_minutes == 91 and summary.focus_sessions == 13
    assert summary.focus_by_label == {f'label{index}': index + 1 for index in range(1, 13)}
    restarted = DailyStatsCollector(stats.path, lambda: '2026-04-10')
    restarted.record_focus(15, 'label0')
    assert restarted.summary().focus_by_label['label0'] == 16


def test_daily_stats_counts_natural_loops_but_not_seeks_or_wake(tmp_path):
    stats = DailyStatsCollector(tmp_path / 'daily.json')
    media = MediaState(is_available=True, is_playing=True, title='Loop', duration_ms=60_000)

    def play(now, position):
        stats.record_media(media.model_copy(update={'position_ms': position * 1000}), now)

    for now in range(86):
        play(now, now % 60)
    assert stats.summary().top_track.count == 2
    for now in range(86, 146):  # Seek back from the middle, not the end.
        play(now, now - 86)
    for now in range(200, 231):  # Wake at the start after a long interruption.
        play(now, now - 200)
    assert stats.summary().songs_played == 2


def test_focus_session_replay_across_midnight_and_restart(tmp_path):
    today = '2026-04-10'
    stats = DailyStatsCollector(tmp_path / 'stats.json', lambda: today)
    ended = int(datetime(2026, 4, 10, 23, 57).timestamp() * 1000)
    assert stats.record_session('first', 91_000, ended, '复习')
    today = '2026-04-11'
    assert stats.summary().focus_sessions == 0
    assert stats.record_session('late', 91_000, ended + 100_000, '复习')
    stats = DailyStatsCollector(stats.path, lambda: today)
    for session in ('first', 'late'):
        assert stats.record_session(session, 91_000, ended, '复习')
    assert stats.summary() == DailySummary(
        date=today, focus_history={'2026-04-10': {'minutes': 3, 'sessions': 2}},
        activity_history={'2026-04-10': {'songsPlayed': 0, 'listeningMinutes': 0, 'aiCompleted': 0}},
    )
    assert stats.record_session('long', 300 * 60_000, ended + 360_000, '编码')
    assert stats.summary().focus_minutes == 300
    yesterday = json.loads(stats.path.read_text(encoding='utf-8'))['focus_history']['2026-04-10']
    assert yesterday['focus_sessions'] == 2 and yesterday['focus_minutes'] == 3
    assert yesterday['focus_by_label'] == {'复习': 3}


def test_focus_week_bounds_and_privacy_through_rollover_and_replay(tmp_path):
    today = '2027-01-02'
    stats = DailyStatsCollector(tmp_path / 'stats.json', lambda: today)
    end = datetime(2027, 1, 2, 12)
    for age in [7, 6, 2, -1]:
        ended_at = int((end - timedelta(days=age)).timestamp() * 1000)
        assert stats.record_session(f'secret-{age}', 90_000, ended_at, '私人日程')
    assert stats.record_focus(25, '阅读')
    old = stats.summary()
    assert old.focus_minutes == 25
    assert old.model_dump(by_alias=True)['focusHistory'] == {
        '2026-12-27': {'minutes': 2, 'sessions': 1},
        '2026-12-31': {'minutes': 2, 'sessions': 1},
    }
    assert 'secret-' not in old.model_dump_json() and '私人日程' not in old.model_dump_json()
    today = '2027-01-03'
    stats = DailyStatsCollector(stats.path, lambda: today)
    current = stats.summary()
    assert current.focus_minutes == 2
    assert current.model_dump(by_alias=True)['focusHistory'] == {
        '2026-12-31': {'minutes': 2, 'sessions': 1},
        '2027-01-02': {'minutes': 25, 'sessions': 1},
    }


def test_lrc_sort_offsets_fraction_translation_and_plain():
    lines = parse_lrc('[ti:A Song]\n[offset:+50]\n[00:03.21][00:01.002]Hello\n[00:03.21]你好\n[00:02.000]Next',
                      '[00:01.052]您好\n[00:04.00]Unmatched')
    assert [(line.time_ms, line.text, line.translation) for line in lines] == [
        (1052, 'Hello', '您好'), (2050, 'Next', None), (3260, 'Hello', '你好')]
    assert [(line.time_ms, line.text) for line in parse_lrc('\ufeff[ar:Band]\nFirst\n\nSecond')] == [
        (0, 'First'), (0, 'Second')]


def test_lyrics_single_lookup_after_cancel_with_waiter(monkeypatch, tmp_path):
    async def run():
        first, retry, release = asyncio.Event(), asyncio.Event(), asyncio.Event()
        attempts = []

        async def fetch(title, *_):
            attempts.append(title)
            (first if len(attempts) == 1 else retry).set()
            await release.wait()
            return 'synced', [LyricLine(time_ms=0, text='First line')]

        async with httpx.AsyncClient() as client:
            provider = LyricsProvider(client, tmp_path)
            monkeypatch.setattr(provider, '_fetch', fetch)
            cancelled = asyncio.create_task(provider.fetch('Song'))
            await asyncio.wait_for(first.wait(), 1)
            waiting = asyncio.create_task(provider.fetch('Song'))
            await asyncio.sleep(0)
            cancelled.cancel()
            await asyncio.gather(cancelled, return_exceptions=True)
            await asyncio.wait_for(retry.wait(), 1)
            # A third reader joins while the second is still filling the cache.
            latest = asyncio.create_task(provider.fetch('Song'))
            await asyncio.sleep(0)
            release.set()
            assert await waiting == await latest
            assert attempts == ['Song', 'Song']

    asyncio.run(run())


def test_lyrics_search_and_disk_cache(tmp_path):
    calls = []

    def response(request):
        calls.append(request.url.path)
        if request.url.path.endswith('/get'):
            return httpx.Response(404)
        return httpx.Response(200, json=[{'trackName': 'Song', 'artistName': 'Band', 'duration': 123,
                                         'syncedLyrics': '[00:01.25]Hello'}])

    async def run():
        async with httpx.AsyncClient(transport=httpx.MockTransport(response)) as client:
            provider = LyricsProvider(client, tmp_path)
            status, lines = await provider.fetch('Song', 'Band', duration_ms=123000)
            assert (status, lines[0].time_ms) == ('synced', 1250)
            assert await provider.fetch('Song', 'Band', duration_ms=123000) == (status, lines)
            assert await LyricsProvider(client, tmp_path).fetch('Song', 'Band', duration_ms=123000) == (status, lines)

    asyncio.run(run())
    assert calls == ['/api/get', '/api/search']
    assert len(list(tmp_path.glob('*.json'))) == 1


def test_lyrics_netease_translation(tmp_path):
    def response(request):
        if request.url.host == 'lrclib.net':
            return httpx.Response(404)
        if request.url.path == '/api/search/get':
            assert request.method == 'POST'
            return httpx.Response(200, json={'result': {'songs': [{'id': 42, 'name': '月亮',
                                                                    'artists': [{'name': '歌手'}]}]}})
        assert request.url.path == '/api/song/lyric' and request.url.params['id'] == '42'
        return httpx.Response(200, json={'lrc': {'lyric': '[00:01.00]月光'}, 'tlyric': {'lyric': '[00:01.000]Moonlight'}})

    async def run():
        async with httpx.AsyncClient(transport=httpx.MockTransport(response)) as client:
            status, lines = await LyricsProvider(client, tmp_path).fetch('月亮', '歌手')
            assert status == 'synced' and lines[0].translation == 'Moonlight'

    asyncio.run(run())


@pytest.mark.parametrize(('filename', 'cover_field'), [
    ('playingList', 'cover'), ('playingList', 'picUrl'), ('fmPlay', 'cover'), ('fmPlay', 'picUrl'),
])
def test_netease_local_metadata_cover(tmp_path, filename, cover_field):
    cover = 'http://p1.music.126.net/cover.jpg'
    track = {'id': 42, 'name': 'Song', 'artists': [{'name': 'Artist'}], 'duration': 123000,
             'album': {'name': 'Album', cover_field: cover}}
    payload = {'list': [{'id': 42, 'track': track}]} if filename == 'playingList' else {'queue': [track]}
    (tmp_path / filename).write_text(json.dumps(payload), encoding='utf-8')
    assert lookup_local_metadata('42', tmp_path) == ('Song', 'Artist', 'Album', 123000, cover)
    assert lookup_local_metadata('55', tmp_path) == ('', '', '', 0, '')


@pytest.mark.parametrize('use_local_url', [True, False])
def test_netease_hd_cover_and_disk_cache(tmp_path, use_local_url):
    cover = 'http://p1.music.126.net/cover.jpg'
    jpeg = b'\xff\xd8\xff\xd9'
    calls = []

    def response(request):
        calls.append(str(request.url))
        if request.url.path == '/api/song/detail':
            assert request.url.host == 'music.163.com' and request.url.params['ids'] == '[42]'
            return httpx.Response(200, json={'songs': [{'album': {'picUrl': cover}}]})
        assert str(request.url) == 'https://p1.music.126.net/cover.jpg?param=800y800'
        return httpx.Response(200, content=jpeg)

    async def run():
        async with httpx.AsyncClient(transport=httpx.MockTransport(response)) as http:
            collector = MediaCollector(tmp_path, client=http)
            try:
                assert await collector._netease_cover('42', cover if use_local_url else '') is None
                await collector._hd_cover_jobs['42']
                url = await collector._netease_cover('42', '')
                assert url.startswith('/api/cover/ne-42-')
                assert collector.get_cover_bytes(url.rsplit('/', 1)[1]) == jpeg
                assert (tmp_path / '42.jpg').read_bytes() == jpeg
                assert sorted(path.name for path in tmp_path.iterdir()) == ['42.jpg']
                fresh = MediaCollector(tmp_path, client=http)
                try:
                    assert await fresh._netease_cover('42', '') == url
                    assert not fresh._hd_cover_jobs
                finally:
                    await fresh.close()
            finally:
                await collector.close()
            assert not http.is_closed

    asyncio.run(run())
    assert len(calls) == (1 if use_local_url else 2)
    assert MediaCollector._normalize_cover_url(cover + '?existing=1') == cover.replace('http:', 'https:') + '?existing=1&param=800y800'


@pytest.mark.parametrize('oversized', [False, True])
def test_netease_hd_cover_failure_backs_off(tmp_path, oversized):
    calls = []

    def response(request):
        calls.append(request.url)
        if oversized:
            return httpx.Response(200, content=b'\xff\xd8\xff' + b'x' * MAX_HD_COVER_BYTES)
        raise httpx.ConnectError('Offline', request=request)

    async def run():
        async with httpx.AsyncClient(transport=httpx.MockTransport(response)) as http:
            collector = MediaCollector(tmp_path, client=http)
            cover = 'https://p1.music.126.net/cover.jpg'
            try:
                assert await collector._netease_cover('42', cover) is None
                await collector._hd_cover_jobs['42']
                assert await collector._netease_cover('42', cover) is None
                assert len(calls) == 1
                assert not collector._cover_bytes and not list(tmp_path.iterdir())
                collector._hd_cover_retry['42'] = 0
                assert await collector._netease_cover('42', cover) is None
                await collector._hd_cover_jobs['42']
            finally:
                await collector.close()

    asyncio.run(run())
    assert len(calls) == 2


@pytest.mark.parametrize(('playing', 'anchor', 'duration', 'expected_position', 'expected_anchor'), [
    (True, 9000, 3000, 1500, 10000),
    (True, 9000, 1200, 1200, 10000),
    (True, 9000, 0, 1500, 10000),
    (True, 11000, 3000, 500, 10000),
    (True, 0, 3000, 500, 0),
    (False, 9000, 3000, 500, 9000),
])
def test_live_snapshot_position(monkeypatch, playing, anchor, duration, expected_position, expected_anchor):
    state = AirDesk(18721, LyricsProvider(None))
    state.live_media = MediaState(is_playing=playing, position_ms=500, duration_ms=duration,
                                  position_updated_at=anchor)
    monkeypatch.setattr('backend.main.time.time', lambda: 10.0)
    media = state.snapshot().media
    assert (media.position_ms, media.position_updated_at) == (expected_position, expected_anchor)
    assert (state.live_media.position_ms, state.live_media.position_updated_at) == (500, anchor)


def test_poll_media_publishes_cover_change(monkeypatch):
    async def run():
        state = AirDesk(18721, LyricsProvider(None))
        state.live_media = MediaState(is_available=True, title='Song', cover_data_url='thumbnail')
        state._track = ('Song', '', None)
        subscriber = asyncio.Event()
        state.subscribers.add(subscriber)

        async def collect():
            return state.live_media.model_copy(update={'cover_data_url': 'hd'})

        monkeypatch.setattr(state.media, 'collect', collect)
        await state.poll_media()
        assert subscriber.is_set() and state.live_media.cover_data_url == 'hd'
        subscriber.clear()
        await state.poll_media()
        assert not subscriber.is_set()

    asyncio.run(run())


def _append(path: Path, *rows: dict):
    path.parent.mkdir(parents=True, exist_ok=True)
    with path.open('a', encoding='utf-8') as file:
        for row in rows:
            file.write(json.dumps(row) + '\n')


def test_antigravity_transcript_and_incremental_acknowledgement(tmp_path):
    log = tmp_path / '.gemini/antigravity/brain/run1/.system_generated/logs/transcript.jsonl'
    progress = {'type': 'assistant', 'tool_calls': [{'name': 'update_steps', 'args': {'steps': [
        {'status': 'done', 'title': 'Plan'}, {'status': 'in_progress', 'title': 'Implement'},
        {'status': 'pending', 'title': 'Verify'}]}}]}
    question = {'type': 'tool_call', 'tool_calls': [{'name': 'ask_question', 'args': '{"question":"Continue?"}'}]}
    assert parse_antigravity_event(progress)[0]['step_total'] == 3
    assert parse_antigravity_event(question)[0]['needs_attention'] is True
    _append(log, progress)

    async def run():
        monitor = AiMonitor(tmp_path)
        await monitor.scan()
        task = monitor.snapshot().active_task
        assert (task.status, task.step_current, task.step_total, task.summary) == ('working', 1, 3, 'Implement')
        _append(log, question)
        await monitor.scan()
        task = monitor.snapshot().active_task
        assert (task.status, task.summary, task.needs_attention, task.alert_seq) == ('waiting_user', 'Continue?', True, 1)
        assert monitor.acknowledge(task.id)
        await monitor.scan()
        assert not monitor.snapshot().active_task.needs_attention
        assert monitor.snapshot().active_task.alert_seq == 1
        _append(log, progress, question)
        await monitor.scan()
        assert monitor.snapshot().active_task.alert_seq == 2

    asyncio.run(run())


def test_codex_rollout_ignores_non_events_and_stale_files(tmp_path):
    def event(kind):
        return {'type': 'event_msg', 'payload': {'type': kind}}

    assert parse_codex_event({'type': 'response_item', 'payload': {'type': 'task_started'}}) == []
    assert parse_codex_event(event('item_completed'))[0]['status'] == 'working'
    log = tmp_path / '.codex/sessions/2026/01/01/rollout-demo.jsonl'
    old = log.with_name('old.jsonl')
    _append(old, event('task_complete'))
    os.utime(old, (time.time() - 3600,) * 2)
    _append(log, event('task_started'), event('item_completed'), event('task_complete'))

    async def run():
        monitor = AiMonitor(tmp_path)
        await monitor.scan()
        state = monitor.snapshot()
        assert len(state.tasks) == 1
        assert (state.active_task.provider, state.active_task.status, state.active_task.alert_seq) == ('codex', 'completed', 1)
        _append(log, event('turn_aborted'))
        await monitor.scan()
        assert monitor.snapshot().active_task is None
        assert monitor.snapshot().tasks[0].status == 'idle'

    asyncio.run(run())


def test_monitor_finds_new_logs_inside_existing_directories(tmp_path):
    sessions = tmp_path / '.codex/sessions/2026/12/17'
    project = tmp_path / '.gemini/antigravity/brain/late'
    sessions.mkdir(parents=True)
    project.mkdir(parents=True)

    async def run():
        monitor = AiMonitor(tmp_path)
        await monitor.scan()
        assert not monitor.snapshot().tasks
        log = sessions / 'fresh.jsonl'
        _append(log, {'type': 'event_msg', 'payload': {'type': 'task_started'}})
        transcript = project / '.system_generated/logs/transcript.jsonl'
        _append(transcript, {'type': 'unrelated'})
        await monitor.scan()
        assert monitor.snapshot().active_task.provider == 'codex'
        assert transcript in monitor._cursors
        log.unlink()
        await monitor.scan()
        assert log not in monitor._cursors

    asyncio.run(run())


def test_ai_resume_open_log_partial_record_and_atomic_rotation(tmp_path):
    log = tmp_path / '.codex/sessions/2025/08/01/resume.jsonl'
    start = {'type': 'event_msg', 'payload': {'type': 'task_started'}}
    _append(log, start)
    os.utime(log, (time.time() - 3600,) * 2)

    async def run():
        monitor = AiMonitor(tmp_path)
        await monitor.scan()
        assert not monitor.snapshot().tasks
        with log.open('ab') as stream:
            stream.write(b'{"type":"event_msg","payload":{"type":"user_message","message":"de')
            stream.flush()
            await monitor.scan()
            assert monitor.snapshot().active_task.event_seq == 1
            stream.write(b'sign panel"}}\n')
            stream.flush()
            await monitor.scan()
            task = monitor.snapshot().active_task
            assert (task.summary, task.event_seq) == ('design panel', 2)
        replacement = log.with_suffix('.tmp')
        _append(replacement, start, {'type': 'event_msg', 'payload': {'type': 'user_message', 'message': 'check playback'}})
        os.replace(replacement, log)
        _append(tmp_path / '.claude/projects/fresh/other.jsonl', {'type': 'user', 'message': {'content': 'Review clock'}})
        await monitor.scan()
        assert {t.provider: (t.summary, t.event_seq) for t in monitor.snapshot().tasks} == {
            'codex': ('check playback', 2), 'claude': ('Review clock', 1),
        }

    asyncio.run(run())


def test_codex_question_results_are_matched_without_exposing_answers(tmp_path):
    log = tmp_path / '.codex/sessions/lab.jsonl'

    def call(name, key, **args):
        return {'type': 'response_item', 'payload': {'type': 'function_call', 'name': name, 'call_id': key,
                                                       'arguments': json.dumps(args)}}

    def result(key):
        return {'type': 'response_item', 'payload': {'type': 'function_call_output', 'call_id': key,
                                                       'output': 'sensitive-response'}}

    def reply(key):
        answers = [{'questionItemId': json.dumps(['request_user_input_async', key, 0]),
                    'answer': 'sensitive-response'}]
        return f'<send_user_message_question_reply>\n{json.dumps(answers)}\n</send_user_message_question_reply>'

    async def run():
        monitor = AiMonitor(tmp_path)
        _append(log, result('unrelated'))
        await monitor.scan()
        assert not monitor.snapshot().tasks
        _append(log, call('update_plan', 'p', plan=[{'step': '校准屏幕', 'status': 'in_progress'}]),
                call('request_user_input', 'instant', questions=[{'question': '开始？'}]), result('instant'),
                call('request_user_input', 'a', questions=[{'question': '切换方向？'}]), result('other'))
        await monitor.scan()
        first = monitor.snapshot().active_task
        assert first.event_seq == 4
        assert (first.status, first.summary, first.needs_attention) == ('waiting_user', '切换方向？', True)
        _append(log, result('a'))
        await monitor.scan()
        resumed = monitor.snapshot().active_task
        assert (resumed.status, resumed.summary, resumed.needs_attention) == ('working', '校准屏幕', False)

        def ask(key):
            return call('request_user_input_async', key, questions=[{'title': '继续校准？'}])

        _append(log, ask('b'), result('b'), call('exec_command', 'c', cmd='pnpm build'))
        await monitor.scan()
        second = monitor.snapshot().active_task
        assert (second.status, second.summary, second.action_verb) == ('waiting_user', '继续校准？', '构建')
        assert monitor.acknowledge(second.id, second.alert_seq)
        _append(log, ask('b'), result('a'))
        await monitor.scan()
        assert not monitor.snapshot().active_task.needs_attention
        _append(log, ask('d'), {'type': 'event_msg', 'payload': {'type': 'user_message', 'message': reply('b')}})
        await monitor.scan()
        third = monitor.snapshot().active_task
        assert third.status == 'waiting_user' and third.needs_attention and third.alert_seq > second.alert_seq
        message = {'type': 'response_item', 'payload': {'type': 'message', 'role': 'user',
                                                        'content': [{'type': 'input_text', 'text': reply('d')}]}}
        _append(log, message, message)
        await monitor.scan()
        task = monitor.snapshot().active_task
        assert (task.status, task.summary, task.event_seq) == ('working', '校准屏幕', third.event_seq + 1)
        assert 'sensitive-response' not in monitor.snapshot().model_dump_json()
        _append(log, ask('e'), {'type': 'event_msg', 'payload': {'type': 'task_complete'}})
        await monitor.scan()
        assert monitor.snapshot().active_task.status == 'completed'
        _append(log, ask('f'), {'type': 'event_msg', 'payload': {'type': 'turn_aborted'}})
        await monitor.scan()
        assert monitor.snapshot().active_task is None

    asyncio.run(run())


def test_ai_expired_log_drops_its_context(tmp_path, monkeypatch):
    clock = [time.time()]
    monkeypatch.setattr('backend.collectors.ai_monitor.time.time', lambda: clock[0])
    log = tmp_path / '.codex/sessions/context.jsonl'
    _append(log, {'type': 'event_msg', 'payload': {'type': 'user_message', 'message': '布局对照'}},
            {'type': 'response_item', 'payload': {'type': 'message', 'role': 'assistant', 'phase': 'commentary',
                                                   'content': '测量留白'}},
            {'type': 'response_item', 'payload': {'type': 'function_call', 'name': 'request_user_input_async',
                                                   'call_id': 'c', 'arguments': {'title': '保留留白？'}}})

    async def run():
        monitor = AiMonitor(tmp_path)
        await monitor.scan()
        assert monitor.snapshot().active_task.summary == '保留留白？'
        clock[0] += 31 * 60
        await monitor.scan()
        assert not monitor.snapshot().tasks
        assert not (monitor._topics or monitor._focuses or monitor._questions)

    asyncio.run(run())


def test_claude_local_and_pushed_priority(tmp_path):
    log = tmp_path / '.claude/projects/example/session.jsonl'
    _append(log, {'type': 'user', 'message': {'content': 'Run tests'}},
            {'type': 'assistant', 'message': {'content': [{'type': 'tool_use', 'name': 'AskUserQuestion',
                                                           'input': {'question': 'Use fixtures?'}}]}})

    async def run():
        monitor = AiMonitor(tmp_path)
        await monitor.scan()
        task = monitor.snapshot().active_task
        assert (task.provider, task.status, task.summary) == ('claude', 'waiting_user', 'Use fixtures?')
        done = monitor.ingest_event(AiEventInput(provider='custom', id='script', status='completed'))
        assert done.alert_seq > task.alert_seq
        assert monitor.snapshot().active_task.id == task.id
        monitor.acknowledge(task.id)
        assert monitor.snapshot().active_task.id == 'script'

    asyncio.run(run())


def test_gpu_cache_and_fallback(monkeypatch):
    commands = []

    def run(command, **kwargs):
        commands.append(command)
        return SimpleNamespace(stdout='NVIDIA RTX, 40, 2048, 12288, 53\n')

    monkeypatch.setattr('backend.collectors.system_collector.subprocess.run', run)

    async def collect():
        collector = SystemCollector()
        first, second = await collector.collect(), await collector.collect()
        assert first.vram_total_gb == second.vram_total_gb == 12
        assert first.gpu_available and first.gpu_temp_c == 53

    asyncio.run(collect())
    assert len(commands) == 1 and commands[0][0] == 'nvidia-smi'
    monkeypatch.setattr('backend.collectors.system_collector.subprocess.run', lambda *a, **kw: (_ for _ in ()).throw(FileNotFoundError()))
    assert not asyncio.run(SystemCollector().collect()).gpu_available


def test_battery_power_and_charging_are_independent():
    raw = '  AC powered: true\n  USB powered: false\n  Wireless powered: false\nlevel: 39\nscale: 50\n'
    reading = parse_battery(raw + 'status: 4\ntemperature: 301')
    assert reading.powered and reading.status == 'not_charging'
    assert reading.percent == 78 and reading.temperature_c == 30.1
    assert parse_battery(raw.replace('true', 'false') + 'status: 3').powered is False
    assert parse_battery(raw.replace('true', 'false') + 'Dock powered: true\nstatus: 2').powered
    partial = parse_battery('level: 0\nscale: 100\ntemperature: N/A')
    assert partial.percent == 0 and partial.powered is None and partial.temperature_c is None
    assert partial.status == 'unknown'
    for invalid in ['present: false', 'level: 51', 'scale: 0', 'level: -1', 'UPDATES STOPPED -- use reset']:
        assert parse_battery(raw + invalid) is None


def test_battery_trend_only_covers_continuous_samples():
    session = BatterySession()
    for minute in range(40):
        session.record(f'level: {90 - minute}\nscale: 100', minute * 60)
        if minute < 5:
            assert session.reading.start_percent is None
        elif minute == 5:
            assert session.reading.start_percent == 90 and session.reading.trend_minutes == 5
    assert session.reading.trend_minutes == 30 and session.reading.start_percent == 81
    session.record('level: 60\nscale: 100', 43 * 60)
    assert session.reading.start_percent is None
    session.record(None, 44 * 60)
    assert session.reading is None
    for minute in range(45, 49):
        session.record('level: 62\nscale: 100', minute * 60)
    assert session.reading.start_percent is None


def test_battery_tracks_real_changes_and_resets_on_loss_of_power():
    session = BatterySession()
    for at, level in [(0, 79), (60, 79), (117, 78), (175, 78), (230, 79), (290, 79), (325, 79)]:
        session.record(f'level: {level}\nscale: 100\nUSB powered: true', at)
        if at < 300:
            assert session.reading.level_history == []
    assert session.reading.level_history == [(0, 79), (117, 78), (230, 79), (325, 79)]
    session.record('level: 79\nscale: 100\nUSB powered: false\nAC powered: false\nWireless powered: false', 350)
    assert session.reading.level_history == []
    assert session.reading.start_percent is None


def test_battery_retry_is_bounded_and_does_not_bridge_disconnects(monkeypatch, tmp_path):
    from unittest.mock import AsyncMock

    async def run():
        state = AirDesk(18721, LyricsProvider(None), dist=tmp_path)
        state.skip_shutdown_restore = True
        state.usb_connected = True
        state.usb.last_serial, state.usb.last_executable = 'A', tmp_path / 'adb.exe'
        raw = 'level: 70\nscale: 100'
        adb = AsyncMock(side_effect=[None, raw, None, None])
        monkeypatch.setattr(state.usb, '_adb', adb)
        try:
            now = time.monotonic()
            for ago in range(300, 0, -60):
                state.battery.record(raw, now - ago)
            await state.poll_battery()
            assert state.battery.reading.start_percent == 70
            state.battery.next_poll = 0
            await state.poll_battery()
            assert adb.await_count == 4 and state.battery.reading is None
            state.battery.record(raw, time.monotonic())
            state.battery.next_poll = 0

            async def unplug(*args):
                state.usb.last_serial = 'B'
                state.battery = BatterySession()
                return None

            adb.side_effect = unplug
            await state.poll_battery()
            assert adb.await_count == 5 and state.battery.reading is None
        finally:
            await state.close()

    asyncio.run(run())


def test_usb_battery_poll_discards_stale_results(monkeypatch, tmp_path):
    from unittest.mock import AsyncMock

    async def run():
        state = AirDesk(18721, LyricsProvider(None), dist=tmp_path)
        state.skip_shutdown_restore = True
        state.tablet_eco_mode = False
        monkeypatch.setattr(state.tablet_power, 'has_backup', lambda *args: False)
        adb = AsyncMock(return_value='level: 70\nscale: 100\nstatus: 2')
        monkeypatch.setattr(state.usb, '_adb', adb)
        try:
            await state.poll_battery()
            adb.assert_not_awaited()
            state.usb_connected = True
            state.usb.last_serial, state.usb.last_executable = 'A', tmp_path / 'adb.exe'
            before = state.snapshot()
            await state.poll_battery()
            await state.poll_battery()
            adb.assert_awaited_once_with(tmp_path / 'adb.exe', '-s', 'A', 'shell', 'dumpsys', 'battery')
            online = state.snapshot()
            delta = json.loads(_socket_frame(online, before))['delta']['meta']
            assert delta['tabletBattery']['status'] == 'charging'
            assert 'tabletBattery' not in json.loads(_socket_frame(state.snapshot(), online))['delta']['meta']

            async def interrupted(*args):
                state.usb.last_serial = None
                monkeypatch.setattr(state.usb, 'check', AsyncMock(return_value=(False, None)))
                await state.poll_usb()
                assert json.loads(_socket_frame(state.snapshot(), online))['delta']['meta']['tabletBattery'] is None
                state.usb.last_serial = 'A'
                monkeypatch.setattr(state.usb, 'check', AsyncMock(return_value=(True, 'Pad')))
                await state.poll_usb()
                return 'level: 77\nscale: 100'

            state.battery.next_poll = 0
            monkeypatch.setattr(state.usb, '_adb', interrupted)
            await state.poll_battery()
            assert state.snapshot().meta.tablet_battery is None
            monkeypatch.setattr(state.usb, '_adb', adb)
            await state.poll_battery()
            assert state.snapshot().meta.tablet_battery.percent == 70
            state._last_usb_mono -= 60
            await state.poll_usb()
            assert state.snapshot().meta.tablet_battery is None
        finally:
            await state.close()

    asyncio.run(run())


def test_usb_mapping(monkeypatch, tmp_path):
    monkeypatch.delenv('AIRDESK_DEVICE_SERIAL', raising=False)
    output = 'List of devices attached\n123 device usb:1 model:Pixel_8\nemulator-5554 device model:Virtual\n'
    assert parse_devices(output) == [('123', 'Pixel 8')]
    manager = UsbManager(18721, tmp_path)
    monkeypatch.setattr('backend.usb_manager.locate_adb', lambda _: tmp_path / 'adb.exe')
    calls = []

    async def adb(_, *args):
        calls.append(args)
        return output if args[0] == 'devices' else ''

    monkeypatch.setattr(manager, '_adb', adb)
    assert asyncio.run(manager.check()) == (True, 'Pixel 8')
    assert calls[-1] == ('-s', '123', 'reverse', 'tcp:18721', 'tcp:18721')


def test_wait_for_target_before_binding_even_if_phone_is_authorized(monkeypatch, tmp_path):
    monkeypatch.delenv('AIRDESK_DEVICE_SERIAL', raising=False)
    monkeypatch.setattr('backend.usb_manager.locate_adb', lambda _: tmp_path / 'adb.exe')
    manager = UsbManager(18720, tmp_path)
    listing = 'PHONE device model:Phone\nPAD unauthorized\n'
    assert parse_devices(listing) == [('PHONE', 'Phone')]

    async def adb(_, *args):
        assert args == ('devices', '-l')
        return listing

    monkeypatch.setattr(manager, '_adb', adb)
    for listing, expected in [(listing, 'select'), ('PAD unauthorized', 'unauthorized'),
                              ('PAD offline', 'offline'), ('192.0.2.1:5555 offline', 'absent'),
                              (None, 'adb_error')]:
        assert asyncio.run(manager.check()) == (False, None)
        assert manager.status == expected
        assert not manager.config_path.exists()
    manager.config_path.write_text('{"bound_serial":"PAD"}')
    for listing, expected in [('PHONE device\nPAD unauthorized', 'unauthorized'), ('PHONE device', 'missing')]:
        assert asyncio.run(manager.check()) == (False, None)
        assert manager.status == expected and manager.last_serial is None


def test_setup_only_shows_local_connection_details(client):
    assert client.get('/setup').status_code == 200
    response = client.get('/api/setup')
    assert response.headers['cache-control'] == 'no-store'
    assert set(response.json()) == {'version', 'build', 'port', 'status', 'title', 'hint', 'eco'}
    with TestClient(client.app, base_url='http://airdesk.test', client=('192.168.1.12', 50000)) as lan:
        assert lan.get('/setup').status_code == lan.get('/api/setup').status_code == 403


@pytest.mark.parametrize('reverse_result', ['', None])
def test_usb_force_verify_ignores_listed_mapping(monkeypatch, tmp_path, reverse_result):
    monkeypatch.delenv('AIRDESK_DEVICE_SERIAL', raising=False)
    monkeypatch.setattr('backend.usb_manager.locate_adb', lambda _: tmp_path / 'adb.exe')
    manager = UsbManager(18721, tmp_path)
    calls = []
    mapping = ('-s', '123', 'reverse', 'tcp:18721', 'tcp:18721')

    async def adb(_, *args):
        calls.append(args)
        if args == ('devices', '-l'):
            return '123 device model:Pixel_8'
        if args == ('-s', '123', 'reverse', '--list'):
            return '123 tcp:18721 tcp:18721'
        assert args == mapping
        return reverse_result

    monkeypatch.setattr(manager, '_adb', adb)
    assert asyncio.run(manager.check()) == (True, 'Pixel 8')
    assert mapping not in calls
    assert asyncio.run(manager.check(force_verify=True)) == (
        (True, 'Pixel 8') if reverse_result is not None else (False, None)
    )
    assert calls.count(mapping) == 1


@pytest.fixture
def client(monkeypatch, tmp_path):
    async def empty_media(self):
        return MediaState(preferred_source=self.preferred_source)

    async def empty_audio(self):
        return self.audio_state

    async def empty_system(self):
        return SystemMetrics()

    async def empty_weather(self):
        return WeatherState()

    async def no_usb(self, force_verify=False):
        return False, None

    monkeypatch.setattr('backend.collectors.media_collector.SETTINGS_PATH', tmp_path / 'settings.json')
    monkeypatch.setattr(MediaCollector, 'collect', empty_media)
    monkeypatch.setattr(MediaCollector, 'poll_audio', empty_audio)
    monkeypatch.setattr(SystemCollector, 'collect', empty_system)
    monkeypatch.setattr(WeatherCollector, 'collect', empty_weather)
    monkeypatch.setattr(UsbManager, 'check', no_usb)
    monkeypatch.setattr('backend.tablet_power.BACKUP_PATH', tmp_path / 'tablet_eco_backup.json')
    monkeypatch.setenv('AIRDESK_TABLET_ECO', '1')
    mock_http = httpx.MockTransport(lambda _: httpx.Response(404))
    monkeypatch.setattr('backend.main.httpx', SimpleNamespace(
        AsyncClient=lambda **kwargs: httpx.AsyncClient(transport=mock_http, **kwargs),
        Timeout=httpx.Timeout,
    ))
    monkeypatch.setattr(Path, 'home', classmethod(lambda cls: tmp_path))
    spa = tmp_path / 'dist'
    spa.mkdir()
    (spa / 'index.html').write_text('<html>AirDesk test SPA</html>', encoding='utf-8')
    with TestClient(create_app(18721, spa)) as test_client:
        yield test_client


def test_snapshot_camel_case_and_spa(client):
    assert client.get('/api/health').json() == {'ok': True}
    snapshot = client.get('/api/snapshot').json()
    assert set(snapshot) == {'media', 'ai', 'system', 'weather', 'meta', 'daily'}
    assert snapshot['weather']['available'] is False and 'updatedAt' in snapshot['weather']
    assert 'positionUpdatedAt' in snapshot['media'] and 'position_updated_at' not in snapshot['media']
    assert 'gpuAvailable' in snapshot['system'] and 'activeTask' in snapshot['ai']
    assert snapshot['meta']['port'] == 18721 and 'serverTimeMs' in snapshot['meta']
    assert 'AirDesk test SPA' in client.get('/settings').text
    for path in ('/api/missing', '/ws', '/assets/missing.js'):
        assert client.get(path).status_code == 404


def test_seek_must_match_current_track_and_preserves_pause(client):
    def command(**fields):
        return client.post('/api/control', json={'type': 'media_seek', **fields})

    assert command(positionMs=1000).status_code == 422
    client.post('/api/control', json={'type': 'demo_mode', 'enabled': True, 'preset': 'music'})
    client.post('/api/control', json={'type': 'media_play_pause'})
    track = client.get('/api/snapshot').json()['media']
    key = track['seekKey']
    assert command(seekKey=key, positionMs=track['durationMs']).json()['ok'] is False
    assert command(seekKey=key, positionMs=3200).json()['ok'] is True
    media = client.get('/api/snapshot').json()['media']
    assert media['positionMs'] == 3200 and not media['isPlaying']
    client.post('/api/control', json={'type': 'media_next'})
    assert command(seekKey=key, positionMs=8000).json()['status'] == 'track_changed'
    assert client.get('/api/snapshot').json()['media']['positionMs'] == 0


def test_smtc_seek_rechecks_capability_identity_and_time_range(tmp_path, monkeypatch):
    pytest.importorskip('winrt.windows.media.control')
    target = []
    props = SimpleNamespace(title='A', artist='B', album_title='C', thumbnail=None)
    info = SimpleNamespace(controls=SimpleNamespace(is_playback_position_enabled=True), playback_status=0)
    timeline = SimpleNamespace(start_time=timedelta(seconds=10), end_time=timedelta(seconds=90),
                               min_seek_time=timedelta(seconds=12), max_seek_time=timedelta(seconds=80),
                               position=timedelta(seconds=17), last_updated_time=datetime.now())

    class Session:
        source_app_user_model_id = 'player'

        def get_timeline_properties(self):
            return timeline

        def get_playback_info(self):
            return info

        async def try_get_media_properties_async(self):
            return props

        async def try_change_playback_position_async(self, ticks):
            target.append(ticks)
            return True

    async def sessions():
        return [Session()]

    async def run():
        collector = MediaCollector(tmp_path, tmp_path / 'settings.json')
        monkeypatch.setattr(collector, '_sessions', sessions)
        try:
            state = await collector._read_smtc('auto')
            assert state.seek_key and state.position_ms == 7000
            async def seek(ms):
                return await collector._run_transport('try_change_playback_position_async', 'auto', (state.seek_key, ms))
            assert await seek(3250)
            assert not await seek(1500)
            assert not await seek(71_000)
            info.controls.is_playback_position_enabled = False
            assert not await seek(3250)
            assert not (await collector._read_smtc('auto')).seek_key
            info.controls.is_playback_position_enabled = True
            props.title = 'new track'
            assert not await seek(3250)
            assert target == [132_500_000]
        finally:
            await collector.close()

    asyncio.run(run())


@pytest.mark.parametrize('change', ['position', 'timestamp', 'track', 'resume', 'disconnect'])
def test_paused_seek_ignores_only_the_exact_old_windows_sample(tmp_path, monkeypatch, change):
    control = pytest.importorskip('winrt.windows.media.control')
    playback = control.GlobalSystemMediaTransportControlsSessionPlaybackStatus
    props = SimpleNamespace(title='Signal', artist='Test', album_title='', thumbnail=None)
    info = SimpleNamespace(playback_status=playback.PAUSED, controls=SimpleNamespace(is_playback_position_enabled=True))
    timeline = SimpleNamespace(start_time=timedelta(), end_time=timedelta(seconds=45),
                               min_seek_time=timedelta(), max_seek_time=timedelta(seconds=45),
                               position=timedelta(milliseconds=170), last_updated_time=datetime.now())

    class Session:
        source_app_user_model_id = 'test.player'

        async def try_get_media_properties_async(self):
            return props

        def get_playback_info(self):
            return info

        def get_timeline_properties(self):
            return timeline

        async def try_change_playback_position_async(self, ticks):
            return ticks == 171_000_000

    connected = [Session()]

    async def sessions():
        return connected

    async def run():
        collector = MediaCollector(tmp_path, tmp_path / 'settings.json')
        monkeypatch.setattr(collector, '_sessions', sessions)
        try:
            initial = await collector._read_smtc('auto')
            key = initial.seek_key
            assert initial.position_ms == 170 and key
            assert await collector._run_transport('', 'auto', (key, 17100))
            assert not await collector._run_transport('', 'auto', (key, 8000))
            assert (await collector._read_smtc('auto')).position_ms == 17100
            if change == 'position':
                timeline.position = timedelta(seconds=13)
            elif change == 'timestamp':
                timeline.last_updated_time += timedelta(seconds=1)
            elif change == 'track':
                props.title = 'Next'
            elif change == 'resume':
                info.playback_status = playback.PLAYING
            else:
                connected.clear()
            assert (await collector._read_smtc('auto')).position_ms != 17100
            # Returning to the same track and position cannot resurrect the old override.
            connected[:] = [Session()]
            props.title = 'Signal'
            info.playback_status = playback.PAUSED
            timeline.position = timedelta(milliseconds=170)
            assert (await collector._read_smtc('auto')).position_ms == 170
        finally:
            await collector.close()

    asyncio.run(run())


def test_pomodoro_control_updates_live_daily_and_demo_has_sample(client, tmp_path):
    control = {'type': 'pomodoro_completed'}
    assert client.post('/api/control', json=control).status_code == 422
    assert client.post('/api/control', json={**control, 'minutes': 241}).status_code == 422
    assert client.post('/api/control', json={**control, 'minutes': 25}).json() == {
        'ok': True, 'status': 'recorded',
    }
    assert client.post('/api/control', json={**control, 'minutes': 15, 'label': '  编码  '}).json() == {
        'ok': True, 'status': 'recorded',
    }
    assert client.post('/api/control', json={**control, 'minutes': 15, 'label': '编' * 25}).status_code == 422
    live = client.get('/api/snapshot').json()['daily']
    assert live['focusMinutes'] == 40 and live['focusSessions'] == 2
    assert live['focusByLabel'] == {'专注': 25, '编码': 15}
    assert (tmp_path / 'daily_stats.json').exists()

    assert client.post('/api/control', json={'type': 'demo_mode', 'enabled': True, 'preset': 'ai_done'}).json()['ok']
    sample = client.get('/api/snapshot').json()['daily']
    prior = (datetime.fromisoformat(live['date']) - timedelta(days=1)).date().isoformat()
    assert sample.pop('focusHistory')[prior] == {'minutes': 65, 'sessions': 3}
    assert sample.pop('activityHistory')[prior] == {'songsPlayed': 25, 'listeningMinutes': 104, 'aiCompleted': 4}
    assert sample == {
        'date': live['date'], 'focusMinutes': 50, 'focusSessions': 2, 'focusByLabel': {'编码': 35, '专注': 15},
        'songsPlayed': 14, 'listeningMinutes': 52,
        'topTrack': {'title': 'Paper Satellites', 'artist': 'Northbound Signals', 'count': 4},
        'aiCompleted': 6, 'aiByProvider': {'antigravity': 3, 'codex': 2, 'claude': 1},
    }
    assert client.post('/api/control', json={'type': 'demo_mode', 'enabled': False}).json()['ok']
    assert client.get('/api/snapshot').json()['daily'] == live


def test_focus_control_acks_only_durable_session_and_skips_demo(client, monkeypatch):
    command = {'type': 'pomodoro_completed', 'sessionId': 'one', 'endedAt': int(time.time() * 1000),
               'durationMs': 85_000, 'label': '学习'}
    for missing in ('sessionId', 'endedAt', 'durationMs'):
        partial = {key: value for key, value in command.items() if key != missing}
        assert client.post('/api/control', json=partial).status_code == 422
    assert client.post('/api/control', json={'type': 'demo_mode', 'enabled': True}).json()['ok']
    assert not client.post('/api/control', json=command).json()['ok']
    assert client.post('/api/control', json={'type': 'demo_mode', 'enabled': False}).json()['ok']

    def fail(*args):
        raise PermissionError('file is locked')

    with monkeypatch.context() as patch:
        patch.setattr('backend.collectors.daily_stats.atomic_replace', fail)
        assert client.post('/api/control', json=command).json() == {'ok': False, 'status': 'save_failed'}
    assert client.get('/api/snapshot').json()['daily']['focusSessions'] == 0
    for _ in range(2):
        assert client.post('/api/control', json=command).json() == {
            'ok': True, 'status': 'recorded', 'sessionId': 'one',
        }
    assert client.post('/api/control', json={**command, 'sessionId': 'two'}).json()['ok']
    daily = client.get('/api/snapshot').json()['daily']
    assert daily['focusSessions'] == 2 and daily['focusMinutes'] == 3
    assert daily['focusByLabel'] == {'学习': 3}


def test_poll_usb_forces_verify_on_clock_drift(monkeypatch, tmp_path):
    async def run():
        state = AirDesk(18721, LyricsProvider(None), dist=tmp_path)
        calls = []

        async def check(force_verify=False):
            calls.append(force_verify)
            return False, None

        monkeypatch.setattr(state.usb, 'check', check)
        try:
            await state.poll_usb()
            state._last_usb_wall -= 30
            await state.poll_usb()
            await state.poll_usb()
            state._last_usb_wall -= 30
            state._last_usb_mono -= 30
            await state.poll_usb()
            await state.poll_usb()
            assert calls == [False, True, False, True, False]
        finally:
            await state.close()

    asyncio.run(run())


def test_build_id_updates_and_publishes_on_dist_change(client):
    import hashlib

    state = client.app.state.airdesk
    index = state.dist / 'index.html'
    snapshot = lambda: client.get('/api/snapshot').json()['meta']['buildId']
    assert snapshot() == hashlib.sha1(index.read_bytes()).hexdigest()[:12]

    async def verify():
        subscriber = asyncio.Event()
        state.subscribers.add(subscriber)
        try:
            await state.poll_usb()
            assert not subscriber.is_set()

            index.write_bytes(b'<html>Rebuilt AirDesk</html>')
            await state.poll_usb()
            assert subscriber.is_set()
            assert state.build_id == hashlib.sha1(index.read_bytes()).hexdigest()[:12]

            subscriber.clear()
            await state.poll_usb()
            assert not subscriber.is_set()

            index.unlink()
            await state.poll_usb()
            assert subscriber.is_set() and state.build_id == ''
        finally:
            state.subscribers.discard(subscriber)

    client.portal.call(verify)
    assert snapshot() == ''


def test_backend_source_snapshot_detects_source_changes(tmp_path):
    from scripts.tray_airdesk import backend_source_snapshot

    def write(relative_path):
        path = tmp_path / relative_path
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text('# source', encoding='utf-8')
        return path

    source = write('backend/collectors/example.py')
    tray = write('scripts/tray_airdesk.py')
    for directory in ('tests', '__pycache__', '.venv', '.cache', 'tools'):
        write(f'backend/{directory}/ignored.py')
    write('backend/collectors/__pycache__/ignored.py')
    write('backend/ignored.txt')
    write('scripts/other.py')
    baseline = backend_source_snapshot(tmp_path)
    assert baseline == {
        'backend/collectors/example.py': source.stat().st_mtime_ns,
        'scripts/tray_airdesk.py': tray.stat().st_mtime_ns,
    }

    os.utime(source, ns=(source.stat().st_atime_ns, source.stat().st_mtime_ns + 2_000_000_000))
    assert backend_source_snapshot(tmp_path) == {**baseline, 'backend/collectors/example.py': source.stat().st_mtime_ns}
    assert source.stat().st_mtime_ns != baseline['backend/collectors/example.py']
    source.unlink()
    assert backend_source_snapshot(tmp_path) == {'scripts/tray_airdesk.py': tray.stat().st_mtime_ns}


@pytest.mark.parametrize('skip_restore', [False, True])
def test_airdesk_close_tablet_restore(monkeypatch, skip_restore):
    from unittest.mock import AsyncMock, Mock

    state = AirDesk(18721, LyricsProvider(None))
    assert state.skip_shutdown_restore is False
    state.skip_shutdown_restore = skip_restore
    state.usb.last_executable = Path('adb.exe')
    state.usb.last_serial = 'test-tablet'
    restore = AsyncMock()
    flush = Mock()
    close_media = AsyncMock()
    monkeypatch.setattr(state.tablet_power, 'restore', restore)
    monkeypatch.setattr(state.daily_stats, 'flush', flush)
    monkeypatch.setattr(state.media, 'close', close_media)

    asyncio.run(state.close())

    if skip_restore:
        restore.assert_not_awaited()
    else:
        restore.assert_awaited_once_with(state.usb.last_executable, state.usb.last_serial)
    flush.assert_called_once_with()
    close_media.assert_awaited_once_with()


def test_tray_helpers_icon_stdio_and_autostart(tmp_path, monkeypatch):
    import logging
    import sys
    from contextlib import nullcontext
    from unittest.mock import Mock

    from scripts import tray_airdesk as tray

    connected = tray.render_tray_icon(True, True)
    waiting = tray.render_tray_icon(False, False)
    for image in (connected, waiting):
        assert image.size == (64, 64) and image.mode == 'RGBA'
    assert connected.getpixel((51, 51)) == (95, 212, 161, 255)
    assert waiting.getpixel((51, 51)) == (245, 184, 98, 255)

    log_path = tmp_path / 'cache' / 'tray.log'
    log_path.parent.mkdir()
    log_path.write_bytes(b'x' * (1024**2 + 1))
    # Let basicConfig configure an isolated root rather than close pytest's handlers.
    root = logging.RootLogger(logging.WARNING)
    with monkeypatch.context() as patch:
        patch.setattr(logging, 'root', root)
        patch.setattr(sys, 'stdout', None)
        patch.setattr(sys, 'stderr', None)
        tray.configure_stdio(log_path)
        assert sys.stdout is sys.stderr and sys.stdout.line_buffering
        with sys.stdout as stream:
            print('托盘', file=stream)
            root.info('logging configured')
            text = log_path.read_text(encoding='utf-8')
            assert '托盘' in text and 'logging configured' in text
            assert len(text) < 1024
        for handler in root.handlers:
            handler.close()

    key = object()
    registry = {}

    def query(_key, name):
        if name not in registry:
            raise FileNotFoundError(name)
        return registry[name]

    def delete(_key, name):
        query(_key, name)
        del registry[name]

    winreg = SimpleNamespace(
        HKEY_CURRENT_USER=object(), REG_SZ=1, KEY_SET_VALUE=2,
        OpenKey=Mock(side_effect=lambda *args: nullcontext(key)),
        CreateKey=Mock(side_effect=lambda *args: nullcontext(key)),
        QueryValueEx=Mock(side_effect=query),
        SetValueEx=Mock(side_effect=lambda _, name, reserved, kind, value: registry.update({name: (value, kind)})),
        DeleteValue=Mock(side_effect=delete),
    )
    monkeypatch.setitem(sys.modules, 'winreg', winreg)
    reg_key = r'Software\AirDeskTests\Run'
    assert not tray.get_autostart_enabled(reg_key)
    command = '"C:\\Air Desk\\pythonw.exe" "C:\\Air Desk\\scripts\\tray_airdesk.py"'
    tray.set_autostart_enabled(True, command, reg_key)
    winreg.CreateKey.assert_called_once_with(winreg.HKEY_CURRENT_USER, reg_key)
    winreg.SetValueEx.assert_called_once_with(key, 'AirDesk', 0, winreg.REG_SZ, command)
    assert tray.get_autostart_enabled(reg_key)
    tray.set_autostart_enabled(False, reg_key=reg_key)
    assert not tray.get_autostart_enabled(reg_key)
    tray.set_autostart_enabled(False, reg_key=reg_key)  # Removing an absent value is harmless.
    tray.set_autostart_enabled(True, reg_key=reg_key)
    assert registry['AirDesk'][0] == f'"{Path(sys.executable).with_name("pythonw.exe")}" "{Path(tray.__file__).resolve()}"'


def test_poll_weather_publishes_only_changes(client, monkeypatch):
    state = client.app.state.airdesk
    weather = WeatherState(available=True, temp_c=21, label='晴', city='本地', updated_at=123)
    published = []

    async def collect():
        return weather

    monkeypatch.setattr(state.weather_collector, 'collect', collect)
    monkeypatch.setattr(state, 'publish', lambda: published.append(state.weather))
    client.portal.call(state.poll_weather)
    client.portal.call(state.poll_weather)
    assert published == [weather]
    assert client.get('/api/snapshot').json()['weather'] == weather.model_dump(by_alias=True)


@pytest.fixture
def default_weather_location(monkeypatch):
    monkeypatch.delenv('AIRDESK_WEATHER_COORDS', raising=False)
    monkeypatch.delenv('AIRDESK_WEATHER_CITY', raising=False)


def test_weather_resumes_at_cache_expiry_after_restart(tmp_path, monkeypatch):
    from backend import main
    from backend.collectors import weather_collector

    cache = tmp_path / 'weather.json'
    cache.write_text(WeatherState(available=True, temp_c=12, updated_at=1_000_000).model_dump_json())
    monkeypatch.setenv('AIRDESK_WEATHER_COORDS', '0,0')
    now = 2795.0  # The cached reading has five seconds left.
    requests = []
    delays = []

    def respond(request):
        requests.append(now)
        return httpx.Response(200, json={'current': {'temperature_2m': 18, 'weather_code': 0}})

    async def advance(seconds):
        nonlocal now
        delays.append(seconds)
        if len(delays) == 2:
            raise asyncio.CancelledError
        now += seconds

    async def run():
        async with httpx.AsyncClient(transport=httpx.MockTransport(respond)) as http:
            state = AirDesk(18720, LyricsProvider(http), http)
            state.weather_collector = WeatherCollector(http, cache)
            clock = SimpleNamespace(time=lambda: now, monotonic=lambda: now)
            monkeypatch.setattr(weather_collector, 'time', clock)
            monkeypatch.setattr(main, 'time', clock)
            monkeypatch.setattr(main, 'asyncio', SimpleNamespace(sleep=advance))
            with pytest.raises(asyncio.CancelledError):
                await main.periodic(state.poll_weather, weather_collector.TTL_SECONDS)
            assert state.weather.temp_c == 18

    asyncio.run(run())
    assert requests == [2800]
    assert delays == [5, 1800]


def test_weather_open_meteo_with_ip_location_and_disk_cache(tmp_path, default_weather_location):
    calls = []

    def respond(request):
        calls.append(request.url.host)
        if request.url.host == 'ip-api.com':
            assert request.url.scheme == 'http'
            assert request.url.params['fields'] == 'status,city,lat,lon'
            assert request.url.params['lang'] == 'zh-CN'
            return httpx.Response(200, json={'status': 'success', 'city': '北京', 'lat': 39.9, 'lon': 116.4})
        assert request.url.path == '/v1/forecast'
        assert dict(request.url.params) == {'latitude': '39.9', 'longitude': '116.4',
                                            'current': 'temperature_2m,weather_code', 'timezone': 'auto'}
        return httpx.Response(200, json={'current': {'temperature_2m': 20.8, 'weather_code': 2}})

    async def run():
        cache = tmp_path / 'cache' / 'weather.json'
        async with httpx.AsyncClient(transport=httpx.MockTransport(respond)) as http:
            result = await WeatherCollector(http, cache).collect()
            assert (result.available, result.temp_c, result.condition, result.label, result.city) == (
                True, 21, 'partly_cloudy', '多云', '北京')
            assert result.updated_at > 0
            assert WeatherState.model_validate_json(cache.read_bytes()) == result
            assert await WeatherCollector(http, cache).collect() == result
            assert list(cache.parent.iterdir()) == [cache]

    asyncio.run(run())
    assert calls == ['ip-api.com', 'api.open-meteo.com']


def test_weather_coordinates_override_city(tmp_path, monkeypatch):
    monkeypatch.setenv('AIRDESK_WEATHER_CITY', 'Beijing')
    monkeypatch.setenv('AIRDESK_WEATHER_COORDS', '31.2, 121.5')

    def respond(request):
        assert request.url.host == 'api.open-meteo.com'
        assert (request.url.params['latitude'], request.url.params['longitude']) == ('31.2', '121.5')
        return httpx.Response(200, json={'current': {'temperature_2m': 6, 'weather_code': 48}})

    async def run():
        async with httpx.AsyncClient(transport=httpx.MockTransport(respond)) as http:
            result = await WeatherCollector(http, tmp_path / 'weather.json').collect()
            assert (result.available, result.condition, result.label) == (True, 'fog', '雾')

    asyncio.run(run())


def test_weather_geocodes_city_and_falls_back_to_wttr(tmp_path, monkeypatch, default_weather_location):
    monkeypatch.setenv('AIRDESK_WEATHER_CITY', '上海')
    calls = []

    def respond(request):
        calls.append(request.url.host)
        if request.url.host == 'geocoding-api.open-meteo.com':
            assert dict(request.url.params) == {'name': '上海', 'count': '1', 'language': 'zh', 'format': 'json'}
            return httpx.Response(200, json={'results': [{'name': '上海', 'latitude': 31.2, 'longitude': 121.5}]})
        if request.url.host == 'api.open-meteo.com':
            return httpx.Response(503)
        assert request.url.path == '/上海'
        assert dict(request.url.params) == {'format': 'j1', 'lang': 'zh'}
        assert request.extensions['timeout']['read'] == 4
        return httpx.Response(200, json={'current_condition': [{'temp_C': '8', 'weatherCode': '296'}]})

    async def run():
        async with httpx.AsyncClient(transport=httpx.MockTransport(respond)) as http:
            result = await WeatherCollector(http, tmp_path / 'weather.json').collect()
            assert (result.available, result.temp_c, result.condition, result.label, result.city) == (
                True, 8, 'rain', '小雨', '上海')

    asyncio.run(run())
    assert calls == ['geocoding-api.open-meteo.com', 'api.open-meteo.com', 'wttr.in']


@pytest.mark.parametrize('cached', [None, 'invalid JSON', WeatherState(available=True, temp_c=21, updated_at=1).model_dump_json()])
def test_weather_offline_ignores_missing_invalid_or_expired_cache(tmp_path, default_weather_location, cached):
    cache = tmp_path / 'weather.json'
    if cached is not None:
        cache.write_text(cached, encoding='utf-8')
    calls = []

    def offline(request):
        calls.append(request.url.host)
        raise httpx.ConnectError('offline', request=request)

    async def run():
        async with httpx.AsyncClient(transport=httpx.MockTransport(offline)) as http:
            assert await WeatherCollector(http, cache).collect() == WeatherState(available=False)

    asyncio.run(run())
    assert calls == ['ip-api.com', 'wttr.in']
    assert (cache.read_text(encoding='utf-8') if cache.exists() else None) == cached


def test_cover_route_and_live_netease_snapshots(client, monkeypatch, tmp_path):
    state = client.app.state.airdesk
    media = state.media
    jpeg = b'\xff\xd8\xff' + b'j' * 100_000
    (tmp_path / '42.jpg').write_bytes(jpeg)
    monkeypatch.setattr(media, '_cover_cache_dir', tmp_path)
    monkeypatch.setattr(media_collector, 'load_liked_song_ids', lambda: set())
    monkeypatch.setattr(media_collector, 'upcoming_tracks', lambda *args, **kwargs: [])
    monkeypatch.setattr(state.lyrics, 'fetch', _no_lyrics)
    monkeypatch.setattr(media._netease, 'read', lambda: NetEaseReading(True, False, 2000, 60000, '42', 'Nightglow'))

    async def no_sessions():
        return []

    monkeypatch.setattr(media, '_sessions', no_sessions)

    async def collect():
        return await media._read_session()

    monkeypatch.setattr(media, 'collect', collect)
    client.portal.call(state.poll_media)
    snapshot = client.get('/api/snapshot')
    track = snapshot.json()['media']
    url = track['coverDataUrl']
    assert track['title'] == 'Nightglow' and url.startswith('/api/cover/ne-42-')
    assert 'base64' not in snapshot.text and len(snapshot.content) < 10_000
    with client.websocket_connect('/ws') as ws:
        live = ws.receive_text()
        assert json.loads(live)['media']['coverDataUrl'] == url
        assert 'base64' not in live and len(live) < 10_000
    image = client.get(url)
    assert image.content == jpeg and image.headers['content-type'] == 'image/jpeg'
    assert image.headers['cache-control'] == 'public, max-age=31536000, immutable'
    for path in ('missing.jpg', 'invalid.png', '..%2F42.jpg', '..%5C42.jpg', '%2F42.jpg'):
        assert client.get('/api/cover/' + path).status_code == 404


async def _no_lyrics(*args):
    return 'not_found', []


def test_ai_event_and_acknowledge(client):
    event = {'id': 'hook', 'provider': 'claude', 'status': 'waiting_user', 'summary': 'Confirm?', 'stepCurrent': 1}
    first = client.post('/api/ai-event', json=event).json()['task']
    assert first['needsAttention'] and first['stepCurrent'] == 1
    assert client.post('/api/control', json={'type': 'ai_acknowledge', 'taskId': 'hook'}).json()['ok']
    assert not client.get('/api/snapshot').json()['ai']['activeTask']['needsAttention']
    duplicate = client.post('/api/ai-event', json=event).json()['task']
    assert not duplicate['needsAttention'] and duplicate['alertSeq'] == first['alertSeq']
    event['status'] = 'completed'
    done = client.post('/api/ai-event', json=event).json()['task']
    assert done['needsAttention'] and done['alertSeq'] > first['alertSeq']
    delayed = {'type': 'ai_acknowledge', 'taskId': 'hook', 'alertSeq': first['alertSeq']}
    assert not client.post('/api/control', json=delayed).json()['ok']
    assert client.get('/api/snapshot').json()['ai']['activeTask']['needsAttention']
    assert client.post('/api/control', json={**delayed, 'alertSeq': done['alertSeq']}).json()['ok']
    assert not client.get('/api/snapshot').json()['ai']['activeTask']['needsAttention']


def test_new_question_in_same_task_reopens_attention_and_rejects_old_receipt(client):
    event = {'id': 'two-prompts', 'provider': 'custom', 'status': 'waiting_user'}
    def send(**fields):
        return client.post('/api/ai-event', json={**event, **fields}).json()['task']

    first = send(summary='Choose a display?')
    receipt = {'type': 'ai_acknowledge', 'taskId': event['id'], 'alertSeq': first['alertSeq']}
    assert client.post('/api/control', json=receipt).json()['ok']
    assert not send(stepCurrent=2)['needsAttention']
    assert send(summary='等待你的确认或输入')['summary'] == 'Choose a display?'
    assert not send(summary='Choose a display?')['needsAttention']
    second = send(summary='Switch to portrait?')
    assert second['needsAttention'] and second['alertSeq'] > first['alertSeq']
    assert not client.post('/api/control', json=receipt).json()['ok']
    assert client.get('/api/snapshot').json()['ai']['activeTask']['needsAttention']


def test_demo_reenter_rejects_acknowledgement_from_previous_scene(client):
    def show(preset):
        assert client.post('/api/control', json={'type': 'demo_mode', 'enabled': True, 'preset': preset}).json()['ok']
        return client.get('/api/snapshot').json()['ai']['activeTask']

    first = show('ai_waiting')
    show('idle')
    second = show('ai_waiting')
    assert second['id'] == first['id'] and second['alertSeq'] > first['alertSeq']
    receipt = {'type': 'ai_acknowledge', 'taskId': first['id'], 'alertSeq': first['alertSeq']}
    assert not client.post('/api/control', json=receipt).json()['ok']
    assert client.get('/api/snapshot').json()['ai']['activeTask']['needsAttention']
    assert client.post('/api/control', json={**receipt, 'alertSeq': second['alertSeq']}).json()['ok']


@pytest.mark.parametrize(('preset', 'status', 'has_music'), [
    ('idle', None, False), ('music', None, True), ('ai_working', 'working', True),
    ('ai_waiting', 'waiting_user', False), ('ai_done', 'completed', False),
])
def test_demo_presets(client, preset, status, has_music):
    assert client.post('/api/control', json={'type': 'demo_mode', 'enabled': True, 'preset': preset}).json()['ok']
    snapshot = client.get('/api/snapshot').json()
    assert snapshot['meta']['demoMode'] is True
    assert snapshot['meta']['demoPreset'] == preset
    weather = snapshot['weather']
    assert (weather['available'], weather['tempC'], weather['condition'], weather['label'], weather['city']) == (
        True, 21, 'clear', '晴', '本地')
    assert weather['updatedAt'] > 0
    active = snapshot['ai']['activeTask']
    assert (active and active['status']) == status
    if active:
        assert len(active['steps']) == active['stepTotal']
        assert sum(step['status'] == 'done' for step in active['steps']) == active['stepCurrent']
        for task in snapshot['ai']['tasks']:
            trail = task['recentTrail']
            assert 3 <= len(trail) <= 4 and task['eventSeq'] >= len(trail)
            assert all(task['startedAt'] <= item['timestamp'] <= task['updatedAt'] for item in trail)
            assert [item['timestamp'] for item in trail] == sorted(item['timestamp'] for item in trail)
            if task['status'] == 'completed':
                assert (task['phase'], task['actionVerb'], task['actionTarget']) == ('review', None, None)
            else:
                assert (task['phase'], task['actionVerb'], task['actionTarget']) == (
                    trail[-1]['phase'], trail[-1]['verb'], trail[-1]['target'])
    assert snapshot['media']['isAvailable'] == has_music
    if has_music:
        media = snapshot['media']
        assert media['coverDataUrl'].startswith('data:image/svg+xml;base64,')
        assert media['lyricsStatus'] == 'synced' and media['lyrics'][0]['timeMs'] > 0
        time.sleep(0.03)
        assert client.get('/api/snapshot').json()['media']['positionMs'] > media['positionMs']
    client.post('/api/control', json={'type': 'demo_mode', 'enabled': False})
    assert client.get('/api/snapshot').json()['meta']['demoMode'] is False


def test_websocket_ticks_and_pushes_commands_and_events(client):
    with client.websocket_connect('/ws') as ws:
        first = ws.receive_json()
        assert not first['meta']['demoMode']
        assert ws.receive_json()['meta']['serverTimeMs'] - first['meta']['serverTimeMs'] >= 900
        ws.send_json({'type': 'demo_mode', 'enabled': True, 'preset': 'ai_waiting'})
        assert ws.receive_json()['ai']['activeTask']['status'] == 'waiting_user'
        ws.send_json({'type': 'ai_acknowledge', 'taskId': 'demo:claude'})
        assert not ws.receive_json()['ai']['activeTask']['needsAttention']
        ws.send_json({'type': 'demo_mode', 'enabled': False})
        assert not ws.receive_json()['meta']['demoMode']
        client.post('/api/ai-event', json={'provider': 'claude', 'id': 'ws-test', 'status': 'completed'})
        assert ws.receive_json()['ai']['activeTask']['id'] == 'ws-test'


def test_websocket_command_receipt_is_correlated_and_legacy_clients_still_work(client):
    with client.websocket_connect('/ws') as ws:
        ws.receive_json()
        ws.send_json({'type': 'demo_mode', 'enabled': True, 'preset': 'idle', 'commandId': 'cmd-test-1'})
        receipt = None
        for _ in range(4):
            frame = ws.receive_json()
            if frame.get('kind') == 'command_receipt':
                receipt = frame
                break
        assert receipt == {
            'kind': 'command_receipt',
            'commandId': 'cmd-test-1',
            'ok': True,
            'status': 'applied',
        }

        # A client that does not opt in with commandId continues to receive
        # the normal snapshot stream without an extra protocol frame.
        ws.send_json({'type': 'demo_mode', 'enabled': False})
        for _ in range(4):
            if ws.receive_json()['meta']['demoMode'] is False:
                break
        else:
            raise AssertionError('demo mode did not clear')


def test_compact_websocket_reconnect_and_clear_lyrics(client):
    client.post('/api/control', json={'type': 'demo_mode', 'enabled': True, 'preset': 'music'})
    with client.websocket_connect('/ws?compact=1') as ws:
        first = ws.receive_json()
        assert first['media']['lyrics'] and first['media']['audioOutputs']
        assert first['meta']['demoPreset'] == 'music'
        heartbeat = ws.receive_json()['delta']
        assert 'lyrics' not in heartbeat['media'] and 'audioOutputs' not in heartbeat['media']
        assert heartbeat['media']['positionMs'] > first['media']['positionMs']
        assert 'daily' not in heartbeat and 'weather' not in heartbeat
        ws.send_json({'type': 'media_next'})
        change = ws.receive_json()['delta']['media']
        assert change['lyrics'] == [] and change['lyricsStatus'] == 'none'
        assert change['coverDataUrl'] is None
        assert change['title'] != first['media']['title']

    with client.websocket_connect('/ws?compact=1') as ws:
        fresh = ws.receive_json()
        assert fresh['media']['lyrics'] == [] and fresh['media']['audioOutputs']
        assert fresh['meta']['demoPreset'] == 'music' and fresh['media']['coverDataUrl'] is None
        assert fresh['media']['title'] == change['title']
        ws.send_json({'type': 'media_prev'})
        assert ws.receive_json()['delta']['media']['lyrics'] == first['media']['lyrics']
        ws.send_json({'type': 'demo_mode', 'enabled': False})
        cleared = ws.receive_json()['delta']
        assert cleared['media']['coverDataUrl'] is None and cleared['media']['lyrics'] == []
        assert cleared['meta']['demoMode'] is False
        assert cleared['meta']['demoPreset'] is None
    assert 'lyrics' in client.get('/api/snapshot').json()['media']


def test_antigravity_checklist_survives_tool_calls_and_completion():
    monitor = AiMonitor()
    now_ms = int(time.time() * 1000)

    def ingest(row, delta=0):
        for event in parse_antigravity_event(row):
            monitor._apply('test', 'antigravity', now=now_ms + delta, **event)
        return monitor.snapshot().active_task

    assert ingest({'type': 'GENERIC', 'status': 'RUNNING'}).summary == '处理任务中'

    # Long conversational paragraph must NOT be chopped into awkward first few words.
    chatter = {'type': 'USER_INPUT', 'source': 'USER_EXPLICIT',
               'content': '然后那个明明是还在运行的ai任务他却显示已完成，现在整个任务输出才是已完成其中阶段性的不用显示已完成'}
    task = ingest(chatter, 10)
    assert task.status == 'thinking' and task.summary == '分析需求中'

    # Clean short imperative prompt becomes a clean topic without polite fillers.
    short_input = {'type': 'USER_INPUT', 'source': 'USER_EXPLICIT', 'content': '帮我升级后端测试'}
    task = ingest(short_input, 20)
    assert task.status == 'thinking' and task.summary == '升级后端测试'

    steps = [{'title': title, 'status': status} for title, status in zip(
        ['Plan', 'Implement', 'Verify', 'Optional migration', 'Old test'],
        ['COMPLETED', 'in-progress', 'TODO', 'SKIPPED', 'error'])]
    plan = {'type': 'PLANNER_RESPONSE', 'status': 'DONE',
            'tool_calls': [{'name': 'update_steps', 'args': {'steps': steps}}]}
    task = ingest(plan, 30)
    assert task.status == 'working'
    assert [step.status for step in task.steps] == ['done', 'in_progress', 'pending', 'skipped', 'failed']
    assert (task.summary, task.step_current, task.step_total, task.progress) == ('Implement', 1, 5, 0.2)

    # Tool-calling PLANNER_RESPONSE DONE must NEVER prematurely flip to completed.
    for idx, tool in enumerate(('read_file', 'edit_file', 'write_file', 'run_command', 'search_web',
                                'call_mcp_tool', 'webview_browser', 'manage_task'), start=1):
        tick = ingest({'type': 'PLANNER_RESPONSE', 'status': 'DONE', 'tool_calls': [{'name': tool}]}, 30 + idx)
        assert tick.status == 'working' and (tick.summary, tick.steps) == (task.summary, task.steps)

    # Intermediate assistant turn without tool_calls while steps are unfinished must stay working.
    mid_reply = ingest({'type': 'PLANNER_RESPONSE', 'status': 'DONE', 'content': '正在处理中，请稍候'}, 50)
    assert mid_reply.status == 'working' and mid_reply.summary == 'Implement'

    # System wakeup USER_INPUT must NOT reset steps or clobber summary.
    wakeup = ingest({'type': 'USER_INPUT', 'source': 'SYSTEM', 'content': '<SYSTEM_MESSAGE>subagent done</SYSTEM_MESSAGE>'}, 60)
    assert wakeup.status == 'working' and wakeup.steps == task.steps and wakeup.summary == 'Implement'

    # Marking all steps done inside a tool-calling turn keeps working until final text reply finishes.
    for step in steps:
        step['status'] = 'done'
    all_done_tool = ingest(plan, 70)
    assert all_done_tool.status == 'working' and all_done_tool.summary == '整理输出结果' and all_done_tool.progress == 1

    # Final text-only PLANNER_RESPONSE DONE flips to completed with clean topic (not chopped reply prose).
    completed = ingest({'type': 'PLANNER_RESPONSE', 'status': 'DONE', 'content': '## ✅ **All done** 详细改动说明如下...'}, 80)
    assert completed.status == 'completed' and completed.steps == all_done_tool.steps
    assert completed.summary == '升级后端测试'

    # New explicit user input clears old steps and resets started_at.
    restarted = ingest(short_input, 500)
    assert not restarted.steps and restarted.step_total is None and restarted.progress is None
    assert restarted.started_at == now_ms + 500


def test_ai_activity_extraction_trail_and_event_seq():
    monitor = AiMonitor()
    now = int(time.time() * 1000)

    def ingest(row):
        nonlocal now
        now += 1000
        [event] = parse_antigravity_event(row)
        return monitor._apply('activity-test', 'antigravity', now=now, **event)

    def tools(*calls):
        return ingest({'type': 'PLANNER_RESPONSE', 'status': 'DONE', 'tool_calls': [
            {'name': name, 'args': args} for name, args in calls
        ]})

    user_input = {'type': 'USER_INPUT', 'source': 'USER_EXPLICIT', 'content': '巡检活动轨迹'}
    start = ingest(user_input)
    assert (start.event_seq, start.phase, start.action_verb, start.action_target, start.recent_trail) == (
        1, 'understand', None, None, [])

    read = ('read_file', {'AbsolutePath': r'"C:\workspace\backend\ai_monitor.py"'})
    cases = [
        (read, ('understand', '查看', 'ai_monitor.py')),
        (('edit_file', {'TargetFile': './frontend/src/components/DynamicIsland.tsx'}),
         ('code', '编辑', 'DynamicIsland.tsx')),
        (('run_command', {'CommandLine': 'python -m pytest backend/tests'}), ('verify', '测试', '后端全量')),
        (('call_mcp_tool', {'ToolName': 'external_worker_run', 'Arguments': '{"target":"Claude Opus"}'}),
         ('code', '协同', 'Opus 精雕')),
    ]
    for seq, (call, expected) in enumerate(cases, start=2):
        task = tools(call)
        assert (task.phase, task.action_verb, task.action_target) == expected
        item = task.recent_trail[-1]
        assert (item.phase, item.verb, item.target, item.timestamp) == (*expected, now)
        assert task.event_seq == seq and len(task.recent_trail) == seq - 1
        assert task.summary == start.summary

    duplicate = tools(cases[-1][0])
    assert duplicate.event_seq == 6 and len(duplicate.recent_trail) == 4
    assert duplicate.recent_trail[:-1] == task.recent_trail[:-1]
    assert duplicate.recent_trail[-1].timestamp > task.recent_trail[-1].timestamp

    # A transcript row can carry multiple tools: keep their order but count one event.
    batched = tools(read, ('Bash', {'command': 'pnpm build'}), ('send_message', {'Message': '请检查 viewport'}))
    assert batched.event_seq == 7
    assert [(item.phase, item.verb, item.target) for item in batched.recent_trail] == [
        ('verify', '测试', '后端全量'), ('code', '协同', 'Opus 精雕'), ('understand', '查看', 'ai_monitor.py'),
        ('verify', '构建', '前端产物'), ('review', '验收', '双视口截图'),
    ]
    assert (batched.phase, batched.action_verb, batched.action_target) == ('review', '验收', '双视口截图')

    done = ingest({'type': 'PLANNER_RESPONSE', 'status': 'DONE'})
    assert (done.event_seq, done.status, done.phase, done.action_verb, done.action_target) == (
        8, 'completed', 'review', None, None)
    assert done.recent_trail == batched.recent_trail
    assert monitor.acknowledge(done.id)
    assert monitor.snapshot().active_task.event_seq == 8

    reset = ingest(user_input)
    assert (reset.event_seq, reset.phase, reset.action_verb, reset.action_target, reset.recent_trail) == (
        1, 'understand', None, None, [])
    assert reset.started_at == now


def test_ai_activity_phase_tracks_checklist_and_focus_without_adding_trail_items():
    monitor = AiMonitor()
    now = int(time.time() * 1000)
    rows = [
        ('update_steps', {'steps': [{'title': 'Implement', 'status': 'in_progress'}]}, 'code'),
        ('update_focus', {'focus': '运行构建'}, 'verify'),
        ('update_focus', {'focus': '处理下一步'}, 'verify'),
        ('update_steps', {'steps': [{'title': 'Implement', 'status': 'done'}]}, 'review'),
    ]
    for seq, (name, args, phase) in enumerate(rows, start=1):
        [event] = parse_antigravity_event({'tool_calls': [{'name': name, 'args': args}]})
        task = monitor._apply('checklist', 'antigravity', now=now + seq, **event)
        assert (task.event_seq, task.phase, task.recent_trail) == (seq, phase, [])


def test_ai_async_wait_and_completed_auto_hide(monkeypatch):
    monitor = AiMonitor()
    clock = [1_000_000]
    monkeypatch.setattr('backend.collectors.ai_monitor.time.time', lambda: clock[0] / 1000)

    for event in parse_antigravity_event({'type': 'USER_INPUT', 'source': 'USER_EXPLICIT', 'content': '巡检音频模块'}):
        monitor._apply('t1', 'antigravity', now=clock[0], **event)
    clock[0] += 1000
    for event in parse_antigravity_event({'type': 'PLANNER_RESPONSE', 'status': 'DONE',
                                          'tool_calls': [{'name': 'invoke_subagent', 'args': {'Role': 'Auditor'}}]}):
        monitor._apply('t1', 'antigravity', now=clock[0], **event)
    clock[0] += 1000
    # Waiting turn after launching subagent stays working.
    for event in parse_antigravity_event({'type': 'PLANNER_RESPONSE', 'status': 'DONE', 'content': '已派出审计子代理'}):
        monitor._apply('t1', 'antigravity', now=clock[0], **event)
    assert monitor.snapshot().active_task.status == 'working'

    # System wakeup clears async wait; final response completes cleanly.
    clock[0] += 1000
    for event in parse_antigravity_event({'type': 'USER_INPUT', 'source': 'SYSTEM', 'content': 'done'}):
        monitor._apply('t1', 'antigravity', now=clock[0], **event)
    clock[0] += 1000
    for event in parse_antigravity_event({'type': 'PLANNER_RESPONSE', 'status': 'DONE', 'content': '审计完毕，结果如下...'}):
        monitor._apply('t1', 'antigravity', now=clock[0], **event)
    done = monitor.snapshot().active_task
    assert done.status == 'completed' and done.summary == '巡检音频模块' and done.needs_attention

    # After 3 minutes, completed task auto-hides even if user never manually acknowledged it.
    clock[0] += COMPLETED_DISPLAY_MS + 1000
    assert monitor.snapshot().active_task is None and monitor.snapshot().tasks == []


def test_codex_does_not_chop_reply_prose():
    monitor = AiMonitor()
    now_ms = int(time.time() * 1000)
    for row in (
        {'type': 'event_msg', 'payload': {'type': 'task_started'}},
        {'type': 'event_msg', 'payload': {'type': 'user_message', 'message': '帮我修复热键发送'}},
        {'type': 'event_msg', 'payload': {'type': 'task_complete',
                                          'last_agent_message': '我已经全面排查了 SendInput 并且在三个文件里做了如下改动...'}},
    ):
        for event in parse_codex_event(row):
            monitor._apply('codex:1', 'codex', now=now_ms, **event)
            now_ms += 10
    task = monitor.snapshot().active_task
    assert task.status == 'completed' and task.summary == '修复热键发送'


def test_load_liked_song_ids_selects_largest_owned_playlist_and_invalidates_cache(tmp_path):
    path = tmp_path / 'test # webdb.dat'
    assert load_liked_song_ids(path) == set()
    with closing(sqlite3.connect(path)) as db:
        db.execute('CREATE TABLE web_playlist (pid INTEGER, playlist TEXT)')
        db.execute('CREATE TABLE playlistTrackIds (id INTEGER, jsonStr TEXT)')
        for playlist_id, special, subscribed, songs in (
            (1, 5, False, [11]), (2, 5, False, [22, '33']),
            (3, 5, True, [44, 55, 66]), (4, 0, False, [77, 88, 99]),
        ):
            db.execute('INSERT INTO web_playlist VALUES (?, ?)',
                       (playlist_id, json.dumps({'specialType': special, 'subscribed': subscribed})))
            db.execute('INSERT INTO playlistTrackIds VALUES (?, ?)',
                       (playlist_id, json.dumps({'trackIds': [{'id': song} for song in songs]})))
        db.commit()
        assert load_liked_song_ids(path) == {'22', '33'}
        load_liked_song_ids(path).clear()
        assert load_liked_song_ids(path) == {'22', '33'}
        db.execute('BEGIN EXCLUSIVE')
        db.execute('UPDATE playlistTrackIds SET jsonStr = ? WHERE id = 2',
                   (json.dumps({'trackIds': [{'id': 22}, {'id': 34}]}),))
        assert load_liked_song_ids(path) == {'22', '33'}
        db.commit()
        assert load_liked_song_ids(path) == {'22', '34'}
    path.unlink()  # The read-only connection must not retain a file handle on Windows.
    assert load_liked_song_ids(path) == set()


def test_netease_upcoming_tracks(tmp_path):
    cover = 'https://p1.music.126.net/cover.jpg'
    items = [{'id': 41}, {'id': '42', 'track': {'name': 'Next', 'artists': [{'name': 'Band'}],
                                                'duration': 123456, 'album': {'name': 'Album', 'picUrl': cover}}},
             {'id': 43, 'track': {'album': {'cover': cover + '?other'}}}, {'id': 44}]
    (tmp_path / 'playingList').write_text(json.dumps({'list': items}), encoding='utf-8')
    assert upcoming_tracks('41', webdata_dir=tmp_path) == [('42', cover), ('43', cover + '?other')]
    assert upcoming_tracks('41', 1, tmp_path) == [('42', cover)]
    assert upcoming_track_metas('41', 1, tmp_path) == [('42', 'Next', 'Band', 'Album', 123456, cover)]
    assert upcoming_tracks('43', webdata_dir=tmp_path) == [('44', '')]
    assert upcoming_tracks('44', webdata_dir=tmp_path) == upcoming_tracks('unknown', webdata_dir=tmp_path) == []


def test_queue_read_shared_until_playlist_changes(tmp_path, monkeypatch):
    path = tmp_path / 'playingList'
    path.write_text('{"list":[{"id":41},{"id":42}]}', encoding='utf-8')
    reads = []
    read_text = Path.read_text

    def count_read(self, *args, **kwargs):
        reads.append(self)
        return read_text(self, *args, **kwargs)

    monkeypatch.setattr(Path, 'read_text', count_read)
    assert upcoming_tracks('41', webdata_dir=tmp_path) == [('42', '')]
    assert upcoming_track_metas('41', webdata_dir=tmp_path)[0][0] == '42'
    assert reads == [path]
    path.write_text('{"list":[{"id":41},{"id":1234}]}', encoding='utf-8')
    assert upcoming_tracks('41', webdata_dir=tmp_path) == [('1234', '')]
    assert reads == [path, path]


def _fake_smtc_session(source, playing=True, title='Track'):
    from winrt.windows.media.control import GlobalSystemMediaTransportControlsSessionPlaybackStatus as Playback

    async def properties():
        return SimpleNamespace(title=title, artist='', album_title='', thumbnail='SMTC thumbnail')

    return SimpleNamespace(
        source_app_user_model_id=source, try_get_media_properties_async=properties,
        get_playback_info=lambda: SimpleNamespace(playback_status=Playback.PLAYING if playing else Playback.PAUSED),
        get_timeline_properties=lambda: SimpleNamespace(start_time=timedelta(), end_time=timedelta(seconds=60),
                                                        position=timedelta(seconds=2),
                                                        last_updated_time=datetime.now(timezone.utc)),
    )


def test_preferred_source_lock_persistence_and_probe_fallback(monkeypatch, tmp_path):
    async def run():
        settings = tmp_path / 'settings.json'
        settings.write_text('{"unrelated": true}', encoding='utf-8')
        collector = MediaCollector(tmp_path / 'covers', settings)
        assert await collector.set_preferred_source(' CLOUDMUSIC.exe ')
        assert json.loads(settings.read_text(encoding='utf-8')) == {'unrelated': True, 'preferred_source': 'CLOUDMUSIC.exe'}
        await collector.close()
        collector = MediaCollector(tmp_path / 'covers', settings)
        edge = _fake_smtc_session('msedge.exe')
        music = _fake_smtc_session('CloudMusic.exe', playing=False)
        collector._manager = SimpleNamespace(get_current_session=lambda: edge, get_sessions=lambda: [edge, music])
        monkeypatch.setattr(collector._netease, 'read', lambda: None)

        async def thumbnail(*args):
            return None

        monkeypatch.setattr(collector, '_read_thumbnail', thumbnail)
        media = await collector._read_session()
        assert (media.source_app, media.preferred_source) == ('CloudMusic.exe', 'CLOUDMUSIC.exe')
        assert media.available_sources == ['msedge.exe', 'CloudMusic.exe']
        collector._manager.get_sessions = lambda: [edge]
        media = await collector._read_session()
        assert not media.is_available and media.available_sources == ['msedge.exe']
        monkeypatch.setattr(collector._netease, 'read', lambda: NetEaseReading(True, False, 3000, 60000, '', 'Local song'))
        media = await collector._read_session()
        assert (media.source_app, media.title) == ('cloudmusic.exe', 'Local song')
        assert media.available_sources == ['msedge.exe', 'cloudmusic.exe']
        assert await collector.set_preferred_source('auto')
        assert (await collector._read_session()).source_app == 'msedge.exe'
        await collector.close()

    asyncio.run(run())


def test_netease_session_does_not_wait_for_hd_and_prefetches(monkeypatch, tmp_path):
    cover = 'https://p1.music.126.net/42.jpg?param=100y100'
    jpeg = b'\xff\xd8\xff\xd9'
    calls, updates, hotkey_calls = [], [], []
    monkeypatch.setattr(media_collector, 'upcoming_tracks', lambda song_id, limit: [
        ('43', cover.replace('42.jpg', '43.jpg')), ('44', cover.replace('42.jpg', '44.jpg'))])
    monkeypatch.setattr(media_collector, 'load_liked_song_ids', lambda: {'42'})
    status = 'hotkey_not_registered'
    monkeypatch.setattr(media_collector, 'trigger_netease_like_hotkey', lambda: hotkey_calls.append(True) or status)
    (tmp_path / '44.jpg').write_bytes(jpeg)

    async def run():
        nonlocal status
        release = asyncio.Event()

        async def response(request):
            calls.append(request.url.path)
            assert request.url.params['param'] == '800y800'
            await release.wait()
            return httpx.Response(200, content=jpeg)

        async with httpx.AsyncClient(transport=httpx.MockTransport(response)) as http:
            collector = MediaCollector(tmp_path, tmp_path / 'settings.json', client=http,
                                       on_update=lambda: updates.append(collector.current_cover_url()))
            music = _fake_smtc_session('cloudmusic.exe')
            collector._manager = SimpleNamespace(get_current_session=lambda: music, get_sessions=lambda: [music])
            monkeypatch.setattr(collector._netease, 'read', lambda: NetEaseReading(True, False, 0, 60000, '42', cover_url=cover))
            try:
                media = await asyncio.wait_for(collector.collect(), timeout=1)
                assert media.cover_data_url is None and not collector._thumbnail_job
                assert media.can_like and media.is_liked
                assert await collector.toggle_like() == (False, 'hotkey_not_registered')
                assert not collector._like_overrides
                status = 'sent'
                before = time.monotonic()
                assert await collector.toggle_like() == (True, 'sent')
                liked, expiry = collector._like_overrides['42']
                assert not liked and before + 8 <= expiry <= time.monotonic() + 8
                await collector._prefetch_job
                jobs = [collector._hd_cover_jobs[key] for key in ('42', '43')]
                release.set()
                await asyncio.gather(*jobs)
                assert (tmp_path / '43.jpg').read_bytes() == jpeg
                media = await collector.collect()
                assert media.cover_data_url.startswith('/api/cover/ne-42-')
                assert media.cover_data_url in updates
                assert media.can_like and not media.is_liked
                collector._like_overrides['42'] = (False, 0)
                assert (await collector.collect()).is_liked
            finally:
                await collector.close()

    asyncio.run(run())
    assert sorted(calls) == ['/42.jpg', '/43.jpg'] and hotkey_calls == [True, True]


def test_media_commands_live_and_demo(client, monkeypatch):
    state = client.app.state.airdesk
    like_calls = []

    async def toggle():
        like_calls.append(True)
        return True, 'sent'

    monkeypatch.setattr(state.media, 'toggle_like', toggle)

    def control(action, **kwargs):
        return client.post('/api/control', json={'type': action, **kwargs})

    for kwargs in ({}, {'source': ' '}, {'source': 123}):
        assert control('media_set_source', **kwargs).status_code == 422
    assert control('media_set_source', source='cloudmusic.exe').json() == {'ok': True, 'status': 'applied'}
    assert client.get('/api/snapshot').json()['media']['preferredSource'] == 'cloudmusic.exe'
    assert control('media_like_toggle').json() == {'ok': True, 'status': 'sent'}
    assert like_calls == [True]
    assert control('demo_mode', enabled=True, preset='music').json()['ok']
    media = client.get('/api/snapshot').json()['media']
    assert media['availableSources'] == ['cloudmusic.exe', 'msedge.exe'] and media['canLike'] and not media['isLiked']
    assert control('media_like_toggle').json()['ok']
    assert client.get('/api/snapshot').json()['media']['isLiked']
    assert control('media_set_source', source='msedge.exe').json()['ok']
    media = client.get('/api/snapshot').json()['media']
    assert media['preferredSource'] == media['sourceApp'] == 'msedge.exe' and not media['canLike']
    assert not control('media_like_toggle').json()['ok']
    assert like_calls == [True] and state.media.preferred_source == 'cloudmusic.exe'


@pytest.mark.parametrize(('text', 'expected'), [
    ('> ### ✅ **已验证后端更新**：\x60pytest\x60 全部通过，更多实施细节请参阅完整清单。', '已验证后端更新'),
    ('- 🚀 **Deploy** \x60backend\x60\nMore details', 'Deploy backend'),
    ('**V1.2**：更新已完成，以下是详细说明以及完整的回归测试和结果记录。', 'V1.2'),
])
def test_concise_summary(text, expected):
    assert _concise_summary(text) == expected
    assert _concise_summary('abcdefghij', max_len=5) == 'abcd…'
    assert _extract_clean_topic('帮我优化歌词同步') == '优化歌词同步'
    assert _extract_clean_topic('<USER_REQUEST>\n帮我优化歌词同步\n</USER_REQUEST>\n<ADDITIONAL_METADATA>time</ADDITIONAL_METADATA>') == '优化歌词同步'
    assert _extract_clean_topic('<USER_REQUEST>\n然后那个明明是还在运行的ai任务他却显示已完成，现在整个任务输出才是已完成\n</USER_REQUEST>') is None
    assert _extract_clean_topic('可以了继续吧') is None
    assert _extract_clean_topic('然后那个明明是还在运行的ai任务他却显示已完成，现在整个任务输出才是已完成') is None
    [event] = parse_antigravity_event({'type': 'PLANNER_RESPONSE', 'status': 'DONE', 'content': text})
    assert event == {'status': 'completed', 'planner_done': True}


@pytest.mark.parametrize(('registered', 'short_write', 'expected'), [
    (True, None, 'hotkey_not_registered'), (False, None, 'sent'),
    (False, 'down', 'failed'), (False, 'up', 'failed'),
])
def test_netease_like_hotkey_checks_registration_and_sends_scan_codes(monkeypatch, registered, short_write, expected):
    calls = []
    scans = {0x11: 0x1D, 0x12: 0x38, 0x4C: 0x26}

    def send(count, events, size):
        keys = [(entry.data.keyboard.vk, entry.data.keyboard.scan, entry.data.keyboard.flags) for entry in events]
        calls.append(('send', keys))
        assert size == ctypes.sizeof(events[0])
        if len(calls) == 2 and short_write == 'down' or len(calls) == 4 and short_write == 'up':
            return count - 1
        return count

    user32 = SimpleNamespace(
        RegisterHotKey=lambda *args: calls.append(('register', args)) or registered,
        UnregisterHotKey=lambda *args: calls.append(('unregister', args)),
        MapVirtualKeyW=lambda vk, mode: scans[vk] if mode == 0 else 0,
        SendInput=send,
    )
    monkeypatch.setattr(netease_probe, 'sys', SimpleNamespace(platform='win32'))
    monkeypatch.setattr(netease_probe, 'time', SimpleNamespace(sleep=lambda delay: calls.append(('wait', delay))))
    monkeypatch.setattr(ctypes, 'windll', SimpleNamespace(user32=user32), raising=False)
    monkeypatch.setenv('AIRDESK_LIKE_HOTKEY', 'Ctrl+Alt+L')
    assert netease_probe.trigger_netease_like_hotkey() == expected
    assert calls[0] == ('register', (None, 0xA1D, 0x4003, 0x4C))
    if registered:
        assert calls[1:] == [('unregister', (None, 0xA1D))]
    else:
        down = list(scans.items())
        assert calls[1] == ('send', [(vk, scan, 0) for vk, scan in down])
        assert calls[2] == ('wait', 0.03)
        held = down[:-1] if short_write == 'down' else down
        assert calls[3] == ('send', [(vk, scan, 0x0002) for vk, scan in reversed(held)])
        assert calls[4:] == ([('send', [(down[0][0], down[0][1], 0x0002)])] if short_write == 'up' else [])


def test_netease_like_hotkey_validates_input(monkeypatch):
    monkeypatch.setattr(netease_probe, 'sys', SimpleNamespace(platform='linux'))
    assert netease_probe.trigger_netease_like_hotkey() == 'unsupported'
    monkeypatch.setattr(netease_probe, 'sys', SimpleNamespace(platform='win32'))
    for chord in ('Ctrl+Bogus', 'Ctrl+Control+L', 'A+B', 'Ctrl+Alt', ''):
        monkeypatch.setenv('AIRDESK_LIKE_HOTKEY', chord)
        assert netease_probe.trigger_netease_like_hotkey() == 'invalid_hotkey'


def test_smtc_and_audio_use_independent_workers(monkeypatch, tmp_path):
    async def run():
        collector = MediaCollector(tmp_path)
        loop = asyncio.get_running_loop()
        smtc_started, audio_started = asyncio.Event(), asyncio.Event()
        release_smtc, release_audio = threading.Event(), threading.Event()
        smtc_calls = []
        music = _fake_smtc_session('cloudmusic.exe')

        def sessions():
            smtc_calls.append((threading.current_thread().name, asyncio.get_running_loop()))
            loop.call_soon_threadsafe(smtc_started.set)
            assert release_smtc.wait(3)
            return [music]

        def endpoint(operation, value):
            assert threading.current_thread().name.startswith('audio') and operation == 'read'
            loop.call_soon_threadsafe(audio_started.set)
            assert release_audio.wait(3)
            return 22, True

        collector._manager = SimpleNamespace(get_current_session=lambda: music, get_sessions=sessions)
        monkeypatch.setattr(collector, '_endpoint', endpoint)
        monkeypatch.setattr(collector, '_read_thumbnail', _no_thumbnail)
        monkeypatch.setattr(collector._netease, 'read', lambda: None)
        monkeypatch.setattr(media_collector, 'SMTC_TIMEOUT', 0.25)
        try:
            audio = asyncio.create_task(collector.poll_audio())
            read = asyncio.create_task(collector.collect())
            await asyncio.wait_for(asyncio.gather(audio_started.wait(), smtc_started.wait()), timeout=2)
            assert not read.done() and not audio.done()
            first = await read  # The synchronous getter is still blocked, but the main loop times out.
            assert not first.is_available and (first.volume, first.is_muted) == (60, False)
            release_smtc.set()
            second = await collector.collect()
            assert second.title == 'Track' and not audio.done()
            release_audio.set()
            assert await audio == (22, True)
            third = await collector.collect()
            assert (third.volume, third.is_muted) == (22, True)
            assert len(smtc_calls) == 2 and smtc_calls[0] == smtc_calls[1]
            assert smtc_calls[0][0].startswith('smtc') and smtc_calls[0][1] is not loop
        finally:
            release_smtc.set()
            release_audio.set()
            await collector.close()
        assert smtc_calls[0][1].is_closed()

    asyncio.run(run())


async def _no_thumbnail(*args):
    return None


def test_netease_probe_keeps_handle_through_buffering(monkeypatch):
    probe = NetEaseProbe()
    probe._pid, probe._handle = 1, 7
    probe._player_ptr, probe._schedule_ptr = 0x100, 0x200
    monkeypatch.setattr(netease_probe, 'sys', SimpleNamespace(platform='win32'))
    monkeypatch.setattr(netease_probe.psutil, 'pid_exists', lambda pid: pid == 1)
    monkeypatch.setattr(netease_probe, 'lookup_local_metadata', lambda song_id: ('Track', '', '', 0, ''))
    closed = []
    monkeypatch.setattr(netease_probe, '_k32', SimpleNamespace(CloseHandle=closed.append), raising=False)
    monkeypatch.setattr(probe, '_attach', lambda: pytest.fail('must not rescan while buffering'))
    memory = {
        0x200: struct.pack('<d', 2), 0x160: struct.pack('<i', 1), 0x1A8: struct.pack('<d', 60),
        0x150: struct.pack('<Q', 0x300), 0x310: struct.pack('<16sQQ', b'42', 2, 15),
    }
    monkeypatch.setattr(probe, '_read_bytes', lambda handle, address, size: memory.get(address))
    assert probe.read().is_playing
    for status in (0, 3, 4):
        memory[0x160] = struct.pack('<i', status)
        reading = probe.read()
        assert reading.is_buffering and not reading.is_playing and not reading.is_paused
        assert (reading.position_ms, reading.duration_ms, reading.song_id) == (2000, 60000, '42')
        assert probe._handle == 7 and not closed
    memory[0x160] = struct.pack('<i', 1)
    memory[0x310] = struct.pack('<16sQQ', b'43', 2, 15)
    assert probe.read().song_id == '43'
    memory.pop(0x200)
    probe._last_scan_at = time.monotonic()
    assert probe.read() is None and probe._handle is None and closed == [7]


def test_netease_probe_attach_rejects_idle_and_missing_id(monkeypatch):
    probe = NetEaseProbe()
    monkeypatch.setattr(netease_probe, 'sys', SimpleNamespace(platform='win32'))
    monkeypatch.setattr(netease_probe.psutil, 'process_iter', lambda _: [
        SimpleNamespace(info={'pid': pid, 'name': 'cloudmusic.exe'}) for pid in (1, 2, 3)])
    closed = []
    monkeypatch.setattr(netease_probe, '_k32', SimpleNamespace(
        OpenProcess=lambda _flags, _inherit, pid: pid, CloseHandle=closed.append), raising=False)

    def modules(_handle, mods, _size, needed, _flags):
        mods[0] = 1
        needed._obj.value = ctypes.sizeof(netease_probe.wintypes.HMODULE)
        return True

    def module_name(_handle, _module, name, _size):
        name.value = 'cloudmusic.dll'

    def module_info(_handle, _module, info, _size):
        info._obj.lpBaseOfDll, info._obj.SizeOfImage = 0x1000, 64
        return True

    monkeypatch.setattr(netease_probe, '_psapi', SimpleNamespace(
        EnumProcessModulesEx=modules, GetModuleBaseNameW=module_name, GetModuleInformation=module_info),
        raising=False)
    monkeypatch.setattr(netease_probe, 'find_pattern', lambda data, pattern: [0])
    monkeypatch.setattr(netease_probe, 'lookup_local_metadata', lambda song_id: ('Track', '', '', 0, ''))

    def read_bytes(handle, address, size):
        return {
            0x1000: bytes(64), 0x1008: struct.pack('<d', 2),
            0x1067: struct.pack('<i', {1: 0, 2: 1, 3: 2}[handle]),
            0x10AF: struct.pack('<d', 60), 0x1057: struct.pack('<Q', 0x2000 if handle == 3 else 0),
            0x2010: struct.pack('<16sQQ', b'42', 2, 15),
        }.get(address)

    monkeypatch.setattr(probe, '_read_bytes', read_bytes)
    assert probe._read_from_handle(1, 0x1007, 0x1008, allow_buffering=True).is_buffering
    assert probe._read_from_handle(1, 0x1007, 0x1008) is None
    try:
        reading = probe._attach()
        assert reading.is_paused and reading.song_id == '42'
        assert probe._pid == 3 and closed == [1, 2]
    finally:
        probe.close()


def test_netease_buffering_deadline_cannot_rearm(monkeypatch):
    probe = NetEaseProbe()
    probe._pid, probe._handle, probe._last_scan_at = 1, 7, 10.0
    now = 10.0
    reading = NetEaseReading(False, False, 0, 0, '', is_buffering=True)
    monkeypatch.setattr(netease_probe, 'sys', SimpleNamespace(platform='win32'))
    monkeypatch.setattr(netease_probe, 'time', SimpleNamespace(monotonic=lambda: now))
    monkeypatch.setattr(netease_probe.psutil, 'pid_exists', lambda _: True)
    closed, scanned = [], []
    monkeypatch.setattr(netease_probe, '_k32', SimpleNamespace(CloseHandle=closed.append), raising=False)
    monkeypatch.setattr(probe, '_attach', lambda: scanned.append(True))

    def read_handle(*args, allow_buffering=False):
        assert allow_buffering
        return reading

    monkeypatch.setattr(probe, '_read_from_handle', read_handle)
    assert probe.read().is_buffering and probe._buffering_since == 10.0
    now = 10.5
    reading = NetEaseReading(True, False, 0, 60000, '42')
    assert probe.read().is_playing and probe._buffering_since is None
    now = 11.0
    reading = NetEaseReading(False, False, 0, 0, '', is_buffering=True)
    assert probe.read().is_buffering
    now = 12.0
    reading = NetEaseReading(False, False, 0, 0, '43', is_buffering=True)
    assert probe.read().is_buffering and probe._buffering_since == 11.0
    now = 12.5
    assert probe.read().is_buffering
    now = 12.501
    assert probe.read() is None and closed == [7] and not scanned
    assert probe._handle is None and probe._buffering_since is None
    assert probe.read() is None and scanned == [True]


def test_media_holds_buffered_track_only_until_smtc_identity_changes(monkeypatch, tmp_path):
    async def run():
        collector = MediaCollector(tmp_path, tmp_path / 'settings.json')
        sessions = [_fake_smtc_session('cloudmusic.exe', title='Old track')]
        reading = NetEaseReading(True, False, 2000, 60000, '42')

        async def read_sessions():
            return sessions

        monkeypatch.setattr(collector, '_sessions', read_sessions)
        monkeypatch.setattr(collector._netease, 'read', lambda: reading)
        monkeypatch.setattr(media_collector, 'load_liked_song_ids', lambda: {'42'})
        monkeypatch.setattr(media_collector, 'upcoming_tracks', lambda *args, **kwargs: [])
        jpeg = b'\xff\xd8\xff\xd9'
        old_cover = collector._remember_cover(('netease-hd', '42'), jpeg)
        try:
            media = await collector.collect()
            assert media.title == 'Old track' and media.is_liked and media.cover_data_url == old_cover
            reading = NetEaseReading(False, False, 0, 0, '43', is_buffering=True)
            sessions.clear()
            assert await collector.collect() == media
            assert collector.last_netease_song_id == '42'

            sessions[:] = [_fake_smtc_session('cloudmusic.exe', title='Nightglow')]
            fresh = await collector.collect()
            assert fresh.title == 'Nightglow' and fresh.is_playing and fresh.position_ms >= 2000
            assert fresh.cover_data_url is None and not fresh.can_like and not fresh.is_liked
            assert collector.last_netease_song_id is None and collector._thumbnail_job is None
            reading = NetEaseReading(True, False, 0, 60000, '42')
            assert not (await collector.collect()).can_like
            reading = NetEaseReading(True, False, 0, 60000, '43')
            new_cover = collector._remember_cover(('netease-hd', '43'), jpeg)
            resolved = await collector.collect()
            assert resolved.title == 'Nightglow' and resolved.can_like and resolved.cover_data_url == new_cover
            assert collector.last_netease_song_id == '43'
        finally:
            await collector.close()

    asyncio.run(run())


def test_media_only_falls_back_after_hd_failure(monkeypatch, tmp_path):
    async def run():
        collector = MediaCollector(tmp_path, tmp_path / 'settings.json')
        music = _fake_smtc_session('cloudmusic.exe')
        collector._manager = SimpleNamespace(get_current_session=lambda: music, get_sessions=lambda: [music])
        monkeypatch.setattr(collector._netease, 'read', lambda: NetEaseReading(True, False, 0, 60000, '42'))
        monkeypatch.setattr(media_collector, 'upcoming_tracks', lambda *args, **kwargs: [])
        release = asyncio.Event()
        thumbnails = []

        async def download(song_id, *_):
            await release.wait()
            collector._hd_cover_retry[song_id] = time.monotonic() + 5

        async def thumbnail(*args):
            thumbnails.append(True)
            return b'\xff\xd8\xff\xd9'

        monkeypatch.setattr(collector, '_fetch_netease_cover', download)
        monkeypatch.setattr(collector, '_read_thumbnail', thumbnail)
        try:
            assert (await collector.collect()).cover_data_url is None
            assert (await collector.collect()).cover_data_url is None
            assert not thumbnails and not collector._hd_cover_jobs['42'].done()
            release.set()
            await collector._hd_cover_jobs['42']
            assert (await collector.collect()).cover_data_url is None
            await collector._thumbnail_job
            assert (await collector.collect()).cover_data_url.startswith('/api/cover/smtc-')
            assert thumbnails == [True]
        finally:
            await collector.close()

    asyncio.run(run())


def test_lyrics_publish_without_waiting_for_poll_and_ignore_late_previous_track(monkeypatch):
    async def run():
        started, release, updated = asyncio.Event(), asyncio.Event(), asyncio.Event()
        titles = iter(('Previous', 'Current'))

        async def collect():
            return MediaState(is_available=True, title=next(titles))

        async def fetch(title, *_):
            if title == 'Previous':
                started.set()
                try:
                    await release.wait()
                except asyncio.CancelledError:
                    # An old provider may still finish a request after cancellation.
                    pass
            else:
                await release.wait()
            return 'synced', [LyricLine(time_ms=0, text=title)]

        state = AirDesk(18720, SimpleNamespace(fetch=fetch))
        monkeypatch.setattr(state.media, 'collect', collect)
        state.subscribers.add(updated)
        try:
            await state.poll_media()
            await asyncio.wait_for(started.wait(), 1)
            await state.poll_media()
            assert state.live_media.title == 'Current' and state.live_media.lyrics_status == 'loading'
            updated.clear()
            state.live_media = state.live_media.model_copy(update={'cover_data_url': 'hd', 'volume': 27})
            release.set()
            await asyncio.wait_for(updated.wait(), 1)
            assert state.live_media.lyrics[0].text == 'Current'
            assert (state.live_media.cover_data_url, state.live_media.volume) == ('hd', 27)
        finally:
            await state.close()

    asyncio.run(run())


def test_rapid_skips_retain_only_current_and_next_two_lyrics(monkeypatch):
    async def run():
        release = asyncio.Event()
        calls, running = [], set()

        async def fetch(title, artist, album, duration_ms, song_id):
            calls.append(song_id)
            running.add(song_id)
            try:
                await release.wait()
                return 'synced', [LyricLine(time_ms=0, text=song_id)]
            finally:
                running.remove(song_id)

        def queue(song_id, limit):
            return [(str(int(song_id) + i), 'Next', '', '', 0, '') for i in range(1, limit + 1)]

        state = AirDesk(18720, SimpleNamespace(fetch=fetch))

        async def collect():
            return MediaState(is_available=True, is_playing=True, title='Track', source_app='cloudmusic.exe')

        monkeypatch.setattr(state.media, 'collect', collect)
        monkeypatch.setattr('backend.main.upcoming_track_metas', queue)
        try:
            for track in range(40, 58):
                state.media.last_netease_song_id = str(track)
                await state.poll_media()
                await state._lyric_queue_job
                await asyncio.sleep(0)
            assert len(running) == 3
            assert running == {'57', '58', '59'}
            assert calls.count('57') == 1
            release.set()
            await asyncio.wait_for(state._lyric_job, 1)
            assert state.live_media.lyrics[0].text == '57'
        finally:
            await state.close()
        assert not running

    asyncio.run(run())


def test_late_cancelled_prefetch_cannot_replace_new_lookup(monkeypatch):
    async def run():
        first_started, late, latest = asyncio.Event(), asyncio.Event(), asyncio.Event()

        async def fetch(*_):
            if not first_started.is_set():
                first_started.set()
                try:
                    await latest.wait()
                except asyncio.CancelledError:
                    await late.wait()
                    return 'synced', [LyricLine(time_ms=0, text='old')]
            await latest.wait()
            return 'synced', [LyricLine(time_ms=0, text='new')]

        def queue(song_id, limit):
            return [('42', 'Next', '', '', 0, '')] if song_id == '41' else []

        monkeypatch.setattr('backend.main.upcoming_track_metas', queue)
        state = AirDesk(18720, SimpleNamespace(fetch=fetch))
        try:
            await state._prefetch_upcoming_lyrics('41')
            await asyncio.wait_for(first_started.wait(), 1)
            previous = state._lyric_prefetch_jobs['42']
            await state._prefetch_upcoming_lyrics('53')
            await state._prefetch_upcoming_lyrics('41')
            late.set()
            await asyncio.wait_for(previous, 1)
            assert state._cached_prefetched_lyrics('42') is None
            latest.set()
            await asyncio.wait_for(state._lyric_prefetch_jobs['42'], 1)
            assert state._cached_prefetched_lyrics('42')[1][0].text == 'new'
        finally:
            late.set()
            latest.set()
            await state.close()

    asyncio.run(run())


def test_upcoming_lyrics_are_ready_on_first_poll_after_skip(monkeypatch):
    async def run():
        calls = []
        queue_lookups = []

        async def fetch(title, artist, album, duration_ms, song_id):
            calls.append((title, artist, album, duration_ms, song_id))
            return 'synced', [LyricLine(time_ms=0, text=song_id)]

        def queue(song_id, limit):
            queue_lookups.append((song_id, limit))
            return [('42', 'Next', 'Band', 'Album', 60000, ''), ('43', 'Later', '', '', 0, '')] if song_id == '41' else []

        state = AirDesk(18720, SimpleNamespace(fetch=fetch))

        async def collect():
            return MediaState(is_available=True, is_playing=True, title='SMTC title', source_app='cloudmusic.exe')

        monkeypatch.setattr(state.media, 'collect', collect)
        monkeypatch.setattr('backend.main.upcoming_track_metas', queue)
        try:
            state.media.last_netease_song_id = '41'
            await state.poll_media()
            await state._lyric_queue_job
            await asyncio.gather(*state._lyric_prefetch_jobs.values())
            await state.poll_media()
            assert queue_lookups == [('41', 2)]
            assert ('Next', 'Band', 'Album', 60000, '42') in calls
            assert ('Later', '', '', 0, '43') in calls

            state.media.last_netease_song_id = '42'
            await state.poll_media()
            assert state.live_media.lyrics_status == 'synced'
            assert state.live_media.lyrics[0].text == '42'
            assert sum(call[-1] == '42' for call in calls) == 1
        finally:
            await state.close()

    asyncio.run(run())


TABLET_SERIAL = '123'
TABLET_ALL = TabletEcoOptions(refresh_60hz=True)
TABLET_GETS = [
    ('global', 'wifi_on', '2\n'), ('global', 'bluetooth_on', '1'),
    ('global', 'zen_mode', '2'), ('global', 'auto_sync', 'null\n'),
    ('system', 'min_refresh_rate', ''), ('system', 'peak_refresh_rate', '120.0'),
    ('secure', 'user_refresh_rate', '120'), ('system', 'hw_screen_refresh_rate', '144'),
]
TABLET_APPLY = [
    ('am', 'kill-all'), ('cmd', 'notification', 'set_dnd', 'priority'),
    ('settings', 'put', 'global', 'zen_mode', '1'),
    ('settings', 'put', 'system', 'peak_refresh_rate', '60'),
    ('settings', 'put', 'system', 'min_refresh_rate', '60'),
    ('settings', 'put', 'system', 'hw_screen_refresh_rate', '60'),
    ('svc', 'wifi', 'disable'), ('svc', 'bluetooth', 'disable'),
    ('settings', 'put', 'global', 'auto_sync', '0'),
]
TABLET_RESTORE = [
    ('svc', 'wifi', 'enable'), ('svc', 'bluetooth', 'enable'),
    ('cmd', 'notification', 'set_dnd', 'none'), ('settings', 'put', 'global', 'zen_mode', '2'),
    ('settings', 'delete', 'global', 'auto_sync'),
    ('settings', 'put', 'system', 'peak_refresh_rate', '120.0'),
    ('settings', 'put', 'system', 'hw_screen_refresh_rate', '144'),
]
TABLET_SUMMARY = ['已清理后台缓存', '已开启勿扰', '刷新率已降至 60Hz', '已暂停 Wi-Fi', '已暂停蓝牙', '已暂停自动同步']

TABLET_DEFAULT_SUMMARY = TABLET_SUMMARY[:2] + TABLET_SUMMARY[3:]


@pytest.fixture
def tablet(tmp_path, monkeypatch):
    monkeypatch.setattr(media_collector, 'SETTINGS_PATH', tmp_path / 'settings.json')
    monkeypatch.delenv('AIRDESK_DEVICE_SERIAL', raising=False)
    monkeypatch.setattr('backend.usb_manager.DEVICE_CONFIG_PATH', tmp_path / 'usb_device.json')
    adb = tmp_path / 'adb.exe'
    backup = tmp_path / 'tablet_eco_backup.json'
    fake = SimpleNamespace(adb=adb, backup=backup, calls=[], reachable=True, connected=True)
    fake.values = {(ns, key): value for ns, key, value in TABLET_GETS}

    async def run(executable, *args):
        assert executable == adb
        fake.calls.append(args)
        if not fake.reachable:
            return None
        if args == ('devices', '-l'):
            return '123 device usb:1 model:Test_Tablet\n' if fake.connected else ''
        if args == ('-s', TABLET_SERIAL, 'get-state'):
            return 'device\n'
        assert args[:2] == ('-s', TABLET_SERIAL)
        if args[2] == 'reverse':
            return ''
        assert args[2] == 'shell'
        shell = args[3:]
        if shell[:2] == ('settings', 'get'):
            return fake.values[shell[2:]]
        assert backup.exists(), 'must persist originals before issuing mutations'
        if shell in {TABLET_APPLY[1], TABLET_APPLY[4]}:
            return None  # DND fallback and a refresh key that must not be restored
        return ''

    fake.run = run
    fake.manager = TabletPowerManager(backup, run)
    return fake


def _tablet_calls(commands):
    return [('-s', TABLET_SERIAL, 'shell', *args) for args in commands]


def test_tablet_power_apply_restore_and_preserve_originals(tablet):
    async def run():
        assert await tablet.manager.apply_eco(tablet.adb, TABLET_SERIAL, TABLET_ALL) == (True, TABLET_SUMMARY)
        assert tablet.calls == _tablet_calls([('settings', 'get', ns, key) for ns, key, _ in TABLET_GETS] + TABLET_APPLY)
        original = json.loads(tablet.backup.read_text(encoding='utf-8'))[TABLET_SERIAL]
        assert original == {
            'wifi_on': '2', 'bluetooth_on': '1', 'zen_mode': '2', 'auto_sync': None,
            'refresh_rates': {'system:min_refresh_rate': None, 'system:peak_refresh_rate': '120.0',
                              'secure:user_refresh_rate': '120', 'system:hw_screen_refresh_rate': '144'},
            'touched_refresh_keys': ['system:peak_refresh_rate', 'system:hw_screen_refresh_rate'],
            'applied_summary': TABLET_SUMMARY,
        }
        # Restart after a crash with settings already changed on the tablet.
        tablet.values = {key: '0' for key in tablet.values}
        manager = TabletPowerManager(tablet.backup, tablet.run)
        tablet.calls.clear()
        assert await manager.apply_eco(tablet.adb, TABLET_SERIAL, TABLET_ALL) == (True, TABLET_SUMMARY)
        reads = [('settings', 'get', 'global', k) for k in ('zen_mode', 'wifi_on', 'bluetooth_on', 'auto_sync')]
        # Radios and sync stayed off. Only DND and the requested display cap need reapplying.
        assert tablet.calls == _tablet_calls(reads[:1] + TABLET_APPLY[1:6] + reads[1:])
        assert json.loads(tablet.backup.read_text(encoding='utf-8'))[TABLET_SERIAL] == original
        tablet.calls.clear()
        assert await manager.restore(tablet.adb, TABLET_SERIAL)
        assert tablet.calls == _tablet_calls(TABLET_RESTORE)
        assert not manager.has_backup(TABLET_SERIAL)
        assert not await manager.restore(tablet.adb, TABLET_SERIAL)

    asyncio.run(run())


def test_eco_reconnect_keeps_cached_apps_and_avoids_redundant_changes(tablet):
    async def run():
        assert await tablet.manager.apply_eco(tablet.adb, TABLET_SERIAL) == (True, TABLET_DEFAULT_SUMMARY)
        for k in ('wifi_on', 'bluetooth_on', 'zen_mode', 'auto_sync'):
            tablet.values['global', k] = '1' if k == 'zen_mode' else '0'
        manager = TabletPowerManager(tablet.backup, tablet.run)
        tablet.calls.clear()
        assert await manager.apply_eco(tablet.adb, TABLET_SERIAL) == (True, TABLET_DEFAULT_SUMMARY)
        assert len(tablet.calls) == 4 and all(c[3:5] == ('settings', 'get') for c in tablet.calls)
        # Switching background reduction off and back on starts a fresh activation.
        await manager.apply_eco(tablet.adb, TABLET_SERIAL, TabletEcoOptions(background_sync=False))
        tablet.calls.clear()
        await manager.apply_eco(tablet.adb, TABLET_SERIAL)
        assert tablet.calls.count(_tablet_calls([TABLET_APPLY[0]])[0]) == 1

    asyncio.run(run())


def test_tablet_power_selective_apply_and_restore(tablet):
    async def run():
        options = TabletEcoOptions(wifi=False, bluetooth=False, background_sync=False, refresh_60hz=True)
        assert await tablet.manager.apply_eco(tablet.adb, TABLET_SERIAL, options) == (True, TABLET_SUMMARY[1:3])
        reads = [('settings', 'get', ns, key) for ns, key, _ in TABLET_GETS]
        assert tablet.calls == _tablet_calls(reads + TABLET_APPLY[1:6])
        tablet.calls.clear()
        assert await tablet.manager.restore(tablet.adb, TABLET_SERIAL)
        assert tablet.calls == _tablet_calls(TABLET_RESTORE[2:4] + TABLET_RESTORE[5:])
        assert not tablet.manager.has_backup(TABLET_SERIAL)

    asyncio.run(run())


def test_tablet_power_hot_restore_wifi_keeps_other_items_active(tablet):
    async def run():
        assert await tablet.manager.apply_eco(tablet.adb, TABLET_SERIAL, TABLET_ALL) == (True, TABLET_SUMMARY)
        tablet.calls.clear()
        without_wifi = [item for item in TABLET_SUMMARY if item != '已暂停 Wi-Fi']
        options = TabletEcoOptions(wifi=False, refresh_60hz=True)
        assert await tablet.manager.apply_eco(tablet.adb, TABLET_SERIAL, options) == (True, without_wifi)
        reads = [('settings', 'get', 'global', k) for k in ('zen_mode', 'bluetooth_on', 'auto_sync')]
        assert tablet.calls == _tablet_calls([TABLET_RESTORE[0], reads[0]] + TABLET_APPLY[1:6]
                                              + [reads[1], TABLET_APPLY[7], reads[2], TABLET_APPLY[8]])
        tablet.calls.clear()
        # Reload the journal and verify Wi-Fi is not restored twice.
        manager = TabletPowerManager(tablet.backup, tablet.run)
        assert await manager.restore(tablet.adb, TABLET_SERIAL)
        assert tablet.calls == _tablet_calls(TABLET_RESTORE[1:])
        assert not manager.has_backup(TABLET_SERIAL)

    asyncio.run(run())


def test_tablet_power_all_options_off_restores_and_retries_on_failure(tablet):
    async def run():
        options = TabletEcoOptions(wifi=False, bluetooth=False, refresh_60hz=False, dnd=False, background_sync=False)
        assert await tablet.manager.apply_eco(tablet.adb, TABLET_SERIAL, options) == (True, [])
        assert tablet.calls == []
        assert await tablet.manager.apply_eco(tablet.adb, TABLET_SERIAL, TABLET_ALL) == (True, TABLET_SUMMARY)
        tablet.reachable = False
        assert await tablet.manager.apply_eco(tablet.adb, TABLET_SERIAL, options) == (False, [])
        assert tablet.manager.has_backup(TABLET_SERIAL)
        tablet.reachable = True
        tablet.calls.clear()
        assert await tablet.manager.apply_eco(tablet.adb, TABLET_SERIAL, options) == (True, [])
        assert tablet.calls == _tablet_calls(TABLET_RESTORE)
        assert not tablet.manager.has_backup(TABLET_SERIAL)

    asyncio.run(run())


def test_tablet_power_unreachable_restore_retains_backup(tablet, monkeypatch):
    asyncio.run(tablet.manager.apply_eco(tablet.adb, TABLET_SERIAL, TABLET_ALL))
    backup = tablet.backup.read_bytes()
    tablet.reachable = False
    tablet.calls.clear()
    assert not asyncio.run(tablet.manager.restore(tablet.adb, TABLET_SERIAL))
    for expected in _tablet_calls(TABLET_RESTORE):
        assert expected in tablet.calls
    assert tablet.backup.read_bytes() == backup
    tablet.reachable = True
    monkeypatch.setattr('backend.tablet_power.locate_adb', lambda _: tablet.adb)
    monkeypatch.setattr(UsbManager, '_adb', staticmethod(tablet.run))
    assert restore_connected_sync(tablet.adb.parent, tablet.backup) == [TABLET_SERIAL]
    assert not tablet.manager.has_backup(TABLET_SERIAL)


def test_tablet_power_failed_backup_read_does_not_mutate(tablet):
    tablet.values['global', 'wifi_on'] = None
    assert asyncio.run(tablet.manager.apply_eco(tablet.adb, TABLET_SERIAL, TABLET_ALL)) == (False, [])
    assert tablet.calls == _tablet_calls([('settings', 'get', 'global', 'wifi_on')])
    assert not tablet.backup.exists()


def test_tablet_power_pending_refresh_recovers_after_crash(tablet):
    async def run():
        async def interrupt(exe, *args):
            if args[3:] == TABLET_APPLY[3]:
                # A process interruption after ADB has changed the tablet but before persisting success.
                raise RuntimeError('interrupted refresh write')
            return await tablet.run(exe, *args)

        with pytest.raises(RuntimeError, match='interrupted refresh write'):
            await TabletPowerManager(tablet.backup, interrupt).apply_eco(tablet.adb, TABLET_SERIAL, TABLET_ALL)
        persisted = json.loads(tablet.backup.read_text(encoding='utf-8'))[TABLET_SERIAL]
        assert persisted['touched_refresh_keys'] == []
        assert persisted['pending_refresh_keys'] == ['system:peak_refresh_rate']
        tablet.calls.clear()
        assert await tablet.manager.restore(tablet.adb, TABLET_SERIAL)
        # Only DND ran before the interruption; the peak write was journaled.
        assert tablet.calls == _tablet_calls(TABLET_RESTORE[2:4] + TABLET_RESTORE[5:6])

    asyncio.run(run())


def test_airdesk_usb_eco_auto_apply_and_close(tablet, monkeypatch):
    monkeypatch.delenv('AIRDESK_TABLET_ECO', raising=False)
    monkeypatch.setattr('backend.tablet_power.BACKUP_PATH', tablet.backup)
    monkeypatch.setattr('backend.usb_manager.locate_adb', lambda _: tablet.adb)
    monkeypatch.setattr(UsbManager, '_adb', staticmethod(tablet.run))

    async def run():
        async with httpx.AsyncClient(transport=httpx.MockTransport(lambda _: httpx.Response(404))) as http:
            state = AirDesk(18721, LyricsProvider(http), http)
            event = asyncio.Event()
            state.subscribers.add(event)
            tablet.connected = False
            await state.poll_usb()
            assert not state.snapshot().meta.tablet_eco_applied
            tablet.connected = True
            await state.poll_usb()
            meta = state.snapshot().meta
            assert event.is_set()
            assert (meta.usb_connected, meta.device_model) == (True, 'Test Tablet')
            assert meta.tablet_eco_mode and meta.tablet_eco_applied
            assert meta.tablet_eco_summary == TABLET_DEFAULT_SUMMARY
            assert not meta.tablet_eco_options.refresh_60hz
            assert not any('refresh_rate' in str(args) for args in tablet.calls)
            tablet.calls.clear()
            event.clear()
            await state.poll_usb()
            assert not any(args[2] == 'shell' for args in tablet.calls if len(args) > 2)
            assert not event.is_set()
            tablet.connected = False
            await state.poll_usb()
            assert state.usb.last_serial is None
            assert event.is_set()
            assert not state.snapshot().meta.tablet_eco_applied
            assert state.snapshot().meta.tablet_eco_summary == []
            tablet.connected = True
            await state.poll_usb()
            tablet.calls.clear()
            await state.close()
            assert tablet.calls == _tablet_calls(TABLET_RESTORE[:5])
            assert not tablet.manager.has_backup(TABLET_SERIAL)

    asyncio.run(run())


def test_airdesk_eco_control_validates_and_toggles(client, tablet):
    state = client.app.state.airdesk
    # The client fixture deliberately disables USB discovery; simulate a connected tablet.
    state.usb.last_executable, state.usb.last_serial = tablet.adb, TABLET_SERIAL
    state.tablet_power = tablet.manager
    request = {'type': 'tablet_eco_mode'}
    assert client.post('/api/control', json=request).status_code == 422
    assert client.post('/api/control', json={**request, 'enabled': None}).status_code == 422
    assert tablet.calls == []
    response = client.post('/api/control', json={**request, 'enabled': True})
    assert (response.status_code, response.json()) == (200, {'ok': True, 'status': 'enabled'})
    meta = client.get('/api/snapshot').json()['meta']
    assert meta['tabletEcoMode'] and meta['tabletEcoApplied']
    assert meta['tabletEcoSummary'] == TABLET_DEFAULT_SUMMARY
    assert not meta['tabletEcoOptions']['refresh60hz']
    assert tablet.manager.has_backup(TABLET_SERIAL)
    response = client.post('/api/control', json={**request, 'enabled': False})
    assert (response.status_code, response.json()) == (200, {'ok': True, 'status': 'restored'})
    meta = client.get('/api/snapshot').json()['meta']
    assert not meta['tabletEcoMode'] and not meta['tabletEcoApplied']
    assert meta['tabletEcoSummary'] == []
    assert not tablet.manager.has_backup(TABLET_SERIAL)


def test_eco_partial_apply_and_restore_retry_after_reconnect(client, tablet, monkeypatch):
    state = client.app.state.airdesk
    state.usb.last_executable, state.usb.last_serial = tablet.adb, TABLET_SERIAL
    state.tablet_eco_options = TABLET_ALL
    failed = {('svc', 'bluetooth', 'disable')}

    async def run(exe, *args):
        if args[3:] in failed:
            return None
        return await tablet.run(exe, *args)

    state.tablet_power = TabletPowerManager(tablet.backup, run)
    request = {'type': 'tablet_eco_mode', 'enabled': True}
    assert client.post('/api/control', json=request).json() == {'ok': False, 'status': 'partial'}
    meta = client.get('/api/snapshot').json()['meta']
    assert not meta['tabletEcoApplied'] and meta['tabletEcoStatus'] == 'partial'
    assert '已暂停蓝牙' not in meta['tabletEcoSummary']

    async def check(force_verify=False):
        state.usb.last_serial = TABLET_SERIAL if tablet.connected else None
        return tablet.connected, 'Tablet' if tablet.connected else None

    monkeypatch.setattr(state.usb, 'check', check)
    failed.clear()
    tablet.calls.clear()
    state._eco_retry_at = 0
    client.portal.call(state.poll_usb)
    assert tablet.calls == _tablet_calls([('svc', 'bluetooth', 'disable')])
    assert state.snapshot().meta.tablet_eco_applied

    tablet.connected = False
    client.portal.call(state.poll_usb)
    request['enabled'] = False
    assert client.post('/api/control', json=request).json() == {'ok': False, 'status': 'restore_pending'}
    tablet.connected = True
    failed.add(TABLET_RESTORE[-1])
    client.portal.call(state.poll_usb)
    assert client.post('/api/control', json=request).json() == {'ok': False, 'status': 'restore_failed'}
    assert tablet.manager.has_backup(TABLET_SERIAL)
    tablet.calls.clear()
    failed.clear()
    client.portal.call(state.poll_usb)
    assert tablet.calls == _tablet_calls([TABLET_RESTORE[-1]])
    assert state.snapshot().meta.tablet_eco_status == 'restored'
    assert not tablet.manager.has_backup(TABLET_SERIAL)
    assert client.post('/api/control', json=request).json() == {'ok': True, 'status': 'off'}


def test_airdesk_eco_options_control_persists_and_hot_syncs(client, tablet):
    state = client.app.state.airdesk
    state.usb.last_executable, state.usb.last_serial = tablet.adb, TABLET_SERIAL
    state.tablet_power = tablet.manager
    settings_path = state.media._settings_path
    settings_path.write_text(json.dumps({'preferred_source': 'music.exe'}), encoding='utf-8')
    request = {'type': 'tablet_eco_options'}
    response = client.post('/api/control', json=request)
    assert response.status_code == 422
    assert response.json()['detail'] == 'ecoOptions is required for tablet_eco_options'
    assert client.post('/api/control', json={**request, 'ecoOptions': None}).status_code == 422

    def set_mode(enabled):
        response = client.post('/api/control', json={'type': 'tablet_eco_mode', 'enabled': enabled})
        assert response.json()['ok']

    def set_options(options):
        aliased = options.model_dump(by_alias=True)
        response = client.post('/api/control', json={**request, 'ecoOptions': aliased})
        assert (response.status_code, response.json()) == (200, {'ok': True, 'status': 'updated'})
        meta = client.get('/api/snapshot').json()['meta']
        assert meta['tabletEcoOptions'] == aliased
        assert json.loads(settings_path.read_text(encoding='utf-8')) == {
            'preferred_source': 'music.exe', 'tablet_eco_options': options.model_dump(),
        }
        assert state._load_eco_options() == options
        return meta

    set_mode(False)
    options = TabletEcoOptions()
    assert not set_options(options)['tabletEcoMode']
    assert tablet.calls == []
    set_mode(True)
    assert state._eco_applied_serial == TABLET_SERIAL
    # Enabling a cap later must snapshot the then-current policy, not the USB connection time.
    tablet.values['system', 'peak_refresh_rate'] = '90'
    tablet.calls.clear()
    assert set_options(TABLET_ALL)['tabletEcoSummary'] == TABLET_SUMMARY
    reads = [('settings', 'get', ns, key) for ns, key, _ in TABLET_GETS[4:]]
    assert tablet.calls == _tablet_calls(reads + TABLET_APPLY[3:6])
    tablet.calls.clear()
    assert set_options(options)['tabletEcoSummary'] == TABLET_DEFAULT_SUMMARY
    assert tablet.calls == _tablet_calls([('settings', 'put', 'system', 'peak_refresh_rate', '90'), TABLET_RESTORE[-1]])
    tablet.calls.clear()
    meta = set_options(options.model_copy(update={'wifi': False}))
    assert meta['tabletEcoApplied'] and not meta['tabletEcoOptions']['refresh60hz']
    assert '已暂停 Wi-Fi' not in meta['tabletEcoSummary']
    assert tablet.calls == _tablet_calls([TABLET_RESTORE[0]])
    set_mode(False)


def test_airdesk_usb_recovers_stale_backup_with_eco_disabled(tablet, monkeypatch):
    monkeypatch.setenv('AIRDESK_TABLET_ECO', ' off ')
    monkeypatch.setattr('backend.tablet_power.BACKUP_PATH', tablet.backup)
    monkeypatch.setattr('backend.usb_manager.locate_adb', lambda _: tablet.adb)
    monkeypatch.setattr(UsbManager, '_adb', staticmethod(tablet.run))

    async def run():
        await tablet.manager.apply_eco(tablet.adb, TABLET_SERIAL, TABLET_ALL)
        tablet.calls.clear()
        async with httpx.AsyncClient(transport=httpx.MockTransport(lambda _: httpx.Response(404))) as http:
            state = AirDesk(18721, LyricsProvider(http), http)
            try:
                await state.poll_usb()
                assert state.usb_connected
                assert not state.tablet_eco_mode and not state.tablet_eco_applied
                assert [args for args in tablet.calls if args[2:3] == ('shell',)] == _tablet_calls(TABLET_RESTORE)
                assert not tablet.manager.has_backup(TABLET_SERIAL)
            finally:
                await state.close()

    asyncio.run(run())


def test_tablet_power_harmonyos_bluetooth_exit137_verified(tmp_path):
    assert _extract_clean_topic('我已经连接了平板开启了省电模式你看一下有没有问题') is None
    settings = {'global:wifi_on': '0', 'global:bluetooth_on': '1', 'global:zen_mode': '0', 'global:auto_sync': '1'}

    async def runner(executable, *args):
        cmd = args[3:] if args[:3] == ('-s', TABLET_SERIAL, 'shell') else args
        if cmd[:2] == ('settings', 'get'):
            return settings.get(f'{cmd[2]}:{cmd[3]}', 'null') + '\n'
        if cmd[:2] == ('settings', 'put'):
            settings[f'{cmd[2]}:{cmd[3]}'] = cmd[4]
            return ''
        if cmd == ('svc', 'bluetooth', 'disable'):
            # Simulate HarmonyOS 4.2 toggling bluetooth off then exiting 137 (None).
            settings['global:bluetooth_on'] = '0'
            return None
        if cmd == ('svc', 'bluetooth', 'enable'):
            settings['global:bluetooth_on'] = '1'
            return None
        return ''

    manager = TabletPowerManager(tmp_path / 'backup.json', runner)
    applied, summary = asyncio.run(manager.apply_eco(tmp_path / 'adb.exe', TABLET_SERIAL))
    assert applied and '已暂停蓝牙' in summary
    assert asyncio.run(manager.restore(tmp_path / 'adb.exe', TABLET_SERIAL))
    assert settings['global:bluetooth_on'] == '1' and not manager.has_backup(TABLET_SERIAL)


def test_antigravity_ask_question_json_string_and_resume_clears_prompt():
    monitor = AiMonitor()
    now_ms = int(time.time() * 1000)

    def ingest(row, delta=0):
        for event in parse_antigravity_event(row):
            monitor._apply('qtest', 'antigravity', now=now_ms + delta, **event)
        return monitor.snapshot().active_task

    # Stringified JSON `questions` (full and truncated) extracts real Chinese question; empty uses Chinese fallback.
    ask_str = {
        'type': 'PLANNER_RESPONSE', 'status': 'DONE',
        'tool_calls': [{'name': 'ask_question', 'args': {
            'questions': json.dumps([{'question': '这次想一起做哪些交互改造与功能优化？'}], ensure_ascii=False),
        }}],
    }
    waiting = ingest(ask_str, 10)
    assert waiting.status == 'waiting_user' and waiting.summary == '这次想一起做哪些交互改造与功能优化？'

    # Resuming with normal tool calls must CLEAR the old question summary instead of sticking on it!
    resumed = ingest({'type': 'PLANNER_RESPONSE', 'status': 'DONE', 'tool_calls': [{'name': 'edit_file'}]}, 20)
    assert resumed.status == 'working' and resumed.summary == '编写与修改代码'

    # Small task semantic phases transition cleanly without steps/focus.
    assert ingest({'type': 'PLANNER_RESPONSE', 'status': 'DONE', 'tool_calls': [{'name': 'read_file'}]}, 30).summary == '定位与排查中'
    assert ingest({'type': 'PLANNER_RESPONSE', 'status': 'DONE', 'tool_calls': [
        {'name': 'run_command', 'args': {'CommandLine': 'pytest backend/tests'}}
    ]}, 40).summary == '测试与构建验证'
    assert ingest({'type': 'PLANNER_RESPONSE', 'status': 'DONE', 'tool_calls': [
        {'name': 'call_mcp_tool', 'args': {'ToolName': 'external_worker_run'}}
    ]}, 50).summary == '协同编码中'

    # Truncated stringified JSON still extracts the question cleanly; empty args falls back to Chinese.
    assert parse_antigravity_event({'type': 'PLANNER_RESPONSE', 'tool_calls': [{'name': 'ask_question', 'args': {
        'questions': '[{"question":"你希望包含哪些省电项？","options":["A'
    }}]})[0]['summary'] == '你希望包含哪些省电项？'
    assert parse_antigravity_event({'type': 'PLANNER_RESPONSE', 'tool_calls': [
        {'name': 'ask_question', 'args': {}}
    ]})[0]['summary'] == '等待你的确认'
    assert parse_antigravity_event({'type': 'PLANNER_RESPONSE', 'tool_calls': [{
        'name': 'update_steps', 'args': {'steps': json.dumps([{'title': '核查配置', 'status': 'in_progress'}], ensure_ascii=False)}
    }]})[0]['summary'] == '核查配置'


def test_tablet_app_install_and_dual_track_launch(monkeypatch, tmp_path):
    from backend import usb_manager

    apk = tmp_path / 'AirDesk.apk'
    apk.write_bytes(b'PK\x03\x04fakeapk')
    installed = {'yes': False}
    calls = []

    def fake_run(adb, args, serial=None, timeout=8):
        calls.append((serial, args))
        if args[:3] == ['shell', 'pm', 'path']:
            return SimpleNamespace(returncode=0 if installed['yes'] else 1,
                                   stdout='package:/data/app/com.airdesk.display/base.apk\n' if installed['yes'] else '',
                                   stderr='')
        if args[:3] == ['install', '-r', '-d']:
            installed['yes'] = True
            return SimpleNamespace(returncode=0, stdout='Performing Streamed Install\nSuccess\n', stderr='')
        return SimpleNamespace(returncode=0, stdout='Starting: Intent {...}\n', stderr='')

    monkeypatch.setattr(usb_manager, '_run_adb_sync', fake_run)
    adb = tmp_path / 'adb.exe'
    ok, status = usb_manager.open_tablet_app(adb, 18720, auto_install=True, apk_path=apk, serial='DEV1')
    assert (ok, status) == (True, 'opened')
    assert installed['yes']
    assert any(args[:3] == ['install', '-r', '-d'] for _, args in calls)
    assert any(args[:4] == ['shell', 'am', 'start', '-n'] and 'com.airdesk.display/.MainActivity' in args for _, args in calls)
    assert usb_manager.open_tablet_browser(adb, 18720, serial='DEV1')
    assert any('android.intent.action.VIEW' in args for _, args in calls)
    assert all(serial == 'DEV1' for serial, _ in calls)


def test_first_usb_binding_waits_for_unambiguous_target(tablet, monkeypatch):
    from backend import usb_manager
    from scripts import launch_airdesk

    monkeypatch.setattr(usb_manager, 'locate_adb', lambda _: tablet.adb)
    devices = 'PHONE device model:Primary_Phone\n123 device model:Test_Tablet\n'

    async def adb(exe, *args):
        if args == ('devices', '-l'):
            return devices
        return await tablet.run(exe, *args)

    manager = UsbManager(18720)
    monkeypatch.setattr(manager, '_adb', adb)
    assert asyncio.run(manager.check()) == (False, None)
    assert manager.selection_required and manager.last_serial is None
    assert not manager.config_path.exists() and not tablet.calls
    monkeypatch.setattr(usb_manager.subprocess, 'run', lambda *a, **kw: pytest.fail('untargeted adb'))
    assert not usb_manager.open_tablet_browser(tablet.adb, 18720)
    assert not usb_manager.open_tablet_app(tablet.adb, 18720)[0]
    assert not usb_manager.install_tablet_app(tablet.adb, tablet.adb)[0]

    devices = '123 device model:Test_Tablet\n'
    assert asyncio.run(manager.check()) == (True, 'Test Tablet')
    assert not manager.selection_required
    devices = 'PHONE device model:Primary_Phone\n' + devices
    assert asyncio.run(manager.resolve_device(tablet.adb))[0] == TABLET_SERIAL
    targets = []
    monkeypatch.setattr(launch_airdesk, 'open_tablet_app',
                        lambda *a, serial, **kw: (targets.append(serial), 'not_installed'))
    monkeypatch.setattr(launch_airdesk, 'open_tablet_browser',
                        lambda *a, serial: targets.append(serial) is None)
    assert launch_airdesk._try_open_on_tablet(tablet.adb, 18720, manager.last_serial)
    assert targets == [TABLET_SERIAL, TABLET_SERIAL]


def test_usb_binding_and_failed_reverse_skip_eco(tablet, monkeypatch):
    monkeypatch.setenv('AIRDESK_TABLET_ECO', '1')
    monkeypatch.setattr('backend.usb_manager.locate_adb', lambda _: tablet.adb)
    phone = 'PHONE device usb:2 model:Primary_Phone\n'
    devices = '123 device usb:1 model:Test_Tablet\n'
    mapping = 'UsbFfs tcp:18720 tcp:18720\n'
    reverse_result = None

    async def adb(_, *args):
        tablet.calls.append(args)
        if args == ('devices', '-l'):
            return devices
        assert args[:3] == ('-s', TABLET_SERIAL, 'reverse')
        return mapping if args[-1] == '--list' else reverse_result

    monkeypatch.setattr(UsbManager, '_adb', staticmethod(adb))

    async def run():
        nonlocal devices, mapping, reverse_result
        manager = UsbManager(18720)
        assert await manager.check() == (True, 'Test Tablet')
        assert tablet.calls == [('devices', '-l'), ('-s', TABLET_SERIAL, 'reverse', '--list')]
        assert json.loads(manager.config_path.read_text(encoding='utf-8')) == {'bound_serial': TABLET_SERIAL}
        devices = phone + devices
        assert await UsbManager(18720).check() == (True, 'Test Tablet')
        devices = phone
        tablet.calls.clear()
        assert await manager.check() == (False, None)
        assert manager.last_serial is None and tablet.calls == [('devices', '-l')]

        devices += '123 device model:Test_Tablet\n'
        mapping = 'UsbFfs tcp:18720 tcp:9999\n'
        async with httpx.AsyncClient() as http:
            state = AirDesk(18720, LyricsProvider(http), http)
            state.tablet_power = tablet.manager
            try:
                assert await state.usb.check() == (False, None)
                await state.poll_usb()
                assert not state.usb_connected and not state.tablet_eco_applied
                assert state.usb.last_serial is None and not tablet.backup.exists()
                assert tablet.calls[-1] == ('-s', TABLET_SERIAL, 'reverse', 'tcp:18720', 'tcp:18720')
            finally:
                await state.close()
        reverse_result = ''
        assert await manager.check() == (True, 'Test Tablet')

    asyncio.run(run())


def test_usb_serial_override_takes_precedence(tablet, monkeypatch):
    config = tablet.adb.parent / 'usb_device.json'
    config.write_text('{"bound_serial":"123"}', encoding='utf-8')
    monkeypatch.setenv('AIRDESK_DEVICE_SERIAL', 'OVERRIDE')
    monkeypatch.setattr('backend.usb_manager.locate_adb', lambda _: tablet.adb)

    async def adb(_, *args):
        if args[0] == 'devices':
            return '123 device model:Test_Tablet\nOVERRIDE device model:Other_Tablet\n'
        assert args[:2] == ('-s', 'OVERRIDE')
        return ''

    manager = UsbManager(18720, config_path=config)
    monkeypatch.setattr(manager, '_adb', adb)
    assert asyncio.run(manager.check()) == (True, 'Other Tablet')
    assert json.loads(config.read_text(encoding='utf-8'))['bound_serial'] == '123'


def test_tablet_restore_partial_retry_only_pending_items(tablet):
    wifi, bluetooth, _, zen_fallback, auto_sync, peak, hw = TABLET_RESTORE
    failures = {wifi, bluetooth, zen_fallback, hw}

    async def adb(exe, *args):
        if args[3:] in failures:
            tablet.calls.append(args)
            return None
        return await tablet.run(exe, *args)

    async def run():
        assert (await tablet.manager.apply_eco(tablet.adb, TABLET_SERIAL, TABLET_ALL))[0]
        # Wi-Fi can report '2' after enabling; Bluetooth must report exactly '1'.
        tablet.values['global', 'bluetooth_on'] = '2'
        backup = tablet.manager._load()
        backup[TABLET_SERIAL]['pending_refresh_keys'] = ['system:peak_refresh_rate', 'system:hw_screen_refresh_rate']
        tablet.manager._save(backup)
        manager = TabletPowerManager(tablet.backup, adb)
        assert not await manager.restore(tablet.adb, TABLET_SERIAL)
        pending = manager._load()[TABLET_SERIAL]
        assert '已暂停蓝牙' in pending['applied_summary']
        assert not {'已暂停 Wi-Fi', '已开启勿扰', '已暂停自动同步'}.intersection(pending['applied_summary'])
        assert pending['touched_refresh_keys'] == pending['pending_refresh_keys'] == ['system:hw_screen_refresh_rate']
        assert all(item in tablet.calls for item in _tablet_calls([wifi, auto_sync, peak]))
        failures.clear()
        tablet.calls.clear()
        assert await TabletPowerManager(tablet.backup, adb).restore(tablet.adb, TABLET_SERIAL)
        assert tablet.calls == _tablet_calls([bluetooth, hw])
        assert not manager.has_backup(TABLET_SERIAL)

    asyncio.run(run())


@pytest.mark.parametrize('host', [None, '127.0.0.1', '::1', 'localhost', 'testclient', '::ffff:127.0.0.1'])
def test_lan_loopback_hosts(host):
    assert is_loopback_host(host)
    assert not is_loopback_host('192.168.1.12')


def test_lan_pin_generation_and_override(tmp_path, monkeypatch):
    monkeypatch.delenv('AIRDESK_LAN_PIN', raising=False)
    path = tmp_path / '.cache' / 'lan_pin.txt'
    pin = get_or_create_lan_pin(path)
    assert 1000 <= int(pin) <= 9999 and path.read_text(encoding='utf-8') == pin
    assert get_or_create_lan_pin(path) == pin
    monkeypatch.setenv('AIRDESK_LAN_PIN', 'custom42')
    assert get_or_create_lan_pin(path) == 'custom42'
    monkeypatch.setenv('AIRDESK_LAN_PIN', '123')
    assert get_or_create_lan_pin(path) == pin


def test_lan_pin_guard_and_websocket_origin(client, monkeypatch):
    monkeypatch.setenv('AIRDESK_LAN_PIN', '2468')
    assert client.get('/api/lan-status').json() == {'lanAuthRequired': False, 'authorized': True}
    assert client.get('/api/snapshot').status_code == 200
    with pytest.raises(WebSocketDisconnect) as rejected:
        with client.websocket_connect('/ws', headers={'Origin': 'http://unrelated.test'}):
            pytest.fail('cross-origin loopback WebSocket accepted')
    assert rejected.value.code == 4403

    headers = {'X-AirDesk-Pin': '2468'}
    with TestClient(client.app, base_url='http://airdesk.test', client=('192.168.1.12', 50000)) as lan:
        assert lan.get('/api/lan-status').json() == {'lanAuthRequired': True, 'authorized': False}
        assert lan.get('/api/lan-status?pin=2468').json() == {'lanAuthRequired': True, 'authorized': True}
        for method, path, body, authorized_status in (
            ('GET', '/api/snapshot', None, 200), ('GET', '/api/cover/missing.jpg', None, 404),
            ('POST', '/api/control', {'type': 'demo_mode', 'enabled': False}, 200),
            ('POST', '/api/ai-event', {'id': 'lan-test'}, 200),
        ):
            unauthorized = lan.request(method, path, json=body)
            assert (unauthorized.status_code, unauthorized.json()) == (401, {'detail': 'lan_pin_required'})
            assert lan.request(method, path, json=body, headers=headers).status_code == authorized_status
        assert lan.get('/api/snapshot?pin=wrong').status_code == 401
        with pytest.raises(WebSocketDisconnect) as rejected:
            with lan.websocket_connect('/ws', headers=headers):
                pytest.fail('LAN WebSocket accepted without a query PIN')
        assert (rejected.value.code, rejected.value.reason) == (4401, 'lan_pin_required')
        for origin in ('http://other.test', 'http://airdesk.test:8080', 'null'):
            with pytest.raises(WebSocketDisconnect) as rejected:
                with lan.websocket_connect('ws://airdesk.test/ws?pin=2468', headers={'Origin': origin}):
                    pytest.fail('cross-origin LAN WebSocket accepted')
            assert rejected.value.code == 4403
        with lan.websocket_connect('ws://airdesk.test/ws?pin=2468', headers={'Origin': 'http://AIRDESK.test:80'}) as ws:
            assert 'media' in ws.receive_json()


def test_native_audio_switch_refreshes_endpoint_on_worker(monkeypatch, tmp_path):
    import comtypes
    from comtypes.automation import VT_LPWSTR
    from pycaw.api.policyconfig import IPolicyConfig
    from pycaw.pycaw import AudioUtilities

    class Device:
        def __init__(self, name, volume):
            self.FriendlyName, self.volume = name, volume
            self.id = name.split()[0]

        def GetId(self):
            return self.id

        def OpenPropertyStore(self, mode):
            assert mode == 0
            return self

        def GetValue(self, key):
            if self.id == 'Q24' and key.pid == 14:
                raise OSError('FriendlyName unavailable')
            assert key.pid == (2 if self.id == 'Q24' else 14)
            return SimpleNamespace(vt=VT_LPWSTR, GetValue=lambda: self.FriendlyName, clear=lambda: None)

        def Activate(self, *_):
            assert threading.current_thread().name.startswith('audio')
            return self

        def QueryInterface(self, _):
            return self

        def GetMasterVolumeLevelScalar(self):
            return self.volume

        def GetMute(self):
            return False

        def SetMasterVolumeLevelScalar(self, value, _):
            self.volume = value

    devices = [Device('Virtual Headphones', 0.6), Device('Q24 HDMI', 0.3),
               Device('Speakers (Realtek Audio)', 0.4), Device('Headphones (USB Audio)', 0.2)]
    active = devices[0]
    roles = []

    def enumerate_endpoints(flow, mask):
        assert threading.current_thread().name.startswith('audio') and (flow, mask) == (0, 1)
        return SimpleNamespace(GetCount=lambda: len(devices), Item=devices.__getitem__)

    def set_default(device_id, role):
        nonlocal active
        assert threading.current_thread().name.startswith('audio')
        roles.append(role)
        if role == 1:
            active = next(device for device in devices if device.id == device_id)
        return 0

    def create_policy(clsid, *, interface):
        assert str(clsid).lower() == '{870af99c-171d-4f9e-af0d-e63df40c2bc9}' and interface is IPolicyConfig
        return SimpleNamespace(SetDefaultEndpoint=set_default)

    monkeypatch.setattr(AudioUtilities, 'GetDeviceEnumerator', lambda: SimpleNamespace(
        EnumAudioEndpoints=enumerate_endpoints, GetDefaultAudioEndpoint=lambda *_: active))
    monkeypatch.setattr(comtypes, 'CoCreateInstance', create_policy)

    async def run():
        nonlocal active
        collector = MediaCollector(tmp_path)
        try:
            assert await collector.poll_audio() == (60, False)
            assert [device.kind for device in collector.audio_outputs] == ['headphones', 'speaker', 'display', 'virtual']
            assert collector.audio_outputs[-1].is_default
            assert collector.audio_outputs[2].name == 'Q24 HDMI'
            active = devices[1]  # external Windows switch before the normal list refresh
            assert await collector.poll_audio() == (30, False)
            assert collector.active_audio_output_id == 'Q24' and collector.audio_outputs[2].is_default
            assert not await collector.set_audio_output('unknown') and not roles
            assert await collector.set_audio_output('Headphones') and roles == [0, 1, 2]
            assert collector.active_audio_output_id == 'Headphones' and collector.audio_state == (20, False)
            assert await collector.set_volume(72)
            assert devices[-1].volume == 0.72 and devices[0].volume == 0.6
        finally:
            await collector.close()

    asyncio.run(run())


def test_demo_audio_output_and_touched_file_contract(client):
    def snapshot():
        return client.get('/api/snapshot').json()

    def control(**data):
        return client.post('/api/control', json=data)

    assert control(type='demo_mode', enabled=True, preset='ai_working').json()['ok']
    first = snapshot()
    assert first['ai']['activeTask']['touchedFiles'] == ['DynamicIsland.tsx', 'MusicLyricsView.tsx', 'CoverStage.tsx']
    assert first['media']['activeAudioOutputId'] == 'demo:headphones'
    assert [device['isDefault'] for device in first['media']['audioOutputs']] == [True, False]
    assert control(type='media_set_audio_output').status_code == 422
    assert not control(type='media_set_audio_output', deviceId='unknown').json()['ok']
    assert control(type='media_set_audio_output', deviceId='demo:speaker').json()['ok']
    media = snapshot()['media']
    assert media['activeAudioOutputId'] == 'demo:speaker'
    assert [device['isDefault'] for device in media['audioOutputs']] == [False, True]
    assert control(type='demo_mode', enabled=True, preset='ai_done').json()['ok']
    assert snapshot()['ai']['activeTask']['touchedFiles'] == ['test_backend.py', 'app.py']


def test_ai_touched_files_are_unique_capped_and_newest_first(tmp_path):
    ag = tmp_path / '.gemini/antigravity/brain/a/.system_generated/logs/transcript.jsonl'
    codex = tmp_path / '.codex/sessions/c.jsonl'
    claude = tmp_path / '.claude/projects/project/d.jsonl'
    long_name = 'complete_filename_not_a_truncated_target.py'
    _append(ag, {'type': 'assistant', 'tool_calls': [
        {'name': 'write_file', 'args': {'Path': f'C:\\private\\{long_name}'}},
        {'name': 'edit_file', 'args': {'path': 'src/settings.ts'}},
        {'name': 'view_file', 'args': {'AbsolutePath': 'src/only-read.ts'}},
        {'name': 'replace_file_content', 'args': {'TargetFile': 'src/index.ts'}},
        {'name': 'multi_replace_file_content', 'args': {'TargetFile': 'other/settings.ts'}},
    ]})
    patch = '\n'.join(['*** Begin Patch', *(f'*** Add File: src/file{i}.py\n+content' for i in range(7)),
                       '*** Delete File: src/deleted.py', '*** End Patch'])
    _append(codex, {'type': 'response_item', 'payload': {'type': 'custom_tool_call', 'name': 'apply_patch', 'input': patch}},
            {'type': 'response_item', 'payload': {'type': 'function_call', 'name': 'apply_patch',
                                                 'arguments': json.dumps({'patch': '*** Update File: other/file2.py'})}},
            {'type': 'event_msg', 'payload': {'type': 'task_complete'}})
    _append(claude, {'type': 'assistant', 'message': {'content': [
        {'type': 'tool_use', 'name': name, 'input': {'file_path': path}}
        for name, path in [('Write', '/private/first.py'), ('Edit', 'src/second.py'),
                           ('MultiEdit', 'nested/first.py'), ('Read', 'src/ignored.py')]
    ]}})

    async def run():
        monitor = AiMonitor(tmp_path)
        await monitor.scan()
        touched = {task.provider: task.touched_files for task in monitor.snapshot().tasks}
        assert touched == {
            'antigravity': ['settings.ts', 'index.ts', long_name],
            'codex': [f'file{i}.py' for i in (2, 6, 5, 4, 3, 1)],
            'claude': ['first.py', 'second.py'],
        }
        _append(claude, {'type': 'user', 'message': {'content': 'Start a separate task'}})
        await monitor.scan()
        assert next(task for task in monitor.snapshot().tasks if task.provider == 'claude').touched_files == []

    asyncio.run(run())



def test_codex_commands_plan_and_claude_todowrite_parity(tmp_path):
    codex = tmp_path / '.codex/sessions/codex_parity.jsonl'
    claude = tmp_path / '.claude/projects/project/claude_parity.jsonl'
    _append(
        codex,
        {'type': 'event_msg', 'payload': {'type': 'task_started'}},
        {'type': 'response_item', 'payload': {'type': 'function_call', 'name': 'exec_command',
                                              'arguments': json.dumps({'cmd': 'rg DynamicIsland frontend/src'})}},
        {'type': 'response_item', 'payload': {'type': 'function_call', 'name': 'shell_command',
                                              'arguments': json.dumps({'command': 'pytest backend/tests -q'})}},
        {'type': 'response_item', 'payload': {'type': 'function_call', 'name': 'update_plan',
                                              'arguments': json.dumps({'plan': [
                                                  {'step': '排查日志', 'status': 'completed'},
                                                  {'step': '编写测试并验证', 'status': 'in_progress'},
                                                  {'step': '收尾归档', 'status': 'pending'},
                                              ]})}},
    )
    _append(
        claude,
        {'type': 'user', 'message': {'content': '实现新特性'}},
        {'type': 'assistant', 'message': {'content': [
            {'type': 'tool_use', 'name': 'TodoWrite', 'input': {'todos': [
                {'content': '分析模块边界', 'status': 'completed'},
                {'content': '实现功能代码', 'status': 'in_progress'},
                {'content': '运行构建验证', 'status': 'pending'},
            ]}},
            {'type': 'tool_use', 'name': 'Bash', 'input': {'command': 'pnpm --dir frontend build'}},
        ]}},
    )

    async def run():
        monitor = AiMonitor(tmp_path)
        await monitor.scan()
        by_provider = {task.provider: task for task in monitor.snapshot().tasks}

        cx = by_provider['codex']
        assert cx.step_current == 1 and cx.step_total == 3
        assert cx.summary == '编写测试并验证'
        assert [(item.phase, item.verb, item.target) for item in cx.recent_trail] == [
            ('understand', '排查', '项目文件'),
            ('verify', '测试', '后端全量'),
        ]

        cl = by_provider['claude']
        assert cl.step_current == 1 and cl.step_total == 3
        assert cl.summary == '实现功能代码'
        assert [(item.phase, item.verb, item.target) for item in cl.recent_trail] == [
            ('verify', '构建', '前端产物'),
        ]

        # Starting a new turn clears previous plan/todo steps cleanly.
        _append(codex, {'type': 'event_msg', 'payload': {'type': 'task_started'}})
        _append(claude, {'type': 'user', 'message': {'content': '新任务'}})
        await monitor.scan()
        by_provider = {task.provider: task for task in monitor.snapshot().tasks}
        assert by_provider['codex'].steps == []
        assert by_provider['claude'].steps == []

    asyncio.run(run())



def test_lan_pin_rate_limit_blocks_after_five_failures(tmp_path, monkeypatch):
    from backend.main import reset_lan_pin_rate_limit

    monkeypatch.setenv('AIRDESK_LAN_PIN', '4829')
    reset_lan_pin_rate_limit()
    try:
        app = create_app(port=18799, dist=tmp_path)
        with TestClient(app, base_url='http://airdesk.test', client=('192.168.1.99', 50000)) as lan:
            for i in range(4):
                assert lan.get('/api/snapshot', headers={'X-AirDesk-Pin': f'111{i}'}).status_code == 401
            assert lan.get('/api/snapshot', headers={'X-AirDesk-Pin': '9999'}).status_code == 429
            # Even the real PIN is blocked during cooldown
            assert lan.get('/api/snapshot', headers={'X-AirDesk-Pin': '4829'}).status_code == 429
        # Different LAN client still works with the valid PIN
        with TestClient(app, base_url='http://airdesk.test', client=('192.168.1.100', 50000)) as other:
            assert other.get('/api/snapshot', headers={'X-AirDesk-Pin': '4829'}).status_code == 200
    finally:
        reset_lan_pin_rate_limit()



def test_codex_desktop_exec_web_search_js_and_commentary(tmp_path):
    codex = tmp_path / '.codex/sessions/codex_desktop.jsonl'
    _append(
        codex,
        {'type': 'event_msg', 'payload': {'type': 'task_started'}},
        {'type': 'response_item', 'payload': {'type': 'message', 'role': 'user', 'content': [{'type': 'input_text', 'text': '# AGENTS.md instructions\n<INSTRUCTIONS>ignore me</INSTRUCTIONS>'}]}},
        {'type': 'response_item', 'payload': {'type': 'message', 'role': 'assistant', 'phase': 'commentary', 'content': [{'type': 'output_text', 'text': '我先看看项目说明和代码结构，再判断实用性。'}]}},
        {'type': 'response_item', 'payload': {'type': 'web_search_call', 'action': {'type': 'open_page', 'url': 'https://raw.githubusercontent.com/user/AirDesk/main/backend/main.py'}}},
        {'type': 'response_item', 'payload': {'type': 'web_search_call', 'action': {'type': 'search', 'query': 'site:github.com/user/AirDesk AirDesk'}}},
        {'type': 'response_item', 'payload': {'type': 'custom_tool_call', 'name': 'exec', 'input': 'rg DynamicIsland frontend/src'}},
        {'type': 'response_item', 'payload': {'type': 'function_call', 'name': 'js', 'namespace': 'mcp__cua_repl', 'arguments': json.dumps({'code': 'await cua.createBrowserTab()'})}},
        {'type': 'response_item', 'payload': {'type': 'message', 'role': 'assistant', 'phase': 'commentary', 'content': [{'type': 'output_text', 'text': '::browser-complete{title="ignore directive"}'}]}},
    )

    async def run():
        monitor = AiMonitor(tmp_path)
        await monitor.scan()
        cx = next(task for task in monitor.snapshot().tasks if task.provider == 'codex')
        assert cx.status == 'working'
        assert cx.summary == '我先看看项目说明和代码结构，再判断实用性。'
        assert cx.action_verb == '浏览' and cx.action_target == '网页验证'
        assert [(item.phase, item.verb, item.target) for item in cx.recent_trail] == [
            ('understand', '浏览', 'main.py'),
            ('understand', '搜索', 'AirDesk'),
            ('understand', '排查', '项目文件'),
            ('review', '浏览', '网页验证'),
        ]

    asyncio.run(run())



def test_auto_media_selection_prioritizes_music_and_prevents_browser_hijack():
    class FakeSession:
        def __init__(self, app: str, status: int):
            self.source_app_user_model_id = app
            self._status = status

        def get_playback_info(self):
            return SimpleNamespace(playback_status=self._status)

    PLAYING, PAUSED = 4, 5
    edge_playing = FakeSession('msedge.exe', PLAYING)
    netease_playing = FakeSession('cloudmusic.exe', PLAYING)
    netease_paused = FakeSession('cloudmusic.exe', PAUSED)
    spotify_playing = FakeSession('Spotify.exe', PLAYING)

    # 1. Even if Windows reports Edge as current_session first, a playing music app beats a browser tab.
    picked = MediaCollector._select_session([edge_playing, netease_playing], PLAYING, 'auto')
    assert picked is netease_playing

    # 2. Within the 3.5s track-skip grace window, a buffering/paused music app is shielded from a playing browser.
    picked = MediaCollector._select_session(
        [edge_playing, netease_paused], PLAYING, 'auto', sticky_source='cloudmusic.exe', sticky_grace=True
    )
    assert picked is netease_paused

    # 3. Once past the grace window, a paused music app cleanly hands over to a playing browser.
    picked = MediaCollector._select_session(
        [edge_playing, netease_paused], PLAYING, 'auto', sticky_source='cloudmusic.exe', sticky_grace=False
    )
    assert picked is edge_playing

    # 4. Same-tier stickiness: if NetEase is already playing, starting Spotify doesn't hijack it.
    picked = MediaCollector._select_session(
        [spotify_playing, netease_playing], PLAYING, 'auto', sticky_source='cloudmusic.exe', sticky_grace=True
    )
    assert picked is netease_playing

    # 5. Manual source lock always overrides auto tiering.
    picked = MediaCollector._select_session([netease_playing, edge_playing], PLAYING, 'msedge.exe')
    assert picked is edge_playing
