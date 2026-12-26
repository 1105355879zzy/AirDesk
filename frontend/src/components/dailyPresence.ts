import type { DailySummary } from '../types/airdesk';

export function hasDailyActivity(daily?: DailySummary | null): boolean {
  return Boolean(daily && (daily.songsPlayed > 0 || daily.listeningMinutes > 0 || daily.aiCompleted > 0 || daily.focusMinutes > 0));
}
