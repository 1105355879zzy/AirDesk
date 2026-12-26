export const MARK_KEY = 'airdesk:daymark';
export interface DayMark {
  day: number;
  name: string;
}

// Date-only arithmetic. Local midnights can be 23 or 25 hours apart.
const DAY = 86400000;
export const dayIndex = (year: number, month: number, date = 1) => Date.UTC(year, month, date) / DAY;
export const localDay = (now: Date) => dayIndex(now.getFullYear(), now.getMonth(), now.getDate());
export const firstDay = dayIndex(1900, 0);
export const lastDay = dayIndex(2200, 0) - 1;
export const clampDay = (day: number) => Math.max(firstDay, Math.min(day, lastDay));
export const week = '一二三四五六日';

export function parts(day: number) {
  const value = new Date(day * DAY);
  const year = value.getUTCFullYear();
  const month = value.getUTCMonth();
  const date = value.getUTCDate();
  const weekday = (value.getUTCDay() + 6) % 7;
  return { year, month, date, weekday, key: value.toISOString().slice(0, 10), text: `${year}年${month + 1}月${date}日` };
}

export function shiftMonth(day: number, steps: number) {
  const { year, month, date } = parts(day);
  const next = month + steps;
  return clampDay(Math.min(dayIndex(year, next, date), dayIndex(year, next + 1) - 1));
}

export function dayDistance(offset: number) {
  if (offset === 0) return '就是今天';
  return offset > 0 ? `还有 ${offset} 天` : `已过 ${-offset} 天`;
}

export function readMark(): DayMark | null {
  try {
    const mark = JSON.parse(localStorage.getItem(MARK_KEY) ?? 'null');
    if (mark && Number.isInteger(mark.day) && clampDay(mark.day) === mark.day && typeof mark.name === 'string') {
      return { day: mark.day, name: mark.name.slice(0, 24) };
    }
  } catch { /* An unreadable preference should never hide the clock. */ }
  return null;
}
