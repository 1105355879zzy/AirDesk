import { useCallback, useEffect, useRef, useState } from 'react';
import type { AirDeskCommand, AirDeskSnapshot, LyricLine, ViewMode } from '../types/airdesk';
import { demoPreset, demoSystemAt, StaticDemoEngine } from '../demo/staticDemoEngine';
import { clockPreview, musicPreview, previewOnly } from './useAppearance';
import { localDateKey, type FocusSessionRecord } from './focusJournal';
import { SystemHistory } from './systemHistory';

const IS_STATIC_DEMO = import.meta.env.VITE_STATIC_DEMO === '1';

const DEFAULT_SNAPSHOT: AirDeskSnapshot = {
  media: {
    isAvailable: false,
    isPlaying: false,
    title: '',
    artist: '',
    album: '',
    sourceApp: '',
    coverDataUrl: undefined,
    positionMs: 0,
    durationMs: 0,
    positionUpdatedAt: Date.now(),
    lyrics: [],
    lyricsStatus: 'none',
    volume: 60,
    isMuted: false,
  },
  ai: {
    activeTask: null,
    tasks: [],
  },
  system: {
    cpuPercent: 0,
    ramPercent: 0,
    ramUsedGb: 0,
    ramTotalGb: 0,
    gpuAvailable: false,
  },
  meta: {
    serverTimeMs: Date.now(),
    usbConnected: false,
    port: 18720,
    demoMode: false,
  },
};

function loadStored<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function useStoredBoolean(key: string, fallback = false) {
  const [value, setValue] = useState(() => loadStored(key, fallback));
  const set = useCallback((enabled: boolean) => {
    setValue(enabled);
    try {
      localStorage.setItem(key, JSON.stringify(enabled));
    } catch {
      // Storage is optional; keep the in-memory setting.
    }
  }, [key]);
  return [value, set] as const;
}

function useLocalMinute() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    let timeout = 0;
    const sync = () => {
      window.clearTimeout(timeout);
      if (document.hidden) return;
      const time = Date.now();
      setNow(previous => Math.floor(+previous / 60_000) === Math.floor(time / 60_000) ? previous : new Date(time));
      timeout = window.setTimeout(sync, 60_000 - time % 60_000 + 8);
    };
    sync();
    document.addEventListener('visibilitychange', sync);
    return () => {
      window.clearTimeout(timeout);
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);
  return now;
}

function inNightWindow(now: Date) {
  const hour = now.getHours();
  return hour > 22 || (hour === 22 && now.getMinutes() >= 30) || hour < 7;
}

export type SystemBadgeMode = 'always' | 'auto' | 'hidden';

export interface CommandReceipt {
  commandId: string;
  ok: boolean;
  status: string;
  at: number;
}

const LAN_PIN_KEY = 'airdesk.lanPin';
const LAN_PIN_ERROR = '配对码不正确，请核对电脑托盘菜单';
const SYSTEM_BADGE_MODE_KEY = 'airdesk.systemBadgeMode';

function readSystemBadgeMode(): SystemBadgeMode {
  try {
    const mode = localStorage.getItem(SYSTEM_BADGE_MODE_KEY);
    if (mode === 'always' || mode === 'auto' || mode === 'hidden') return mode;
    if (localStorage.getItem('airdesk.showSystemBadge') === 'false' ||
        localStorage.getItem('airdesk:showSystemBadge') === 'false') return 'hidden';
  } catch {
    // Storage is optional.
  }
  return 'always';
}

function withPin(url: string, pin: string) {
  if (!pin) return url;
  const [path, hash] = url.split('#', 2);
  return `${path}${path.includes('?') ? '&' : '?'}pin=${encodeURIComponent(pin)}${hash === undefined ? '' : `#${hash}`}`;
}

