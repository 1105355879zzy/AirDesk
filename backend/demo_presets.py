from __future__ import annotations

import base64
import time
from datetime import date, timedelta

from backend.collectors.lyrics_provider import parse_lrc
from backend.schemas import (
    ActivityDay, AiActivityItem, AiStateEnvelope, AiTaskState, AudioOutputDevice, DailySummary, DailyTopTrack,
    FocusDay, MediaState, SystemMetrics, WeatherState,
)

# Original demo lyrics, timed to a simulated 36-second track.
DEMO_LRC = '''[ti:Paper Satellites]
[ar:Northbound Signals]
[00:02.00]City lights blink through the rain
[00:05.50]Sidewalk rivers spell your name
[00:09.250]Fold the dusk into a kite
[00:13.00]Send it past the sodium light
[00:17.50]Paper satellites, carry us home
[00:21.25]Over the rooftops, out on our own
[00:25.50]When the last train disappears
[00:30.00]Leave a little light right here'''
LYRICS = parse_lrc(DEMO_LRC)
DURATION = 36_000
SVG = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
<defs><linearGradient id="sky" x2="0" y2="1" gradientUnits="objectBoundingBox">
<stop stop-color="#10152e"/><stop offset="1" stop-color="#6d385e"/></linearGradient></defs>
<rect width="512" height="512" fill="url(#sky)"/>
<circle cx="339" cy="158" r="67" fill="#ffcc9d"/><path d="M0 337l85-70 53 21 68-77 66 63 65-37 175 78v197H0z" fill="#17213a"/>
<path d="M0 392l110-87 66 56 94-64 59 27 78-30 105 49v169H0z" fill="#0e1429"/>
<path d="M113 185l126-66-54 101-19-39z" fill="#fff0d0"/><path d="M166 181l73-62-62 76z" fill="#f6ae97"/>
<g fill="#ffd29e"><circle cx="53" cy="295" r="3"/><circle cx="99" cy="316" r="3"/>
<circle cx="213" cy="325" r="3"/><circle cx="426" cy="327" r="3"/></g>
<text x="34" y="430" fill="#fff0d0" font-family="sans-serif" font-weight="700" font-size="36">PAPER SATELLITES</text>
<text x="36" y="461" fill="#f6ae97" font-family="sans-serif" font-size="15" letter-spacing="4">NORTHBOUND SIGNALS</text></svg>'''
COVER = 'data:image/svg+xml;base64,' + base64.b64encode(SVG.encode()).decode('ascii')
SOURCES = ('cloudmusic.exe', 'msedge.exe')
TRACKS = ('Paper Satellites', 'Rooftop Static')
AUDIO_OUTPUTS = (
    AudioOutputDevice(id='demo:headphones', name='耳机 (Realtek USB2.0 Audio)', kind='headphones'),
    AudioOutputDevice(id='demo:speaker', name='扬声器 (EDIFIER M30 Plus)', kind='speaker'),
)


class DemoPresets:
    def __init__(self) -> None:
        self.enabled = False
        self.preset = 'idle'
        self._seq = 0
        self._started = int(time.time() * 1000)
        self._anchor = time.monotonic()
        self._position = 0
        self._playing = False
        self._volume = 68
        self._muted = False
        self._audio_output_id = AUDIO_OUTPUTS[0].id
        self._track = 0
        self._preferred_source = 'auto'
        self._liked: set[int] = set()
        self._ack: set[str] = set()

    def configure(self, enabled: bool | None, preset: str | None) -> None:
        target = enabled if enabled is not None else (True if preset else not self.enabled)
        selected = preset or self.preset
        changed = target and (not self.enabled or selected != self.preset)
        self.enabled, self.preset = target, selected
        if changed:
            self._started = int(time.time() * 1000)
            self._anchor = time.monotonic()
            self._position, self._track = 7200, 0
            self._playing = selected in ('music', 'ai_working')
            self._ack.clear()
            if selected in ('ai_waiting', 'ai_done'):
                self._seq += 1

    def _position_ms(self) -> int:
        return (self._position + (int((time.monotonic() - self._anchor) * 1000) if self._playing else 0)) % DURATION

    def seek(self, position_ms: int) -> None:
        self._position = position_ms
        self._anchor = time.monotonic()

    def control(self, operation: str, volume: int | None = None, task_id: str | None = None,
                *, source: str | None = None, device_id: str | None = None, alert_seq: int | None = None) -> bool:
        if operation == 'ai_acknowledge':
            task = next((t for t in self.ai().tasks if t.id == task_id), None)
            if task is None or (alert_seq is not None and task.alert_seq != alert_seq):
                return False
            self._ack.add(task.id)
        elif operation == 'media_volume' and volume is not None:
            self._volume = max(0, min(100, volume))
        elif operation == 'media_mute_toggle':
            self._muted = not self._muted
        elif operation == 'media_set_audio_output':
            if not any(device.id == device_id for device in AUDIO_OUTPUTS):
                return False
            self._audio_output_id = device_id
        elif operation == 'media_set_source':
            selected = (source or '').strip().lower()
            if selected not in ('auto', *SOURCES):
                return False
            self._preferred_source = selected
        elif self.preset not in ('music', 'ai_working'):
            return False
        elif operation == 'media_like_toggle':
            if self._preferred_source == 'msedge.exe':
                return False
            self._liked.symmetric_difference_update({self._track})
        elif operation == 'media_play_pause':
            self._position = self._position_ms()
            self._anchor = time.monotonic()
            self._playing = not self._playing
        elif operation in ('media_next', 'media_prev'):
            self._track = (self._track + (1 if operation == 'media_next' else -1)) % len(TRACKS)
            self._position = 0
            self._anchor = time.monotonic()
        else:
            return False
        return True

    def media(self, now: int) -> MediaState:
        fields = dict(volume=self._volume, is_muted=self._muted,
                      available_sources=list(SOURCES), preferred_source=self._preferred_source,
                      active_audio_output_id=self._audio_output_id, audio_outputs=[
                          device.model_copy(update={'is_default': device.id == self._audio_output_id})
                          for device in AUDIO_OUTPUTS
                      ])
        if self.preset not in ('music', 'ai_working'):
            return MediaState(**fields)
        source = SOURCES[0] if self._preferred_source == 'auto' else self._preferred_source
        can_like = source == SOURCES[0]
        return MediaState(is_available=True, is_playing=self._playing, title=TRACKS[self._track],
                          artist='Northbound Signals', album='Night Windows', source_app=source,
                          cover_data_url=COVER if not self._track else None,
                          position_ms=self._position_ms(), duration_ms=DURATION,
                          seek_key=f'demo:{source}:{self._track}',
                          position_updated_at=now, lyrics=LYRICS if not self._track else [],
                          lyrics_status='synced' if not self._track else 'none', can_like=can_like,
                          is_liked=can_like and self._track in self._liked, **fields)

    @staticmethod
    def daily_summary() -> DailySummary:
        today = date.today()
        return DailySummary(
            date=today.isoformat(), songs_played=14, listening_minutes=52,
            top_track=DailyTopTrack(title='Paper Satellites', artist='Northbound Signals', count=4),
            ai_completed=6, ai_by_provider={'antigravity': 3, 'codex': 2, 'claude': 1}, focus_minutes=50,
            focus_sessions=2, focus_by_label={'编码': 35, '专注': 15},
            focus_history={(today - timedelta(days=offset)).isoformat(): FocusDay(minutes=minutes, sessions=count)
                           for offset, minutes, count in [(6, 30, 1), (5, 75, 3), (3, 45, 2), (2, 110, 4), (1, 65, 3)]},
            activity_history={
                (today - timedelta(days=offset)).isoformat():
                    ActivityDay(songs_played=songs, listening_minutes=minutes, ai_completed=done)
                for offset, songs, minutes, done in [
                    (6, 8, 32, 3), (5, 22, 86, 1), (4, 18, 65, 0), (3, 6, 23, 5), (2, 12, 47, 9), (1, 25, 104, 4),
                ]
            },
        )

    def weather(self) -> WeatherState:
        return WeatherState(available=True, temp_c=21, condition='clear', label='晴', city='本地',
                            updated_at=self._started)

    def ai(self) -> AiStateEnvelope:
        specs = {
            'ai_working': [
                ('antigravity', 'Antigravity', 'working', '接入实时状态流与歌词同步', 2,
                 ('检查接口契约', '映射前端状态', '接入实时状态流与歌词同步',
                  '处理断线重连', '全量测试验收'), 8, (
                     ('understand', '查看', 'airdesk.ts', 24),
                     ('code', '编辑', 'CoverStage.tsx', 14),
                     ('code', '编辑', 'MusicLyricsView.tsx', 9),
                     ('code', '编辑', 'DynamicIsland.tsx', 0),
                 )),
                ('codex', 'Codex', 'working', '核查 WebSocket 回归测试', 0,
                 (), 4, (
                     ('understand', '查看', 'test_backend.py', 16),
                     ('understand', '排查', 'WebSocket', 8),
                     ('understand', '查看', 'ai_monitor.py', 0),
                 )),
            ],
            'ai_waiting': [
                ('claude', 'Claude Code', 'waiting_user', '请选择本次省电模式的默认档位？', 1,
                 ('核查平板配置', '确认省电策略', '落地自动恢复', '回归验收'), 6, (
                     ('understand', '查看', 'usb_manager.py', 22),
                     ('understand', '排查', '省电策略', 15),
                     ('understand', '会诊', 'Opus 方案', 7),
                 )),
                ('codex', 'Codex', 'working', '验证 USB 自动重连链路', 2,
                 ('检查设备识别', '模拟断连重连', '确认端口映射'), 9, (
                     ('understand', '查看', 'usb_manager.py', 26),
                     ('code', '编辑', 'test_backend.py', 18),
                     ('verify', '测试', '后端全量', 10),
                     ('review', '同步', 'MatePad Air', 0),
                 )),
            ],
            'ai_done': [
                ('codex', 'Codex', 'completed', '后端快照缓存与全量测试', 4,
                 ('分析快照耗时', '接入内存缓存', '校验缓存失效', '通过全量测试'), 11, (
                     ('understand', '排查', '快照耗时', 31),
                     ('code', '编辑', 'app.py', 24),
                     ('code', '编辑', 'test_backend.py', 16),
                     ('verify', '测试', '后端全量', 5),
                 )),
            ],
        }
        tasks = []
        for provider, label, status, summary, done, titles, event_seq, activities in specs.get(self.preset, []):
            total = len(titles)
            steps = [dict(title=title, status='done' if i < done else
                          'in_progress' if i == done and status != 'thinking' else 'pending')
                     for i, title in enumerate(titles)]
            trail = [AiActivityItem(phase=phase, verb=verb, target=target, timestamp=self._started - age * 1000)
                     for phase, verb, target, age in activities]
            latest = trail[-1]
            task_id = f'demo:{provider}'
            alert = status in ('waiting_user', 'completed')
            tasks.append(AiTaskState(id=task_id, provider=provider, label=label, status=status, summary=summary,
                                     steps=steps, step_current=done if total else None, step_total=total or None,
                                     progress=done / total if total else None,
                                     phase='review' if status == 'completed' else latest.phase,
                                     action_verb=None if status == 'completed' else latest.verb,
                                     action_target=None if status == 'completed' else latest.target,
                                     recent_trail=trail, touched_files=list(dict.fromkeys(
                                         item.target for item in reversed(trail) if item.verb == '编辑'
                                     ))[:6], event_seq=event_seq,
                                     started_at=self._started - 35_000, updated_at=self._started,
                                     alert_seq=self._seq if alert else 0, needs_attention=alert and task_id not in self._ack))
        return AiStateEnvelope(active_task=tasks[0] if tasks else None, tasks=tasks)

    @staticmethod
    def system() -> SystemMetrics:
        return SystemMetrics(cpu_percent=18.4, ram_percent=44.8, ram_used_gb=14.3, ram_total_gb=32,
                             gpu_available=True, gpu_name='NVIDIA GeForce RTX 4070', gpu_percent=13,
                             vram_used_gb=2.1, vram_total_gb=12, gpu_temp_c=49)
