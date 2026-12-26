from __future__ import annotations

from typing import Literal, Optional
from pydantic import BaseModel, ConfigDict, Field, model_validator


def _to_camel(s: str) -> str:
    parts = s.split("_")
    return parts[0] + "".join(p.capitalize() for p in parts[1:])


class CamelModel(BaseModel):
    model_config = ConfigDict(
        alias_generator=_to_camel,
        populate_by_name=True,
    )


AiProvider = Literal["antigravity", "codex", "claude", "custom"]
AiTaskStatus = Literal[
    "idle",
    "thinking",
    "working",
    "waiting_user",
    "completed",
    "error",
]
LyricsStatus = Literal["none", "loading", "synced", "plain", "not_found"]


AiStepStatus = Literal["pending", "in_progress", "done", "skipped", "failed"]
AiPhase = Literal["understand", "code", "verify", "review"]


class AiStepItem(CamelModel):
    title: str
    status: AiStepStatus


class AiActivityItem(CamelModel):
    phase: AiPhase
    verb: str
    target: str
    timestamp: int


class AiTaskState(CamelModel):
    id: str
    provider: AiProvider
    label: str
    status: AiTaskStatus
    summary: str
    steps: list[AiStepItem] = Field(default_factory=list)
    step_current: Optional[int] = None
    step_total: Optional[int] = None
    progress: Optional[float] = None
    phase: Optional[AiPhase] = None
    action_verb: Optional[str] = None
    action_target: Optional[str] = None
    recent_trail: list[AiActivityItem] = Field(default_factory=list)
    touched_files: list[str] = Field(default_factory=list)
    event_seq: int = 0
    started_at: Optional[int] = None
    updated_at: int
    needs_attention: bool = False
    alert_seq: int = 0


class LyricLine(CamelModel):
    time_ms: int
    text: str
    translation: Optional[str] = None


class AudioOutputDevice(CamelModel):
    id: str
    name: str
    kind: Literal['headphones', 'speaker', 'display', 'virtual'] = 'speaker'
    is_default: bool = False


class MediaState(CamelModel):
    is_available: bool = False
    is_playing: bool = False
    title: str = ""
    artist: str = ""
    album: str = ""
    source_app: str = ""
    cover_data_url: Optional[str] = None
    position_ms: int = 0
    duration_ms: int = 0
    position_updated_at: int = 0
    seek_key: str | None = None
    lyrics: list[LyricLine] = Field(default_factory=list)
    lyrics_status: LyricsStatus = "none"
    volume: int = 60
    is_muted: bool = False
    audio_outputs: list[AudioOutputDevice] = Field(default_factory=list)
    active_audio_output_id: str | None = None
    is_liked: bool = False
    can_like: bool = False
    available_sources: list[str] = Field(default_factory=list)
    preferred_source: str = "auto"


class SystemMetrics(CamelModel):
    cpu_percent: float = 0.0
    ram_percent: float = 0.0
    ram_used_gb: float = 0.0
    ram_total_gb: float = 0.0
    gpu_available: bool = False
    gpu_name: Optional[str] = None
    gpu_percent: Optional[float] = None
    vram_used_gb: Optional[float] = None
    vram_total_gb: Optional[float] = None
    gpu_temp_c: Optional[int] = None


WeatherCondition = Literal["clear", "partly_cloudy", "cloudy", "fog", "rain", "snow", "storm"]


class WeatherState(CamelModel):
    available: bool = False
    temp_c: Optional[int] = None
    condition: WeatherCondition = "clear"
    label: str = ""
    city: str = ""
    updated_at: int = 0


class TabletBattery(CamelModel):
    percent: int = Field(ge=0, le=100)
    status: Literal['unknown', 'charging', 'discharging', 'not_charging', 'full']
    powered: bool | None = None
    temperature_c: float | None = None
    trend_minutes: int = 0
    start_percent: int | None = None
    level_history: list[tuple[int, int]] = Field(default_factory=list)


class TabletEcoOptions(CamelModel):
    wifi: bool = True
    bluetooth: bool = True
    refresh_60hz: bool = False
    dnd: bool = True
    background_sync: bool = True


DemoPreset = Literal['idle', 'music', 'ai_working', 'ai_waiting', 'ai_done']


