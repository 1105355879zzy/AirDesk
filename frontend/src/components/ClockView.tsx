import { memo, useEffect, useImperativeHandle, useLayoutEffect, useRef, useState, type PointerEvent, type Ref } from 'react';
import { ChevronRight, Cloud, CloudFog, CloudLightning, CloudMoon, CloudRain, CloudSnow, CloudSun, Images, Moon, Music2, Sun, Timer } from 'lucide-react';
import { hasDailyActivity } from './DailyFootprintCard';
import { getCircadianPhase } from './FluidAmbient';
import { CLOCK_SCENES, type ClockScene } from '../hooks/useAppearance';
import { useTouchClick } from '../hooks/useTouchClick';
import type { FocusSyncNotice } from '../hooks/usePomodoro';
import { Galaxy, StarDigits } from './StarField';
import { useIdleSky } from './GalaxyCanvas';
import Horizon from './Horizon';
import MoonCoast from './MoonCoast';
import SongLink, { type SongControl } from './SongLink';
import { dayDistance, localDay, parts, type DayMark } from './calendar';
import './clock.css';
import type { DailySummary, MediaState, WeatherCondition, WeatherState } from '../types/airdesk';

interface ClockViewProps {
  now: Date;
  visible: boolean;
  scene: ClockScene;
  captureTrial?: Ref<() => void>;
  onSceneChange?: (scene: ClockScene) => void;
  onOpenAppearance?: () => void;
  mark: DayMark | null;
  onOpenCalendar?: () => void;
  media: MediaState;
  weather?: WeatherState | null;
  daily?: DailySummary | null;
  syncNotice?: FocusSyncNotice;
  archived: boolean;
  onOpenDaily?: () => void;
  /** Keep the song accessible while the clock is pinned. */
  showNowPlaying: boolean;
  songControl?: SongControl;
  onOpenMusic: () => void;
}

const WEEKDAYS = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];

const WEATHER_ICONS: Record<WeatherCondition, typeof Sun> = {
  clear: Sun,
  partly_cloudy: CloudSun,
  cloudy: Cloud,
  fog: CloudFog,
  rain: CloudRain,
  snow: CloudSnow,
  storm: CloudLightning,
};

const ClockBackdrop = memo(function ClockBackdrop({ scene }: { scene: ClockScene }) {
  return (
    <div className="ad-clock-art pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {scene === 'forest' ? (
        <>
          <div className="ad-clock-fog" />
          <div className="ad-clock-fog ad-clock-fog-far" />
          <div className="ad-clock-window" />
          <svg className="ad-clock-flock" viewBox="0 0 220 54" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M4 19l5 4 4-7 M52 5l8 5 8-9 M92 43l10 2 5 6 7-8 11-3 M150 22l9 5 3 4 5-8 6-2 M194 33l7 3 3 4 4-7 5-1" />
          </svg>
        </>
      ) : (
        <>
          <div className="ad-clock-stars" />
          <div className="ad-clock-track">
            <div className="ad-clock-train" />
          </div>
        </>
      )}
    </div>
  );
});

// Only the scenery crossfades. The clock, buttons and their focus remain
// one continuous foreground. Keep at most one outgoing backdrop.
function ClockScenery({ scene, now, condition, interactive, markedDay, visible }: {
  scene: ClockScene; now: Date; condition?: WeatherCondition; interactive: boolean;
  markedDay?: number; visible: boolean;
}) {
  const [layers, setLayers] = useState<{ current: ClockScene; previous?: ClockScene }>({ current: scene });
  if (scene !== layers.current) {
    const fade = visible && !matchMedia('(prefers-reduced-motion: reduce)').matches;
    setLayers({ current: scene, previous: fade ? layers.current : undefined });
  }
  useEffect(() => {
    if (!layers.previous) return;
    const id = window.setTimeout(() => setLayers({ current: layers.current }), 480);
    return () => window.clearTimeout(id);
  }, [layers]);

  const render = (id: ClockScene, leaving = false) => (
    <div key={id} className="ad-clock-scene" data-art={id} inert={leaving}
      data-arriving={!leaving && !!layers.previous}>
      {id === 'galaxy'
        ? <Galaxy hour={now.getHours()} minute={now.getMinutes()} interactive={interactive && !leaving} markedDay={markedDay} />
        : id === 'lunar' ? <MoonCoast now={now} interactive={interactive && !leaving} />
        : id === 'horizon' ? <Horizon now={now} weather={condition} />
        : <ClockBackdrop scene={id} />}
    </div>
  );
  return <>{layers.previous && render(layers.previous, true)}{render(scene)}</>;
}