export interface UseAirDeskResult {
  minute: Date;
  snapshot: AirDeskSnapshot;
  systemHistory: SystemHistory;
  hydrated: boolean;
  connected: boolean;
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  dimLevel: number;
  setDimLevel: (level: number) => void;
  pureFocus: boolean;
  setPureFocus: (enabled: boolean) => void;
  autoNightDim: boolean;
  setAutoNightDim: (enabled: boolean) => void;
  effectiveDimLevel: number;
  systemBadgeMode: SystemBadgeMode;
  setSystemBadgeMode: (mode: SystemBadgeMode) => void;
  lanAuthRequired: boolean;
  lanAuthError: string | null;
  submitLanPin: (pin: string) => Promise<boolean>;
  postControl: (cmd: AirDeskCommand, signal?: AbortSignal) => Promise<Response>;
  showTranslation: boolean;
  setShowTranslation: (show: boolean) => void;
  lyricOffsetMs: number;
  setLyricOffsetMs: (ms: number) => void;
  lyricRhythm: boolean;
  setLyricRhythm: (enabled: boolean) => void;
  isFullscreen: boolean;
  toggleFullscreen: () => Promise<boolean>;
  wakeLockActive: boolean;
  reconnect: () => void;
  commandFeedback: CommandReceipt | null;
  sendCommand: (cmd: AirDeskCommand) => string | undefined;
}

export const DEFAULT_LYRIC_OFFSET_MS = 350;

type SnapshotDelta = Partial<Omit<AirDeskSnapshot, 'media' | 'meta'>> & {
  media: Partial<AirDeskSnapshot['media']>;
  meta: Partial<AirDeskSnapshot['meta']>;
};

// Older servers send full snapshots. Preserve measured lines on that path too.
function sameLyrics(prev: LyricLine[], next: LyricLine[]) {
  return prev === next || prev.length === next.length && prev.every((line, i) =>
    line.timeMs === next[i].timeMs && line.text === next[i].text && line.translation === next[i].translation);
}

// Only durable, idempotent focus records are replayable. Media controls stay live-only.
export function useFocusSync(record: FocusSessionRecord | undefined, acknowledge: (id: string) => void,
                             { postControl, connected, lanAuthRequired, snapshot }: UseAirDeskResult) {
  const blocked = IS_STATIC_DEMO || lanAuthRequired || snapshot === DEFAULT_SNAPSHOT || snapshot.meta.demoMode;
  const retryOnConnect = useRef<(() => void) | null>(null);
  useEffect(() => {
    if (!record || blocked) return;
    let disposed = false;
    let delay = 1500;
    let retry: number | undefined;
    let request: AbortController | undefined;
    const send = async () => {
      retryOnConnect.current = null;
      const controller = new AbortController();
      request = controller;
      const timeout = window.setTimeout(() => controller.abort(), 8000);
      try {
        const response = await postControl({
          type: 'pomodoro_completed', sessionId: record.id, durationMs: record.durationMs,
          label: record.label, endedAt: record.endedAt,
        }, controller.signal);
        const receipt = response.ok ? await response.json() : null;
        if (disposed) return;
        if (receipt?.ok && receipt.status === 'recorded' && receipt.sessionId === record.id) {
          acknowledge(record.id);
          return;
        }
      } catch { /* Keep the record for retry on timeout or disconnect. */ }
      finally { window.clearTimeout(timeout); }
      if (disposed) return;
      retry = window.setTimeout(send, delay);
      retryOnConnect.current = () => {
        window.clearTimeout(retry);
        delay = 1500;
        void send();
      };
      delay = Math.min(30_000, delay * 2);
    };
    void send();
    return () => {
      disposed = true;
      retryOnConnect.current = null;
      window.clearTimeout(retry);
      request?.abort();
    };
  }, [record, acknowledge, postControl, blocked]);

  // The HTTP snapshot can arrive before the first WebSocket frame. Wake a
  // sleeping retry, but let an in-flight submission keep its own receipt.
  useEffect(() => {
    if (connected) retryOnConnect.current?.();
  }, [connected]);
}

