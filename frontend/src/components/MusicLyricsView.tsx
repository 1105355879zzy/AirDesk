import type { CSSProperties, PointerEvent, Ref } from 'react';
import { memo, useCallback, useDeferredValue, useEffect, useImperativeHandle, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  AudioLines,
  Check,
  ChevronDown,
  ChevronLeft,
  Clock3,
  Grid2x2,
  Headphones,
  Heart,
  Languages,
  Lock,
  Minus,
  Monitor,
  Pause,
  Play,
  Plus,
  Scan,
  SkipBack,
  SkipForward,
  SlidersHorizontal,
  Speaker,
  Type,
  Volume1,
  Volume2,
  VolumeX,
  Wind,
} from 'lucide-react';
import type { AirDeskCommand, AudioOutputDevice, LyricLine, MediaState, WeatherState } from '../types/airdesk';
import { DEFAULT_LYRIC_OFFSET_MS, useStoredBoolean } from '../hooks/useAirDesk';
import { MUSIC_LAYOUTS, type MusicLayout } from '../hooks/useAppearance';
import { useEscape } from '../hooks/useEscape';
import { useMediaAction } from '../hooks/useMediaAction';
import { findActiveIndex, LOOP, mediaPlayback, positionAt, syncPlaybackAnimations, usePlaybackCue, usePlaybackSecond, type Playback } from '../hooks/usePlaybackCue';
import { useSceneMotion, type MotionSurface } from '../hooks/useSceneMotion';
import { useTrackSeek } from '../hooks/useTrackSeek';
import CoverStage, { type CoverStageProps } from './CoverStage';
import Turntable from './Turntable';
import RecordEdge from './RecordEdge';
import LyricReader from './LyricReader';
import ListeningPage from './ListeningPage';
import { useMusicLayout } from './useMusicLayout';
import { friendlySourceName, formatTrackTime as fmt } from './mediaLabels';
import './lyricStage.css';
import './instrumental.css';

declare module 'react' {
  interface CSSProperties {
    '--fill'?: string;
    '--marquee-shift'?: string;
  }
}

interface MusicLyricsViewProps {
  closeDock?: () => void;
  onOpenSleeve: (trigger: HTMLButtonElement) => void;
  now: Date;
  origin: 'clock' | 'focus' | null;
  onReturn: (from?: DOMRect) => void;
  onFollowPlayback?: () => void;
  layout: MusicLayout;
  captureTrial?: Ref<() => void>;
  setLayout: (layout: MusicLayout) => void;
  blocked: boolean;
  connected: boolean;
  pureFocus?: boolean;
  visible?: boolean;
  offline?: boolean;
  postControl: (cmd: AirDeskCommand, signal?: AbortSignal) => Promise<Response>;
  media: MediaState;
  weather?: WeatherState | null;
  showTranslation: boolean;
  setShowTranslation: (show: boolean) => void;
  verse: boolean;
  setVerse: (enabled: boolean) => void;
  lyricOffsetMs: number;
  setLyricOffsetMs: (ms: number) => void;
  lyricRhythm: boolean;
  setLyricRhythm: (enabled: boolean) => void;
  sendCommand: (cmd: AirDeskCommand) => void;
}

const WEEKDAYS = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];

function formatOffsetLabel(ms: number): string {
  const sec = ms / 1000;
  if (Math.abs(ms) < 50) return '0.0s';
  const sign = sec > 0 ? '+' : '';
  return `${sign}${sec.toFixed(sec % 0.5 === 0 ? 1 : 2)}s`;
}

function useAlbumLayout(media: MediaState) {
  const { isAvailable, lyrics, lyricsStatus } = media;
  // NetEase can return the instrumental notice as a single timed lyric.
  const instrumental = lyrics.length === 1 && !lyrics[0].translation &&
    /^纯音乐[，, ]*请欣赏[。！!~～]*$/.test(lyrics[0].text.trim());
  const album = isAvailable && (!lyrics.length || instrumental) && lyricsStatus !== 'loading';
  const [lastLayout, setLastLayout] = useState(album);
  useEffect(() => {
    if (lyricsStatus !== 'loading') setLastLayout(album);
  }, [album, lyricsStatus]);
  // Keep the cover in place while the next song's lyric lookup is in flight.
  return isAvailable && lyricsStatus === 'loading' ? lastLayout : album;
}

type Seek = (position: number) => void;

function PlaybackProgress({ playback, seek, message, lines, offset, waves }: {
  waves?: boolean;
  playback: Playback; seek?: Seek; message: string; lines?: LyricLine[]; offset: number;
}) {
  const bar = useRef<HTMLDivElement>(null);
  const { start, duration } = playback;
  const [drag, setDrag] = useState<number | null>(null);
  const pointer = useRef<{ id: number; left: number; width: number } | null>(null);
  useLayoutEffect(() => {
    const cancel = () => {
      pointer.current = null;
      setDrag(null);
    };
    cancel();
    if (!seek) return;
    window.addEventListener('resize', cancel);
    document.addEventListener('visibilitychange', cancel);
    return () => {
      window.removeEventListener('resize', cancel);
      document.removeEventListener('visibilitychange', cancel);
    };
  }, [seek, duration]);
  const target = (x: number, rect: { left: number; width: number }) =>
    Math.max(0, Math.min(duration - 1, Math.round(duration * (x - rect.left) / rect.width)));
  const cue = lines && drag !== null ? lines[findActiveIndex(lines, drag + offset)]?.text : undefined;
  const pos = usePlaybackSecond(playback);
  useLayoutEffect(() => {
    if (!bar.current || start == null || duration <= 0) return;
    const animation = bar.current.animate(
      [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }],
      { duration, iterations: LOOP ? Infinity : 1, fill: 'forwards' },
    );
    const sync = () => {
      const current = positionAt(playback);
      syncPlaybackAnimations([animation], current, current >= duration);
    };
    sync();
    document.addEventListener('visibilitychange', sync);
    return () => {
      animation.cancel();
      document.removeEventListener('visibilitychange', sync);
    };
  }, [start, duration]);
  return (
    <div className="ad-music-scrubber relative mt-3.5" data-seeking={drag !== null}>
      <div className="ad-music-rail">
        <div ref={bar} className="ad-track-fill absolute inset-0 origin-left rounded-full bg-white/80"
          style={{ opacity: drag === null ? 1 : 0, transform: `scaleX(${duration > 0 ? pos / duration : 0})` }} />
        {drag !== null && <div className="ad-track-fill absolute inset-0 origin-left rounded-full"
          style={{ transform: `scaleX(${drag / duration})` }} />}
      </div>
      <div className="ad-playback-time mt-1.5 flex justify-between tabular-nums">
        <span>{fmt(drag ?? pos)}</span>
        <span role="status" className="text-white/90">{message}</span>
        <span>-{fmt(duration - (drag ?? pos))}</span>
      </div>
      {waves !== undefined && <StageWaves playing={waves} playback={playback} lines={lines} offset={offset} drag={drag} />}
      {seek && (
        <div className="ad-seek" role="slider" aria-label="播放进度" tabIndex={0}
          aria-valuemin={0} aria-valuemax={duration} aria-valuenow={Math.min(duration, drag ?? pos)}
          aria-valuetext={`${fmt(drag ?? pos)} / ${fmt(duration)}`}
          onPointerDown={e => {
            if (e.button !== 0 || !e.isPrimary || pointer.current !== null) return;
            const { left, width } = e.currentTarget.getBoundingClientRect();
            pointer.current = { id: e.pointerId, left, width };
            e.currentTarget.setPointerCapture(e.pointerId);
            setDrag(target(e.clientX, pointer.current));
          }}
          onPointerMove={e => {
            if (pointer.current?.id === e.pointerId) setDrag(target(e.clientX, pointer.current));
          }}
          onPointerUp={e => {
            const start = pointer.current;
            if (start?.id !== e.pointerId) return;
            pointer.current = null;
            setDrag(null);
            seek(target(e.clientX, start));
          }}
          onLostPointerCapture={e => {
            if (pointer.current?.id !== e.pointerId) return;
            pointer.current = null;
            setDrag(null);
          }}
          onKeyDown={e => {
            if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft' && e.key !== 'Home' && e.key !== 'End') return;
            e.preventDefault();
            const ms = e.key === 'Home' ? 0 : e.key === 'End' ? duration - 1
              : positionAt(playback) + (e.key === 'ArrowRight' ? 5000 : -5000);
            seek(Math.max(0, Math.min(duration - 1, ms)));
          }}>
          {drag !== null && <>
            <i style={{ left: `${100 * drag / duration}%` }} />
            <div className="ad-seek-note" aria-hidden>
              <time>{fmt(drag)}</time>
              {cue && <span>{cue}</span>}
            </div>
          </>}
        </div>
      )}
    </div>
  );
}

