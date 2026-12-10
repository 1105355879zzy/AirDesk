import { useEffect, useState } from 'react';
import { Cloud, CloudFog, CloudLightning, CloudRain, CloudSnow, CloudSun, Sun } from 'lucide-react';
import { hasDailyActivity } from './DailyFootprintCard';
import type { DailySummary, MediaState, WeatherCondition, WeatherState } from '../types/airdesk';

interface ClockViewProps {
  media: MediaState;
  weather?: WeatherState | null;
  daily?: DailySummary | null;
  onOpenDaily?: () => void;
  /** Show the "正在播放" pill (used when user locked clock mode while music is playing). */
  showNowPlaying: boolean;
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

function useClock(): Date {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    let timeout = 0;
    const schedule = () => {
      const ms = 1000 - (Date.now() % 1000) + 8;
      timeout = window.setTimeout(() => {
        setNow(new Date());
        schedule();
      }, ms);
    };
    schedule();
    return () => window.clearTimeout(timeout);
  }, []);
  return now;
}

export default function ClockView({ media, weather, daily, onOpenDaily, showNowPlaying, onOpenMusic }: ClockViewProps) {
  const now = useClock();
  const WeatherIcon = (weather && WEATHER_ICONS[weather.condition]) || Sun;
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  const dateLine = `${now.getMonth() + 1}月${now.getDate()}日 · ${WEEKDAYS[now.getDay()]}`;

  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div className="ad-burn flex flex-col items-center">
        {/* Time */}
        <div
          className="flex items-center font-extralight leading-none tracking-[-0.045em] tabular-nums"
          style={{ fontSize: 'clamp(120px, 24vw, 360px)', fontFeatureSettings: '"tnum" 1, "ss01" 1' }}
          aria-label={`${hh}:${mm}`}
        >
          <span className="ad-silver">{hh}</span>
          <span
            className="ad-colon ad-silver relative mx-[0.02em] -translate-y-[0.06em] font-extralight"
            style={{ fontSize: '0.82em' }}
            aria-hidden
          >
            :
          </span>
          <span className="ad-silver">{mm}</span>
        </div>

        {/* Date */}
        <div className="mt-6 flex items-center gap-2.5 text-[clamp(20px,2.1vw,28px)] font-light tracking-[0.14em] text-white/55">
          <span>{dateLine}</span>
          {weather?.available && weather.tempC != null && (
            <span className="inline-flex items-center gap-2 tracking-[0.04em]">
              <span aria-hidden>·</span>
              <WeatherIcon aria-hidden className="h-[0.9em] w-[0.9em]" strokeWidth={1.6} />
              <span>{weather.tempC}° {weather.label}</span>
            </span>
          )}
        </div>

        {onOpenDaily && daily && hasDailyActivity(daily) && (
          <button
            type="button"
            onClick={onOpenDaily}
            className="mt-3.5 max-w-[calc(100vw-2rem)] truncate rounded-full px-3 py-1 text-[12px] tracking-[0.06em] text-white/38 transition-colors hover:bg-white/[0.05] hover:text-white/75"
          >
            {[
              '今日',
              daily.songsPlayed > 0 && `${daily.songsPlayed} 首歌`,
              daily.aiCompleted > 0 && `${daily.aiCompleted} 次 AI 完工`,
              daily.focusMinutes > 0 && `专注 ${daily.focusMinutes} 分钟`,
            ].filter(Boolean).join(' · ')}
          </button>
        )}

        {/* Now playing pill */}
        <div
          inert={!showNowPlaying}
          className="mt-12 transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            opacity: showNowPlaying ? 1 : 0,
            transform: showNowPlaying ? 'translate3d(0,0,0)' : 'translate3d(0,10px,0)',
            pointerEvents: showNowPlaying ? 'auto' : 'none',
          }}
        >
          <button
            type="button"
            onClick={onOpenMusic}
            className="ad-glass flex max-w-[440px] items-center gap-3 rounded-full py-2 pl-2 pr-5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.97]"
          >
            {media.coverDataUrl ? (
              <img src={media.coverDataUrl} alt="" className="h-9 w-9 rounded-full object-cover" draggable={false} />
            ) : (
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/[0.07]">
                <span className="h-2 w-2 rounded-full bg-white/40" />
              </span>
            )}
            <span className="flex h-3.5 items-end gap-[2.5px]" aria-hidden>
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="ad-eq block w-[2.5px] rounded-full bg-white/70"
                  style={{ height: '100%', animationDelay: `${i * 0.22}s` }}
                />
              ))}
            </span>
            <span className="flex min-w-0 flex-col items-start text-left">
              <span className="text-[10.5px] tracking-[0.18em] text-white/40">正在播放</span>
              <span className="max-w-[320px] truncate text-[14px] text-white/85">
                {media.title || '未知曲目'}
                {media.artist && <span className="text-white/45"> · {media.artist}</span>}
              </span>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
