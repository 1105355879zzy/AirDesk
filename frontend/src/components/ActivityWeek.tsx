import { useLayoutEffect, useRef, type PointerEvent } from 'react';
import type { DailySummary } from '../types/airdesk';
import { dayRecord } from './dayRecord';
import './focus/week.css';

export type WeekMetric = 'music' | 'ai' | 'focus';
const titles = { music: '听歌', ai: 'AI 完工', focus: '专注' };

function reading(daily: DailySummary, key: string, metric: WeekMetric) {
  const day = dayRecord(daily, key);
  if (metric === 'focus' && day) return { value: day.minutes, detail: `${day.minutes} 分钟${day.sessions ? ` · ${day.sessions} 段` : ''}` };
  if (metric === 'ai' && day?.ai != null) return { value: day.ai, detail: `完工 ${day.ai} 次` };
  if (metric === 'music' && day?.listening != null) return { value: day.listening, detail: `${day.listening} 分钟 · ${day.songs} 首` };
  return { value: null, detail: '暂无记录' };
}

export function weeklyReadings(daily: DailySummary, metric: WeekMetric, archived = false) {
  // The PC owns the calendar. Use UTC arithmetic to keep seven distinct dates across DST.
  const end = Date.parse(daily.date + 'T00:00:00Z');
  const days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(end - (6 - i) * 86_400_000);
    const key = date.toISOString().slice(0, 10);
    const today = i === 6 && !archived;
    const label = today ? '今天' : `${date.getUTCMonth() + 1}月${date.getUTCDate()}日`;
    return { key, label, day: today ? '今' : date.getUTCDate(), ...reading(daily, key, metric) };
  });
  const total = days.reduce((sum, day) => sum + (day.value ?? 0), 0);
  const count = days.filter(day => day.value != null).length;
  const peak = Math.max(1, ...days.map(d => d.value ?? 0));
  return { days, peak, total, count, title: titles[metric], unit: metric === 'ai' ? '次' : '分钟' };
}

function trace(y: number[], coverage: string) {
  return y.map((height, i) => coverage[i] === '-' ? '' :
    `${coverage[i - 1] === '+' ? 'L' : 'M'}${i * 100 + 50} ${height}`).join(' ');
}

// A reversing CSS transition can shorten each point's journey independently
// of the polyline. Draw both from the same seven heights until they settle.
function useTrace(heights: number[], coverage: string, date: string) {
  const plot = useRef<HTMLDivElement>(null);
  const previous = useRef({ heights, coverage, date });
  const path = trace(heights, coverage);
  useLayoutEffect(() => {
    const from = previous.current;
    const current = { heights, coverage, date };
    previous.current = current;
    if (from.coverage !== coverage || from.date !== date ||
        from.heights.every((v, i) => v === heights[i])) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const line = plot.current!.querySelector('path:last-child')!;
    const points = Array.from(plot.current!.querySelectorAll('button'), b => b.querySelector('i'));
    const start = performance.now();
    let frame: number;
    const paint = (now: number) => {
      const time = reduced.matches || document.hidden ? 1 : Math.max(0, Math.min(1, (now - start) / 295));
      const y = heights.map((v, i) => v + (from.heights[i] - v) * (1 - time) ** 3);
      line.setAttribute('d', trace(y, coverage));
      points.forEach((p, i) => { if (p) p.style.top = `calc(var(--graph-h) * ${y[i] / 80})`; });
      current.heights = y;
      if (time < 1) frame = requestAnimationFrame(paint);
    };
    paint(start);
    return () => cancelAnimationFrame(frame);
  }, [path, coverage, date]);
  return { plot, path };
}