/** Keep the route home within the same footprint, clear of the task island. */
function CornerClock({ now, origin, onReturn, closeDock }: Pick<MusicLyricsViewProps, 'now' | 'origin' | 'onReturn' | 'closeDock'>) {
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  const dateStr = `${now.getMonth() + 1}/${now.getDate()} ${WEEKDAYS[now.getDay()]}`;

  const home = origin === 'clock' ? '时钟' : '专注';
  const Tag = origin ? 'button' : 'div';
  return (
    <Tag data-page-copy className={`ad-music-clock absolute left-5 top-4 z-20 flex flex-col ${origin ? 'ad-music-back' : 'pointer-events-none'}`}
      inert={!!closeDock} type={origin ? 'button' : undefined} onClick={origin ? () => onReturn() : undefined}
      aria-label={origin ? `返回${home}，现在 ${hh}:${mm}` : undefined}>
      <span className="ad-corner-time flex items-baseline font-light tabular-nums tracking-[-0.02em] text-white/88 text-[25px] leading-none">
        <span>{hh}</span>
        <span className="ad-colon mx-[1.5px] -translate-y-[1.5px] text-white/45">:</span>
        <span>{mm}</span>
      </span>
      <span className="ad-corner-line mt-1 text-[11px] font-normal tracking-[0.06em] text-white/38">
        {origin ? <>
          <ChevronLeft size={13} />
          <span className="ad-pull-word" aria-hidden>松开<span>回到</span></span>
          <span className="ad-back-target">{home}</span>
        </> : dateStr}
      </span>
    </Tag>
  );
}

const COVER_TAP_MS = 260;
const SWIPE_DISTANCE = 44;
type CoverFeedback = 'play' | 'pause' | '上一首' | '下一首';
const horizontalSwipe = (dx: number, dy: number) => Math.abs(dx) > Math.abs(dy) * 1.3;

