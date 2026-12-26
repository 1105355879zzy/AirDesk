import { lazy, memo, Suspense, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { withDemoSessions } from './demo/staticDemoEngine';
import { useAirDesk, useFocusSync, useStoredBoolean } from './hooks/useAirDesk';
import { loadSignals, type MetricId, type OpenHistory } from './hooks/systemHistory';
import { looksPreview, MUSIC_LAYOUTS, useAppearance, type Appearance } from './hooks/useAppearance';
import type { AppearanceTrial } from './components/AppearanceGallery';
import { usePomodoro } from './hooks/usePomodoro';
import { useSheet, useSheetCover } from './hooks/useSheet';
import { VerseFonts } from './hooks/useVerseFonts';
import { localDateKey } from './hooks/focusJournal';
import FluidAmbient from './components/FluidAmbient';
import DynamicIsland from './components/DynamicIsland';
import ClockView from './components/ClockView';
import { localDay, MARK_KEY, readMark } from './components/calendar';
import FocusView from './components/FocusView';
import { readFocusPreview } from './components/focus/preview';
import MusicLyricsView from './components/MusicLyricsView';
import { useCoverJourney } from './components/useCoverJourney';
import SystemBadge from './components/SystemBadge';
import QuickBar from './components/QuickBar';
import type { MediaState, ViewMode } from './types/airdesk';

const IS_STATIC_DEMO = import.meta.env.VITE_STATIC_DEMO === '1';
const CalendarView = lazy(() => import('./components/CalendarView'));
const DailyFootprintCard = lazy(() => import('./components/DailyFootprintCard'));
const AlbumSleeve = lazy(() => import('./components/AlbumSleeve'));
const AppearanceGallery = lazy(() => import('./components/AppearanceGallery'));
const HardwareTrend = lazy(() => import('./components/HardwareTrend'));
const CAPTURE = IS_STATIC_DEMO && new URLSearchParams(location.search).get('capture') === '1';
const LINGER_PLAYING_MS = 20000;
const LINGER_EMPTY_MS = 10000;
const TRACK_GAP_MS = 720;
const FOCUS_EXCLUSION = 'button, input, a, select, textarea, [contenteditable], [data-cover-gesture], [role="slider"], [role="dialog"]';
const isBackground = (target: EventTarget) => target instanceof Element && !target.closest(FOCUS_EXCLUSION);

// Deliver the hide once (stop playback cues, gestures and canvas work), then
// keep the outgoing frame for the crossfade without replaying every heartbeat.
const ViewLayer = memo(function ViewLayer({ page, scene, visible, blocked, covered, children }: {
  page: Exclude<ViewMode, 'auto'>; scene: string; visible: boolean; blocked: boolean; covered: boolean; children: ReactNode;
}) {
  // Keep a visited page warm unless its artwork changed while offscreen.
  // Otherwise returning would show the old scene and then play a second fade.
  const [retained, setRetained] = useState(visible ? scene : null);
  const layer = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    // A retained page can reverse its CSS fade from the current brightness.
    // Only newly mounted content lacks a previous frame in WebView 114.
    if (!visible || retained === scene) return;
    const root = layer.current;
    if (!root?.closest('[data-manual-switch=true]') || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const content = root.querySelector<HTMLElement>('.ad-burn, .ad-focus-face, .ad-music-grid, .ad-standby-info');
    const fade = content?.animate([{ opacity: 0 }, { opacity: 1 }],
      { duration: 155, delay: 48, easing: 'cubic-bezier(.21,.8,.39,1)', fill: 'backwards' });
    return () => fade?.cancel();
  }, [visible]);
  useEffect(() => {
    setRetained(last => visible || last === scene ? scene : null);
  }, [visible, scene]);
  return (
    <section ref={layer} className="ad-view-layer absolute inset-0 z-10" data-page={page} data-covered={covered || undefined} aria-hidden={!visible} inert={!visible || blocked}>
      {(visible || retained === scene) && children}
    </section>
  );
}, (prev, next) => prev.visible === next.visible && prev.scene === next.scene &&
  (!next.visible || (prev.covered && next.covered)));

