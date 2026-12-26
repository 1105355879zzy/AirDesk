export type AiProvider = 'antigravity' | 'codex' | 'claude' | 'custom';

export type AiTaskStatus =
  | 'idle'
  | 'thinking'
  | 'working'
  | 'waiting_user'
  | 'completed'
  | 'error';

export type AiStepStatus = 'pending' | 'in_progress' | 'done' | 'skipped' | 'failed';
export type AiPhase = 'understand' | 'code' | 'verify' | 'review';

export interface AiStepItem {
  title: string;
  status: AiStepStatus;
}

export interface AiActivityItem {
  phase: AiPhase;
  verb: string;
  target: string;
  timestamp: number;
}

export interface AiTaskState {
  id: string;
  provider: AiProvider;
  label: string;
  status: AiTaskStatus;
  summary: string;
  steps?: AiStepItem[];
  stepCurrent?: number;
  stepTotal?: number;
  progress?: number; // 0..100
  phase?: AiPhase;
  actionVerb?: string;
  actionTarget?: string;
  recentTrail?: AiActivityItem[];
  touchedFiles: string[];
  eventSeq?: number;
  startedAt?: number; // Unix ms
  updatedAt: number; // Unix ms
  needsAttention: boolean;
  alertSeq: number;
}

export interface LyricLine {
  timeMs: number;
  text: string;
  translation?: string;
}

export interface AudioOutputDevice {
  id: string;
  name: string;
  kind: 'headphones' | 'speaker' | 'display' | 'virtual';
  isDefault: boolean;
}

export interface MediaState {
  isAvailable: boolean;
  isPlaying: boolean;
  title: string;
  artist: string;
  album: string;
  sourceApp: string;
  coverDataUrl?: string;
  positionMs: number;
  durationMs: number;
  positionUpdatedAt: number; // Unix ms when positionMs was sampled
  seekKey?: string | null;
  lyrics: LyricLine[];
  lyricsStatus: 'none' | 'loading' | 'synced' | 'plain' | 'not_found';
  volume: number; // 0..100
  isMuted: boolean;
  // Absent in the local bootstrap snapshot; always emitted by the backend.
  audioOutputs?: AudioOutputDevice[];
  activeAudioOutputId?: string | null;
  isLiked?: boolean;
  canLike?: boolean;
  availableSources?: string[];
  preferredSource?: string; // 'auto' or specific sourceApp
}

export interface SystemMetrics {
  cpuPercent: number;
  ramPercent: number;
  ramUsedGb: number;
  ramTotalGb: number;
  gpuAvailable: boolean;
  gpuName?: string;
  gpuPercent?: number;
  vramUsedGb?: number;
  vramTotalGb?: number;
  gpuTempC?: number;
}

export type WeatherCondition = 'clear' | 'partly_cloudy' | 'cloudy' | 'fog' | 'rain' | 'snow' | 'storm';

export interface WeatherState {
  available: boolean;
  tempC?: number;
  condition: WeatherCondition;
  label: string;
  city: string;
  updatedAt: number;
}

export interface TabletEcoOptions {
  wifi: boolean;
  bluetooth: boolean;
  refresh60hz: boolean;
  dnd: boolean;
  backgroundSync: boolean;
}

export type DemoPreset = 'idle' | 'music' | 'ai_working' | 'ai_waiting' | 'ai_done';

export interface TabletBattery {
  percent: number;
  status: 'unknown' | 'charging' | 'discharging' | 'not_charging' | 'full';
  powered: boolean | null;
  temperatureC: number | null;
  trendMinutes: number;
  startPercent: number | null;
  levelHistory?: [seconds: number, percent: number][];
}

export interface ConnectionMeta {
  serverTimeMs: number;
  usbConnected: boolean;
  usbSelectionRequired?: boolean;
  deviceModel?: string;
  port: number;
  demoMode?: boolean;
  demoPreset?: DemoPreset | null;
  tabletEcoMode?: boolean;
  tabletEcoApplied?: boolean;
  tabletEcoStatus?: 'off' | 'waiting' | 'applying' | 'enabled' | 'partial' | 'failed'
    | 'restore_pending' | 'restoring' | 'restore_failed' | 'restored';
  tabletEcoSummary?: string[];
  tabletEcoOptions?: TabletEcoOptions;
  tabletBattery?: TabletBattery | null;
  buildId?: string;
}

export interface DailyTopTrack {
  title: string;
  artist: string;
  count: number;
}

export interface DailySummary {
  date: string;
  songsPlayed: number;
  listeningMinutes: number;
  topTrack: DailyTopTrack | null;
  aiCompleted: number;
  aiByProvider: Record<string, number>;
  focusMinutes: number;
  focusSessions?: number;
  focusByLabel?: Record<string, number>;
  focusHistory?: Record<string, { minutes: number; sessions: number }>;
  activityHistory?: Record<string, { songsPlayed: number; listeningMinutes: number; aiCompleted: number }>;
}

export interface AirDeskSnapshot {
  media: MediaState;
  ai: {
    activeTask: AiTaskState | null;
    tasks: AiTaskState[];
  };
  system: SystemMetrics;
  weather?: WeatherState | null;
  meta: ConnectionMeta;
  daily?: DailySummary | null;
}

type AirDeskCommandPayload =
  | { type: 'media_play_pause' }
  | { type: 'media_next' }
  | { type: 'media_prev' }
  | { type: 'media_seek'; positionMs: number; seekKey: string }
  | { type: 'media_volume'; volume: number }
  | { type: 'media_mute_toggle' }
  | { type: 'media_like_toggle' }
  | { type: 'media_set_source'; source: string }
  | { type: 'media_set_audio_output'; deviceId: string }
  | { type: 'ai_acknowledge'; taskId: string; alertSeq: number }
  | {
      type: 'demo_mode';
      enabled: boolean;
      preset?: DemoPreset;
    }
  | { type: 'tablet_eco_mode'; enabled: boolean }
  | { type: 'tablet_eco_options'; ecoOptions: TabletEcoOptions }
  | { type: 'pomodoro_completed'; minutes: number; label?: string }
  | { type: 'pomodoro_completed'; sessionId: string; durationMs: number; endedAt: number; label: string };

export type AirDeskCommand = AirDeskCommandPayload & { commandId?: string };

export type ViewMode = 'auto' | 'clock' | 'music' | 'focus';