function GestureCover({ trackKey, src, playing, visible, disabled, onTintChange, sendCommand, onLike, wind, pixelPause, sleeve, onPull }: CoverStageProps & {
  onPull?: MusicLyricsViewProps['onReturn'];
  sendCommand: (command: AirDeskCommand) => void;
  onLike: () => void;
  disabled: boolean;
  visible: boolean;
}) {
  const press = useRef<{
    id: number; x: number; y: number; moved: boolean; secondTap: boolean;
    axis?: 'track' | 'return' | 'cancel'; threshold: number;
  } | null>(null);
  const pull = useRef<HTMLElement | null>(null);
  const clearPull = () => {
    const wrap = pull.current;
    if (!wrap) return;
    wrap.style.removeProperty('transform');
    delete wrap.dataset.pulling;
    pull.current = null;
  };
  const pendingTap = useRef<{ time: number; timer: number } | null>(null);
  const feedbackTimer = useRef<number | undefined>(undefined);
  const [dragging, setDragging] = useState(false);
  const [distance, setDistance] = useState(0);
  const ready = Math.abs(distance) >= SWIPE_DISTANCE;
  const offset = Math.sign(distance) * Math.min(38, Math.abs(distance) * 0.62);
  const [feedback, setFeedback] = useState<{ kind: CoverFeedback; revision: number } | null>(null);

  useLayoutEffect(() => {
    const cancel = () => {
      window.clearTimeout(pendingTap.current?.timer);
      pendingTap.current = null;
      press.current = null;
      clearPull();
      setDistance(0);
      setDragging(false);
    };
    cancel();
    if (!visible || disabled) {
      setFeedback(null);
      return;
    }
    window.addEventListener('resize', cancel);
    document.addEventListener('visibilitychange', cancel);
    return () => {
      window.clearTimeout(pendingTap.current?.timer);
      clearPull();
      window.removeEventListener('resize', cancel);
      document.removeEventListener('visibilitychange', cancel);
    };
  }, [trackKey, visible, disabled, sleeve, Boolean(onPull)]);
  useEffect(() => () => window.clearTimeout(feedbackTimer.current), []);

  const showFeedback = (kind: CoverFeedback) => {
    window.clearTimeout(feedbackTimer.current);
    setFeedback((prev) => ({ kind, revision: (prev?.revision ?? 0) + 1 }));
    feedbackTimer.current = window.setTimeout(() => setFeedback(null), 850);
  };

  const clearTap = () => {
    window.clearTimeout(pendingTap.current?.timer);
    pendingTap.current = null;
  };

  const togglePlayback = () => {
    sendCommand({ type: 'media_play_pause' });
    showFeedback(playing ? 'pause' : 'play');
  };

  const resetDrag = (e: PointerEvent<HTMLDivElement>) => {
    if (press.current?.id !== e.pointerId) return;
    clearPull();
    press.current = null;
    setDragging(false);
    setDistance(0);
  };

  const handleRelease = (e: PointerEvent<HTMLDivElement>) => {
    const start = press.current;
    if (start?.id !== e.pointerId) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (start.axis === 'return' || start.axis === 'cancel') {
      const commit = pull.current?.dataset.pulling === 'ready' && dy >= start.threshold && Math.abs(dx) < dy;
      const rect = commit ? pull.current?.querySelector('.ad-cover-print')?.getBoundingClientRect() : undefined;
      resetDrag(e);
      if (commit) onPull?.(rect);
      return;
    }
    resetDrag(e);
    if (Math.abs(dx) >= SWIPE_DISTANCE && horizontalSwipe(dx, dy)) {
      clearTap();
      sendCommand({ type: dx < 0 ? 'media_next' : 'media_prev' });
      showFeedback(dx < 0 ? '下一首' : '上一首');
    } else if (!start.moved && Math.hypot(dx, dy) < 12) {
      if (start.secondTap) {
        onLike();
      } else {
        pendingTap.current = {
          time: e.timeStamp,
          timer: window.setTimeout(() => {
            pendingTap.current = null;
            togglePlayback();
          }, COVER_TAP_MS),
        };
      }
    }
  };

  const Icon = feedback?.kind === 'play' ? Play : feedback?.kind === 'pause' ? Pause : null;
  const Direction = distance < 0 ? SkipForward : SkipBack;

  return (
    <div
      data-cover-gesture="true"
      data-dragging={dragging || undefined}
      role="button"
      aria-label={`轻点封面${playing ? '暂停' : '播放'}，左右滑动切歌${onPull ? '，下拉返回' : ''}`}
      aria-disabled={disabled}
      tabIndex={disabled ? -1 : 0}
      onKeyDown={e => {
        if (disabled || e.repeat || ![' ', 'Enter', 'ArrowLeft', 'ArrowRight'].includes(e.key)) return;
        e.preventDefault();
        clearTap();
        if (e.key === 'ArrowLeft') sendCommand({ type: 'media_prev' });
        else if (e.key === 'ArrowRight') sendCommand({ type: 'media_next' });
        else togglePlayback();
      }}
      className="relative select-none"
      style={{ touchAction: 'none' }}
      onPointerDown={(e) => {
        if (disabled || !e.isPrimary || e.button !== 0) return;
        if (e.clientX < 24 || e.clientX > window.innerWidth - 24) return;
        // The second press reserves the gesture before the single-tap timer fires.
        const secondTap = pendingTap.current !== null && e.timeStamp - pendingTap.current.time <= COVER_TAP_MS;
        if (secondTap) clearTap();
        e.currentTarget.setPointerCapture(e.pointerId);
        press.current = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: false, secondTap,
          threshold: Math.max(54, Math.min(96, innerHeight * .098)) };
        setDragging(true);
      }}
      onPointerMove={(e) => {
        const start = press.current;
        if (start?.id !== e.pointerId) return;
        const dx = e.clientX - start.x;
        const dy = e.clientY - start.y;
        if (Math.hypot(dx, dy) >= 12) {
          start.moved = true;
          clearTap();
          // Commit to one axis so a cancelled return can't skip a track.
          if (!start.axis && onPull) {
            start.axis = horizontalSwipe(dx, dy) ? 'track' : dy > Math.abs(dx) * 1.3 ? 'return' : 'cancel';
          }
        }
        if (start.axis === 'cancel') return;
        if (start.axis === 'return') {
          const wrap = pull.current ?? e.currentTarget.closest<HTMLElement>('.ad-music-cover-wrap');
          if (!wrap) return;
          pull.current = wrap;
          wrap.dataset.pulling = dy >= start.threshold && Math.abs(dx) < dy ? 'ready' : 'drag';
          const amount = Math.max(0, Math.min(1.25, dy / start.threshold));
          // Keep small covers clear of the scrubber, even in phone landscape.
          wrap.style.transform = `translateY(min(${amount * 10}%, ${amount * 30}px)) scale(${1 - amount * .16})`;
          return;
        }
        setDistance(start.moved && horizontalSwipe(dx, dy) ? dx : 0);
      }}
      onPointerUp={handleRelease}
      onPointerCancel={resetDrag}
      onLostPointerCapture={resetDrag}
    >
      <div
        style={{ transform: `translateX(${offset}px) scale(${dragging ? 0.978 : 1})` }}
        className={`ad-cover-drag ${dragging ? '' : 'transition-transform duration-300 ease-[cubic-bezier(0.2,1.4,0.4,1)]'}`}
      >
        <CoverStage trackKey={trackKey} src={src} playing={playing} visible={visible} onTintChange={onTintChange}
          wind={wind} pixelPause={pixelPause} sleeve={sleeve} />
        {distance !== 0 ? (
          <div aria-hidden className="pointer-events-none absolute inset-0 grid place-items-center">
            <span className={`ad-obsidian flex items-center gap-2 rounded-full px-3 py-2 text-xs transition-opacity duration-100 ${ready ? 'opacity-100' : 'opacity-55'}`}>
              <Direction size={16} fill={ready ? 'currentColor' : 'none'} />{distance < 0 ? '下一首' : '上一首'}
            </span>
          </div>
        ) : feedback && (
          <div key={feedback.revision} aria-hidden className="pointer-events-none absolute inset-0 grid place-items-center">
            <div className="ad-cover-feedback ad-glass grid place-items-center rounded-full px-3.5 py-2 text-sm text-white/80">
              {Icon ? <Icon className="size-7" fill="currentColor" strokeWidth={1.4} /> : feedback.kind}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ── Volume ─────────────────────────────────────────────── */

const outputIcons = {
  headphones: Headphones,
  display: Monitor,
  speaker: Speaker,
  virtual: Speaker,
} satisfies Record<AudioOutputDevice['kind'], typeof Speaker>;

type MusicMenu = 'volume' | 'outputs' | 'source' | 'lyrics' | null;

function SourceControl({ media, connected, sendCommand, menu, setMenu }: Pick<MusicLyricsViewProps, 'media' | 'connected' | 'sendCommand'> & {
  menu: MusicMenu; setMenu: (menu: MusicMenu) => void;
}) {
  const sourceMenuOpen = menu === 'source';
  const panel = useAudioPanel(sourceMenuOpen, media, 'source');
  const preferredSource = media.preferredSource || 'auto';
  const isLocked = preferredSource !== 'auto';
  const sourceLabel = friendlySourceName(media.sourceApp || preferredSource);
  const sourceOptions = useMemo(() => {
    const set = new Set<string>(['cloudmusic.exe']);
    for (const s of media.availableSources ?? []) {
      if (s) set.add(s);
    }
    if (media.sourceApp) set.add(media.sourceApp);
    if (preferredSource !== 'auto') set.add(preferredSource);
    return ['auto', ...Array.from(set)];
  }, [media.availableSources, media.sourceApp, preferredSource]);

  return (
    <div data-music-menu="source" className="relative z-30 mb-0.5 max-w-full shrink-0">
      <button
        type="button"
        aria-expanded={sourceMenuOpen}
        aria-label={`媒体源：${sourceLabel}`}
        disabled={!connected}
        onClick={() => setMenu(sourceMenuOpen ? null : 'source')}
        title="点击选择或锁定默认媒体源"
        className={`flex min-h-8 max-w-full items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10.5px] tracking-[0.04em] transition-colors duration-300 ${
          isLocked
            ? 'border-white/[0.16] bg-white/[0.1] text-white/80'
            : 'border-white/[0.08] bg-white/[0.04] text-white/45 hover:bg-white/[0.08] hover:text-white/75'
        }`}
      >
        {isLocked && <Lock className="h-2.5 w-2.5 text-white/70" strokeWidth={2.2} />}
        <span className="truncate">{sourceLabel}</span>
        {!media.isAvailable && <ChevronDown size={14} />}
      </button>
      {sourceMenuOpen && (
        <div ref={panel} className="ad-sources ad-rise ad-obsidian absolute overflow-y-auto overscroll-contain rounded-[18px] !bg-[#0b0d13]/96 p-1.5">
          <div className="px-2.5 pb-1 pt-1 text-[10px] tracking-[0.14em] text-white/35">媒体源（点选可锁定）</div>
          {sourceOptions.map((src) => {
            const active = preferredSource.toLowerCase() === src.toLowerCase();
            return (
              <button
                key={src}
                aria-pressed={active}
                type="button"
                onClick={() => {
                  sendCommand({ type: 'media_set_source', source: src });
                  setMenu(null);
                }}
                className={`flex h-11 w-full items-center justify-between rounded-[12px] px-2.5 text-left text-[12.5px] transition-colors ${
                  active ? 'bg-white/[0.1] text-white' : 'text-white/65 hover:bg-white/[0.05] hover:text-white'
                }`}
              >
                <span className="truncate">{friendlySourceName(src)}</span>
                {active && <Check className="h-3.5 w-3.5 shrink-0 text-[#93e3bf]" strokeWidth={2.2} />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

// Both keys move between layouts. Leave the island, the resting dock and
// the original key clear, even if a late lyric sheet changes the header.
function placeAudioPanel(panel: HTMLDivElement, kind: 'volume' | 'source') {
  const button = panel.parentElement!.getBoundingClientRect();
  const { innerWidth: w, innerHeight: h } = window;
  const up = button.top - 68;
  const down = h - button.bottom - 68;
  const side = Math.max(up, down) < 234 && w >= 530;
  const left = button.left > w - button.right;
  const width = Math.min(kind === 'volume' ? 328 : 224, side ? (left ? button.left : w - button.right) - 20 : w - 24);
  const x = side
    ? (left ? button.left - width - 8 : button.right + 8)
    : Math.max(12, Math.min(button.right - width, w - 12 - width));
  panel.style.width = `${width}px`;
  panel.style.left = `${x - button.left}px`;
  panel.style.top = side ? `${h / 2 - button.top}px` : down > up ? 'calc(100% + 8px)' : 'auto';
  panel.style.bottom = !side && up >= down ? 'calc(100% + 8px)' : 'auto';
  const room = Math.max(108, side ? h - 116 : Math.max(up, down));
  panel.style.maxHeight = `${kind === 'source' ? Math.min(256, room) : room}px`;
  panel.dataset.side = side ? 'beside' : down > up ? 'below' : 'above';
}

function useAudioPanel(open: boolean, media: MediaState, kind: 'volume' | 'source') {
  const panel = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = panel.current;
    if (!el) return;
    const layout = () => placeAudioPanel(el, kind);
    layout();
    window.addEventListener('resize', layout);
    return () => window.removeEventListener('resize', layout);
  }, [open, kind, media.title, media.lyricsStatus, media.preferredSource, media.sourceApp]);
  return panel;
}

function VolumeControl({ media, sendCommand, postControl, menu, setMenu }: Pick<MusicLyricsViewProps, 'media' | 'sendCommand' | 'postControl'> & {
  menu: MusicMenu; setMenu: (menu: MusicMenu) => void;
}) {
  const outputsOpen = menu === 'outputs';
  const open = outputsOpen || menu === 'volume';
  const panel = useAudioPanel(open, media, 'volume');
  const [local, setLocal] = useState<number | null>(null);
  const localRef = useRef<number | null>(null);
  const draggingRef = useRef(false);
  const lastSendAtRef = useRef(0);
  const sendTimer = useRef<number | null>(null);
  const releaseTimer = useRef<number | null>(null);
  const closeTimer = useRef<number | null>(null);

  const displayValue = local ?? (media.isMuted ? 0 : media.volume);
  const showMuted = local == null ? media.isMuted : local === 0;
  const outputs = media.audioOutputs ?? [];
  const canSwitchOutput = outputs.length >= 2;
  const activeOutput = outputs.find((dev) => dev.id === media.activeAudioOutputId) ?? outputs.find((dev) => dev.isDefault);
  const OutputIcon = outputIcons[activeOutput?.kind ?? 'speaker'];
  const output = useMediaAction(postControl, activeOutput?.id, open ? 'volume' : 'closed');
  const outputHint = output.busy ? '正在切换…'
    : output.receipt?.phase === 'confirmed' ? '已切换'
    : output.receipt?.error === 'unconfirmed' ? '未收到设备状态，请重试'
    : output.receipt?.error === 'timeout' ? '切换超时，请重试'
    : output.receipt ? '切换失败，请重试' : null;

  const pauseClose = () => {
    if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
    closeTimer.current = null;
  };

  const dismiss = () => {
    pauseClose();
    draggingRef.current = false;
    setMenu(null);
  };

  const armClose = (delay = 4000) => {
    pauseClose();
    if (!draggingRef.current && !output.busy) {
      closeTimer.current = window.setTimeout(dismiss, delay);
    }
  };

  useEffect(() => {
    if (open) armClose(outputsOpen ? 8000 : 4000);
    else draggingRef.current = false;
    return pauseClose;
  }, [open, outputsOpen, output.busy]);

  useEffect(() => {
    if (outputsOpen && !canSwitchOutput) setMenu('volume');
  }, [outputsOpen, canSwitchOutput, setMenu]);

  useEffect(() => {
    if (!draggingRef.current && localRef.current != null && media.volume === localRef.current) {
      if (releaseTimer.current !== null) window.clearTimeout(releaseTimer.current);
      releaseTimer.current = null;
      localRef.current = null;
      setLocal(null);
    }
  }, [media.volume, media.isMuted]);

  useEffect(
    () => () => {
      if (sendTimer.current !== null) window.clearTimeout(sendTimer.current);
      if (releaseTimer.current !== null) window.clearTimeout(releaseTimer.current);
      if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
    },
    []
  );

  const beginDrag = () => {
    draggingRef.current = true;
    pauseClose();
    if (releaseTimer.current !== null) window.clearTimeout(releaseTimer.current);
    releaseTimer.current = null;
  };

  const onChange = (v: number) => {
    const clamped = Math.max(0, Math.min(100, Math.round(v)));
    localRef.current = clamped;
    setLocal(clamped);
    if (releaseTimer.current !== null) window.clearTimeout(releaseTimer.current);
    releaseTimer.current = null;
    if (!draggingRef.current) armClose(outputsOpen ? 8000 : 4000);

    // True leading + trailing throttle (40ms): volume changes continuously while dragging, never debounced until release.
    const now = performance.now();
    const wait = 40 - (now - lastSendAtRef.current);
    if (wait <= 0) {
      if (sendTimer.current !== null) {
        window.clearTimeout(sendTimer.current);
        sendTimer.current = null;
      }
      lastSendAtRef.current = now;
      sendCommand({ type: 'media_volume', volume: clamped });
    } else if (sendTimer.current === null) {
      sendTimer.current = window.setTimeout(() => {
        sendTimer.current = null;
        if (localRef.current != null) {
          lastSendAtRef.current = performance.now();
          sendCommand({ type: 'media_volume', volume: localRef.current });
        }
      }, wait);
    }
  };

  const commit = () => {
    draggingRef.current = false;
    const latest = localRef.current;
    if (sendTimer.current !== null) {
      window.clearTimeout(sendTimer.current);
      sendTimer.current = null;
      if (latest != null) {
        lastSendAtRef.current = performance.now();
        sendCommand({ type: 'media_volume', volume: latest });
      }
    }
    if (latest != null) {
      if (releaseTimer.current !== null) window.clearTimeout(releaseTimer.current);
      releaseTimer.current = window.setTimeout(() => {
        if (!draggingRef.current) {
          localRef.current = null;
          setLocal(null);
        }
        releaseTimer.current = null;
      }, 900);
    }
    armClose(outputsOpen ? 8000 : 4000);
  };

  const Icon = showMuted || displayValue === 0 ? VolumeX : displayValue < 50 ? Volume1 : Volume2;

  return (
    <div data-music-menu="volume" className={`relative flex shrink-0 items-center ${open ? 'z-40' : ''}`}>
      <button
        type="button"
        aria-label="音量设置"
        aria-expanded={open}
        onClick={() => open ? dismiss() : setMenu('volume')}
        className={`flex size-12 items-center justify-center rounded-full transition-colors duration-150 portrait:size-10 ${
          open ? 'bg-white/[0.08] text-white/90' : 'text-white/55 hover:text-white/85'
        }`}
      >
        <Icon className="h-[19px] w-[19px]" strokeWidth={1.7} />
      </button>
      {open && (
        <div
          role="dialog" aria-label="音量与输出" ref={panel}
          className="ad-volume-panel ad-rise ad-obsidian"
          onPointerDown={pauseClose}
          onPointerUp={() => armClose(outputsOpen ? 8000 : 4000)}
          onPointerCancel={() => armClose(outputsOpen ? 8000 : 4000)}
        >
          <div className="ad-mix-strip">
            <button
              type="button"
              aria-label={media.isMuted ? '取消静音' : '静音'}
              disabled={output.busy}
              onClick={() => {
                localRef.current = null;
                setLocal(null);
                sendCommand({ type: 'media_mute_toggle' });
                armClose(outputsOpen ? 8000 : 4000);
              }}
              className="grid size-11 shrink-0 place-items-center rounded-full text-white/80 transition-colors hover:bg-white/10"
            >
              <Icon size={18} strokeWidth={1.7} />
            </button>
            <input
              type="range"
              min={0}
              max={100}
              step={1}
              value={displayValue}
              aria-label="音量"
              disabled={output.busy}
              onPointerDown={e => {
                e.currentTarget.setPointerCapture(e.pointerId);
                beginDrag();
              }}
              onChange={(e) => onChange(Number(e.currentTarget.value))}
              onPointerUp={commit}
              onPointerCancel={commit}
              onLostPointerCapture={() => { if (draggingRef.current) commit(); }}
              onKeyUp={commit}
              className="ad-range h-11 min-w-0 flex-1"
              style={{ '--fill': `${displayValue}%` }}
            />
            <span className="w-9 shrink-0 text-center font-mono text-[13px] tabular-nums text-white/80">
              {showMuted ? '—' : Math.round(displayValue)}
            </span>
            {canSwitchOutput && (
              <button
                type="button"
                aria-label="切换音频输出设备"
                title={activeOutput?.name ?? '切换耳机 / 音箱输出'}
                aria-expanded={outputsOpen}
                onClick={() => {
                  setMenu(outputsOpen ? 'volume' : 'outputs');
                }}
                className={`grid size-11 shrink-0 place-items-center rounded-full transition-colors hover:bg-white/10 ${outputsOpen ? 'bg-[#a4e8d6]/10 text-[#a4e8d6]' : 'text-white/80'}`}
              >
                <OutputIcon size={18} strokeWidth={1.7} />
              </button>
            )}
          </div>
          {canSwitchOutput && outputsOpen && (
            <div className="ad-audio-outputs" onScroll={() => armClose(8000)}>
              <div className="flex items-center justify-between px-3 py-2 text-xs text-white/70">
                输出设备
                <span role="status" className={output.receipt?.phase === 'failed' ? 'text-amber-200' : 'text-emerald-200'}>{outputHint}</span>
              </div>
              {outputs.map((dev) => {
                const DeviceIcon = outputIcons[dev.kind];
                const selected = activeOutput?.id === dev.id;
                return (
                  <button
                    key={dev.id}
                    type="button"
                    aria-pressed={selected}
                    disabled={output.busy || selected}
                    title={dev.name}
                    onClick={() => {
                      void output.run({ type: 'media_set_audio_output', deviceId: dev.id }, dev.id);
                    }}
                    className={`flex min-h-12 w-full items-center gap-2.5 rounded-[13px] px-3 py-2 text-left text-[13px] transition-colors hover:bg-white/[0.06] aria-pressed:bg-[#a4e8d6]/10 aria-pressed:text-[#c1f2e5] ${dev.kind === 'virtual' ? 'text-white/65' : 'text-white/90'}`}
                  >
                    <DeviceIcon className="size-4 shrink-0" strokeWidth={1.7} />
                    <span className="min-w-0 flex-1 [overflow-wrap:anywhere]">{dev.name}</span>
                    {output.busy && output.receipt?.target === dev.id
                      ? <span className="ad-spin size-3 shrink-0 rounded-full border border-white/30 border-t-white" />
                      : selected && <Check className="size-3.5 shrink-0 text-[#93e3bf]" strokeWidth={2.2} />}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* Timed lyrics */

const LYRIC_EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';
const INTERLUDE_MS = 4500;
const PRELIGHT_MS = 300;   // "吸气预亮": next line inhales just before it enters
const INK_DRY_MS = 820;
const LYRIC_ANCHOR = 0.435;
const WARM_INK = 'var(--lyric-ink)';
const COOL_INK = 'var(--lyric-near)';

/** Map the gap to the next line (ms) into a smooth 0..1 breathing factor. */
function breathT(gapMs: number): number {
  const t = Math.min(1, Math.max(0, (gapMs - 1600) / (7000 - 1600)));
  return t * t * (3 - 2 * t);
}

/** Interlude depth (gap > 4.5s): 0 at 4.5s → 1 at ≥ 12s, eased. */
function restT(gapMs: number): number {
  const t = Math.min(1, Math.max(0, (gapMs - INTERLUDE_MS) / (12000 - INTERLUDE_MS)));
  return t * t * (3 - 2 * t);
}

// The crest sits on the playhead. A lyric onset changes the height of
// that contour; the rest of the song is a quiet, continuous baseline.
function StageWaves({ playing, playback, lines, offset, drag }: {
  playing: boolean; playback: Playback; lines?: LyricLine[]; offset: number; drag: number | null;
}) {
  const state = useRef({ playback, lines, offset, drag });
  useLayoutEffect(() => { state.current = { playback, lines, offset, drag }; });
  const score = useCallback((canvas: HTMLCanvasElement): MotionSurface | null => {
    const g = canvas.getContext('2d');
    if (!g) return null;
    const shell = canvas.closest<HTMLElement>('.ad-music-shell');
    const peaks = new Float32Array(145);
    return { draw() {
      const { playback, lines, offset, drag } = state.current;
      const ms = drag ?? positionAt(playback);
      const position = playback.duration ? ms / playback.duration : .5;
      const cue = lines?.[findActiveIndex(lines, ms + offset)];
      const age = cue ? (ms + offset - cue.timeMs) / 1000 : 10;
      const pulse = age * 6 * Math.exp(-age * 2.8);
      const { width: w, height: h } = canvas;
      const tint = shell?.style.getPropertyValue('--ad-cover-tint') || '185,211,250';
      const t = ms * .001;
      g.clearRect(0, 0, w, h);
      g.lineWidth = Math.max(1, w / canvas.clientWidth * .86);
      g.strokeStyle = `rgb(${tint})`;
      for (let i = 0; i < peaks.length; i++) {
        const x = i / (peaks.length - 1);
        const d = (x - position) * 6;
        const swell = .5 + .22 * Math.sin(4 * d + 2.2 * t) + .16 * Math.sin(7 * d - 3.5 * t);
        const crest = Math.exp(-d * d) * (.32 + .29 * pulse + .27 * swell);
        peaks[i] = Math.min(1, x * 15, (1 - x) * 15) * (crest + .095 * swell);
      }
      for (let j = 0; j < 11; j++) {
        const k = j / 11;
        g.globalAlpha = j ? .37 - .26 * k : .84;
        g.beginPath();
        for (let i = 0; i < peaks.length; i++) {
          const x = i / (peaks.length - 1);
          const v = peaks[i] * (1 - k) * (1 + .12 * k * Math.sin(32 * x + 3 * k - t));
          g.lineTo(x * w, (1 - v) * h);
        }
        g.stroke();
      }
    } };
  }, []);
  const canvas = useSceneMotion(score, playing && drag === null, drag ?? (playing ? 0 : playback.position));
  return <div aria-hidden className="ad-stage-waves"><canvas ref={canvas} /></div>;
}

// Keep the original on the same reading line as translations come and go.
// Only a wrapped verse that needs the extra room can displace it.
function fitVerse(verse: HTMLDivElement | null) {
  const cue = verse?.parentElement;
  const original = verse?.querySelector<HTMLElement>('.ad-stage-current');
  if (!verse || !cue || !original || !verse.closest('[data-vinyl=true]')) return;
  const fit = () => {
    // The cue and the wrapped lines round to CSS pixels independently.
    // Reserve their rounding error before deciding that the verse fits.
    const height = cue.clientHeight - 1;
    if (height <= 0) return;
    delete verse.dataset.fit;
    const anchor = height * (matchMedia('(orientation: portrait)').matches ? .4 : .34);
    const top = () => Math.max(0, anchor - original.offsetHeight / 2);
    if (verse.offsetHeight + top() > height) verse.dataset.fit = 'current';
    if (verse.offsetHeight > height) {
      verse.dataset.fit = 'compact';
      if (verse.offsetHeight > height) verse.dataset.fit = 'dense';
    }
    verse.style.marginTop = `${Math.max(0, Math.min(top(), height - verse.offsetHeight))}px`;
  };
  const observer = new ResizeObserver(fit);
  observer.observe(cue);
  document.fonts.addEventListener('loadingdone', fit);
  return () => {
    observer.disconnect();
    document.fonts.removeEventListener('loadingdone', fit);
  };
}

let wordBreaks: Intl.Segmenter | undefined;
const VerseText = memo(function VerseText({ text }: { text: string }) {
  if (text.length < 11 || !/\p{Script=Han}/u.test(text) || !Intl.Segmenter) return text;
  wordBreaks ??= new Intl.Segmenter('zh', { granularity: 'word' });
  // Keep short words together. The browser can still balance the lines
  // and wrap long names, mixed scripts or a URL on a narrow screen.
  const words: string[] = [];
  for (const { segment } of wordBreaks.segment(text)) {
    if (words.length && /^[，。！？、；：…）》」』”’]+$/u.test(segment)) {
      words[words.length - 1] += segment;
    } else words.push(segment);
  }
  return words.map((word, index) => word.length > 1 && word.length <= 8 && /\p{Script=Han}/u.test(word)
    ? <span className="ad-verse-word" key={index}>{word}</span> : word);
});

function TimedLyrics({ playback, lines, lyricOffsetMs, stage, canBrowse, ...props }: {
  playback: Playback;
  player: string;
  lines: LyricLine[];
  lyricOffsetMs: number;
  stage: 'vinyl' | 'stage' | false;
  canBrowse: boolean;
  seekLine?: Seek;
  showTranslation: boolean;
}) {
  const pos = positionAt(playback);
  const active = findActiveIndex(lines, pos + lyricOffsetMs);
  const cue = (lines[active + 1]?.timeMs ?? Infinity) - lyricOffsetMs;
  const prelight = cue - pos <= PRELIGHT_MS;
  const handoff = stage === 'vinyl' && active >= 0 && cue + lyricOffsetMs - lines[active].timeMs >= 1200;
  usePlaybackCue(playback, prelight || (stage && !handoff) ? cue : cue - PRELIGHT_MS);
  // Refit a late translation without restarting the original's entrance.
  const measureVerse = useCallback((el: HTMLDivElement | null) => fitVerse(el),
    [props.showTranslation, lines[active]?.text, lines[active]?.translation, lines[active + 1]?.text]);
  const reader = (content: React.ReactNode) => (
    <LyricReader player={props.player} lines={lines} active={active} enabled={canBrowse} playing={playback.start !== null}
      featured={!!stage} showTranslation={props.showTranslation} seekLine={props.seekLine}>
      {content}
    </LyricReader>
  );
  if (stage) {
    const line = lines[active];
    const text = line?.text || '···';
    const next = lines[active + 1]?.text;
    // Estimate the visual width for scripts that occupy different amounts of space.
    const units = text.replace(/[^\x00-\xff]/gu, 'xx').length;
    return reader(
      <div ref={measureVerse} key={active} className="ad-stage-verse" data-length={units > 80 ? 'long' : units > 42 ? 'medium' : 'short'}
        data-leaving={prelight && handoff && playback.start !== null}
        style={{
          '--entry': `${Math.min(560, Math.max(160, (cue + lyricOffsetMs - (line?.timeMs ?? 0)) * .29))}ms`,
          '--line-scale': Math.max(.72, 1 - Math.max(0, units - 38) * .009),
          '--short-han': units > 20 && units <= 24 && !/[\x00-\xff]/u.test(text) ? units / 2 : undefined,
        } as CSSProperties}>
        <div className="ad-stage-current" lang={/\p{Script=Han}/u.test(text) ? 'zh' : undefined}>
          <VerseText text={text} />
          {line && props.seekLine && (
            <button className="ad-seek-line" type="button" aria-label="重听这一句"
              onClick={() => props.seekLine?.(line.timeMs)} />
          )}
        </div>
        {props.showTranslation && line?.translation && <div className="ad-stage-translation">{line.translation}</div>}
        {next && <div className="ad-stage-next">{next}</div>}
      </div>
    );
  }
  return reader(<SyncedLyrics lines={lines} active={active} prelight={prelight} {...props} />);
}

const SyncedLyrics = memo(function SyncedLyrics({
  lines,
  active,
  prelight,
  showTranslation,
  seekLine,
}: {
  lines: LyricLine[];
  active: number;
  prelight: boolean;
  showTranslation: boolean;
  seekLine?: Seek;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const previous = useRef<{ el: HTMLElement; top: number; index: number; width: number; height: number } | null>(null);
  // Set the centre of the verse first. Once laid out, its column (not
  // the whole screen) tells us how many neighbouring lines can be seen.
  const [{ height, row }, setBounds] = useState({ height: 210, row: 42 });
  const pendingSize = useRef(0);
  // A cue can change in the frame between measurement and filling the
  // column. The pending size belongs to the viewport, not that lyric.
  useLayoutEffect(() => () => cancelAnimationFrame(pendingSize.current), []);
  const idx = Math.max(0, active);
  // One line of bleed on each edge. Even a single-line translation adds
  // at least 22px. Longer verses simply push the bleed further outside.
  const minHeight = (i: number) => showTranslation && lines[i].translation ? row + 22 : row;
  let first = idx, end = idx + 1;
  for (let space = height * LYRIC_ANCHOR + row; first > 0 && space > 0;) space -= minHeight(--first);
  for (let space = height * (1 - LYRIC_ANCHOR) + row; end < lines.length && space > 0;) space -= minHeight(end++);

  useLayoutEffect(() => {
    const container = containerRef.current;
    const sheet = sheetRef.current;
    const el = sheet?.children[idx - first] as HTMLElement | undefined;
    if (!container || !sheet || !el) return;
    // The observer also fires before the first paint. Let layout finish once
    // instead of forcing a synchronous measurement while the cover changes.
    const ro = new ResizeObserver(() => {
      const w = container.clientWidth, h = container.clientHeight;
      if (!w || !h) return;
      const text = el.querySelector<HTMLElement>('.ad-lyric-text')!;
      // Pin the original, not the combined height of the two languages.
      // A late translation should only take space below the reading line.
      const target = Math.max(0, h * LYRIC_ANCHOR - text.offsetHeight / 2 - text.offsetTop);
      // Removing wrapped lines above the viewport changes every offsetTop.
      // Pin the previous line in place before animating the new scroll delta.
      const prev = previous.current;
      // Rotation can rewrap every line. Staggering from the old column's
      // coordinates would briefly pile neighbouring verses on top of one another.
      const resized = prev?.width !== w || prev.height !== h;
      if (resized) {
        // 5px top and at least 9px bottom in the tightest tablet layout.
        const measured = Math.floor(parseFloat(getComputedStyle(text).lineHeight)) + 14;
        cancelAnimationFrame(pendingSize.current);
        pendingSize.current = requestAnimationFrame(() => setBounds({ height: h, row: measured || 42 }));
      }
      const adjacent = !resized && Math.abs(prev.index - idx) <= 1 && sheet.contains(prev.el);
      const origin = adjacent ? prev.top - prev.el.offsetTop : target - el.offsetTop;
      const top = origin + el.offsetTop;
      if (resized || prev.index !== idx) sheet.toggleAttribute('data-jump', !adjacent);
      sheet.style.top = `${origin}px`;
      sheet.style.setProperty('--ad-lyric-scroll', `${target - top}px`);
      previous.current = { el, top, index: idx, width: w, height: h };
    });
    ro.observe(container);
    // An offline font can change line breaks without resizing the viewport.
    ro.observe(sheet);
    ro.observe(el);
    return () => ro.disconnect();
  }, [idx, first, lines, showTranslation]);

  // Short lines need to settle before the next cue. Give a long line
  // more room to travel, without classifying the final line as a short one.
  const gapMs = (lines[idx + 1]?.timeMs ?? Infinity) - lines[idx].timeMs;
  const travel = Math.round(Math.min(560, Math.max(110, gapMs * .44)));
  const wave = (dist: number, opacityMs: number) => {
    const delay = Math.round(Math.min(dist, 4) * travel * .04);
    return `transform ${travel}ms ${LYRIC_EASE} ${delay}ms, opacity ${opacityMs}ms ${LYRIC_EASE} ${delay}ms`;
  };

  return (
    <div ref={containerRef} className="ad-lyric-sheet ad-mask-y relative -ml-3 h-full w-[calc(100%+0.75rem)] overflow-hidden pl-6 portrait:pl-4">
      <div ref={sheetRef} className="absolute inset-x-0 top-0 pl-6 portrait:pl-4">
        {lines.slice(first, end).map((line, index) => {
          const i = first + index;
          const dist = Math.abs(i - active);
          const isActive = i === active;
          const justDone = active >= 0 && i === active - 1;
          // Slightly lift the incoming line before the next cue.
          const prelit = i === active + 1 && prelight;
          // Keep the lyric column readable as one continuous stack. The
          // previous values made the neighbouring lines disappear too
          // abruptly on a bright tablet panel, which made the active line
          // feel pasted on top of the rest of the page.
          const baseOpacity = isActive ? 1 : i === active + 1 ? .66 : justDone ? .53 : Math.max(.23, .44 - (dist - 1) * .055);
          const opacity = prelit ? baseOpacity + .09 : baseOpacity;
          const releaseMs = Math.min(travel * 1.2, justDone ? INK_DRY_MS : prelit ? PRELIGHT_MS : 560);
          const text = line.text || '♪';
          const next = lines[i + 1];
          const gap = next ? Math.max(0, next.timeMs - line.timeMs) : 0;
          const breath = next ? breathT(gap) : 0.5;
          // Interludes are expressed purely as generous, silent vertical space.
          const interlude = Boolean(next) && gap > INTERLUDE_MS;

          return (
            <div
              key={`${line.timeMs}-${i}`}
              data-cue={i === idx ? '' : undefined}
              className={`ad-lyric-line max-w-[560px] pr-4 portrait:pr-2 ${interlude ? 'is-interlude' : ''}`}
              style={{
                ['--breath' as string]: breath.toFixed(3),
                ['--rest' as string]: interlude ? restT(gap).toFixed(3) : '0',
                opacity,
                transition: wave(dist, releaseMs),
              } as CSSProperties}
            >
              {seekLine && (
                <button type="button" className="ad-seek-line" aria-label={`跳到 ${fmt(line.timeMs)} · ${text}`}
                  tabIndex={i === idx ? 0 : -1} onClick={() => seekLine(line.timeMs)} />
              )}
              <div
                className={`ad-lyric-text ${isActive ? 'ad-lyric-active' : ''}`}
                style={{
                  color: isActive ? WARM_INK : COOL_INK,
                  transitionDuration: `${releaseMs}ms`,
                }}
              >
                <VerseText text={text} />
              </div>
              {showTranslation && line.translation && (
                <div
                  className="ad-lyric-translation"
                  style={{
                    color: isActive ? WARM_INK : COOL_INK,
                    opacity: isActive ? .76 : dist === 1 ? .73 : .58,
                    transition: `opacity ${releaseMs}ms ${LYRIC_EASE}, color ${releaseMs}ms ${LYRIC_EASE}, transform ${releaseMs}ms ${LYRIC_EASE}`,
                  }}
                >
                  {line.translation}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
});

function LyricsPanel({
  media,
  playback,
  lyricOffsetMs,
  showTranslation,
  stage,
  canBrowse,
  seekLine,
}: {
  media: MediaState;
  playback: Playback;
  lyricOffsetMs: number;
  showTranslation: boolean;
  stage: 'vinyl' | 'stage' | false;
  canBrowse: boolean;
  seekLine?: Seek;
}) {
  const { lyricsStatus, lyrics } = media;
  // Start the new cover decode and commit the controls before laying out a
  // fresh sheet. Subsequent cues on this track keep their original timing.
  const sheetReady = useDeferredValue(true, false);
  // Delay showing the calm loading indicator by 500ms so fast/cached track skips stay completely seamless.
  const [showCalmLoading, setShowCalmLoading] = useState(false);

  useEffect(() => {
    if (lyricsStatus !== 'loading') {
      setShowCalmLoading(false);
      return;
    }
    const id = window.setTimeout(() => setShowCalmLoading(true), 500);
    return () => window.clearTimeout(id);
  }, [lyricsStatus, media.title]);

  if (lyricsStatus === 'loading') {
    return (
      <div
        className="flex h-full flex-col items-start justify-center pr-10 transition-opacity duration-500"
        style={{ opacity: showCalmLoading ? 1 : 0 }}
      >
        <div className="text-[clamp(26px,2.7vw,40px)] font-semibold leading-tight tracking-[-0.01em] text-white/75">
          {media.title}
        </div>
        {media.artist && <div className="mt-2 text-[18px] text-white/40">{media.artist}</div>}
        <div className="mt-6 flex items-center gap-2 text-[13px] tracking-[0.18em] text-white/35">
          <span className="ad-breathe-dot h-1.5 w-1.5 rounded-full bg-white/50" />
          <span>静候歌词同步</span>
        </div>
      </div>
    );
  }

  if (!sheetReady) return null;
  if (lyricsStatus === 'synced' && lyrics.length > 0) {
    return (
      <TimedLyrics
        player={media.sourceApp ? friendlySourceName(media.sourceApp) : '播放器'}
        stage={stage}
        canBrowse={canBrowse}
        seekLine={seekLine}
        lines={lyrics}
        playback={playback}
        lyricOffsetMs={lyricOffsetMs}
        showTranslation={showTranslation}
      />
    );
  }

  if (lyricsStatus === 'plain' && lyrics.length > 0) {
    return (
      <div className="ad-plain-lyrics ad-mask-y ad-no-scrollbar h-full overflow-y-auto py-[22%] pr-8">
        {lyrics.map((l, i) => (
          <div key={i} className="py-2">
            <div className="text-[clamp(20px,1.9vw,27px)] font-medium leading-snug text-white/72">{l.text}</div>
            {showTranslation && l.translation && <div className="mt-1 text-[16px] text-white/40">{l.translation}</div>}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col items-start justify-center pr-10">
      <div className="text-[clamp(28px,2.9vw,44px)] font-semibold leading-tight tracking-[-0.01em] text-white/85">
        {media.title || '未在播放'}
      </div>
      {media.artist && <div className="mt-2 text-[19px] text-white/45">{media.artist}</div>}
    </div>
  );
}

const LIKE_ERRORS: Record<string, string> = {
  hotkey_not_registered: '请在网易云设置中启用全局快捷键',
  access_denied: '请用普通桌面权限启动 AirDesk',
  no_active_track: '当前曲目不支持红心收藏',
  track_changed: '曲目已切换，请重试',
  unconfirmed: '请求已发送，收藏状态尚未同步',
  timeout: '请求超时，请检查收藏状态',
  offline: '连接失败，请稍后重试',
};

function LayoutMark({ mode }: { mode: MusicLayout }) {
  return (
    <svg viewBox="0 0 42 26" width="42" height="26" fill="none" stroke="currentColor" strokeLinecap="round" aria-hidden>
      <rect x="1" y="1" width="40" height="24" rx="4" opacity=".38" />
      {mode === 'classic' ? <>
        <rect x="6" y="6" width="12" height="11" rx="1.5" fill="currentColor" opacity=".55" />
        <path d="M6 20h12M23 7h10m-10 9h11m-11 3h8" opacity=".5" />
        <path d="M23 11.5h13" strokeWidth="2" />
      </> : mode === 'stage' ? <>
        <path d="M17 6h8" opacity=".6" />
        <path d="M8 12h26" strokeWidth="2" />
        <path d="M12 16h18M8 21q4 0 7-1t7 0 12 1" opacity=".6" />
      </> : <>
        <rect x="8" y="6" width="13" height="13" rx="2" fill="currentColor" opacity=".6" />
        <path d="M8 12C-6 25 31 13 21 9" />
        <circle cx="22.3" cy="12.1" r="1" fill="currentColor" />
        <path d="M26 10h9m-9 3h7M26 19h10" strokeWidth="1.4" />
      </>}
    </svg>
  );
}

function MusicSwitch({ icon: Icon, label, value, set }: {
  icon: typeof Wind; label: string; value: boolean; set: (enabled: boolean) => void;
}) {
  return (
    <button type="button" role="switch" aria-label={label} aria-checked={value} className="ad-music-switch" onClick={() => set(!value)}>
      <Icon size={15} strokeWidth={1.7} />{label}<span aria-hidden className="ad-switch" />
    </button>
  );
}

export default memo(function MusicLyricsView({
  now,
  onOpenSleeve,
  closeDock,
  origin,
  onReturn,
  onFollowPlayback,
  layout,
  captureTrial,
  setLayout,
  media,
  weather,
  blocked,
  connected,
  pureFocus = false,
  visible = true,
  offline = false,
  postControl,
  showTranslation,
  setShowTranslation,
  lyricOffsetMs,
  setLyricOffsetMs,
  lyricRhythm,
  setLyricRhythm,
  sendCommand,
  verse,
  setVerse,
}: MusicLyricsViewProps) {
  const [menu, setMenu] = useState<MusicMenu>(null);
  const [wind, setWind] = useStoredBoolean('airdesk:wind', true);
  const [pixelPause, setPixelPause] = useStoredBoolean('airdesk:pixelPause');
  const lyricToolsOpen = menu === 'lyrics';
  const rootRef = useRef<HTMLDivElement>(null);
  const interactive = visible && !blocked && connected;
  const [unsupported, setUnsupported] = useState(false);
  const setCoverTint = useCallback((tint: string | null) => {
    rootRef.current?.style.setProperty('--ad-cover-tint', tint);
    rootRef.current?.closest('main')?.style.setProperty('--ad-cover-tint', tint);
  }, []);

  const trackKey = `${media.title}|${media.artist}|${media.durationMs}`;
  const rememberSleeve = useMusicLayout(rootRef, layout, visible && (!blocked || Boolean(captureTrial)) && media.isAvailable, trackKey);
  useImperativeHandle(captureTrial, () => rememberSleeve, [rememberSleeve]);
  // Keep the lyric hit areas mounted across page fades. The view and the
  // reader become inert, and seek commands are still scoped to active input.
  const seekKey = connected && !pureFocus && media.durationMs > 0 ? media.seekKey ?? undefined : undefined;
  const { seek, message } = useTrackSeek(interactive && !menu ? seekKey : undefined, postControl);
  const seekLine = useCallback((timeMs: number) => {
    // The highlighting clock reads position + offset; invert it when replaying a line.
    const target = Math.max(0, Math.round(timeMs - lyricOffsetMs));
    if (target < media.durationMs) void seek?.(target);
  }, [seek, media.durationMs, lyricOffsetMs]);

  const canControl = interactive || Boolean(closeDock && connected);
  const likeScope = canControl ? `${media.sourceApp}|${trackKey}` : '';
  const like = useMediaAction(postControl, media.isLiked, likeScope);
  const likeConfirmed = like.receipt?.phase === 'confirmed';
  const likeHint = unsupported ? '当前曲目不支持红心收藏'
    : likeConfirmed && like.receipt?.hotkeySent ? (like.receipt.target ? '已发送收藏请求' : '已发送取消收藏请求')
    : likeConfirmed ? (like.receipt?.target ? '已收藏' : '已取消收藏')
    : like.receipt?.phase === 'sending' ? '正在发送…'
    : like.receipt?.phase === 'sent' ? '已发送，等待同步'
    : like.receipt ? LIKE_ERRORS[like.receipt.error ?? ''] ?? '操作失败，请确认网易云正在播放' : null;

  useEffect(() => { setUnsupported(false); }, [likeScope, media.canLike]);
  useEffect(() => {
    if (!unsupported) return;
    const timer = window.setTimeout(() => setUnsupported(false), 2200);
    return () => window.clearTimeout(timer);
  }, [unsupported]);

  const handleLikeToggle = () => {
    if (!canControl || like.busy) return;
    if (!media.canLike) setUnsupported(true);
    else void like.run({ type: 'media_like_toggle' }, !media.isLiked);
  };

  const playback = mediaPlayback(media, connected);
  const advancing = playback.start !== null;
  if (!visible && advancing) {
    // Freeze the crossfade at the displayed time, not at an older server anchor.
    playback.position = positionAt(playback);
    playback.start = null;
  }

  const hasTranslation = useMemo(() => media.lyrics.some((l) => Boolean(l.translation)), [media.lyrics]);
  const albumLayout = useAlbumLayout(media);
  const vinyl = layout === 'vinyl';
  const stage = layout === 'stage';
  const listeningPage = albumLayout && layout === 'classic';
  const timed = !albumLayout && media.lyricsStatus === 'synced' && media.lyrics.length > 0;
  const albumName = albumLayout && media.album && media.album !== media.title && media.album !== media.artist
    ? media.album : null;

  const menuRoot = menu === 'outputs' ? 'volume' : menu;
  useEscape(Boolean(origin) && visible && !blocked && !pureFocus && !menu, () => {
    if (rootRef.current?.querySelector('.ad-reader[data-reading=true]')) return false;
    onReturn();
  });
  useEscape(Boolean(menu), () => {
    const selector = menu === 'outputs' ? '[aria-label="切换音频输出设备"]' : `[data-music-menu="${menuRoot}"] > button`;
    rootRef.current?.querySelector<HTMLButtonElement>(selector)?.focus({ preventScroll: true });
    setMenu(menu === 'outputs' ? 'volume' : null);
  });
  useEffect(() => {
    if (!menuRoot) return;
    if (!visible || blocked || pureFocus || (menuRoot === 'lyrics' ? !media.isAvailable : !connected)) {
      setMenu(null);
      return;
    }
    const closeOutside = (event: Event) => {
      if (!(event.target instanceof Element) || !event.target.closest(`[data-music-menu="${menuRoot}"]`)) {
        setMenu(null);
      }
    };
    document.addEventListener('pointerdown', closeOutside, true);
    document.addEventListener('focusin', closeOutside);
    return () => {
      document.removeEventListener('pointerdown', closeOutside, true);
      document.removeEventListener('focusin', closeOutside);
    };
  }, [menuRoot, visible, blocked, pureFocus, media.isAvailable, connected]);

  const ctrlBtn =
    'flex items-center justify-center rounded-full text-white/80 transition-[color,background-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-white';

  const corner = <CornerClock now={now} origin={pureFocus ? null : origin} onReturn={onReturn} closeDock={closeDock} />;
  const title = listeningPage ? albumName || media.artist || '未知艺人' : media.title || '未知曲目';
  if (!media.isAvailable) {
    const locked = media.preferredSource !== 'auto' && media.preferredSource;
    return (
      <div ref={rootRef} className="ad-standby">
        {corner}
        <Turntable now={now} interactive={!blocked && visible && !pureFocus} />
        <div data-page-copy className="ad-standby-info">
          <div role="status">
            <h2>{!connected ? '等待连接' : '等待播放'}</h2>
            <p>{!connected ? '正在重新连接电脑' : locked
              ? `已锁定 ${friendlySourceName(locked)}`
              : '在电脑上播放音乐，歌词会自动同步'}</p>
          </div>
          {!pureFocus && (
            <div className="ad-standby-actions">
              {connected && <>
                <SourceControl media={media} connected={connected} sendCommand={sendCommand} menu={menu} setMenu={setMenu} />
                <VolumeControl media={media} sendCommand={sendCommand} postControl={postControl} menu={menu} setMenu={setMenu} />
              </>}
              {connected && locked ? (
                <button type="button" onClick={() => sendCommand({ type: 'media_set_source', source: 'auto' })}>恢复自动跟随</button>
              ) : onFollowPlayback && (
                <button type="button" onClick={onFollowPlayback}><Clock3 size={15} />播放时再显示</button>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div ref={rootRef} data-album={albumLayout && !vinyl} data-stage={stage} data-vinyl={vinyl}
      data-shared-transport={closeDock ? '' : undefined} onClickCapture={closeDock}
      data-verse={verse} data-rhythm={lyricRhythm} data-sheet={!stage && !vinyl}
      className="ad-music-shell relative flex h-full w-full items-center justify-center px-[5.5vw] pb-[80px] pt-[78px] portrait:px-[5vw] portrait:pb-[74px] portrait:pt-[76px]">
      {corner}

      {!pureFocus && (
        <div inert={!!closeDock} data-page-copy data-music-menu="lyrics" className="ad-lyrics-tools absolute right-4 top-4 z-40">
          <button
            type="button"
            onClick={() => setMenu(lyricToolsOpen ? null : 'lyrics')}
            aria-label="音乐显示设置"
            aria-expanded={lyricToolsOpen}
            className="ad-scene-key ad-music-style"
          >
            <SlidersHorizontal aria-hidden size={16} strokeWidth={1.7} />
            <span>{MUSIC_LAYOUTS.find(item => item.mode === layout)?.label}</span>
          </button>

          {lyricToolsOpen && (
            <div className="ad-drop ad-obsidian absolute right-0 top-[52px] w-[min(292px,92vw)] max-h-[calc(100dvh-138px)] overflow-y-auto overscroll-contain rounded-[20px] !bg-[#0b0d13]/96 p-2.5">
              <div className="ad-music-layouts" role="group" aria-label="音乐布局">
                {MUSIC_LAYOUTS.map(({ mode, label }) => {
                  return (
                    <button type="button" key={mode} aria-pressed={layout === mode}
                      className={`ad-${mode}-switch`} onClick={() => {
                        if (mode !== layout) rememberSleeve();
                        setLayout(mode);
                        setMenu(null);
                      }}>
                      <LayoutMark mode={mode} />{label}
                    </button>
                  );
                })}
              </div>
              {media.lyricsStatus === 'plain' && !albumLayout &&
                <p className="ad-music-note">这首歌没有时间标记，可以上下滑动阅读</p>}
              {timed && (
                <div className="ad-lyric-offset flex items-center justify-between px-2.5 py-2">
                  <span className="text-[12px] text-white/65">时间微调</span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setLyricOffsetMs(lyricOffsetMs - 500)}
                      aria-label="歌词延后 0.5 秒"
                      className="flex size-10 items-center justify-center rounded-full bg-white/[0.06] text-white/75 hover:bg-white/[0.12] hover:text-white active:scale-90"
                    >
                      <Minus className="h-3 w-3" strokeWidth={2} />
                    </button>
                    <button
                      type="button"
                      onClick={() => setLyricOffsetMs(DEFAULT_LYRIC_OFFSET_MS)}
                      title="点击重置 (+0.35s)"
                      aria-label={`歌词偏移 ${formatOffsetLabel(lyricOffsetMs)}，点按恢复默认`}
                      className="h-10 min-w-[48px] rounded-full px-1 py-0.5 text-center font-mono text-[11px] tabular-nums text-white/85 hover:bg-white/[0.08]"
                    >
                      {formatOffsetLabel(lyricOffsetMs)}
                    </button>
                    <button
                      type="button"
                      onClick={() => setLyricOffsetMs(lyricOffsetMs + 500)}
                      aria-label="歌词提前 0.5 秒"
                      className="flex size-10 items-center justify-center rounded-full bg-white/[0.06] text-white/75 hover:bg-white/[0.12] hover:text-white active:scale-90"
                    >
                      <Plus className="h-3 w-3" strokeWidth={2} />
                    </button>
                  </div>
                </div>
              )}

              <div className="mt-1.5 space-y-1">
                <MusicSwitch icon={Type} label="手写与斜体歌词" value={verse} set={setVerse} />
                {hasTranslation && <MusicSwitch icon={Languages} label="双语译文" value={showTranslation} set={setShowTranslation} />}
                <MusicSwitch icon={AudioLines} label="音乐律动" value={lyricRhythm} set={setLyricRhythm} />
                <MusicSwitch icon={Wind} label="切歌飘散" value={wind} set={setWind} />
                <MusicSwitch icon={Grid2x2} label="暂停后像素化" value={pixelPause} set={setPixelPause} />
              </div>
            </div>
          )}
        </div>
      )}

      <div data-page-copy className="ad-music-grid flex h-full w-full max-w-[1280px] items-center justify-center gap-[7.5vw] portrait:gap-[6.5vw]">
        <div className="ad-music-left flex h-full w-[39%] shrink-0 flex-col items-center justify-center portrait:w-[42%]">
          <div className="ad-music-cover-row relative w-full max-w-[360px]">
            <div inert={!!closeDock} className="ad-music-identity">
              <div className="ad-music-cover-wrap mx-auto w-full max-w-[min(360px,41vh)] portrait:max-w-full">
                {vinyl && playback.duration > 0 && (
                  <RecordEdge key={media.seekKey ?? trackKey} rhythm={lyricRhythm} playback={playback}
                    lines={timed ? media.lyrics : undefined} offset={lyricOffsetMs} seek={seek} format={fmt} />
                )}
                <GestureCover trackKey={`${media.title}|${media.artist}`} src={media.coverDataUrl} playing={media.isPlaying}
                  onPull={origin && !pureFocus ? onReturn : undefined}
                  wind={wind} pixelPause={pixelPause} sleeve={vinyl}
                  visible={visible} disabled={!interactive || Boolean(menu)} onTintChange={setCoverTint} sendCommand={sendCommand} onLike={handleLikeToggle} />
              </div>

              {likeHint && (
                <div role="status" className="ad-like-hint ad-rise ad-obsidian pointer-events-none absolute left-1/2 top-3 z-30 w-max max-w-full -translate-x-1/2 rounded-[20px] px-3.5 py-2 text-center text-xs text-white/95">
                  {likeHint}
                </div>
              )}

              <div className="ad-music-meta mt-4 flex items-end justify-between gap-3 portrait:flex-col portrait:items-start portrait:gap-1.5">
                <div className="ad-track-info min-w-0 portrait:w-full">
                  {pureFocus ? <div className="ad-track-title truncate">{title}</div> : (
                    <button type="button" className="ad-open-sleeve" aria-haspopup="dialog"
                      aria-label={`查看完整封套 · ${media.title || title}`} onClick={e => onOpenSleeve(e.currentTarget)}>
                      <span className="ad-track-title block truncate">{title}</span>
                    </button>
                  )}
                  <div className="ad-track-credit flex items-center gap-2">
                    <span className="ad-track-artist truncate">
                      {listeningPage && !albumName ? '' : media.artist || '未知艺人'}
                    </span>
                    {offline && <span role="status" className="shrink-0 whitespace-nowrap text-[10px] text-white/45">等待电脑重连</span>}
                  </div>
                  {albumName && !listeningPage && <div className="ad-album-name mt-1 truncate text-[clamp(13px,1.55vw,18px)] text-white/50">{albumName}</div>}
                </div>

                {!pureFocus && <SourceControl media={media} connected={connected} sendCommand={sendCommand} menu={menu} setMenu={setMenu} />}
              </div>
            </div>
            {/* Scrubber */}
            <PlaybackProgress waves={stage && lyricRhythm ? advancing && visible : undefined}
              key={media.seekKey ?? trackKey} playback={playback} seek={seek} message={message}
              lines={timed ? media.lyrics : undefined} offset={lyricOffsetMs} />

            {!pureFocus && (
              <div inert={!connected} className={`ad-music-controls mt-2.5 flex items-center justify-between portrait:mt-3 ${offline ? 'pointer-events-none opacity-40' : ''}`}>
                <div className="flex w-12 justify-start portrait:w-10">
                  {media.canLike ? (
                    <button
                      type="button"
                      aria-label={media.isLiked ? '取消红心收藏' : '收藏到我喜欢的音乐'}
                      title={media.isLiked ? '已收藏到我喜欢的音乐' : '收藏到我喜欢的音乐 (Ctrl+Alt+L)'}
                      onClick={handleLikeToggle}
                      aria-pressed={Boolean(media.isLiked)}
                      aria-busy={like.busy}
                      disabled={like.busy}
                      className={`flex h-12 w-12 items-center justify-center rounded-full transition-colors duration-200 portrait:h-10 portrait:w-10 ${
                        like.busy ? 'opacity-65' : ''
                      } ${
                        media.isLiked
                          ? 'text-[#fb7185] hover:bg-[#fb7185]/10'
                          : 'text-white/50 hover:bg-white/[0.06] hover:text-white/85'
                      }`}
                    >
                      <Heart
                        className={`h-[20px] w-[20px] portrait:h-[18px] portrait:w-[18px] ${likeConfirmed ? 'ad-heart-pop' : ''}`}
                        fill={media.isLiked ? 'currentColor' : 'none'}
                        strokeWidth={1.8}
                        style={
                          media.isLiked
                            ? { filter: 'drop-shadow(0 0 10px rgba(251, 113, 133, 0.55))' }
                            : undefined
                        }
                      />
                    </button>
                  ) : (
                    <button type="button" className="ad-sleeve-key" aria-label="展开封套" aria-haspopup="dialog"
                      title="展开封套" onClick={e => onOpenSleeve(e.currentTarget)}>
                      <Scan size={19} strokeWidth={1.65} />
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-4 portrait:gap-1.5">
                  <button
                    type="button"
                    aria-label="上一首"
                    onClick={() => sendCommand({ type: 'media_prev' })}
                    className={`${ctrlBtn} h-12 w-12 portrait:h-10 portrait:w-10`}
                  >
                    <SkipBack className="h-[24px] w-[24px] portrait:h-[20px] portrait:w-[20px]" fill="currentColor" strokeWidth={1.2} />
                  </button>
                  <button
                    type="button"
                    aria-label={media.isPlaying ? '暂停' : '播放'}
                    onClick={() => sendCommand({ type: 'media_play_pause' })}
                    data-playing={media.isPlaying}
                    className={`ad-play-toggle ${ctrlBtn} h-[64px] w-[64px] portrait:h-[48px] portrait:w-[48px]`}
                  >
                    {media.isPlaying ? (
                      <Pause className="h-[26px] w-[26px] portrait:h-[20px] portrait:w-[20px]" fill="currentColor" strokeWidth={0} />
                    ) : (
                      <Play className="ml-1 h-[26px] w-[26px] portrait:h-[20px] portrait:w-[20px]" fill="currentColor" strokeWidth={0} />
                    )}
                  </button>
                  <button
                    type="button"
                    aria-label="下一首"
                    onClick={() => sendCommand({ type: 'media_next' })}
                    className={`${ctrlBtn} h-12 w-12 portrait:h-10 portrait:w-10`}
                  >
                    <SkipForward className="h-[24px] w-[24px] portrait:h-[20px] portrait:w-[20px]" fill="currentColor" strokeWidth={1.2} />
                  </button>
                </div>

                <div className="relative flex w-12 justify-end portrait:w-10">
                  <VolumeControl media={media} sendCommand={sendCommand} postControl={postControl} menu={menu} setMenu={setMenu} />
                </div>
              </div>
            )}

            {!pureFocus && weather?.available && weather.tempC != null && (
              <div className="ad-music-weather mt-6 hidden items-center justify-center gap-2 text-[11.5px] tracking-[0.08em] text-white/30 portrait:flex">
                <span>{weather.city ? `${weather.city} · ` : ''}{weather.tempC}° {weather.label}</span>
              </div>
            )}
          </div>
        </div>

        {listeningPage && (
          <div className="ad-music-right relative h-full min-w-0 flex-1">
            <ListeningPage title={media.title || '未知曲目'} playback={playback} playing={advancing && visible && lyricRhythm} />
          </div>
        )}
        {!albumLayout && (
          <div inert={!!closeDock} className="ad-music-right relative h-full min-w-0 flex-1">
            <LyricsPanel
              stage={vinyl ? 'vinyl' : stage && 'stage'}
              canBrowse={visible && !blocked && !pureFocus && !menu}
              seekLine={seekKey ? seekLine : undefined}
              key={`${trackKey}|${media.seekKey ?? media.sourceApp}|${vinyl ? `vinyl:${verse}` : ''}`}
              media={media}
              playback={playback}
              lyricOffsetMs={lyricOffsetMs}
              showTranslation={showTranslation}
            />
          </div>
        )}
      </div>
    </div>
  );
});