/** Auto-mode resolver: stay in music view while playing, and renew linger whenever the track changes so skips never flash ClockView. */
function useAutoMusic(isAvailable: boolean, isPlaying: boolean, trackKey: string): boolean {
  const playing = isAvailable && isPlaying;
  const [lingering, setLingering] = useState(playing);
  const wasActiveRef = useRef(playing);
  if (playing) wasActiveRef.current = true;

  useEffect(() => {
    if (playing) {
      setLingering(true);
      return;
    }
    if (!wasActiveRef.current) return;
    setLingering(true);
    const delay = isAvailable ? LINGER_PLAYING_MS : LINGER_EMPTY_MS;
    const id = window.setTimeout(() => {
      wasActiveRef.current = false;
      setLingering(false);
    }, delay);
    return () => window.clearTimeout(id);
  }, [playing, isAvailable, trackKey]);

  return playing || lingering;
}

// Some players briefly drop their session between tracks. Hold only the
// presentation, never the live source used for controls or auto mode.
function useCoverContinuity(media: MediaState, enabled: boolean) {
  const last = useRef<MediaState | null>(null);
  const [still, setStill] = useState<MediaState | null>(null);
  const previous = enabled && !media.isAvailable ? last.current : null;
  const gap = previous && (media.preferredSource ?? 'auto') === (previous.preferredSource ?? 'auto')
    ? previous : null;
  useLayoutEffect(() => {
    if (!gap) last.current = enabled && media.isAvailable && media.title ? media : null;
  }, [media, enabled, gap]);
  useLayoutEffect(() => {
    if (!gap) {
      setStill(null);
      return;
    }
    const elapsed = gap.isPlaying ? Math.max(0, Date.now() - gap.positionUpdatedAt) : 0;
    setStill({
      ...gap,
      positionMs: Math.min(gap.durationMs || Infinity, gap.positionMs + elapsed),
    });
    const timer = window.setTimeout(() => {
      last.current = null;
      setStill(null);
    }, TRACK_GAP_MS);
    return () => window.clearTimeout(timer);
  }, [gap]);
  return gap ? still ?? gap : media;
}

function LanPinOverlay({ submitLanPin, error }: {
  submitLanPin: (pin: string) => Promise<boolean>;
  error: string | null;
}) {
  const [pin, setPin] = useState('');
  const [submitting, setSubmitting] = useState(false);

  return (
    <div className="fixed inset-0 z-[70] grid place-items-center bg-black/60 p-4 backdrop-blur-sm">
      <form
        role="dialog"
        aria-modal="true"
        aria-labelledby="lan-pin-label"
        className="ad-obsidian w-full max-w-[340px] rounded-[24px] !bg-[#0b0d13]/96 p-6"
        onSubmit={async (e) => {
          e.preventDefault();
          if (submitting || pin.length !== 4) return;
          setSubmitting(true);
          if (!(await submitLanPin(pin))) setSubmitting(false);
        }}
      >
        <label id="lan-pin-label" htmlFor="lan-pin" className="text-sm text-white/85">
          输入电脑托盘中的 4 位局域网配对码
        </label>
        <input
          autoFocus
          id="lan-pin"
          type="password"
          inputMode="numeric"
          autoComplete="off"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'lan-pin-error' : undefined}
          maxLength={4}
          value={pin}
          onChange={(e) => setPin(e.currentTarget.value.replace(/\D/g, ''))}
          className="mt-4 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-center font-mono text-lg tracking-[0.28em] focus:border-white/35 focus:outline-none"
        />
        {error && <p id="lan-pin-error" role="alert" className="mt-2 text-xs text-rose-200/85">{error}</p>}
        <button type="submit" disabled={submitting || pin.length !== 4} className="mt-4 w-full rounded-full bg-white/10 py-2 text-sm text-white/90 hover:bg-white/15 disabled:opacity-40">
          {submitting ? '正在验证…' : '连接'}
        </button>
      </form>
    </div>
  );
}

