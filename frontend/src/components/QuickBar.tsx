import { lazy, memo, Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react';
import type { CSSProperties, PointerEvent } from 'react';
import {
  Activity, BellOff, BluetoothOff, Check, ChevronDown, ChevronLeft, ChevronRight, Clock3, Eclipse, LayoutGrid,
  EyeOff, FlaskConical, Footprints, Image as Landscape, Leaf, Maximize2, Minimize2, Moon, Music2,
  Monitor, PanelBottom, RefreshCwOff, Shield, SlidersHorizontal, Smartphone, Timer, Usb, Wand2, WifiOff, X, Zap,
} from 'lucide-react';
import { useEscape } from '../hooks/useEscape';
import { useDockSurface } from '../hooks/useDockSurface';
import { useSheet } from '../hooks/useSheet';
import { useTouchClick } from '../hooks/useTouchClick';
import { useTabletEco } from '../hooks/useTabletEco';
import { CLOCK_SCENES, MUSIC_LAYOUTS, type Appearance } from '../hooks/useAppearance';
import { sceneDef } from './focus/scenes';
import type { AirDeskCommand, ConnectionMeta, DemoPreset, MediaState, SystemMetrics, TabletBattery, TabletEcoOptions, ViewMode } from '../types/airdesk';
import type { CommandReceipt, SystemBadgeMode } from '../hooks/useAirDesk';
import type { MetricId, SystemHistory } from '../hooks/systemHistory';
import { LoadTrace } from './HardwareTrace';
import BatteryReadout from './BatteryReadout';
import { CoverStamp } from './SongLink';
import TimerPanel from './focus/TimerPanel';
import { formatTimer, type UsePomodoroResult } from '../hooks/usePomodoro';

type OrientationMode = 'auto' | 'landscape' | 'portrait';
type Panel = 'controls' | 'timer' | 'eco' | 'demo' | 'hardware' | 'connection';
const PANEL_LABELS = { controls: '控制中心', timer: '专注计时', eco: '副屏省电模式', demo: '演示预设', connection: '连接与诊断' };
const IS_STATIC_DEMO = import.meta.env.VITE_STATIC_DEMO === '1';
const HardwareTrend = lazy(() => import('./HardwareTrend'));

interface AirDeskNativeBridge {
  isNativeApp?: () => boolean;
  getOrientation?: () => string;
  setOrientation?: (mode: OrientationMode) => void;
}

declare global {
  interface Window {
    AirDeskNative?: AirDeskNativeBridge;
  }
}

const ORIENTATION_OPTIONS: { mode: OrientationMode; label: string }[] = [
  { mode: 'auto', label: '自动感应' },
  { mode: 'landscape', label: '横屏' },
  { mode: 'portrait', label: '竖屏' },
];

function readInitialOrientation(): OrientationMode {
  try {
    const raw = window.AirDeskNative?.getOrientation?.();
    if (raw === 'landscape' || raw === 'portrait' || raw === 'auto') return raw;
  } catch {
    // Use auto until the native bridge is ready.
  }
  return 'auto';
}

interface QuickBarProps {
  children: React.ReactNode;
  viewMode: ViewMode;
  autoView: 'music' | 'clock';
  now: Date;
  media: MediaState;
  setViewMode: (mode: ViewMode) => void;
  appearance: Appearance;
  modalOpen: boolean;
  onOpenAppearance: () => void;
  system: SystemMetrics;
  history: SystemHistory;
  dimLevel: number;
  effectiveDimLevel: number;
  setDimLevel: (level: number) => void;
  isFullscreen: boolean;
  toggleFullscreen: () => Promise<boolean>;
  connected: boolean;
  usbConnected: boolean;
  usbSelectionRequired?: boolean;
  ecoMode: boolean;
  ecoApplied: boolean;
  ecoStatus?: ConnectionMeta['tabletEcoStatus'];
  ecoOptions?: TabletEcoOptions;
  deviceModel?: string;
  serverTimeMs: number;
  buildId?: string;
  onReconnect: () => void;
  postControl: (command: AirDeskCommand, signal?: AbortSignal) => Promise<Response>;
  battery?: TabletBattery | null;
  demoMode: boolean;
  demoPreset?: DemoPreset | null;
  pomodoro: UsePomodoroResult;
  dockOpen: boolean;
  onDockOpenChange: (open: boolean) => void;
  onTransportFit: (fits: boolean) => void;
  shareTransport: boolean;
  pureFocus: boolean;
  setPureFocus: (enabled: boolean) => void;
  autoNightDim: boolean;
  setAutoNightDim: (enabled: boolean) => void;
  systemBadgeMode: SystemBadgeMode;
  privateTasks: boolean;
  setPrivateTasks: (enabled: boolean) => void;
  setSystemBadgeMode: (mode: SystemBadgeMode) => void;
  commandFeedback: CommandReceipt | null;
  sendCommand: (cmd: AirDeskCommand) => string | undefined;
  onOpenDaily?: () => void;
}

const DEFAULT_ECO_OPTIONS: TabletEcoOptions = {
  wifi: true, bluetooth: true, refresh60hz: false, dnd: true, backgroundSync: true,
};

const ECO_STATUS = {
  off: '已关闭', waiting: '待接入平板', applying: '正在应用', enabled: '已生效', partial: '部分生效',
  failed: '未生效', restore_pending: '重连后恢复', restoring: '正在恢复', restore_failed: '恢复未完成', restored: '已恢复',
};

const ECO_ROWS: { key: keyof TabletEcoOptions; label: string; hint: string; Icon: typeof Activity }[] = [
  { key: 'wifi', label: '暂停 Wi-Fi', hint: '通过 USB 连接电脑', Icon: WifiOff },
  { key: 'bluetooth', label: '暂停蓝牙', hint: '使用蓝牙外设时请关闭此项', Icon: BluetoothOff },
  { key: 'dnd', label: '开启勿扰', hint: '减少平板通知干扰', Icon: BellOff },
  { key: 'backgroundSync', label: '减少后台活动', hint: '清理缓存进程，暂停自动同步', Icon: RefreshCwOff },
  { key: 'refresh60hz', label: '限制屏幕至 60 Hz', hint: '关闭时跟随平板系统', Icon: Monitor },
];

const IDLE_MS = 8000;
type DockSwipe = {
  id: number; x: number; y: number; views: DOMRect | null; moved: boolean;
  liftX?: number;
};
const SYSTEM_BADGE_OPTIONS: { mode: SystemBadgeMode; label: string }[] = [
  { mode: 'always', label: '常驻' },
  { mode: 'auto', label: '高负载' },
  { mode: 'hidden', label: '隐藏' },
];

const VIEW_OPTIONS: { mode: ViewMode; label: string; Icon: typeof Clock3 }[] = [
  { mode: 'auto', label: '自动', Icon: Wand2 },
  { mode: 'clock', label: '时钟', Icon: Clock3 },
  { mode: 'music', label: '音乐', Icon: Music2 },
  { mode: 'focus', label: '专注', Icon: Eclipse },
];

function ViewPreview({ mode, autoView, appearance, media, now, pomodoro }:
  Pick<QuickBarProps, 'autoView' | 'appearance' | 'media' | 'now' | 'pomodoro'> & { mode: ViewMode }) {
  const view = mode === 'auto' ? autoView : mode;
  const label = view === 'focus' ? sceneDef(appearance.focus).title
    : view === 'clock' ? CLOCK_SCENES.find(o => o.mode === appearance.clock)?.label
    : MUSIC_LAYOUTS.find(o => o.mode === appearance.music)?.label;
  return (
    <div className="ad-view-preview" data-view={view} data-scene={appearance[view]} aria-hidden>
      {view === 'music' && (media.isAvailable
        ? <CoverStamp src={media.coverDataUrl} track={`${media.title}|${media.artist}`} /> : <Music2 size={22} />)}
      <div>
        <span>{mode === 'auto' ? '自动' : view === 'focus' && pomodoro.kind === 'break' ? '休息'
          : VIEW_OPTIONS.find(o => o.mode === view)?.label} · {label}</span>
        <strong className="truncate">{view === 'clock' ? now.toTimeString().slice(0, 5)
          : view === 'focus' ? formatTimer(pomodoro) : media.title || '等待播放'}</strong>
      </div>
    </div>
  );
}

const DEMO_OPTIONS: { label: string; enabled: boolean; preset?: DemoPreset }[] = [
  { label: '实时模式', enabled: false },
  { label: '待机时钟', enabled: true, preset: 'idle' },
  { label: '音乐歌词', enabled: true, preset: 'music' },
  { label: 'AI 执行中', enabled: true, preset: 'ai_working' },
  { label: 'AI 等你确认', enabled: true, preset: 'ai_waiting' },
  { label: 'AI 已完成', enabled: true, preset: 'ai_done' },
];

function Choices<T extends string>({ name, Icon, options, value, choose }: {
  name: string; Icon: typeof Activity; options: readonly { mode: T; label: string }[]; value: T; choose: (mode: T) => void;
}) {
  const [preview, setPreview] = useState<number | null>(null);
  const press = useRef<{ id: number; x: number; rect: DOMRect; moved: boolean } | null>(null);
  const indexAt = (e: PointerEvent, rect: DOMRect) => {
    if (e.clientX < rect.left || e.clientX >= rect.right || e.clientY < rect.top - 12 || e.clientY > rect.bottom + 12) return null;
    return Math.floor((e.clientX - rect.left) / rect.width * options.length);
  };
  const reset = () => { press.current = null; setPreview(null); };
  const index = preview ?? options.findIndex(option => option.mode === value);
  return (
    <div className="ad-control-row">
      <Icon size={16} />
      <span>{name}</span>
      <div role="group" aria-label={name} className="ad-choices"
        style={{ '--slot': index } as CSSProperties}
        onPointerDown={e => {
          if (!e.isPrimary || e.button !== 0) return;
          press.current = { id: e.pointerId, x: e.clientX, rect: e.currentTarget.getBoundingClientRect(), moved: false };
        }}
        onPointerMove={e => {
          const start = press.current;
          if (start?.id !== e.pointerId || (!start.moved && Math.abs(e.clientX - start.x) < 8)) return;
          if (!start.moved) e.currentTarget.setPointerCapture(e.pointerId);
          start.moved = true;
          setPreview(indexAt(e, start.rect));
        }}
        onPointerUp={e => {
          const start = press.current;
          if (start?.id !== e.pointerId) return;
          reset();
          if (!start.moved) return;
          const end = indexAt(e, start.rect);
          if (end === null || end !== indexAt(e, e.currentTarget.getBoundingClientRect())) return;
          if (value !== options[end].mode) choose(options[end].mode);
        }}
        onLostPointerCapture={e => { if (e.target === e.currentTarget && press.current?.id === e.pointerId) reset(); }}
        onPointerCancel={reset}>
        {options.map(({ mode, label }, i) => (
          <button type="button" key={mode} aria-pressed={value === mode} data-highlight={index === i} onClick={() => choose(mode)}>
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

function Switch() {
  return <span aria-hidden className="ad-switch" />;
}

function BatteryLevel({ battery }: { battery: TabletBattery }) {
  return (
    <span className="ad-battery-level" aria-label={`平板电量 ${battery.percent}%`}>
      <svg width="22" height="12" viewBox="0 0 22 12" aria-hidden>
        <rect x=".7" y=".7" width="18" height="10.6" rx="2.8" fill="none" stroke="currentColor" />
        <path d="M21 4.7v2.6" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5" />
        <rect x="2.5" y="2.5" width={14.4 * battery.percent / 100} height="7" rx="1" fill="currentColor" />
      </svg>
      {battery.percent}%
      {battery.status === 'charging' && <Zap aria-label="充电中" size={12} fill="currentColor" />}
    </span>
  );
}

function MonitorEntry({ history, connected, open }: {
  history: SystemHistory; connected: boolean; open: (metric: MetricId) => void;
}) {
  const samples = useSyncExternalStore(history.subscribe, history.read);
  const system = samples.at(-1)?.metrics;
  const gpu = system?.gpuAvailable && system.gpuPercent != null;
  const second = gpu ? 'GPU' : 'RAM';
  const percent = gpu ? system?.gpuPercent : system?.ramPercent;
  return (
    <div className="ad-monitor-links" role="group" aria-label="硬件趋势">
      <div className="ad-monitor-heading">硬件趋势<small>近 60 秒</small></div>
      <button type="button" className="ad-control-link ad-monitor-entry" aria-haspopup="dialog" data-open-metric="CPU"
        onClick={() => open('CPU')}>
        <Activity size={17} /><span className="ad-monitor-label">硬件趋势</span>
        <span className="ml-auto text-xs">
          {!connected ? '监控已暂停' : !system ? '正在采样' : <>CPU <b>{Math.round(system.cpuPercent)}%</b></>}
        </span>
        {system && connected && <LoadTrace samples={samples} metric="CPU" />}
        <ChevronRight size={14} />
      </button>
      {connected && percent != null && (
        <button type="button" className="ad-control-link ad-monitor-other" aria-haspopup="dialog" data-open-metric={second}
          aria-label={`查看 ${second} 趋势，当前 ${Math.round(percent)}%`} onClick={() => open(second)}>
          <span className="text-xs">{second} <b>{Math.round(percent)}%</b></span>
          <LoadTrace samples={samples} metric={second} />
          <ChevronRight size={14} />
        </button>
      )}
    </div>
  );
}

function ConnectionPanel({ connected, usbConnected, usbSelectionRequired, deviceModel, serverTimeMs, buildId,
  statusLabel, statusColor, onReconnect }: {
  connected: boolean; usbConnected: boolean; usbSelectionRequired?: boolean; deviceModel?: string;
  serverTimeMs: number; buildId?: string; statusLabel: string; statusColor: string; onReconnect: () => void;
}) {
  const syncTime = serverTimeMs > 0 ? new Date(serverTimeMs).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }) : '—';
  return (
    <div className="ad-connection-panel">
      <div className="ad-connection-summary" role="status">
        <span className="size-2 rounded-full" style={{ background: statusColor }} />
        <div><strong>{statusLabel}</strong><small>{connected ? '服务正在同步状态' : '等待电脑端服务恢复'}</small></div>
      </div>
      <div className="ad-connection-grid">
        <div><span>连接路径</span><b>{usbConnected ? 'USB' : connected ? '局域网' : '未连接'}</b></div>
        <div><span>副屏设备</span><b>{deviceModel || (usbSelectionRequired ? '待选择' : '未识别')}</b></div>
        <div><span>最近同步</span><b>{connected ? syncTime : '暂停'}</b></div>
        <div><span>服务版本</span><b>{buildId || '未知'}</b></div>
      </div>
      {usbSelectionRequired && <p className="ad-connection-hint">检测到多个 USB 设备，请只连接目标副屏后重试。</p>}
      <button type="button" className="ad-eco-toggle h-11 w-full" onClick={onReconnect}>
        {connected ? '重新建立连接' : '立即重试连接'}
      </button>
    </div>
  );
}

export default memo(function QuickBar({
  children,
  viewMode,
  autoView,
  now,
  media,
  setViewMode,
  appearance,
  modalOpen,
  onOpenAppearance,
  system,
  history,
  dimLevel,
  effectiveDimLevel,
  setDimLevel,
  isFullscreen,
  toggleFullscreen,
  connected,
  usbConnected,
  usbSelectionRequired,
  ecoMode,
  ecoApplied,
  ecoStatus = !ecoMode ? 'off' : ecoApplied ? 'enabled' : 'waiting',
  ecoOptions: resolvedOptions = DEFAULT_ECO_OPTIONS,
  deviceModel,
  serverTimeMs,
  buildId,
  onReconnect,
  postControl,
  battery,
  demoMode,
  demoPreset,
  pomodoro,
  dockOpen,
  onDockOpenChange,
  onTransportFit,
  shareTransport,
  pureFocus,
  setPureFocus,
  autoNightDim,
  setAutoNightDim,
  systemBadgeMode,
  privateTasks,
  setPrivateTasks,
  setSystemBadgeMode,
  commandFeedback,
  sendCommand,
  onOpenDaily,
}: QuickBarProps) {
  const { active: panel, value: rendered, leaving, show: setPanel, dismiss } =
    useSheet<Panel>(() => IS_STATIC_DEMO && dockOpen
      ? new URLSearchParams(location.search).get('timerPreview') === '1' ? 'timer' : 'controls'
      : null);
  const { paper, capture } = useDockSurface(panel, dockOpen && !pureFocus);
  const [metric, setMetric] = useState<MetricId>('CPU');
  const controlsReturn = useRef<{ selector: string; top: number } | null>(null);
  const activePreset = demoPreset && DEMO_OPTIONS.find(opt => opt.preset === demoPreset)?.label;
  const [displayError, setDisplayError] = useState('');
  const [orientation, setOrientationState] = useState<OrientationMode>(readInitialOrientation);
  const timerRef = useRef<number | null>(null);
  const dockRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const origin = useRef<'controls' | 'timer' | 'demo'>('controls');

  const applyOrientation = async (mode: OrientationMode) => {
    setDisplayError('');
    try {
      if (window.AirDeskNative?.setOrientation) {
        window.AirDeskNative.setOrientation(mode);
      } else if (mode === 'auto') {
        screen.orientation.unlock();
      } else {
        await (screen.orientation as ScreenOrientation & { lock: (o: string) => Promise<void> }).lock(mode);
      }
      setOrientationState(mode);
    } catch {
      setDisplayError('无法锁定方向，请在全屏或平板 App 中重试');
    }
  };
  const swipeRef = useRef<DockSwipe | null>(null);
  const edgeRef = useRef<HTMLDivElement>(null);
  const swiped = useRef(false);
  const [preview, setPreview] = useState<ViewMode | null>(null);
  const ensureTap = useTouchClick();

  const collapse = useCallback(() => {
    swipeRef.current = null;
    setPreview(null);
    setPanel(null);
    onDockOpenChange(false);
  }, [onDockOpenChange, setPanel]);

  const chooseView = (mode: ViewMode) => {
    setViewMode(mode);
    collapse();
  };
  const closePanel = () => {
    capture(true);
    dismiss();
  };
  const togglePanel = (next: typeof origin.current) => {
    origin.current = next;
    if (panel === next) closePanel();
    else {
      if (rendered) capture();
      setPanel(next);
    }
  };
  const openSection = (next: 'hardware' | 'eco' | 'demo' | 'connection', id?: MetricId) => {
    const controls = dockRef.current?.querySelector('[data-panel-name="controls"]');
    controlsReturn.current = {
      selector: id ? `[data-open-metric="${id}"]` : `[data-section="${next}"]`,
      top: controls?.scrollTop ?? 0,
    };
    if (id) setMetric(id);
    capture();
    setPanel(next);
  };
  const hasParent = (panel === 'eco' || panel === 'demo' || panel === 'hardware' || panel === 'connection') && origin.current === 'controls';
  const back = () => {
    if (hasParent) {
      capture();
      setPanel('controls');
    } else if (panel) closePanel();
    else collapse();
  };
  useEscape(dockOpen && !modalOpen, back);
  const wasOpen = useRef(false);
  useLayoutEffect(() => {
    setDisplayError('');
    if (panel === 'controls' && window.AirDeskNative?.getOrientation) setOrientationState(readInitialOrientation());
    if (dockOpen) {
      const saved = panel === 'controls' ? controlsReturn.current : null;
      const selector = saved?.selector ?? (panel ? '[role="dialog"]' : wasOpen.current ? `[data-panel="${origin.current}"]` : '[aria-pressed="true"]');
      const root = dockRef.current;
      const target = root?.querySelector<HTMLElement>(selector) ?? root?.querySelector<HTMLElement>('.ad-monitor-entry');
      if (saved && target) {
        const controls = target.closest('.ad-dock-panel');
        if (controls) controls.scrollTop = saved.top;
        // Rotation or a disappearing GPU may have moved the entry.
        target.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      }
      target?.focus({ preventScroll: true });
    } else if (wasOpen.current) {
      setPanel(null);
      // A shared playback key can close the strip. Keep the next Space
      // press on that key instead of reopening the menu.
      if (!document.activeElement?.closest('.ad-music-controls')) {
        triggerRef.current?.focus({ preventScroll: true });
      }
    }
    if (!dockOpen || !hasParent) controlsReturn.current = null;
    wasOpen.current = dockOpen;
  }, [panel, dockOpen, hasParent, setPanel]);

  const armIdleTimer = useCallback(() => {
    window.clearTimeout(timerRef.current ?? undefined);
    timerRef.current = dockOpen && !panel && !modalOpen && !swipeRef.current ? window.setTimeout(collapse, IDLE_MS) : null;
  }, [dockOpen, panel, modalOpen, collapse]);

  useEffect(() => {
    armIdleTimer();
    return () => window.clearTimeout(timerRef.current ?? undefined);
  }, [armIdleTimer]);

  useEffect(() => {
    const cancel = () => {
      if (!swipeRef.current) return;
      swipeRef.current = null;
      swiped.current = true;
      setPreview(null);
      armIdleTimer();
    };
    window.addEventListener('resize', cancel);
    document.addEventListener('visibilitychange', cancel);
    return () => {
      window.removeEventListener('resize', cancel);
      document.removeEventListener('visibilitychange', cancel);
    };
  }, [armIdleTimer]);

  const openDock = () => {
    if (pureFocus) setPureFocus(false);
    onDockOpenChange(true);
  };

  const startSwipe = (e: PointerEvent<HTMLElement>) => {
    if (!e.isPrimary || e.button !== 0) return;
    swiped.current = false;
    const target = e.target as Element;
    const views = !panel && dockOpen ? target.closest('.ad-view-options')?.getBoundingClientRect() : null;
    swipeRef.current = { id: e.pointerId, x: e.clientX, y: e.clientY, views: views ?? null, moved: false };
    window.clearTimeout(timerRef.current ?? undefined);
    // Capture on the original press target so a tap still clicks its button.
    target.setPointerCapture(e.pointerId);
  };

  const modeAt = (bounds: DOMRect, x: number, y?: number) => {
    if (x < bounds.left || x >= bounds.right || (y !== undefined && (y < bounds.top - 12 || y > bounds.bottom + 12))) return null;
    return VIEW_OPTIONS[Math.floor((x - bounds.left) / bounds.width * VIEW_OPTIONS.length)]?.mode ?? null;
  };

  // Lift to reveal, then deliberately turn sideways to select. A straight
  // lift cannot change view. Moving clear of the strip cancels the choice.
  const liftedMode = (start: DockSwipe, x: number, y: number) => {
    const lift = start.y - y;
    if (!start.views || lift < 10 || lift > Math.min(165, innerHeight * .38)) return null;
    return modeAt(start.views, x);
  };

  const moveSwipe = (e: PointerEvent<HTMLElement>) => {
    const start = swipeRef.current;
    if (start?.id !== e.pointerId) return;
    if (start.liftX !== undefined) {
      if (!start.views && Math.abs(e.clientX - start.liftX) >= 22) {
        start.views = dockRef.current?.querySelector('.ad-view-options')?.getBoundingClientRect() ?? null;
      }
      if (start.views) setPreview(liftedMode(start, e.clientX, e.clientY));
      return;
    }
    const dy = e.clientY - start.y;
    const dx = Math.abs(e.clientX - start.x);
    if (Math.hypot(dx, dy) >= 10) start.moved = true;
    if (start.views && (swiped.current || (dx >= 10 && dx > Math.abs(dy)))) {
      swiped.current = true;
      setPreview(modeAt(start.views, e.clientX, e.clientY));
      return;
    }
    if (Math.abs(dy) <= dx || (dockOpen ? dy < 32 : dy > -36)) return;
    swiped.current = true;
    if (dockOpen) collapse();
    else {
      // The closed bar becomes inert. Keep the original pointer on an
      // edge surface that survives both states, including pure display.
      start.liftX = e.clientX;
      edgeRef.current?.setPointerCapture(e.pointerId);
      openDock();
    }
  };

  const endSwipe = (e: PointerEvent<HTMLElement>) => {
    // Leave taps to the button's click. Opening on pointerup replaces the
    // trigger before WebView dispatches the click, which can hit the backdrop.
    const start = swipeRef.current;
    if (start?.id !== e.pointerId) return;
    if (start.liftX !== undefined && e.type === 'lostpointercapture' && e.currentTarget !== edgeRef.current) return;
    swipeRef.current = null;
    armIdleTimer();
    setPreview(null);
    if (start.views && swiped.current && e.type === 'pointerup') {
      const mode = start.liftX === undefined ? modeAt(start.views, e.clientX, e.clientY)
        : liftedMode(start, e.clientX, e.clientY);
      if (mode) chooseView(mode);
    }
    // A captured mouse/pen still clicks its original button after a drag
    // that never qualified as a lift or a horizontal choice.
    if (start.moved || e.type !== 'pointerup' || Math.hypot(e.clientX - start.x, e.clientY - start.y) >= 10) {
      swiped.current = true;
      return;
    }
    const trigger = triggerRef.current;
    if (trigger?.contains(e.target as Node) && e.pointerType === 'touch') {
      ensureTap(trigger, e.clientX, e.clientY);
    }
  };
  // Pointer events handle mouse, pen, and touch with one gesture path.
  const swipeHandlers = {
    onClickCapture: (e: React.MouseEvent) => {
      if (swiped.current && e.detail) e.stopPropagation();
    },
    onPointerDown: startSwipe,
    onPointerMove: moveSwipe,
    onPointerUp: endSwipe,
    onPointerCancel: endSwipe,
    onLostPointerCapture: endSwipe,
  };

  const statusColor = !connected ? '#f27a8f' : usbConnected ? '#5fd4a1' : '#f5b862';
  const statusLabel = IS_STATIC_DEMO ? (location.protocol === 'file:' ? '离线演示' : '在线演示')
    : !connected ? '连接中断' : usbSelectionRequired ? '首次绑定请只连接目标副屏' : usbConnected ? 'USB 已连接' : '网络连接';
  const feedbackLabel = commandFeedback && Date.now() - commandFeedback.at < 6000
    ? commandFeedback.ok
      ? (commandFeedback.status === 'recorded' ? '已记录' : '已同步')
      : commandFeedback.status === 'timeout' ? '操作超时' : commandFeedback.status === 'lan_auth_required' ? '需要配对' : '操作失败'
    : null;
  const applying = ecoStatus === 'applying' || ecoStatus === 'restoring';
  const eco = useTabletEco(postControl, connected, applying, ecoMode, resolvedOptions);
  const ecoState = !connected || eco.error || (!ecoApplied && ecoStatus !== 'off' && ecoStatus !== 'restored')
    ? 'text-amber-200' : ecoApplied ? 'text-[#a4e8d6]' : 'text-white/65';
  const ecoLabel = IS_STATIC_DEMO ? (ecoMode ? '模拟开启' : '模拟关闭')
    : !connected ? '连接中断' : applying ? ECO_STATUS[ecoStatus] : eco.busy ? '正在保存'
    : eco.error ? '请核对' : ECO_STATUS[ecoStatus];
  const ecoHint = IS_STATIC_DEMO ? '仅模拟平板设置，AirDesk 保持完整画质和动效。'
    : !connected ? '等待电脑重新连接'
    : usbSelectionRequired ? '首次绑定请只连接目标副屏'
    : ecoStatus === 'partial' || ecoStatus === 'failed' ? '未生效的设置会自动重试'
    : ecoStatus === 'restore_failed' ? '已保留备份，连接后会自动重试'
    : ecoStatus === 'restore_pending' ? '重新连接原平板后恢复系统设置'
    : eco.error || (eco.busy ? '正在同步设置…'
      : !ecoMode ? '下次开启省电时使用这些设置'
      : !usbConnected ? '已保存偏好，接入平板后生效'
      : '只调整平板系统，AirDesk 保持完整画质和动效。');
  const dimPct = Math.round(dimLevel * 100);
  const effectiveDimPct = Math.round(effectiveDimLevel * 100);
  const activeView = viewMode === 'auto' ? autoView : viewMode;
  const measureTransport = dockOpen && !panel && !modalOpen && !pureFocus && !preview &&
    activeView === 'music' && media.isAvailable;
  useLayoutEffect(() => {
    const dock = dockRef.current;
    const row = measureTransport && document.querySelector<HTMLElement>('[data-page=music] .ad-music-controls');
    if (!dock || !row) {
      onTransportFit(false);
      return;
    }
    // Measure the resting edge, not the bar's translated entrance frame.
    // The same layout can fit with a short title but not a second credit.
    const check = () => {
      const top = window.innerHeight - parseFloat(getComputedStyle(dock).bottom) - dock.offsetHeight;
      const box = row.getBoundingClientRect();
      onTransportFit(box.height > 0 && box.bottom + 6 <= top);
    };
    check();
    const observer = new ResizeObserver(check);
    observer.observe(dock);
    observer.observe(row);
    const grid = row.closest('.ad-music-grid');
    if (grid) observer.observe(grid);
    window.addEventListener('resize', check);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', check);
    };
  }, [measureTransport, onTransportFit, appearance.music, media.title, media.lyricsStatus]);

  return (
    <>
      {/* Keep the wake strip above the gesture-navigation edge. A 56px strip
          was too easy for MatePad to hand to the system Home gesture, so the
          closed dock now accepts a lift from the lower 96px of the viewport. */}
      <div ref={edgeRef} aria-hidden className="fixed inset-x-0 bottom-0 z-[11] h-24 touch-none"
        style={{ pointerEvents: dockOpen ? 'none' : undefined }} {...swipeHandlers} />
      {!pureFocus && (
        <div className="ad-dock-rest fixed left-1/2 z-20 flex -translate-x-1/2 items-center touch-none"
          inert={dockOpen} aria-hidden={dockOpen} {...swipeHandlers}>
          <button
            id="dock-trigger"
            ref={triggerRef}
            type="button"
            aria-label={`展开快捷栏 · ${statusLabel}`}
            aria-expanded={dockOpen}
            title={`展开快捷栏 · ${statusLabel}`}
            onClick={openDock}
          >
            <LayoutGrid size={17} strokeWidth={1.7} aria-hidden />
            <span>菜单</span>
            {demoMode ? <span className="ad-dock-demo">演示</span> : (
              <span className="ad-dock-status" style={{ color: statusColor }}>
                {connected && usbConnected ? <Usb size={14} /> : <span className="block size-1.5 rounded-full bg-current" />}
              </span>
            )}
          </button>
          {feedbackLabel && <span role="status" className={`ad-dock-feedback ${commandFeedback?.ok ? 'is-ok' : 'is-error'}`}>{feedbackLabel}</span>}
          {children}
        </div>
      )}
      {dockOpen && !pureFocus && !shareTransport && (
        <button
          type="button"
          tabIndex={-1}
          aria-label="关闭快捷栏"
          className={`fixed inset-0 z-20 cursor-default ${panel ? 'bg-black/25' : ''}`}
          onClick={collapse}
        />
      )}
      {!pureFocus && (
        <div
          ref={dockRef}
          data-open-panel={panel}
          inert={!dockOpen}
          aria-hidden={!dockOpen}
          className={`ad-dock fixed left-1/2 z-30 -translate-x-1/2 transition-[opacity,translate] duration-200 ease-spring motion-reduce:transition-none ${
            dockOpen ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
          }`}
          onPointerDown={armIdleTimer}
          onPointerMove={armIdleTimer}
          onFocus={armIdleTimer}
          onKeyDown={armIdleTimer}
        >
          <div ref={paper} className="ad-dock-paper" aria-hidden hidden />
          {rendered === 'hardware' ? (
            <Suspense fallback={<div className="ad-hardware ad-dock-panel ad-hardware-loading" role="status">正在打开硬件趋势…</div>}>
              <HardwareTrend history={history} initialMetric={metric} system={system} connected={connected}
                demo={demoMode} close={back} docked leaving={leaving} />
            </Suspense>
          ) : rendered === 'connection' ? (
            <div key={rendered} role={leaving ? undefined : 'dialog'} inert={leaving}
              aria-label={PANEL_LABELS[rendered]} tabIndex={-1}
              className="ad-obsidian ad-dock-panel absolute bottom-[calc(100%+12px)] left-1/2 -translate-x-1/2 overflow-y-auto overscroll-contain outline-none">
              <header className="mb-2 flex min-h-11 items-center gap-2">
                <h2 className="shrink-0 text-base font-semibold text-white/95">{PANEL_LABELS[rendered]}</h2>
                <button type="button" aria-label="关闭连接与诊断" onClick={closePanel} className="ad-dock-icon ml-auto -mr-3"><X size={17} /></button>
              </header>
              <ConnectionPanel connected={connected} usbConnected={usbConnected} usbSelectionRequired={usbSelectionRequired}
                deviceModel={deviceModel} serverTimeMs={serverTimeMs} buildId={buildId} statusLabel={statusLabel}
                statusColor={statusColor} onReconnect={onReconnect} />
            </div>
          ) : rendered && (
            <div key={rendered} role={leaving ? undefined : 'dialog'} inert={leaving}
              aria-label={PANEL_LABELS[rendered]} tabIndex={-1} data-panel-name={rendered}
              className="ad-obsidian ad-dock-panel absolute bottom-[calc(100%+12px)] left-1/2 -translate-x-1/2 overflow-y-auto overscroll-contain outline-none">
              <header className="mb-2 flex min-h-11 items-center gap-2">
                {(rendered === 'eco' || (rendered === 'demo' && origin.current === 'controls')) && (
                  <button type="button" aria-label="返回控制中心" onClick={back} className="ad-dock-icon -ml-3">
                    <ChevronLeft size={18} />
                  </button>
                )}
                <h2 className="shrink-0 text-base font-semibold text-white/95">{PANEL_LABELS[rendered]}</h2>
                <div className="ml-auto text-right text-xs text-white/70" role="status">
                  {rendered === 'controls' && (
                    <span className="ad-connection flex items-center gap-1.5">
                      <span className="size-1.5 shrink-0 rounded-full" style={{ background: statusColor }} />
                      {statusLabel}
                      {feedbackLabel && <span className={commandFeedback?.ok ? 'text-[#a4e8d6]' : 'text-amber-200'}>{feedbackLabel}</span>}
                      {battery && <BatteryLevel battery={battery} />}
                    </span>
                  )}
                  {rendered === 'eco' && <span className={ecoState}>{ecoLabel}</span>}
                  {rendered === 'timer' && (pomodoro.storageFailed ? <span className="text-amber-200">计时未存到本机</span>
                    : pomodoro.breakSaveFailed ? <span className="text-amber-200">休息时长未保存</span> : pomodoro.syncNotice?.caption)}
                </div>
                {rendered === 'controls' && (
                  <div className="ad-display-actions">
                    <button type="button" className="ad-control-action" onClick={() => { collapse(); setPureFocus(true); }}>
                      <EyeOff size={17} />纯净显示
                    </button>
                    <button type="button" className="ad-control-action" onClick={async () => {
                      setDisplayError(await toggleFullscreen() ? '' : '当前环境不支持切换全屏');
                    }}>
                      {isFullscreen ? <><Minimize2 size={17} />退出全屏</> : <><Maximize2 size={17} />全屏</>}
                    </button>
                  </div>
                )}
                <button type="button" aria-label={`关闭${PANEL_LABELS[rendered]}`} onClick={closePanel} className="ad-dock-icon -mr-3">
                  <X size={17} />
                </button>
              </header>
              {rendered === 'controls' && (
                <div className="ad-controls">
                  <div className="ad-display-tools">
                    <button type="button" className="ad-control-link ad-look-entry" data-scene={appearance[activeView]}
                      aria-haspopup="dialog" onClick={onOpenAppearance}>
                      <Landscape size={16} />
                      <span>
                        外观
                        <span className="truncate">
                          {CLOCK_SCENES.find(scene => scene.mode === appearance.clock)?.label} · {sceneDef(appearance.focus).name} · {MUSIC_LAYOUTS.find(layout => layout.mode === appearance.music)?.label}
                        </span>
                      </span>
                      {activeView === 'music' && (
                        <i className="ad-look-cover" aria-hidden>
                          {media.isAvailable
                            ? <CoverStamp large src={media.coverDataUrl} track={`${media.title}|${media.artist}`} />
                            : <Music2 size={28} />}
                        </i>
                      )}
                      <ChevronRight size={15} />
                    </button>
                    <Choices name="屏幕方向" Icon={Smartphone} options={ORIENTATION_OPTIONS} value={orientation} choose={applyOrientation} />
                    {displayError && <p role="status" className="py-1 text-xs text-amber-200">{displayError}</p>}
                    <label className="ad-control-row">
                      <Moon size={16} />手动调暗
                      <input type="range" min={0} max={75} step={1} value={dimPct} aria-label="手动调暗"
                        aria-valuetext={`${dimPct}%`}
                        onChange={(e) => setDimLevel(Number(e.currentTarget.value) / 100)}
                        className="ad-range h-11 min-w-0 flex-1" style={{ '--fill': `${dimPct / 75 * 100}%` }} />
                      <span className="w-[38px] text-right font-mono tabular-nums">{dimPct}%</span>
                    </label>
                    <button type="button" role="switch" aria-checked={autoNightDim} onClick={() => setAutoNightDim(!autoNightDim)}
                      className="ad-control-row w-full">
                      <Clock3 size={16} />夜间自动护眼
                      <span className="mr-auto flex flex-wrap gap-x-2 text-xs tabular-nums text-white/65">
                        <span>22:30 – 07:00</span>
                        {effectiveDimPct > dimPct && <span className="text-[#a4e8d6]">当前 {effectiveDimPct}%</span>}
                      </span>
                      <Switch />
                    </button>
                  </div>
                  <div className="ad-display-options">
                    <MonitorEntry history={history} connected={connected} open={id => openSection('hardware', id)} />
                    <Choices name="底部读数" Icon={PanelBottom} options={SYSTEM_BADGE_OPTIONS} value={systemBadgeMode} choose={setSystemBadgeMode} />
                    <button type="button" role="switch" aria-checked={privateTasks} onClick={() => setPrivateTasks(!privateTasks)}
                      className="ad-control-row w-full">
                      <Shield size={16} />AI 仅显示状态
                      <span className="ml-auto text-xs text-white/60">本机隐藏任务内容</span>
                      <Switch />
                    </button>
                  </div>
                  <div className="ad-service-links">
                    <button type="button" className="ad-control-link ad-eco-entry" data-section="eco" onClick={() => openSection('eco')}>
                      <Leaf size={16} /><span>副屏省电模式</span>
                      <span className="ml-auto flex items-center gap-3 text-xs">
                        {battery && <BatteryLevel battery={battery} />}
                        <span className={ecoState}>{ecoLabel}</span>
                      </span>
                      <ChevronRight size={15} />
                    </button>
                    <button type="button" className="ad-control-link" data-section="connection" onClick={() => openSection('connection')}>
                      <Activity size={16} /><span>连接与诊断</span>
                      <span className="ml-auto text-xs text-white/65">{connected ? '运行正常' : '等待重连'}</span>
                      <ChevronRight size={15} />
                    </button>
                    <button type="button" className="ad-control-link" data-section="demo" onClick={() => openSection('demo')}>
                      <FlaskConical size={16} /><span>演示预设</span>
                      <span className="ml-auto text-xs text-white/65">{demoMode ? activePreset || '演示中' : '实时模式'}</span>
                      <ChevronRight size={15} />
                    </button>
                  </div>
                </div>
              )}
              {rendered === 'demo' && (
                <div className="ad-demo-options">
                  {IS_STATIC_DEMO && <p className="col-span-full px-3 pb-2 text-xs leading-relaxed text-white/70">
                    使用模拟数据，不会控制电脑。左右滑动封面切歌，拖动进度条预览歌词。
                  </p>}
                  {DEMO_OPTIONS.filter(opt => opt.enabled || !IS_STATIC_DEMO).map(opt => {
                    const active = demoMode ? opt.enabled && demoPreset === opt.preset : !opt.enabled;
                    return (
                      <button type="button" key={opt.label} className="ad-control-link" disabled={!connected}
                        aria-pressed={active} onClick={() => {
                          sendCommand({ type: 'demo_mode', enabled: opt.enabled, preset: opt.preset });
                          if (opt.enabled) chooseView('auto');
                          else collapse();
                        }}>
                        {opt.label}
                        {active && <Check className="ml-auto text-emerald-200" size={16} />}
                      </button>
                    );
                  })}
                  {!connected && <p role="status" className="py-2 text-xs text-amber-200">等待电脑重连</p>}
                </div>
              )}
              {rendered === 'timer' && <TimerPanel timer={pomodoro} close={collapse} openFocus={() => chooseView('focus')} />}
              {rendered === 'eco' && <div className="ad-eco-content">
                <BatteryReadout battery={battery} usb={connected && usbConnected} />
                <div className="ad-eco-options" role="group" aria-label="省电项目">
                  {ECO_ROWS.map(({ key, label, hint, Icon }) => (
                    <button
                      key={key}
                      type="button"
                      role="switch"
                      disabled={eco.locked}
                      aria-checked={eco.options[key]}
                      aria-label={label}
                      aria-describedby={`eco-hint-${key}`}
                      onClick={() => eco.toggle(key)}
                      className="ad-control-row"
                    >
                      <Icon size={17} aria-hidden />
                      <span className="mr-auto leading-tight">
                        <span className="block text-white/90">{label}</span>
                        <span id={`eco-hint-${key}`} className="mt-1 block text-xs text-white/65">{hint}</span>
                      </span>
                      <Switch />
                    </button>
                  ))}
                </div>
                <p className="ad-eco-hint text-xs" role="status" data-error={!!eco.error}>{ecoHint}</p>
                <button
                  type="button"
                  disabled={!connected || eco.busy}
                  onClick={eco.toggleMode}
                  className="ad-eco-toggle h-11 w-full font-medium disabled:opacity-50"
                >
                  {IS_STATIC_DEMO ? (ecoMode ? '关闭省电模拟' : '模拟开启省电')
                    : ecoMode ? '关闭省电并恢复设置' : '开启副屏省电'}
                </button>
              </div>}
            </div>
          )}
          <nav aria-label="快捷栏" className="ad-obsidian ad-quickbar touch-none" {...swipeHandlers}>
            <div className="ad-view-options" role="group" aria-label="切换视图"
              style={{ '--slot': VIEW_OPTIONS.findIndex(o => o.mode === (preview ?? viewMode)) } as CSSProperties}>
              {VIEW_OPTIONS.map(({ mode, label, Icon }) => (
                <button type="button" key={mode} onClick={() => chooseView(mode)} aria-pressed={viewMode === mode}
                  data-highlight={mode === (preview ?? viewMode)}>
                  <Icon size={16} strokeWidth={1.8} />{label}
                </button>
              ))}
              {preview && <ViewPreview mode={preview} autoView={autoView} appearance={appearance}
                media={media} now={now} pomodoro={pomodoro} />}
            </div>
            <button type="button" aria-label="专注计时" title="专注计时" data-panel="timer" aria-expanded={panel === 'timer'}
              onClick={() => togglePanel('timer')} className="ad-dock-icon">
              <Timer size={19} className={pomodoro.status !== 'idle' ? 'text-[#a4e8d6]' : ''} />
            </button>
            <button type="button" aria-label={connected ? '打开今日足迹' : '查看上次同步的足迹'} title={connected ? '今日足迹' : '上次同步的足迹'} disabled={!onOpenDaily}
              onClick={() => { collapse(); onOpenDaily?.(); }} className="ad-dock-icon disabled:opacity-40">
              <Footprints size={18} />
            </button>
            {(IS_STATIC_DEMO || demoMode) && (
              <button type="button" aria-label="演示" title="演示" data-panel="demo" aria-expanded={panel === 'demo' && !hasParent}
                onClick={() => togglePanel('demo')} className="ad-dock-icon ad-demo-trigger">
                <FlaskConical size={18} />
              </button>
            )}
            <button type="button" aria-label="控制中心" title="控制中心" data-panel="controls" aria-expanded={panel === 'controls' || hasParent}
              onClick={() => togglePanel('controls')} className="ad-dock-icon">
              <SlidersHorizontal size={18} />
            </button>
            <button type="button" aria-label="收起快捷栏" title="收起快捷栏" onClick={collapse} className="ad-dock-icon">
              <ChevronDown size={18} />
            </button>
          </nav>
        </div>
      )}
    </>
  );
});