class ConnectionMeta(CamelModel):
    server_time_ms: int
    usb_connected: bool = False
    usb_selection_required: bool = False
    device_model: Optional[str] = None
    port: int = 18720
    demo_mode: bool = False
    demo_preset: DemoPreset | None = None
    tablet_eco_mode: bool = False
    tablet_eco_applied: bool = False
    tablet_eco_status: Literal[
        'off', 'waiting', 'applying', 'enabled', 'partial', 'failed',
        'restore_pending', 'restoring', 'restore_failed', 'restored',
    ] = 'off'
    tablet_eco_options: TabletEcoOptions = Field(default_factory=TabletEcoOptions)
    tablet_eco_summary: list[str] = Field(default_factory=list)
    tablet_battery: TabletBattery | None = None
    build_id: str = ""


class AiStateEnvelope(CamelModel):
    active_task: Optional[AiTaskState] = None
    tasks: list[AiTaskState] = Field(default_factory=list)


class DailyTopTrack(CamelModel):
    title: str
    artist: str = ""
    count: int = 1


class FocusDay(CamelModel):
    minutes: int
    sessions: int


class ActivityDay(CamelModel):
    songs_played: int
    listening_minutes: int
    ai_completed: int


class DailySummary(CamelModel):
    date: str
    songs_played: int = 0
    listening_minutes: int = 0
    top_track: Optional[DailyTopTrack] = None
    ai_completed: int = 0
    ai_by_provider: dict[str, int] = Field(default_factory=dict)
    focus_minutes: int = 0
    focus_sessions: int = 0
    focus_by_label: dict[str, int] = Field(default_factory=dict)
    # Prior six local dates with activity. No historical labels or session IDs.
    focus_history: dict[str, FocusDay] = Field(default_factory=dict)
    activity_history: dict[str, ActivityDay] = Field(default_factory=dict)


class AirDeskSnapshot(CamelModel):
    media: MediaState
    ai: AiStateEnvelope
    system: SystemMetrics
    weather: Optional[WeatherState] = None
    meta: ConnectionMeta
    daily: Optional[DailySummary] = None


class AirDeskCommand(CamelModel):
    # Optional client correlation id. It is carried through the command
    # protocol so WebSocket clients can match a receipt to the originating
    # gesture without changing the command's meaning.
    command_id: str | None = Field(default=None, min_length=1, max_length=96)
    type: Literal[
        "media_play_pause",
        "media_next",
        "media_prev",
        "media_seek",
        "media_volume",
        "media_mute_toggle",
        "media_like_toggle",
        "media_set_source",
        "media_set_audio_output",
        "ai_acknowledge",
        "demo_mode",
        "tablet_eco_mode",
        "tablet_eco_options",
        "pomodoro_completed",
    ]
    volume: Optional[int] = None
    position_ms: int | None = Field(default=None, ge=0, le=2**53 - 1)
    seek_key: str | None = Field(default=None, min_length=1, max_length=64)
    minutes: Optional[int] = Field(default=None, ge=1, le=240)
    session_id: str | None = Field(default=None, min_length=1, max_length=96)
    duration_ms: int | None = Field(default=None, gt=0, le=2**53 - 1)
    ended_at: int | None = Field(default=None, gt=0, le=2**53 - 1)
    label: Optional[str] = Field(default=None, max_length=24)
    source: Optional[str] = None
    device_id: str | None = None
    task_id: Optional[str] = None
    alert_seq: int | None = Field(default=None, ge=0)
    enabled: Optional[bool] = None
    eco_options: Optional[TabletEcoOptions] = None
    preset: DemoPreset | None = None

    @model_validator(mode='after')
    def validate_focus_record(self):
        if self.type == 'pomodoro_completed':
            fields = (self.session_id, self.duration_ms, self.ended_at)
            if any(v is not None for v in fields) and None in fields:
                raise ValueError('sessionId, durationMs and endedAt must be supplied together')
        return self

    @model_validator(mode='after')
    def validate_seek(self):
        if self.type == 'media_seek' and (self.position_ms is None or not self.seek_key):
            raise ValueError('positionMs and seekKey are required for media_seek')
        return self


class AiEventInput(CamelModel):
    """External push endpoint payload (e.g., Claude Code hook or custom scripts)."""
    id: Optional[str] = None
    provider: AiProvider = "custom"
    label: Optional[str] = None
    status: AiTaskStatus = "working"
    summary: str = ""
    step_current: Optional[int] = None
    step_total: Optional[int] = None
    progress: Optional[float] = None
    needs_attention: Optional[bool] = None