export default function App() {
  const desk = useAirDesk();
  const {
    snapshot,
    hydrated,
    connected,
    viewMode: savedView,
    setViewMode: saveViewMode,
    dimLevel,
    setDimLevel,
    effectiveDimLevel,
    autoNightDim,
    setAutoNightDim,
    pureFocus,
    setPureFocus,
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
    reconnect,
    commandFeedback,
    sendCommand,
  } = desk;
  const pomodoro = usePomodoro(!IS_STATIC_DEMO && snapshot.meta.demoMode);
  const daily = useMemo(() => IS_STATIC_DEMO && snapshot.daily
    ? withDemoSessions(snapshot.daily, pomodoro.todaySessions) : snapshot.daily,
  [snapshot.daily, pomodoro.todaySessions]);
  const looks = useAppearance();
  const { value: lookGroup, active: editingLooks, leaving: leavingLooks, show: setLookGroup, dismiss: dismissLooks } =
    useSheet<keyof Appearance | 'outfit'>(() => looksPreview ? 'outfit' : null);
  const { value: trial, active: activeTrial, show: setTrial, dismiss: coverTrial } = useSheet<AppearanceTrial>(() => null);
  const captureTrial = useRef<() => void>(null);
  // Borrow the existing layer. A preview never writes the preferred view,
  // starts another player or replaces the user's focus session.
  const preview = editingLooks && !lanAuthRequired && !pureFocus ? trial : null;
  const { active: sleeveOpen, value: sleeve, leaving: leavingSleeve, show: setSleeve, dismiss: dismissSleeve } =
    useSheet<HTMLButtonElement>(() => null);
  const closeSleeve = useCallback(() => {
    dismissSleeve();
    requestAnimationFrame(() => {
      const target = sleeve?.isConnected ? sleeve : document.querySelector<HTMLElement>('.ad-open-sleeve');
      if (!target?.closest('[inert]')) target?.focus({ preventScroll: true });
    });
  }, [dismissSleeve, sleeve]);
  // A page still contributes its last frame while the next one comes in.
  // Keep that frame in the same outfit for the whole trial.
  const { clock: clockScene, focus: focusScene, music: musicLayout } = preview?.draft ?? looks.current;
  useFocusSync(pomodoro.pending, pomodoro.acknowledge, desk);
  const [manualSwitch, setManualSwitch] = useState(false);
  const switchTimer = useRef<number>(undefined);
  // Opening the current song is a short visit. Only the dock changes the
  // preferred page, so a reload during a visit still opens the original view.
  const [visitingMusic, setVisitingMusic] = useState(false);
  const musicOrigin = visitingMusic && (savedView === 'clock' || savedView === 'focus') ? savedView : null;
  const viewMode = musicOrigin ? 'music' : savedView;
  const markSwitch = useCallback(() => {
    setManualSwitch(true);
    window.clearTimeout(switchTimer.current);
    switchTimer.current = window.setTimeout(() => setManualSwitch(false), 420);
  }, []);
  const setViewMode = useCallback((mode: ViewMode) => {
    markSwitch();
    setVisitingMusic(false);
    saveViewMode(mode);
  }, [markSwitch, saveViewMode]);
  const openMusic = useCallback(() => { markSwitch(); setVisitingMusic(true); }, [markSwitch]);
  const returnFromMusic = useCallback(() => { markSwitch(); setVisitingMusic(false); }, [markSwitch]);
  const followPlayback = useCallback(() => setViewMode('auto'), [setViewMode]);
  const openTimerPage = useCallback(() => {
    if (musicOrigin === 'focus') returnFromMusic();
    else setViewMode('focus');
  }, [musicOrigin, returnFromMusic, setViewMode]);
  useEffect(() => () => window.clearTimeout(switchTimer.current), []);

  const { active: dailyEntry, value: daySheet, leaving: leavingDay, show: setDailyEntry, dismiss: dismissDay } =
    useSheet<{ date?: string }>(() => null);
  const [mark, setMark] = useState(() => IS_STATIC_DEMO && new URLSearchParams(location.search).get('daymarkPreview') === '1'
    ? { name: '极光观测日', day: localDay(new Date()) + 31 } : readMark());
  const [calendarOpen, setCalendarOpen] = useState(() =>
    IS_STATIC_DEMO && new URLSearchParams(location.search).get('calendarPreview') === '1');
  const openCalendar = useCallback(() => setCalendarOpen(true), []);
  const closeCalendar = useCallback(() => {
    setCalendarOpen(false);
    requestAnimationFrame(() => {
      const date = document.querySelector<HTMLElement>('.ad-open-calendar');
      const trigger = date && !date.closest('[inert]') ? date : document.getElementById('dock-trigger');
      trigger?.focus({ preventScroll: true });
    });
  }, []);
  useEffect(() => {
    const sync = (e: StorageEvent) => {
      if (e.key === MARK_KEY || e.key === null) setMark(readMark());
    };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);
  const { active: hardwareMetric, value: metricSheet, leaving: leavingMetric, show: setHardwareMetric, dismiss: dismissMetric } =
    useSheet<MetricId>(() => {
      if (!IS_STATIC_DEMO) return null;
      const id = new URLSearchParams(location.search).get('hardwarePreview');
      if (id === '1' || id === 'CPU') return 'CPU';
      return id === 'GPU' || id === 'RAM' || id === 'VRAM' || id === 'TEMP' ? id : null;
    });
  const hardwareTrigger = useRef<HTMLButtonElement | null>(null);
  const openHardware = useCallback<OpenHistory>((metric, trigger) => {
    hardwareTrigger.current = trigger;
    setHardwareMetric(metric);
  }, [setHardwareMetric]);
  const closeHardware = useCallback(() => {
    dismissMetric();
    requestAnimationFrame(() => {
      const origin = hardwareTrigger.current;
      const trigger = origin?.isConnected && origin.offsetWidth && !origin.closest('[inert]') ? origin
        : document.querySelector<HTMLButtonElement>('.ad-system:not([inert]) > button:first-child')
          ?? document.getElementById('dock-trigger');
      trigger?.focus({ preventScroll: true });
    });
  }, [dismissMetric]);
  const [dockOpen, setDockOpen] = useState(() => {
    if (!IS_STATIC_DEMO || looksPreview || calendarOpen || hardwareMetric) return false;
    const query = new URLSearchParams(location.search);
    return query.get('controlsPreview') === '1' || query.get('timerPreview') === '1';
  });
  const [islandOpen, setIslandOpen] = useState(false);
  const [transportFits, setTransportFits] = useState(false);
  const closeDock = useCallback(() => setDockOpen(false), []);
  const [privateTasks, setPrivateTasks] = useStoredBoolean('airdesk:privateTasks');
  const openAppearance = useCallback((group: keyof Appearance | 'outfit') => {
    setTrial(null);
    setLookGroup(group);
  }, [setTrial, setLookGroup]);
  const openClockLooks = useCallback(() => openAppearance('clock'), [openAppearance]);
  const openFocusLooks = useCallback(() => openAppearance('focus'), [openAppearance]);
  const showDaily = Boolean(dailyEntry && daily) && !pureFocus && !lanAuthRequired;
  const archived = !connected && daily?.date !== localDateKey(+desk.minute);
  const dailyTrigger = useRef<HTMLElement | null>(null);
  const openHistoryDate = useCallback((date?: string) => {
    dailyTrigger.current = document.activeElement as HTMLElement | null;
    setDailyEntry({ date });
  }, [setDailyEntry]);
  const openDaily = useCallback(() => openHistoryDate(), [openHistoryDate]);
  const closeDaily = useCallback(() => {
    dismissDay();
    requestAnimationFrame(() => {
      const trigger = dailyTrigger.current;
      const target = trigger?.isConnected && trigger !== document.body && trigger.offsetWidth && !trigger.closest('[inert]') ? trigger
        : document.querySelector<HTMLElement>('.ad-calendar-log, .ad-calendar-grid [aria-pressed=true]') ?? document.getElementById('dock-trigger');
      target?.focus({ preventScroll: true });
    });
  }, [dismissDay]);
  useEffect(() => {
    if (!daily && dailyEntry) closeDaily();
  }, [daily, dailyEntry, closeDaily]);
  useEffect(() => {
    if (pureFocus || lanAuthRequired) {
      setDailyEntry(null);
      setCalendarOpen(false);
      setHardwareMetric(null);
      setLookGroup(null);
      setTrial(null);
      setDockOpen(false);
      setIslandOpen(false);
    }
  }, [pureFocus, lanAuthRequired, setDailyEntry, setHardwareMetric, setLookGroup, setTrial]);
  const [offlineDebounced, setOfflineDebounced] = useState(false);
  const offlineLong = !connected && !lanAuthRequired && offlineDebounced;
  useEffect(() => {
    if (connected || lanAuthRequired) {
      setOfflineDebounced(false);
      return;
    }
    const timer = window.setTimeout(() => setOfflineDebounced(true), 5000);
    return () => window.clearTimeout(timer);
  }, [connected, lanAuthRequired]);
  const [focusToast, setFocusToast] = useState(false);
  const touchStart = useRef<{ id: number; x: number; y: number } | null>(null);
  const lastTap = useRef<{ x: number; y: number; time: number } | null>(null);

  const enterFocus = useCallback((enabled: boolean) => {
    setPureFocus(enabled);
    setFocusToast(enabled);
  }, [setPureFocus]);

  useEffect(() => {
    if (pureFocus) return;
    touchStart.current = null;
    lastTap.current = null;
  }, [pureFocus]);

  useEffect(() => {
    if (!pureFocus || !focusToast) return;
    const id = window.setTimeout(() => setFocusToast(false), 2500);
    return () => window.clearTimeout(id);
  }, [pureFocus, focusToast]);

  const { media, ai, system, meta } = snapshot;
  const [verse, setVerse] = useStoredBoolean('airdesk:verse', true);
  const mediaTrackKey = `${media.title}|${media.artist}|${media.durationMs}`;
  const autoMusic = useAutoMusic(media.isAvailable, media.isPlaying, mediaTrackKey);

  const autoShowsMusic = meta.demoMode ? media.isAvailable : autoMusic;
  const livePage = viewMode === 'auto' ? (autoShowsMusic && !offlineLong ? 'music' : 'clock') : viewMode;
  const page = preview?.page ?? livePage;
  const showFocus = page === 'focus';
  const backgroundOnly = showFocus && readFocusPreview()?.ui === false;
  const hideDock = CAPTURE || backgroundOnly;
  const showMusic = page === 'music';
  const showClock = page === 'clock';
  const music = useCoverContinuity(media, connected && showMusic && !meta.demoMode);
  const canInspect = showMusic && music.isAvailable && !pureFocus && !lanAuthRequired && !editingLooks;
  useEffect(() => {
    if (!canInspect && sleeve) setSleeve(null);
  }, [canInspect, sleeve, setSleeve]);
  const inspecting = Boolean(canInspect && sleeveOpen);
  const covered = useSheetCover(inspecting || Boolean(editingLooks && !preview && !lanAuthRequired && !pureFocus));
  const modal = inspecting || calendarOpen || showDaily || hardwareMetric !== null || lanAuthRequired || editingLooks !== null;
  const blocked = dockOpen || islandOpen || modal;
  useEffect(() => {
    if (import.meta.env.VITE_COVER_STUDIO !== '1') return;
    let active = true;
    void import('./components/AppearanceGallery').then(({ studioScenes }) => {
      if (!active) return;
      const options = livePage === 'music' ? [] : studioScenes(livePage);
      const navigate = (target: keyof Appearance, layout?: string) => {
        if (blocked) return;
        if (target === 'music') {
          const music = MUSIC_LAYOUTS.find(o => o.mode === layout)?.mode;
          if (music && music !== looks.current.music) looks.chooseMusic(music);
          if (livePage !== 'music') {
            if (savedView === 'clock' || savedView === 'focus') openMusic();
            else setViewMode('music');
          }
        } else if (target === 'clock' || target === 'focus') {
          if (livePage !== target) setViewMode(target);
        }
      };
      const select = (mode: string) => {
        if (!blocked && mode !== looks.current[livePage] && options.some(o => o.mode === mode)) {
          looks.choose({ ...looks.current, [livePage]: mode });
        }
      };
      window.dispatchEvent(new CustomEvent('studio-scenes', {
        detail: { page: livePage, active: looks.current[livePage], music: looks.current.music, options, blocked, select, navigate },
      }));
    });
    return () => { active = false; };
  }, [livePage, looks.current, looks.choose, looks.chooseMusic, blocked, savedView, openMusic, setViewMode]);
  const shareTransport = transportFits && dockOpen && showMusic && music.isAvailable && !islandOpen && !modal;
  const { captureDailyCover, capturePull } = useCoverJourney(livePage, musicOrigin, media, blocked || pureFocus);
  const returnWithCover = useCallback((rect?: DOMRect) => {
    if (rect) capturePull(rect);
    returnFromMusic();
  }, [capturePull, returnFromMusic]);
  const holding = music !== media;
  const openLooks = useCallback(() => openAppearance('outfit'), [openAppearance]);
  const closeLooks = (next?: Appearance) => {
    if (next) {
      looks.choose(next, true);
      setDockOpen(false);
    }
    if (preview) markSwitch();
    if (activeTrial) coverTrial();
    else setTrial(null);
    dismissLooks();
    requestAnimationFrame(() => {
      const source = dockOpen ? (next ? '#dock-trigger' : '.ad-look-entry') : '.ad-view-layer[aria-hidden=false] .ad-scene-key';
      const target = document.querySelector<HTMLElement>(source) ?? document.getElementById('dock-trigger');
      if (!target?.closest('[inert]')) target?.focus({ preventScroll: true });
    });
  };
  const { high: highLoad } = loadSignals(system);
  const showSystemBadge = !hideDock && !pureFocus && (systemBadgeMode === 'always' || (systemBadgeMode === 'auto' && highLoad));
  const active = ai.activeTask;
  const attention = active && active.needsAttention && active.status !== 'idle' ? active.status : null;

  return (
    <main
      className="relative h-dvh w-screen overflow-hidden bg-[#07080b] text-white"
      data-manual-switch={manualSwitch || Boolean(preview)}
      data-trying={preview?.page}
      data-view={page}
      data-ambience={showClock ? clockScene : showFocus ? focusScene : media.isAvailable ? 'album' : 'standby'}
      onDoubleClick={(e) => {
        if (pureFocus && isBackground(e.target)) enterFocus(false);
      }}
      onPointerDown={(e) => {
        if (!pureFocus || e.pointerType !== 'touch' || !e.isPrimary) return;
        if (!isBackground(e.target)) {
          touchStart.current = null;
          lastTap.current = null;
          return;
        }
        touchStart.current = { id: e.pointerId, x: e.clientX, y: e.clientY };
      }}
      onPointerMove={(e) => {
        const start = touchStart.current;
        if (start?.id === e.pointerId && Math.hypot(e.clientX - start.x, e.clientY - start.y) >= 12) {
          touchStart.current = null;
          lastTap.current = null;
        }
      }}
      onPointerCancel={() => {
        touchStart.current = null;
        lastTap.current = null;
      }}
      onPointerUp={(e) => {
        const start = touchStart.current;
        if (!pureFocus || start?.id !== e.pointerId) return;
        touchStart.current = null;
        if (!isBackground(e.target) || Math.hypot(e.clientX - start.x, e.clientY - start.y) >= 12) {
          lastTap.current = null;
          return;
        }
        const last = lastTap.current;
        if (last && e.timeStamp - last.time <= 300 && Math.hypot(e.clientX - last.x, e.clientY - last.y) < 32) {
          enterFocus(false);
        } else {
          lastTap.current = { x: e.clientX, y: e.clientY, time: e.timeStamp };
        }
      }}
    >
      <div className="contents" inert={modal}>
        {verse && connected && hydrated && showMusic && !lanAuthRequired && media.isAvailable && media.lyrics.length > 0 &&
          <VerseFonts media={media} offset={lyricOffsetMs} />}
        <FluidAmbient now={desk.minute} paused={showFocus || showClock || covered}
          coverDataUrl={music.coverDataUrl} coverKey={`${music.title}|${music.artist}`}
          useCover={showMusic && music.isAvailable} attention={pureFocus ? null : attention} />

        {/* Wait for the first snapshot so a reload never flashes the clock. */}
        <ViewLayer page="clock" scene={clockScene} visible={hydrated && showClock} blocked={blocked} covered={covered}>
          <ClockView
            now={desk.minute}
            visible={showClock && !covered}
            scene={clockScene}
            captureTrial={preview?.page === 'clock' ? captureTrial : undefined}
            onSceneChange={pureFocus ? undefined : looks.chooseClock}
            onOpenAppearance={pureFocus || hideDock || preview ? undefined : openClockLooks}
            mark={mark}
            onOpenCalendar={pureFocus ? undefined : openCalendar}
            media={media}
            weather={snapshot.weather}
            syncNotice={pomodoro.syncNotice}
            // A visit to the player must not recompose the outgoing clock.
            showNowPlaying={!pureFocus && (savedView === 'clock' || preview?.page === 'clock') && media.isAvailable && Boolean(media.title)}
            songControl={connected ? postControl : undefined}
            onOpenMusic={openMusic}
            daily={daily}
            archived={archived}
            onOpenDaily={pureFocus ? undefined : openDaily}
          />
        </ViewLayer>
        <ViewLayer page="music" scene={musicLayout} visible={hydrated && showMusic} blocked={blocked && !shareTransport} covered={covered}>
          <MusicLyricsView
            now={desk.minute}
            origin={musicOrigin}
            closeDock={shareTransport ? closeDock : undefined}
            onOpenSleeve={setSleeve}
            onReturn={returnWithCover}
            onFollowPlayback={viewMode === 'music' && !musicOrigin ? followPlayback : undefined}
            layout={musicLayout}
            captureTrial={preview?.page === 'music' ? captureTrial : undefined}
            setLayout={looks.chooseMusic}
            media={music}
            weather={snapshot.weather}
            visible={hydrated && showMusic && !covered}
            blocked={blocked}
            connected={connected && !holding}
            offline={offlineLong}
            postControl={postControl}
            pureFocus={pureFocus}
            showTranslation={showTranslation}
            verse={verse}
            setVerse={setVerse}
            setShowTranslation={setShowTranslation}
            lyricOffsetMs={lyricOffsetMs}
            setLyricOffsetMs={setLyricOffsetMs}
            lyricRhythm={lyricRhythm}
            setLyricRhythm={setLyricRhythm}
            sendCommand={sendCommand}
          />
        </ViewLayer>

        <ViewLayer page="focus" scene={focusScene} visible={hydrated && showFocus} blocked={blocked} covered={covered}>
          <FocusView
            pomodoro={pomodoro}
            selectedScene={focusScene}
            onOpenAppearance={openFocusLooks}
            media={media}
            daily={daily}
            onOpenDaily={openDaily}
            visible={hydrated && showFocus && !covered}
            blocked={blocked || backgroundOnly}
            pureFocus={pureFocus}
            onOpenMusic={openMusic}
            songControl={connected ? postControl : undefined}
          />
        </ViewLayer>

        {!pureFocus && !backgroundOnly && (
          <div inert={dockOpen && !preview}>
            <DynamicIsland
              expanded={islandOpen}
              setExpanded={setIslandOpen}
              activeTask={active}
              tasks={ai.tasks}
              privateTasks={privateTasks}
              setPrivateTasks={setPrivateTasks}
              connected={connected}
              pomodoro={pomodoro}
              onOpenFocus={openTimerPage}
              suppressStandalonePomo={showFocus}
              postControl={postControl}
            />
          </div>
        )}

        {!hideDock && <div inert={islandOpen} hidden={Boolean(preview)} className={hardwareMetric ? 'invisible' : undefined}
          data-resting-bar={showFocus && !blocked && connected && !meta.usbSelectionRequired && !highLoad || undefined}>
          <QuickBar
            viewMode={viewMode}
            autoView={autoShowsMusic && !offlineLong ? 'music' : 'clock'}
            now={desk.minute}
            media={music}
            setViewMode={setViewMode}
            appearance={looks.current}
            modalOpen={dockOpen && modal}
            system={system}
            history={desk.systemHistory}
            onOpenAppearance={openLooks}
            dimLevel={dimLevel}
            effectiveDimLevel={effectiveDimLevel}
            setDimLevel={setDimLevel}
            isFullscreen={isFullscreen}
            toggleFullscreen={toggleFullscreen}
            connected={connected}
            usbConnected={meta.usbConnected}
            usbSelectionRequired={meta.usbSelectionRequired}
            deviceModel={meta.deviceModel}
            serverTimeMs={meta.serverTimeMs}
            buildId={meta.buildId}
            onReconnect={reconnect}
            ecoMode={Boolean(meta.tabletEcoMode)}
            ecoApplied={Boolean(meta.tabletEcoApplied)}
            ecoStatus={meta.tabletEcoStatus}
            ecoOptions={meta.tabletEcoOptions}
            postControl={postControl}
            battery={connected && meta.usbConnected ? meta.tabletBattery : null}
            demoMode={Boolean(meta.demoMode)}
            demoPreset={meta.demoPreset}
            pomodoro={pomodoro}
            dockOpen={dockOpen}
            onDockOpenChange={setDockOpen}
            onTransportFit={setTransportFits}
            shareTransport={shareTransport}
            pureFocus={pureFocus}
            setPureFocus={enterFocus}
            autoNightDim={autoNightDim}
            setAutoNightDim={setAutoNightDim}
            systemBadgeMode={systemBadgeMode}
            privateTasks={privateTasks}
            setPrivateTasks={setPrivateTasks}
            setSystemBadgeMode={setSystemBadgeMode}
            onOpenDaily={daily ? openDaily : undefined}
            commandFeedback={commandFeedback}
            sendCommand={sendCommand}
          >
            {looks.previous && !blocked && (
              <div className="ad-looks-undo" role="status">
                <span>{looks.temporary ? '仅本次使用' : '已应用外观'}</span>
                <button type="button" aria-label="撤销外观更改" onClick={() => {
                  if (!looks.previous) return;
                  looks.choose(looks.previous);
                  document.getElementById('dock-trigger')?.focus({ preventScroll: true });
                }}>撤销</button>
              </div>
            )}
            {hydrated && showSystemBadge && <SystemBadge system={system} history={desk.systemHistory} offline={offlineLong}
              hiddenByDock={blocked} onOpenHistory={openHardware} />}
          </QuickBar>
        </div>}

        {pureFocus && focusToast && (
          <div className="pointer-events-none fixed inset-x-0 bottom-[4.5rem] z-30 flex justify-center px-4">
            <div role="status" className="ad-glass ad-focus-toast rounded-full px-4 py-2 text-center text-xs text-white/75">
              已进入纯净显示 · 双击空白处或底边上滑退出
            </div>
          </div>
        )}

      </div>
      {canInspect && sleeve && (
        <Suspense fallback={null}>
          <AlbumSleeve media={music} origin={sleeve} leaving={leavingSleeve} onClose={closeSleeve} />
        </Suspense>
      )}
      {lookGroup && !lanAuthRequired && !pureFocus && (
        <Suspense fallback={null}>
          <AppearanceGallery key={lookGroup} initialGroup={lookGroup} current={looks.current} leaving={leavingLooks}
            onCancel={() => closeLooks()} onApply={closeLooks}
            livePage={livePage} trial={leavingLooks ? trial : activeTrial} hasMusic={media.isAvailable}
            onTrial={next => {
              if (next && !next.original && preview?.page === next.page && !preview.original &&
                preview.draft[next.page] !== next.draft[next.page]) captureTrial.current?.();
              // Wait for the prints to cover the trial before restoring the
              // live scene. A quick second preview cancels the pending return.
              if (next) setTrial(next);
              else coverTrial();
            }} />
        </Suspense>
      )}
      {daySheet && daily && !pureFocus && !lanAuthRequired && (
        <Suspense fallback={null}>
          <DailyFootprintCard key={daySheet.date ?? 'today'} leaving={leavingDay}
            daily={daily} archived={archived} onClose={closeDaily} syncNotice={pomodoro.syncNotice}
            initialDate={daySheet.date}
            initialMetric={showFocus ? 'focus' : showMusic ? 'music' : undefined}
            canPrepare={pomodoro.status === 'idle' && pomodoro.kind === 'work' && !readFocusPreview()?.state}
            onPrepare={label => {
              pomodoro.prepareWork(label);
              setDailyEntry(null);
              setCalendarOpen(false);
              if (!showFocus) openTimerPage();
              requestAnimationFrame(() => {
                document.querySelector<HTMLButtonElement>('.ad-focus-primary')?.focus({ preventScroll: true });
              });
            }}
            media={media} onOpenMusic={viewMode !== 'clock' && viewMode !== 'focus' ? undefined : () => {
              captureDailyCover();
              setDailyEntry(null);
              setCalendarOpen(false);
              openMusic();
            }}
          />
        </Suspense>
      )}
      {calendarOpen && !pureFocus && !lanAuthRequired && (
        <Suspense fallback={null}>
          <CalendarView today={localDay(desk.minute)} mark={mark} lunar={clockScene === 'lunar'} onChange={setMark}
            daily={daily} covered={showDaily} openHistory={openHistoryDate} close={closeCalendar} />
        </Suspense>
      )}
      {metricSheet && !pureFocus && !lanAuthRequired && (
        <Suspense fallback={<div className="ad-hardware-backdrop ad-sheet"><div className="ad-hardware ad-hardware-loading" role="status">正在打开硬件趋势…</div></div>}>
          <HardwareTrend leaving={leavingMetric}
            history={desk.systemHistory} initialMetric={metricSheet} system={system} connected={connected}
            demo={Boolean(meta.demoMode)} close={closeHardware} />
        </Suspense>
      )}
      {lanAuthRequired && <LanPinOverlay submitLanPin={submitLanPin} error={lanAuthError} />}

      {/* Night-dim veil */}
      <div
        aria-hidden
        className={`pointer-events-none fixed inset-0 z-[60] bg-black ${dockOpen ? '' : 'motion-safe:transition-opacity duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)]'}`}
        style={{ opacity: effectiveDimLevel }}
      />
    </main>
  );
}