export function useAirDesk(): UseAirDeskResult {
  const staticEngineRef = useRef<StaticDemoEngine | null>(null);
  if (IS_STATIC_DEMO && !staticEngineRef.current) staticEngineRef.current = new StaticDemoEngine();
  const [snapshot, setSnapshot] = useState<AirDeskSnapshot>(() =>
    staticEngineRef.current ? staticEngineRef.current.snapshot() : DEFAULT_SNAPSHOT,
  );
  const [hydrated, setHydrated] = useState(IS_STATIC_DEMO);
  const [connected, setConnected] = useState(IS_STATIC_DEMO);
  const [systemHistory] = useState(() => new SystemHistory());

  useEffect(() => {
    if (IS_STATIC_DEMO) return;
    const id = window.setTimeout(() => setHydrated(true), 800);
    return () => window.clearTimeout(id);
  }, []);
  const [lanPin, setLanPin] = useState(() => {
    try { return localStorage.getItem(LAN_PIN_KEY) ?? ''; } catch { return ''; }
  });
  const [lanAuthRequired, setLanAuthRequired] = useState(false);
  const [lanAuthError, setLanAuthError] = useState<string | null>(null);

  const [viewMode, setViewModeState] = useState<ViewMode>(() => {
    if (new URLSearchParams(location.search).has('focusPreview')) return 'focus';
    if (clockPreview) return 'clock';
    if (musicPreview) return 'music';
    if (IS_STATIC_DEMO && demoPreset()) return 'auto';
    return loadStored<ViewMode>('airdesk:viewMode', 'auto');
  });
  const [dimLevel, setDimLevelState] = useState<number>(() =>
    loadStored<number>('airdesk:dimLevel', 0)
  );
  const [pureFocus, setPureFocus] = useStoredBoolean('airdesk:pureFocus');
  const [autoNightDim, setAutoNightDim] = useStoredBoolean('airdesk:autoNightDim');
  const minute = useLocalMinute();
  const effectiveDimLevel = Math.max(dimLevel, autoNightDim && inNightWindow(minute) ? 0.32 : 0);

  const [systemBadgeMode, setSystemBadgeMode] = useState(readSystemBadgeMode);
  useEffect(() => {
    try {
      localStorage.setItem(SYSTEM_BADGE_MODE_KEY, systemBadgeMode);
    } catch {
      // Storage is optional.
    }
  }, [systemBadgeMode]);
  const [showTranslation, setShowTranslationState] = useState<boolean>(() =>
    loadStored<boolean>('airdesk:showTranslation', true)
  );
  const [lyricOffsetMs, setLyricOffsetMsState] = useState<number>(() =>
    loadStored<number>('airdesk:lyricOffsetMs', DEFAULT_LYRIC_OFFSET_MS)
  );
  const [lyricRhythm, setLyricRhythmState] = useState<boolean>(() =>
    loadStored<boolean>('airdesk:lyricRhythm', true)
  );
  const [isFullscreen, setIsFullscreen] = useState<boolean>(
    () => Boolean(document.fullscreenElement)
  );
  const [wakeLockActive, setWakeLockActive] = useState(false);
  const [commandFeedback, setCommandFeedback] = useState<CommandReceipt | null>(null);

  const wsRef = useRef<WebSocket | null>(null);
  const initialBuildIdRef = useRef('');
  const reloadingRef = useRef(false);
  const mediaRef = useRef(snapshot.media);
  const serverPositionRef = useRef(0);
  const trackKeyRef = useRef('');
  const seekSync = useRef<{ key: string; until: number } | null>(null);
  const commandSeq = useRef(0);
  const commandTimers = useRef(new Map<string, number>());
  const reconnectRef = useRef<(() => void) | null>(null);

  const settleCommand = useCallback((receipt: Omit<CommandReceipt, 'at'>) => {
    const timer = commandTimers.current.get(receipt.commandId);
    if (timer !== undefined) {
      window.clearTimeout(timer);
      commandTimers.current.delete(receipt.commandId);
    }
    setCommandFeedback({ ...receipt, at: Date.now() });
  }, []);

  useEffect(() => () => {
    commandTimers.current.forEach(timer => window.clearTimeout(timer));
    commandTimers.current.clear();
  }, []);

  const setViewMode = useCallback((mode: ViewMode) => {
    setViewModeState(mode);
    if (previewOnly) return;
    try {
      localStorage.setItem('airdesk:viewMode', JSON.stringify(mode));
    } catch {
      // ignore storage errors
    }
  }, []);

  const setDimLevel = useCallback((level: number) => {
    const clamped = Math.max(0, Math.min(0.75, level));
    setDimLevelState(clamped);
    try {
      localStorage.setItem('airdesk:dimLevel', JSON.stringify(clamped));
    } catch {
      // ignore
    }
  }, []);

  const submitLanPin = useCallback(async (pin: string) => {
    const trimmed = pin.trim();
    setLanAuthError(null);
    try {
      const response = await fetch(`/api/lan-status?pin=${encodeURIComponent(trimmed)}`, { cache: 'no-store' });
      if (response.ok && (await response.json()).authorized === true) {
        try { localStorage.setItem(LAN_PIN_KEY, trimmed); } catch { /* Storage is optional. */ }
        setLanPin(trimmed);
        setLanAuthRequired(false);
        return true;
      }
    } catch {
      // Keep the overlay open so the PIN can be retried.
    }
    setLanAuthError(LAN_PIN_ERROR);
    return false;
  }, []);

  const setShowTranslation = useCallback((show: boolean) => {
    setShowTranslationState(show);
    try {
      localStorage.setItem('airdesk:showTranslation', JSON.stringify(show));
    } catch {
      // ignore
    }
  }, []);

  const setLyricOffsetMs = useCallback((ms: number) => {
    const clamped = Math.max(-5000, Math.min(5000, Math.round(ms)));
    setLyricOffsetMsState(clamped);
    try {
      localStorage.setItem('airdesk:lyricOffsetMs', JSON.stringify(clamped));
    } catch {
      // ignore
    }
  }, []);

  const setLyricRhythm = useCallback((enabled: boolean) => {
    setLyricRhythmState(enabled);
    try {
      localStorage.setItem('airdesk:lyricRhythm', JSON.stringify(enabled));
    } catch {
      // ignore
    }
  }, []);

  // HTTP bootstrap also detects PIN rejection when a browser reports a refused WS upgrade as 1006.
  useEffect(() => {
    if (lanAuthRequired) return;
    let stopped = false;
    let attempt = 0;
    let reconnectTimer: number | undefined;
    let snapshotRequest: AbortController | undefined;
    let lastMessageAt = 0;
    let watchdog: number | undefined;
    let deferred: AirDeskSnapshot | undefined;

    const stop = () => {
      stopped = true;
      window.clearTimeout(reconnectTimer);
      window.clearInterval(watchdog);
      snapshotRequest?.abort();
      const ws = wsRef.current;
      wsRef.current = null;
      ws?.close();
    };

    const disconnect = () => {
      deferred = undefined;
      systemHistory.disconnect();
      setConnected(false);
      const positionMs = serverPositionRef.current;
      setSnapshot(prev => prev.media.positionMs === positionMs ? prev
        : { ...prev, media: { ...prev.media, positionMs } });
    };

    const requirePin = () => {
      stop();
      disconnect();
      setLanAuthRequired(true);
    };

    const applySnapshot = (data: AirDeskSnapshot, interpolate = true, delta?: SnapshotDelta) => {
      if (!data?.media || !data.ai || !data.system || !data.meta) return false;
      const buildId = data.meta.buildId;
      if (typeof buildId === 'string' && buildId) {
        if (!initialBuildIdRef.current) {
          initialBuildIdRef.current = buildId;
        } else if (initialBuildIdRef.current !== buildId && !reloadingRef.current) {
          reloadingRef.current = true;
          window.location.reload();
          return false;
        }
      }

      const receivedAt = Date.now();
      systemHistory.record(data.system, data.meta.serverTimeMs, Boolean(data.meta.demoMode));
      const prevMedia = mediaRef.current;
      const nextKey = `${data.media.title}|${data.media.artist}|${data.media.durationMs}`;
      const samePlayingTrack = nextKey === trackKeyRef.current && prevMedia.sourceApp === data.media.sourceApp &&
        prevMedia.isPlaying && data.media.isPlaying;
      const estimatedPos = Math.min(
        prevMedia.durationMs > 0 ? prevMedia.durationMs : Number.MAX_SAFE_INTEGER,
        prevMedia.positionMs + Math.max(0, receivedAt - prevMedia.positionUpdatedAt),
      );
      // SMTC may acknowledge before its timeline updates. Trust incoming anchors
      // briefly after a scrub, even when the jump is smaller than the jitter filter.
      const scrub = seekSync.current;
      if (scrub && (scrub.key !== data.media.seekKey || receivedAt > scrub.until)) seekSync.current = null;
      const keepAnchor = interpolate && !seekSync.current && samePlayingTrack &&
        Math.abs(data.media.positionMs - estimatedPos) < 450;
      const anchorPos = keepAnchor ? estimatedPos : data.media.positionMs;
      trackKeyRef.current = nextKey;
      serverPositionRef.current = data.media.positionMs;

      // The playing view already advances from its local anchor. Keep that
      // reference across normal heartbeats; seeks and pauses still replace it.
      const reuseMedia = delta && Object.keys(delta.media).every(k => k === 'positionMs' || k === 'positionUpdatedAt') &&
        ((keepAnchor && data.media.durationMs > 0) || (!data.media.isPlaying && prevMedia.positionMs === anchorPos));
      if (reuseMedia && Object.keys(delta).every(k => k === 'meta' || k === 'media') &&
          Object.keys(delta.meta).every(k => k === 'serverTimeMs')) return true;

      const { coverDataUrl } = data.media;
      const media = reuseMedia ? prevMedia : {
        ...data.media,
        lyrics: sameLyrics(prevMedia.lyrics, data.media.lyrics) ? prevMedia.lyrics : data.media.lyrics,
        coverDataUrl: coverDataUrl?.startsWith('/api/cover/') ? withPin(coverDataUrl, lanPin) : coverDataUrl,
        positionMs: anchorPos,
        positionUpdatedAt: receivedAt,
      };
      mediaRef.current = media;
      setSnapshot({ ...data, media });
      setHydrated(true);
      return true;
    };

    const connect = () => {
      if (stopped) return;
      snapshotRequest?.abort();
      const request = new AbortController();
      snapshotRequest = request;
      let receivedFrame = false;
      void fetch('/api/snapshot', {
        cache: 'no-store',
        headers: lanPin ? { 'X-AirDesk-Pin': lanPin } : undefined,
        signal: request.signal,
      }).then(async (response) => {
        if (stopped || request.signal.aborted) return;
        if (response.status === 401) {
          requirePin();
        } else if (response.ok && !receivedFrame) {
          const data = await response.json() as AirDeskSnapshot;
          if (!stopped && !request.signal.aborted && !receivedFrame) applySnapshot(data, false);
        }
      }).catch(() => { /* The WebSocket retry also retries the snapshot. */ });

      const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      // The first frame on each connection is complete. Keep its wire values
      // separate from local timestamps and PIN-decorated cover URLs.
      let base: AirDeskSnapshot | undefined;
      const ws = new WebSocket(withPin(`${protocol}//${window.location.host}/ws?compact=1`, lanPin));
      wsRef.current = ws;
      lastMessageAt = Date.now();
      // A broken USB tunnel can accept TCP without completing the handshake.
      // Watch both that first frame and subsequent heartbeats.
      watchdog = window.setInterval(() => {
        if (wsRef.current === ws && Date.now() - lastMessageAt > 8000) reconnectNow();
      }, 3000);

      ws.onopen = () => {
        if (stopped || wsRef.current !== ws) return;
        lastMessageAt = Date.now();
      };

      ws.onmessage = (event) => {
        if (stopped || wsRef.current !== ws) return;
        lastMessageAt = Date.now();
        try {
          const frame: AirDeskSnapshot | { delta: SnapshotDelta } | {
            kind: 'command_receipt'; commandId?: string; ok?: boolean; status?: string;
          } = JSON.parse(event.data);
          if ('kind' in frame && frame.kind === 'command_receipt') {
            if (frame.commandId) settleCommand({
              commandId: frame.commandId,
              ok: frame.ok === true,
              status: frame.status || (frame.ok ? 'applied' : 'failed'),
            });
            return;
          }
          const snapshotFrame = frame as AirDeskSnapshot | { delta: SnapshotDelta };
          const delta = 'delta' in snapshotFrame ? snapshotFrame.delta : undefined;
          if ('delta' in snapshotFrame) {
            if (!base || !snapshotFrame.delta?.media || !snapshotFrame.delta.meta) return ws.close();
            base = { ...base, ...snapshotFrame.delta, media: { ...base.media, ...snapshotFrame.delta.media },
              meta: { ...base.meta, ...snapshotFrame.delta.meta } };
          } else {
            base = snapshotFrame;
          }
          if (document.hidden && receivedFrame) {
            deferred = base;
            return;
          }
          if (!applySnapshot(base, receivedFrame, delta)) return;
          receivedFrame = true;
          attempt = 0;
          setConnected(true);
        } catch {
          // A missed delta would leave the connection out of sync.
          ws.close();
        }
      };

      ws.onclose = (event) => {
        if (stopped || wsRef.current !== ws) return;
        window.clearInterval(watchdog);
        wsRef.current = null;
        if (event.code === 4401) {
          requirePin();
          return;
        }
        disconnect();
        const delay = Math.min(4000, 600 + attempt * 500);
        attempt += 1;
        reconnectTimer = window.setTimeout(connect, delay);
      };
    };

    const reconnectNow = () => {
      if (stopped) return;
      window.clearTimeout(reconnectTimer);
      window.clearInterval(watchdog);
      const ws = wsRef.current;
      wsRef.current = null;
      disconnect();
      // Don't wait for a close handshake on a half-open socket.
      ws?.close();
      connect();
    };
    reconnectRef.current = reconnectNow;

    const recoverConnection = () => {
      const ws = wsRef.current;
      if (!ws || ws.readyState >= WebSocket.CLOSING || Date.now() - lastMessageAt > 5000) {
        reconnectNow();
      }
    };
    const onVisibilityChange = () => {
      if (document.hidden) return;
      if (deferred) {
        applySnapshot(deferred);
        deferred = undefined;
      }
      recoverConnection();
    };

    if (IS_STATIC_DEMO) {
      const engine = staticEngineRef.current;
      if (engine) {
        const snap = engine.snapshot();
        for (let ago = 60_000; ago >= 0; ago -= 1500) {
          const at = snap.meta.serverTimeMs - ago;
          systemHistory.record(demoSystemAt(at), at, true);
        }
        mediaRef.current = snap.media;
        serverPositionRef.current = snap.media.positionMs;
        setSnapshot(snap);
        setHydrated(true);
        setConnected(true);
        let day = snap.daily?.date;
        const tick = () => {
          if (document.hidden) return;
          const at = Date.now();
          const system = demoSystemAt(at);
          systemHistory.record(system, at, true);
          if (day !== localDateKey(at)) {
            const next = engine.snapshot(at);
            day = next.daily?.date;
            setSnapshot(next);
            return;
          }
          setSnapshot(prev => ({ ...prev, system }));
        };
        const timer = window.setInterval(tick, 1500);
        document.addEventListener('visibilitychange', tick);
        const changeCover = (event: Event) => {
          const cover: unknown = (event as CustomEvent).detail;
          if (cover !== null && (typeof cover !== 'string' || !/^data:image\/(jpeg|png|webp);base64,/.test(cover))) return;
          engine.studioCover = cover ?? undefined;
          setSnapshot(engine.snapshot());
        };
        if (import.meta.env.VITE_COVER_STUDIO === '1') {
          window.addEventListener('studio-cover', changeCover);
          window.dispatchEvent(new Event('studio-ready'));
        }
        return () => {
          window.clearInterval(timer);
          document.removeEventListener('visibilitychange', tick);
          if (import.meta.env.VITE_COVER_STUDIO === '1') window.removeEventListener('studio-cover', changeCover);
        };
      }
      return;
    }

    // Navigation can freeze a page with a live socket in the back/forward
    // cache. Leave ordinary background tabs alone; a restored page needs a
    // fresh full frame before it can accept deltas again.
    let away = false;
    const leavePage = () => {
      if (stopped) return;
      away = true;
      stop();
      disconnect();
    };
    const resumePage = () => {
      if (!away) return;
      away = false;
      stopped = false;
      attempt = 0;
      connect();
    };
    window.addEventListener('pagehide', leavePage);
    window.addEventListener('pageshow', resumePage);
    window.addEventListener('online', recoverConnection);
    document.addEventListener('visibilitychange', onVisibilityChange);
    connect();
    return () => {
      window.removeEventListener('pagehide', leavePage);
      window.removeEventListener('pageshow', resumePage);
      window.removeEventListener('online', recoverConnection);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      stop();
      reconnectRef.current = null;
    };
  }, [lanPin, lanAuthRequired, settleCommand, systemHistory]);

  // A request can resolve after the page went into the background. A late
  // release from that visit must not clear the current visit's lock.
  useEffect(() => {
    if (!navigator.wakeLock) return;
    let sentinel: WakeLockSentinel | null = null;
    let pending: symbol | null = null;
    const release = () => {
      pending = null;
      const old = sentinel;
      sentinel = null;
      if (old && !old.released) void old.release();
    };
    const sync = async () => {
      if (document.hidden) {
        release();
        setWakeLockActive(false);
        return;
      }
      if (pending || (sentinel && !sentinel.released)) return;
      const request = Symbol();
      pending = request;
      try {
        const lock = await navigator.wakeLock.request('screen');
        if (pending !== request || document.hidden || lock.released) {
          if (!lock.released) void lock.release();
          return;
        }
        sentinel = lock;
        setWakeLockActive(true);
        lock.addEventListener('release', () => {
          if (sentinel !== lock) return;
          sentinel = null;
          setWakeLockActive(false);
        }, { once: true });
      } catch {
        if (pending === request) setWakeLockActive(false);
      } finally {
        if (pending === request) pending = null;
      }
    };

    void sync();
    document.addEventListener('visibilitychange', sync);
    return () => {
      document.removeEventListener('visibilitychange', sync);
      release();
    };
  }, []);

  // Fullscreen listener
  useEffect(() => {
    const onFs = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
      return true;
    } catch {
      return false;
    }
  }, []);

  const applyStaticCommand = useCallback((cmd: AirDeskCommand): boolean => {
    const engine = staticEngineRef.current;
    if (!engine) return false;
    const ok = engine.apply(cmd);
    const next = engine.snapshot();
    mediaRef.current = next.media;
    serverPositionRef.current = next.media.positionMs;
    setSnapshot(next);
    return ok;
  }, []);

  const postControl = useCallback((cmd: AirDeskCommand, signal?: AbortSignal) => {
    if (IS_STATIC_DEMO) {
      const ok = applyStaticCommand(cmd);
      const receipt = { ok, status: ok ? 'applied' : 'failed' };
      return Promise.resolve(new Response(JSON.stringify(receipt), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }));
    }
    if (cmd.type === 'media_seek') seekSync.current = { key: cmd.seekKey, until: Date.now() + 3000 };
    return fetch('/api/control', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...(lanPin ? { 'X-AirDesk-Pin': lanPin } : {}) },
      body: JSON.stringify(cmd),
      signal,
    });
  }, [applyStaticCommand, lanPin]);

  const sendCommand = useCallback((cmd: AirDeskCommand) => {
    const commandId = `cmd-${Date.now().toString(36)}-${(++commandSeq.current).toString(36)}`;
    const outgoing = { ...cmd, commandId } as AirDeskCommand;
    const timeout = window.setTimeout(() => {
      if (!commandTimers.current.has(commandId)) return;
      commandTimers.current.delete(commandId);
      setCommandFeedback({ commandId, ok: false, status: 'timeout', at: Date.now() });
    }, 5000);
    commandTimers.current.set(commandId, timeout);

    if (IS_STATIC_DEMO) {
      const ok = applyStaticCommand(outgoing);
      settleCommand({ commandId, ok, status: ok ? 'applied' : 'failed' });
      return commandId;
    }
    if (lanAuthRequired) {
      window.clearTimeout(timeout);
      commandTimers.current.delete(commandId);
      setCommandFeedback({ commandId, ok: false, status: 'lan_auth_required', at: Date.now() });
      return undefined;
    }
    const ws = wsRef.current;
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify(outgoing));
      return commandId;
    }
    void postControl(outgoing).then(async response => {
      let receipt: { ok?: boolean; status?: string } | null = null;
      try { receipt = await response.json() as { ok?: boolean; status?: string }; } catch { /* handled below */ }
      settleCommand({
        commandId,
        ok: response.ok && receipt?.ok !== false,
        status: receipt?.status || (response.ok ? 'applied' : 'failed'),
      });
    }).catch(() => settleCommand({ commandId, ok: false, status: 'offline' }));
    return commandId;
  }, [applyStaticCommand, lanAuthRequired, postControl, settleCommand]);

  const reconnect = useCallback(() => reconnectRef.current?.(), []);

  return {
    minute,
    snapshot,
    systemHistory,
    hydrated,
    connected,
    viewMode,
    setViewMode,
    dimLevel,
    setDimLevel,
    pureFocus,
    setPureFocus,
    autoNightDim,
    setAutoNightDim,
    effectiveDimLevel,
    systemBadgeMode,
    setSystemBadgeMode,
    lanAuthRequired,
    lanAuthError,
    submitLanPin,
    postControl,
    showTranslation,
    setShowTranslation,
    lyricOffsetMs,
    setLyricOffsetMs,
    lyricRhythm,
    setLyricRhythm,
    isFullscreen,
    toggleFullscreen,
    wakeLockActive,
    reconnect,
    commandFeedback,
    sendCommand,
  };
}
