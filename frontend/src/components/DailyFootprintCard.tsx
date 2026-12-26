import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Download, Eye, EyeOff, Image as ImageIcon, Orbit, X } from 'lucide-react';
import { useEscape } from '../hooks/useEscape';
import { useSheetMotion } from '../hooks/useSheet';
import { useStoredBoolean } from '../hooks/useAirDesk';
import { labelKind } from '../hooks/focusJournal';
import type { FocusSyncNotice } from '../hooks/usePomodoro';
import ActivityWeek, { weeklyReadings, type WeekMetric } from './ActivityWeek';
import { CoverStamp } from './SongLink';
import { dayRecord, inRecentWeek } from './dayRecord';
import type { DailySummary, MediaState } from '../types/airdesk';

const PROVIDER_NAMES = new Map([
  ['antigravity', 'Antigravity'], ['codex', 'Codex'], ['claude', 'Claude Code'], ['custom', 'Agent'],
]);
const EMPTY_MESSAGE = '听首歌、完成一次专注或等 AI 完工，今天的足迹就会出现在这里。';

export function hasDailyActivity(daily?: DailySummary | null): boolean {
  return Boolean(daily && (daily.songsPlayed > 0 || daily.listeningMinutes > 0 || daily.aiCompleted > 0 || daily.focusMinutes > 0));
}

function getCardDetails(daily: DailySummary, past?: string | null, archived = false) {
  const providers = Object.entries(daily.aiByProvider).map(([id, count]) => `${PROVIDER_NAMES.get(id) ?? id} ×${count}`);
  const focusLabels = Object.entries(daily.focusByLabel ?? {})
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4);
  const day = dayRecord(daily, past ?? daily.date);
  const stats = [
    { key: 'music', label: past || archived ? '听歌' : '今日听歌', value: day?.songs, unit: '首',
      caption: day?.listening != null ? `${day.listening} 分钟` : '暂无记录' },
    { key: 'ai', label: 'AI 完工', value: day?.ai, unit: '次',
      caption: day?.ai == null ? '暂无记录' : past ? '' : `${providers.length} 个来源` },
    { key: 'focus', label: '专注时长', value: day?.minutes, unit: '分钟',
      caption: day ? `共 ${day.sessions} 段` : '暂无记录' },
  ] as const;
  return { providers, focusLabels, stats };
}

interface DailyProps {
  daily: DailySummary;
  leaving: boolean;
  archived: boolean;
  initialMetric?: WeekMetric;
  initialDate?: string;
  syncNotice?: FocusSyncNotice;
  canPrepare: boolean;
  onPrepare: (label: string) => void;
  media: MediaState;
  onOpenMusic?: () => void;
  onClose: () => void;
}

function DailyRows({ rows, unit, total, onPick }: {
  rows: [string, number][]; unit: '分钟' | '次'; total: number; onPick?: (label: string) => void;
}) {
  const focus = unit === '分钟';
  if (!rows.length) return <p className="ad-day-empty">{focus ? '还没有专注记录' : '还没有 AI 完工记录'}</p>;
  return (
    <div role="group" aria-label={focus ? '专注标签' : '完工来源'} className="ad-day-rows">
      {rows.map(([key, value]) => {
        const label = focus ? key : PROVIDER_NAMES.get(key) ?? key;
        const interactive = onPick && labelKind(label) === 'work';
        const contents = <>
          <span className="truncate" title={label}>{label}</span>
          <span>{value} {unit}</span>
          {interactive && <ChevronRight aria-hidden size={15} />}
          <i aria-hidden style={{ width: `${Math.min(100, 100 * value / Math.max(total, 1))}%` }} />
        </>;
        return interactive
          ? <button key={key} type="button" onClick={() => onPick(label)}
              aria-label={`${label}，累计 ${value} 分钟，带入下一轮专注`}>{contents}</button>
          : <div key={key}>{contents}</div>;
      })}
    </div>
  );
}

