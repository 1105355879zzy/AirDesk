import type { DailySummary } from '../types/airdesk';

export function inRecentWeek(end: string, date: string) {
  const delta = Date.parse(end) - Date.parse(date);
  return delta >= 0 && delta < 7 * 86_400_000;
}

/** The PC can receive a focus session for a day with no media/AI sample.
 * A missing activity sample is distinct from a measured zero. */
export function dayRecord(daily: DailySummary, date: string) {
  const today = date === daily.date;
  const activity = today ? daily : daily.activityHistory?.[date];
  const focus = today ? { minutes: daily.focusMinutes, sessions: daily.focusSessions } : daily.focusHistory?.[date];
  if ((!focus && !activity) || (!today && !inRecentWeek(daily.date, date))) return null;
  return {
    songs: activity?.songsPlayed,
    listening: activity?.listeningMinutes,
    ai: activity?.aiCompleted,
    minutes: focus?.minutes ?? 0,
    sessions: focus?.sessions ?? 0,
  };
}