function TodayLine({ daily }: { daily: DailySummary }) {
  const { songsPlayed, listeningMinutes, aiCompleted, focusMinutes } = daily;
  return (
    <span className="ad-today-line">
      <span className="ad-today-heading">今日</span>
      {(songsPlayed > 0 || listeningMinutes > 0) && (
        <span><Music2 aria-hidden /><span className="sr-only">听歌</span>
          {songsPlayed > 0 ? `${songsPlayed} 首` : `${listeningMinutes} 分钟`}</span>
      )}
      {aiCompleted > 0 && <span>AI<span className="sr-only">完工</span> {aiCompleted} 次</span>}
      {focusMinutes > 0 && <span><Timer aria-hidden /><span className="sr-only">专注</span>{focusMinutes} 分钟</span>}
    </span>
  );
}

export default memo(function ClockView({ now, visible, scene, captureTrial, onSceneChange, onOpenAppearance, mark, onOpenCalendar, media, weather, daily, archived, syncNotice, onOpenDaily, showNowPlaying, onOpenMusic, songControl }: ClockViewProps) {
  useIdleSky(visible && scene !== 'galaxy' && Boolean(onOpenCalendar));
  const swipe = useRef<{ id: number; x: number; y: number; horizontal?: boolean } | null>(null);
  const suppressClick = useRef(false);
  const ensureTap = useTouchClick();
  const face = useRef<HTMLDivElement>(null);
  const moveFrom = useRef<DOMRect[]>([]);
  const rememberFace = () => {
    if (face.current) moveFrom.current = Array.from(face.current.children, el => el.getBoundingClientRect());
  };
  useImperativeHandle(captureTrial, () => rememberFace, []);
  useLayoutEffect(() => {
    const group = face.current;
    const before = moveFrom.current;
    moveFrom.current = [];
    if (!group || !before.length || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const nodes = Array.from(group.children);
    const after = nodes.map(el => el.getBoundingClientRect());
    const motion = nodes.map((el, i) => {
      const a = before[i], b = after[i];
      if (!a?.width || !b.width || !a.height || !b.height) return;
      const dx = a.x - b.x + (a.width - b.width) / 2;
      const dy = a.y - b.y + (a.height - b.height) / 2;
      const ratio = i === 0 ? a.width / b.width : 1;
      return el.animate([
        { transform: `translate(${dx}px, ${dy}px) scale(${ratio})` },
        { transform: 'none' },
      ], { duration: 415, easing: 'cubic-bezier(.38,0,.19,1)' });
    });
    return () => motion.forEach(animation => animation?.cancel());
  }, [scene]);
  const clearSwipe = (e: PointerEvent, commit = false) => {
    if (swipe.current?.id !== e.pointerId) return;
    swipe.current = null;
    const shift = face.current?.style.translate;
    face.current?.style.removeProperty('translate');
    if (!commit && shift && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      face.current?.animate([{ translate: shift }, { translate: '0px' }], {
        duration: 270, easing: 'cubic-bezier(.2,.7,.25,1)',
      });
    }
  };
  const phase = getCircadianPhase(now);
  const condition = weather?.available ? weather.condition : undefined;
  const WeatherIcon = phase === 'night' && condition === 'clear' ? Moon
    : phase === 'night' && condition === 'partly_cloudy' ? CloudMoon
    : condition ? WEATHER_ICONS[condition] : Sun;
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  const dateLine = `${now.getMonth() + 1}月${now.getDate()}日 · ${WEEKDAYS[now.getDay()]}`;
  const DateLine = onOpenCalendar ? 'button' : 'div';
  const orbital = scene === 'galaxy' || scene === 'lunar' || scene === 'horizon';
  const name = CLOCK_SCENES.find(item => item.mode === scene)?.label;

  return (
    <div
      className="ad-clock relative flex h-full w-full select-none items-center justify-center"
      data-phase={phase} data-weather={condition} data-scene={scene} data-orbital={orbital}
      onClickCapture={e => {
        if (suppressClick.current && e.detail) {
          e.stopPropagation();
          e.preventDefault();
        }
      }}
      onPointerDown={(e) => {
        if (!e.isPrimary || e.button !== 0) return;
        suppressClick.current = false;
        const target = e.target as Element;
        if (!onSceneChange || target.closest('[role="slider"]')) return;
        if (e.clientX < 24 || e.clientX > window.innerWidth - 24 || e.clientY >= window.innerHeight - 56) return;
        // Keep a tap on its original button. A swipe can start on the
        // date, daily summary or title without firing that button on release.
        if (!target.hasPointerCapture(e.pointerId)) (target.closest('button') ?? e.currentTarget).setPointerCapture(e.pointerId);
        swipe.current = { id: e.pointerId, x: e.clientX, y: e.clientY };
      }}
      onPointerMove={e => {
        const start = swipe.current;
        if (start?.id !== e.pointerId) return;
        const dx = e.clientX - start.x, dy = e.clientY - start.y;
        if (Math.hypot(dx, dy) < 10 && start.horizontal === undefined) return;
        start.horizontal ??= Math.abs(dx) > Math.abs(dy) * 1.3;
        suppressClick.current = true;
        if (start.horizontal && face.current) face.current.style.translate = `${18 * Math.tanh(dx / 135)}px`;
      }}
      onPointerCancel={clearSwipe}
      onLostPointerCapture={clearSwipe}
      onPointerUp={(e) => {
        const start = swipe.current;
        if (start?.id !== e.pointerId || !onSceneChange) return;
        const dx = e.clientX - start.x;
        if (!suppressClick.current && e.pointerType === 'touch' && Math.hypot(dx, e.clientY - start.y) < 10) {
          const button = (e.target as Element).closest('button');
          if (button) ensureTap(button, e.clientX, e.clientY);
        }
        if (start.horizontal === false || Math.abs(dx) < Math.max(56, Math.abs(e.clientY - start.y) * 1.6)) return clearSwipe(e);
        rememberFace();
        clearSwipe(e, true);
        suppressClick.current = true;
        const index = CLOCK_SCENES.findIndex(({ mode }) => mode === scene);
        const count = CLOCK_SCENES.length;
        onSceneChange(CLOCK_SCENES[(index + (dx < 0 ? 1 : -1) + count) % count].mode);
      }}
    >
      <ClockScenery scene={scene} now={now} condition={condition} visible={visible}
        interactive={Boolean(onSceneChange)} markedDay={onOpenCalendar ? mark?.day : undefined} />
      {onOpenAppearance && (
        <button type="button" data-page-copy className="ad-scene-key ad-clock-scene-key"
          aria-label={`切换时钟场景 · ${name}`} aria-haspopup="dialog" onClick={onOpenAppearance}>
          <Images size={16} strokeWidth={1.7} aria-hidden /><span>{name}</span>
        </button>
      )}
      <div ref={face} data-page-copy className="ad-burn relative flex w-full flex-col items-center">
        {/* Time */}
        <div
          className="ad-clock-digits flex items-center font-extralight leading-none tracking-[-0.045em] tabular-nums"
          aria-label={`${hh}:${mm}`}
        >
          <StarDigits value={`${hh}:${mm}`} />
        </div>

        {/* Date */}
        <DateLine className={`ad-clock-date flex flex-col items-center font-light text-white/75${onOpenCalendar ? ' ad-open-calendar' : ''}`}
          aria-haspopup={onOpenCalendar ? 'dialog' : undefined} onClick={onOpenCalendar}>
          <span className="flex items-center">
            <span>{dateLine}</span>
            {weather?.available && weather.tempC != null && (
              <span className="ad-clock-weather inline-flex items-center gap-[0.36em] tracking-[0.04em]">
                <WeatherIcon aria-hidden className="size-[1.05em]" strokeWidth={1.6} />
                <span>{weather.tempC}° {weather.label}</span>
              </span>
            )}
            {onOpenCalendar && <span className="sr-only">，打开月历</span>}
          </span>
          {mark && onOpenCalendar && (
            <span className="ad-daymark">
              <span className="truncate">{mark.name || parts(mark.day).text}</span>
              <span>{dayDistance(mark.day - localDay(now))}</span>
            </span>
          )}
        </DateLine>

        {onOpenDaily && !daily && syncNotice && (
          <span role="status" className="ad-clock-daily flex items-center px-3 text-white/55">专注 · {syncNotice.message}</span>
        )}
        {onOpenDaily && daily && (hasDailyActivity(daily) || syncNotice) && (
          <button
            type="button"
            onClick={onOpenDaily}
            className="ad-clock-daily flex max-w-[calc(100vw-2rem)] items-center gap-1 rounded-full px-3 text-white/55 transition-colors hover:bg-white/[0.05] hover:text-white/85"
          >
            {!syncNotice && !archived ? <TodayLine daily={daily} /> : <span className="truncate">{syncNotice ? `专注 · ${syncNotice.message}` : [
              `上次同步 ${daily.date.slice(5).replace('-', '/')}`,
              daily.songsPlayed > 0 ? `${daily.songsPlayed} 首歌` : daily.listeningMinutes > 0 && `听歌 ${daily.listeningMinutes} 分钟`,
              daily.aiCompleted > 0 && `${daily.aiCompleted} 次 AI 完工`,
              daily.focusMinutes > 0 && `专注 ${daily.focusMinutes} 分钟`,
            ].filter(Boolean).join(' · ')}</span>}
            <ChevronRight aria-hidden className="size-3.5 shrink-0" strokeWidth={1.6} />
          </button>
        )}

        <div inert={!showNowPlaying} className="ad-clock-playing">
          <SongLink media={media} active={visible && showNowPlaying} onOpen={onOpenMusic} control={songControl} />
        </div>
      </div>
    </div>
  );
});
