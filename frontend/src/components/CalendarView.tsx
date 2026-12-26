import { memo, useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, Footprints, Pin, PinOff, X } from 'lucide-react';
import type { DailySummary } from '../types/airdesk';
import { dayRecord } from './dayRecord';
import { useEscape } from '../hooks/useEscape';
import YearOrbit from './YearOrbit';
import {
  clampDay, dayDistance, dayIndex, MARK_KEY, parts, shiftMonth, week, type DayMark,
} from './calendar';
import './calendar.css';

export default memo(function CalendarView({ today, mark, lunar, onChange, daily, covered, openHistory, close }: {
  today: number;
  mark: DayMark | null;
  lunar: boolean;
  onChange: (value: DayMark | null) => void;
  daily?: DailySummary | null;
  covered: boolean;
  openHistory: (date: string) => void;
  close: () => void;
}) {
  const [selected, select] = useState(mark?.day ?? today);
  const [name, setName] = useState(mark?.name ?? '');
  const [months, setMonths] = useState(false);
  const [error, setError] = useState(false);
  const closeButton = useRef<HTMLButtonElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const start = useRef<{ id: number; x: number; y: number } | null>(null);
  const suppressClick = useRef(false);
  const { year, month, weekday, text, key } = parts(selected);
  const record = daily && dayRecord(daily, key);
  const first = dayIndex(year, month);
  const monday = first - parts(first).weekday;
  const steps = months ? 12 : 1;
  const unpin = !!mark && mark.day === selected && mark.name === name.trim();
  useEscape(!covered, () => months ? setMonths(false) : close());
  useEffect(() => { closeButton.current?.focus({ preventScroll: true }); }, []);

  function save() {
    const value = unpin ? null : { day: selected, name: name.trim() };
    try {
      if (value) localStorage.setItem(MARK_KEY, JSON.stringify(value));
      else localStorage.removeItem(MARK_KEY);
    } catch {
      setError(true);
      return;
    }
    onChange(value);
    close();
  }

  function navigate(event: KeyboardEvent) {
    const delta = months ? 3 : 7;
    const offset = ({ ArrowLeft: -1, ArrowRight: 1, ArrowUp: -delta, ArrowDown: delta })[event.key];
    const page = event.key === 'PageUp' ? -steps : event.key === 'PageDown' ? steps : 0;
    if (!offset && !page) return;
    event.preventDefault();
    select(page ? shiftMonth(selected, page) : months ? shiftMonth(selected, offset!) : clampDay(selected + offset!));
    requestAnimationFrame(() => grid.current?.querySelector<HTMLButtonElement>('[aria-pressed=true]')?.focus());
  }

  return (
    <div className="ad-calendar-shade" inert={covered} hidden={covered} onClick={e => { if (e.target === e.currentTarget) close(); }}>
      <section role="dialog" aria-label="月历" aria-modal="true" className="ad-calendar ad-no-scrollbar"
        onKeyDown={e => {
          if (e.key !== 'Tab') return;
          const stops = e.currentTarget.querySelectorAll<HTMLElement>('input, button:enabled:not([tabindex="-1"])');
          const end = stops[stops.length - 1];
          if (e.shiftKey ? e.target === stops[0] : e.target === end) {
            e.preventDefault();
            (e.shiftKey ? end : stops[0]).focus();
          }
        }}>
        <button type="button" aria-label="关闭月历" className="ad-calendar-close" onClick={close} ref={closeButton}>
          <X size={19} strokeWidth={1.6} />
        </button>
        <form className="ad-calendar-entry" onSubmit={e => { e.preventDefault(); save(); }}>
          <div className="ad-calendar-almanac">
            <YearOrbit day={selected} lunar={lunar} select={select} />
            <div aria-live="polite">
              <span>{text} · 周{week[weekday]}</span>
              <strong>{selected === today ? `今年第 ${selected - dayIndex(year, 0) + 1} 天` : dayDistance(selected - today)}</strong>
            </div>
          </div>
          <input type="text" value={name} aria-label="日期名称" maxLength={24} autoComplete="off"
            placeholder="给这一天取名（可选）" onChange={e => setName(e.target.value)}
            onKeyDown={e => {
              if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
                e.preventDefault();
                e.currentTarget.blur();
              }
            }} />
          <button className="ad-calendar-pin" type="submit" data-unpin={unpin}>
            {unpin ? <PinOff size={16} /> : <Pin size={16} />}
            {unpin ? '取消固定' : mark ? '更新到时钟' : '固定到时钟'}
          </button>
          {error && <span role="alert">保存失败，请检查设备存储</span>}
        </form>
        <div className="ad-calendar-sheet" data-history={Boolean(daily)}>
          <header>
            <button type="button" className="ad-calendar-month" aria-label={months ? '返回日期' : '选择年月'}
              aria-expanded={months} onClick={() => setMonths(!months)}>
              {year} 年{!months && ` ${month + 1} 月`}<ChevronDown size={16} />
            </button>
            {!months && record && (
              <button type="button" className="ad-calendar-log" aria-haspopup="dialog"
                aria-label={`查看${text}足迹，专注 ${record.minutes} 分钟${record.songs != null ? `，听歌 ${record.songs} 首，AI 完工 ${record.ai} 次` : ''}`}
                onClick={() => openHistory(key)}>
                <Footprints size={16} />
                <span>足迹</span>
                <span>专注 <b>{record.minutes}</b> 分钟</span>
                {record.songs != null && <span>听歌 <b>{record.songs}</b> 首</span>}
                {record.ai != null && <span>AI <b>{record.ai}</b> 次</span>}
                <ChevronRight size={15} />
              </button>
            )}
            <button type="button" aria-label={months ? '上一年' : '上个月'} disabled={year === 1900 && (months || month === 0)}
              onClick={() => select(shiftMonth(selected, -steps))}><ChevronLeft size={20} /></button>
            <button type="button" className="ad-calendar-today" onClick={() => { select(today); setMonths(false); }}>今天</button>
            <button type="button" aria-label={months ? '下一年' : '下个月'} disabled={year === 2199 && (months || month === 11)}
              onClick={() => select(shiftMonth(selected, steps))}><ChevronRight size={20} /></button>
          </header>
          <div className="ad-calendar-grid" data-months={months} ref={grid} onKeyDown={navigate}
            onPointerDown={e => {
              if (!e.isPrimary || e.button !== 0) return;
              suppressClick.current = false;
              start.current = { id: e.pointerId, x: e.clientX, y: e.clientY };
              (e.target as Element).setPointerCapture(e.pointerId);
            }}
            onPointerCancel={() => { start.current = null; }}
            onPointerUp={e => {
              const down = start.current;
              if (!down || down.id !== e.pointerId) return;
              start.current = null;
              const dx = e.clientX - down.x;
              const dy = e.clientY - down.y;
              if (Math.hypot(dx, dy) > 14) {
                suppressClick.current = true;
                if (Math.abs(dx) > Math.max(48, Math.abs(dy) * 1.6)) select(shiftMonth(selected, dx > 0 ? -steps : steps));
              } else if (e.pointerType === 'touch' && e.target instanceof HTMLButtonElement) {
                // A tap following a fast swipe can arrive without a native click.
                // Activate the captured cell once, even when it changes the grid.
                suppressClick.current = true;
                e.target.click();
              }
            }}
            onClickCapture={e => { if (e.detail && suppressClick.current) e.stopPropagation(); }}>
            {months ? Array.from({ length: 12 }, (_, i) => (
              <button key={i} type="button" aria-pressed={i === month} tabIndex={i === month ? 0 : -1}
                onClick={() => { select(shiftMonth(selected, i - month)); setMonths(false); }}>{i + 1} 月</button>
            )) : <>
              {[...week].map(v => <span aria-hidden key={v}>{v}</span>)}
              {Array.from({ length: 42 }, (_, i) => {
                const day = monday + i;
                const cell = parts(day);
                const logged = daily && Boolean(dayRecord(daily, cell.key));
                return (
                  <button key={i} type="button" aria-label={`${cell.text} 星期${week[cell.weekday]}${mark?.day === day ? '，已固定' : ''}${logged ? '，有足迹' : ''}`}
                    data-logged={logged || undefined}
                    data-outside={cell.month !== month} data-marked={mark?.day === day} disabled={day !== clampDay(day)}
                    aria-pressed={day === selected} aria-current={today === day ? 'date' : undefined}
                    tabIndex={day === selected ? 0 : -1} onClick={() => select(day)}>{cell.date}</button>
                );
              })}
            </>}
          </div>
        </div>
      </section>
    </div>
  );
});