export default function ActivityWeek({ daily, metric, selected, select, archived }: {
  daily: DailySummary;
  metric: WeekMetric;
  selected: string | null;
  select: (key: string | null) => void;
  archived: boolean;
}) {
  const { days, total, peak, title, unit, count } = weeklyReadings(daily, metric, archived);
  const drag = useRef<{ id: number; x: number; left: number; width: number; initial: string | null; index: number } | null>(null);
  const moved = useRef(false);
  function scrub(e: PointerEvent<HTMLDivElement>) {
    const start = drag.current;
    if (start?.id !== e.pointerId || (!moved.current && Math.abs(e.clientX - start.x) < 8)) return;
    moved.current = true;
    const raw = Math.floor((e.clientX - start.left) / start.width * days.length);
    const index = Math.max(0, Math.min(days.length - 1, raw));
    if (start.index === index) return;
    start.index = index;
    select(days[index].key);
  }
  const index = days.findIndex(d => d.key === selected);
  const current = days[index];
  const coverage = days.map(day => day.value == null ? '-' : '+').join('');
  // The SVG and point styles are advanced imperatively during a morph.
  // A new seven-day window must start at its own coordinates, even if
  // two adjacent days have the same value on either side of midnight.
  const series = `${daily.date}:${coverage}`;
  const pointY = days.map(({ value }) => 66 - Math.round(48 * (value ?? 0) / peak));
  const { plot, path } = useTrace(pointY, coverage, daily.date);
  return (
    <div className="ad-week" data-metric={metric} role="group" aria-label={`七日${title}`}>
      <div className="ad-week-heading">
        <span>七日{title}</span>
        <span aria-live="polite">{current ? `${current.label} · ${current.detail}`
          : count === 7 ? `共 ${total} ${unit}` : count ? `${count} 天有记录 · ${total} ${unit}` : '暂无记录'}</span>
      </div>
      <div className="ad-week-days" ref={plot}
        onPointerDown={e => {
          if (!e.isPrimary || e.button !== 0) return;
          const { left, width } = e.currentTarget.getBoundingClientRect();
          (e.target as Element).setPointerCapture(e.pointerId);
          drag.current = { id: e.pointerId, x: e.clientX, left, width, initial: selected, index: -1 };
          moved.current = false;
        }}
        onPointerMove={scrub}
        onPointerUp={e => {
          if (drag.current?.id !== e.pointerId) return;
          scrub(e);
          drag.current = null;
        }}
        onLostPointerCapture={e => {
          if (drag.current?.id !== e.pointerId) return;
          if (moved.current) select(drag.current.initial);
          drag.current = null;
        }}
        onClickCapture={e => { if (e.detail && moved.current) e.stopPropagation(); }}
        onKeyDown={e => {
          const buttons = Array.from(e.currentTarget.querySelectorAll('button'));
          const index = buttons.indexOf(e.target as HTMLButtonElement);
          let next = index;
          if (e.key === 'ArrowLeft') next--;
          else if (e.key === 'ArrowRight') next++;
          else if (e.key === 'Home') next = 0;
          else if (e.key === 'End') next = days.length - 1;
          else return;
          e.preventDefault();
          if (days[next]) {
            select(days[next].key);
            buttons[next].focus();
          }
        }}>
        {current && <span aria-hidden className="ad-week-cursor" style={{ transform: `translateX(${index * 100}%)` }} />}
        <svg key={series} aria-hidden viewBox="0 0 700 80" preserveAspectRatio="none">
          <path d="M50 66H650" fill="none" stroke="currentColor" opacity=".25" strokeDasharray="3 7" />
          <path d={path} fill="none" stroke="currentColor" opacity=".72" vectorEffect="non-scaling-stroke" />
        </svg>
        {days.map(({ key, label, value, detail, day }, i) => (
          <button type="button" key={key} aria-pressed={key === selected} aria-label={`${label}，${detail}`}
            onClick={() => select(selected === key ? null : key)}>
            {value === null ? <span className="ad-week-empty">–</span> :
              <i key={series} data-lit={value > 0} style={{ top: `calc(var(--graph-h) * ${pointY[i] / 80})` }} />}
            <span className="ad-week-date">{day}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