export default function DailyFootprintCard({ daily, leaving, archived, initialMetric, initialDate, syncNotice, canPrepare, onPrepare, media, onOpenMusic, onClose }: DailyProps) {
  const titleId = useId();
  const sheetRef = useSheetMotion(leaving);
  const closeRef = useRef<HTMLButtonElement>(null);
  const saveRef = useRef<HTMLButtonElement>(null);
  const weekRef = useRef<HTMLButtonElement>(null);
  const [weekly, setWeekly] = useState(false);
  const feedbackTimer = useRef<number | undefined>(undefined);
  const [feedback, setFeedback] = useState<'creating' | 'requested' | 'error' | null>(null);
  const [poster, setPoster] = useState('');
  const [summaryOnly, setSummaryOnly] = useStoredBoolean('airdesk:summaryOnly');
  const [metric, setMetric] = useState<WeekMetric>(() => {
    if (initialMetric) return initialMetric;
    const day = dayRecord(daily, initialDate ?? daily.date);
    return day?.minutes ? 'focus' : day?.songs || day?.listening ? 'music' : day?.ai ? 'ai' : 'focus';
  });
  const [selected, select] = useState<string | null>(initialDate ?? null);
  const native = Boolean(window.AirDeskNative?.isNativeApp?.());
  const past = selected !== daily.date ? selected : null;
  const outside = past && !inRecentWeek(daily.date, past);
  const notice = !past && syncNotice;
  const details = getCardDetails(daily, past, archived);
  const { providers, focusLabels, stats } = details;
  const track = daily.topTrack;
  const sameTrack = Boolean(track && !archived && media.isAvailable && track.title === media.title && track.artist === media.artist);
  const providerRows = Object.entries(daily.aiByProvider).sort((a, b) => b[1] - a[1]);
  const canPick = !archived && canPrepare && feedback !== 'creating';
  const weeklyTotals = useMemo(() => past || summaryOnly
    ? (['music', 'ai', 'focus'] as const).map(key => weeklyReadings(daily, key))
    : [], [daily, past, summaryOnly]);

  useEffect(() => {
    if (!leaving) closeRef.current?.focus({ preventScroll: true });
  }, [leaving]);
  useEffect(() => {
    return () => window.clearTimeout(feedbackTimer.current);
  }, []);

  useEscape(!leaving, () => poster ? setPoster('') : onClose());

  const savePoster = async (week: boolean) => {
    window.clearTimeout(feedbackTimer.current);
    setWeekly(week);
    setFeedback('creating');
    try {
      const { renderWeekPoster, renderDailyPoster } = await import('./weekPoster');
      const url = week ? await renderWeekPoster(daily)
        : await renderDailyPoster(daily, archived, summaryOnly ? null : { providers, focusLabels, track });
      if (!saveRef.current || saveRef.current.closest('[inert]')) {
        setFeedback(null);
        return;
      }
      // The native WebView has no download handler. Offer the full picture
      // for a device screenshot instead of claiming a file was written.
      if (native) {
        setPoster(url);
        setFeedback(null);
        return;
      }
      const link = document.createElement('a');
      link.href = url;
      link.download = `airdesk-${week ? 'week' : 'footprint'}-${daily.date}.png`;
      link.click();
      setFeedback('requested');
    } catch {
      setFeedback('error');
    }
    feedbackTimer.current = window.setTimeout(() => setFeedback(null), 2000);
  };

  const posterTitle = weekly ? '七日星图' : archived ? '足迹分享图' : '今日足迹分享图';
  const previousPoster = useRef(false);
  useEffect(() => {
    if (!poster && previousPoster.current) (weekly ? weekRef : saveRef).current?.focus();
    previousPoster.current = Boolean(poster);
  }, [poster, weekly]);

  if (poster) return (
    <div role="dialog" aria-modal="true" aria-label={posterTitle} className="fixed inset-0 z-50 bg-[#091218]">
      <button autoFocus type="button" aria-label={archived ? '返回足迹' : '返回今日足迹'} onClick={() => setPoster('')}
        className="flex size-full touch-manipulation items-center justify-center">
        <img className="max-h-full max-w-full object-contain" alt={posterTitle} src={poster} />
      </button>
    </div>
  );

  return (
    <div
      ref={sheetRef}
      className="ad-daily-shade ad-sheet fixed inset-0 z-50 grid place-items-center p-4"
      inert={leaving}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
    >
      <section
        role={leaving ? undefined : 'dialog'}
        aria-modal={leaving ? undefined : true}
        aria-labelledby={titleId}
        data-native={native}
        className="ad-daily-panel relative max-h-[calc(100dvh-2rem)] w-full max-w-[392px] overflow-x-hidden overflow-y-auto overscroll-contain rounded-[24px] p-5 text-white"
        onKeyDown={(event) => {
          if (event.key !== 'Tab') return;
          const buttons = event.currentTarget.querySelectorAll<HTMLButtonElement>('button:enabled');
          const first = buttons[0], last = buttons[buttons.length - 1];
          if (event.shiftKey ? event.target === first : event.target === last) {
            event.preventDefault();
            (event.shiftKey ? last : first).focus();
          }
        }}
      >
        <div className="ad-daily-body relative">
          <header className="flex items-start justify-between gap-3">
            <div>
              <h2 id={titleId} className="text-[19px] font-medium tracking-[0.08em]">{past ? '足迹回看' : archived ? '上次同步' : '今日足迹'}</h2>
              <p className="mt-1 font-mono text-[11px] text-white/60">{(past ?? daily.date).replace(/-/g, ' · ')}</p>
            </div>
            {native && <span className="ad-day-save-note">全屏后截屏保存</span>}
            {!past && <button type="button" className="ad-summary-mode" aria-pressed={summaryOnly}
              disabled={feedback === 'creating'} onClick={() => setSummaryOnly(!summaryOnly)}
              aria-label="仅显示统计，分享图也隐藏曲目、来源和标签" title="仅显示统计，分享图也隐藏曲目、来源和标签">
              {summaryOnly ? <EyeOff size={16} /> : <Eye size={16} />}
              <span>仅统计</span>
            </button>}
            {initialDate ? <button ref={closeRef} type="button" aria-label="返回月历" onClick={onClose} className="ad-day-calendar">
              <ChevronLeft aria-hidden size={17} />月历
            </button> : <button ref={closeRef} type="button" aria-label={archived ? '关闭足迹' : '关闭今日足迹'} onClick={onClose} className="-mr-2 grid size-11 place-items-center rounded-full text-white/65 transition-colors hover:bg-white/[0.08] hover:text-white">
              <X aria-hidden size={16} />
            </button>}
          </header>

          <div className="ad-daily-totals mt-5 grid grid-cols-3 gap-2 tabular-nums">
            {stats.map(({ key, label, value, unit, caption }) => (
              <button key={key} type="button" className="min-w-0 text-left" data-metric={key}
                aria-pressed={metric === key} onClick={() => setMetric(key)}>
                <p className="text-[11px] tracking-[0.08em] text-white/50">{notice && key === 'focus' ? '电脑端专注' : label}</p>
                <p className="mt-1.5 text-[26px] font-light leading-none text-white/95">
                  {value == null ? '—' : <>{value} <span className="text-[11px] text-white/60">{unit}</span></>}
                </p>
                {notice && key === 'focus' ? (
                  <p role="status" aria-label={`${caption}，${notice.message}`} className="ad-day-sync mt-1.5 truncate text-[11px]">{notice.caption}</p>
                ) : <p className="mt-1.5 text-[11px] text-white/55">{caption || '\u00a0'}</p>}
              </button>
            ))}
          </div>

          <ActivityWeek daily={daily} metric={metric} selected={selected} select={select} archived={archived} />
          <div className="ad-daily-details" data-metric={metric}>
            {past || summaryOnly ? (
              <div className="ad-week-totals">
                <h3>七日合计{outside ? ' · 所选日期已超出范围' : ''}</h3>
                <dl>
                  {weeklyTotals.map(({ title, count, total, unit }) => (
                    <div key={title}>
                      <dt>{title}</dt>
                      <dd className="ad-mean">{count > 1
                        ? `${count === 7 ? '' : `${count} 天 · `}日均 ${Math.round(total * 10 / count) / 10}`
                        : count ? '仅 1 天有记录' : '暂无记录'}</dd>
                      <dd>{count ? total : '—'} <span>{unit}</span></dd>
                    </div>
                  ))}
                </dl>
                {!past && <p className="ad-summary-note">卡片和分享图已隐藏曲目、AI 来源和专注标签</p>}
              </div>
            ) : !hasDailyActivity(daily) ? (
              <p className="ad-day-empty">{archived ? '当天暂无记录' : notice ? `电脑端暂无记录。${notice.message}。` : EMPTY_MESSAGE}</p>
            ) : metric === 'music' ? (
              <div className="ad-day-detail ad-day-track" key="music">
                <h3>{archived ? '单曲循环最多' : '今日单曲循环最多'}</h3>
                {track ? <>
                  <div className="ad-top-track">
                    <CoverStamp large standalone={!sameTrack} src={sameTrack ? media.coverDataUrl : undefined}
                      track={`${track.title}|${track.artist}`} />
                    <div>
                      <p title={track.title}>{track.title}</p>
                      {track.artist && <span className="truncate">{track.artist}</span>}
                    </div>
                    <strong>{track.count} 次</strong>
                  </div>
                  {sameTrack && onOpenMusic && (
                    <button className="ad-day-song" type="button" onClick={onOpenMusic}>
                      {media.isPlaying ? '正在播放' : '已暂停'} · 打开音乐<ChevronRight size={15} />
                    </button>
                  )}
                </> : <p className="ad-day-empty">还没有单曲记录</p>}
              </div>
            ) : (
              <div className="ad-day-detail" key={metric}>
                <h3>{metric === 'focus' ? '专注任务' : 'AI 来源'}
                  {metric === 'focus' && canPick && focusLabels.some(([label]) => labelKind(label) === 'work') &&
                    <span>轻点准备下一轮</span>}
                </h3>
                {metric === 'focus' ? (
                  <DailyRows rows={focusLabels} unit="分钟" total={daily.focusMinutes} onPick={canPick ? onPrepare : undefined} />
                ) : (
                  <DailyRows rows={providerRows} unit="次" total={daily.aiCompleted} />
                )}
              </div>
            )}

            <footer className="ad-footprint-share mt-5">
              {past ? <button ref={saveRef} type="button" onClick={() => select(null)}>
                {archived ? `回到 ${daily.date.slice(5).replace('-', '/')}` : '回到今天'}<ArrowRight size={15} />
              </button> : <button ref={saveRef} type="button" onClick={() => savePoster(false)} disabled={feedback === 'creating'}>
                {native ? <ImageIcon aria-hidden size={15} /> : <Download aria-hidden size={15} />}
                {!native && '保存'}{archived ? '当日卡片' : '今日卡片'}
              </button>}
              <button ref={weekRef} type="button" onClick={() => savePoster(true)} disabled={feedback === 'creating'}>
                <Orbit aria-hidden size={16} />
                {native ? '七日星图' : '保存七日星图'}
              </button>
              {(feedback || native) && (
                <p role="status" data-tip={!feedback}>{feedback === 'creating' ? '生成中…' : feedback === 'requested' ? '已请求下载 PNG'
                  : feedback === 'error' ? '生成失败，请重试' : '全屏查看 · 截屏保存，轻点返回'}</p>
              )}
            </footer>
          </div>
        </div>
      </section>
    </div>
  );
}
