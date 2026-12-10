import { useEffect, useId, useRef, useState } from 'react';
import { Download, X } from 'lucide-react';
import type { DailySummary } from '../types/airdesk';

const PROVIDER_NAMES = new Map([
  ['antigravity', 'Antigravity'], ['codex', 'Codex'], ['claude', 'Claude Code'], ['custom', 'Agent'],
]);
const EMPTY_MESSAGE = '今天才刚开始，放首歌或跑个 AI 任务就会自动记录在这里';

export function hasDailyActivity(daily?: DailySummary | null): boolean {
  return Boolean(daily && (daily.songsPlayed > 0 || daily.aiCompleted > 0 || daily.focusMinutes > 0));
}

function getCardDetails(daily: DailySummary) {
  const providers = Object.entries(daily.aiByProvider).map(([id, count]) => `${PROVIDER_NAMES.get(id) ?? id} ×${count}`);
  const focusLabels = Object.entries(daily.focusByLabel ?? {})
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4);
  const stats = [
    { label: '今日听歌', value: daily.songsPlayed, unit: '首', caption: `${daily.listeningMinutes} 分钟` },
    { label: 'AI 完工', value: daily.aiCompleted, unit: '次', caption: providers.length ? `${providers.length} 个来源` : '稳步推进' },
    { label: '专注时长', value: daily.focusMinutes, unit: '分钟', caption: daily.focusSessions ? `共 ${daily.focusSessions} 段` : '番茄钟累计' },
  ];
  return { providers, focusLabels, stats };
}

function downloadPoster(daily: DailySummary) {
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D unavailable');
  const { providers, focusLabels, stats } = getCardDetails(daily);
  const font = '"PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", system-ui, sans-serif';
  const text = (value: string, x: number, y: number, size: number, color: string, maxWidth: number, weight = 400) => {
    ctx.font = `${weight} ${size}px ${font}`;
    ctx.fillStyle = color;
    if (ctx.measureText(value).width > maxWidth) {
      const chars = Array.from(value);
      while (chars.length && ctx.measureText(`${chars.join('')}…`).width > maxWidth) chars.pop();
      value = `${chars.join('')}…`;
    }
    ctx.fillText(value, x, y);
  };
  const glow = (x: number, y: number, radius: number, color: string) => {
    const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
    gradient.addColorStop(0, color);
    gradient.addColorStop(1, 'transparent');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 1080, 1350);
  };
  const panel = (x: number, y: number, width: number, height: number) => {
    ctx.beginPath();
    ctx.roundRect(x, y, width, height, 26);
    ctx.fillStyle = 'rgba(255,255,255,0.035)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.09)';
    ctx.lineWidth = 2;
    ctx.stroke();
  };
  const bright = '#f3f2f8';
  const muted = '#a6a5b4';

  ctx.fillStyle = '#07080b';
  ctx.fillRect(0, 0, 1080, 1350);
  glow(240, 100, 820, 'rgba(83,87,172,0.25)');
  glow(1030, 160, 550, 'rgba(205,134,71,0.12)');
  text(daily.date, 88, 150, 31, muted, 904);
  text('今日足迹', 88, 272, 94, bright, 904, 600);
  stats.forEach(({ label, value, unit, caption }, index) => {
    const x = 88 + index * 308;
    panel(x, 364, 288, 250);
    text(label, x + 24, 425, 30, muted, 240);
    text(`${value} ${unit}`, x + 24, 514, 52, bright, 240, 500);
    text(caption, x + 24, 572, 25, muted, 240);
  });

  let nextY = 676;
  if (daily.topTrack) {
    const { title, artist, count } = daily.topTrack;
    panel(88, nextY, 904, 195);
    text('今日单曲循环最多', 116, nextY + 54, 27, muted, 850);
    text(`《${title}》`, 116, nextY + 111, 42, bright, 850, 500);
    text([artist, `${count} 次`].filter(Boolean).join(' · '), 116, nextY + 161, 28, muted, 850);
    nextY += 235;
  }
  if (providers.length) {
    text('AI 完工来源', 88, nextY + 32, 27, muted, 904);
    text(providers.join('  ·  '), 88, nextY + 86, 30, bright, 904);
    nextY += 132;
  } else if (!hasDailyActivity(daily) && !daily.topTrack) {
    text(EMPTY_MESSAGE, 88, nextY + 48, 30, muted, 904);
  }

  if (focusLabels.length) {
    text('专注标签', 88, nextY + 26, 27, muted, 904);
    let cx = 88;
    let cy = nextY + 46;
    const maxRight = 88 + 904;
    focusLabels.forEach(([label, minutes]) => {
      const duration = `${minutes}m`;
      ctx.font = `400 24px ${font}`;
      const durationWidth = ctx.measureText(duration).width;
      const labelWidth = Math.min(340, ctx.measureText(label).width);
      const width = Math.min(440, labelWidth + durationWidth + 46);
      if (cx > 88 && cx + width > maxRight) {
        cx = 88;
        cy += 54;
      }
      ctx.beginPath();
      ctx.roundRect(cx, cy, width, 42, 21);
      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      ctx.fill();
      text(label, cx + 18, cy + 29, 24, '#e0dfec', width - durationWidth - 46);
      text(duration, cx + width - durationWidth - 18, cy + 29, 24, muted, durationWidth);
      cx += width + 16;
    });
    nextY = cy + 42;
  }

  const footerY = Math.max(1188, nextY + 24);
  ctx.fillStyle = 'rgba(255,255,255,0.10)';
  ctx.fillRect(88, footerY, 904, 2);
  text('AirDesk · 桌面伴侣屏', 88, footerY + 67, 28, muted, 904);

  const link = document.createElement('a');
  link.href = canvas.toDataURL('image/png');
  link.download = `airdesk-footprint-${daily.date}.png`;
  document.body.appendChild(link);
  link.click();
  link.remove();
}

export default function DailyFootprintCard({ daily, onClose }: { daily: DailySummary; onClose: () => void }) {
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const saveRef = useRef<HTMLButtonElement>(null);
  const feedbackTimer = useRef<number | undefined>(undefined);
  const [feedback, setFeedback] = useState<'saved' | 'error' | null>(null);
  const { providers, focusLabels, stats } = getCardDetails(daily);
  const track = daily.topTrack;

  useEffect(() => {
    closeRef.current?.focus();
    return () => window.clearTimeout(feedbackTimer.current);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const savePoster = () => {
    window.clearTimeout(feedbackTimer.current);
    try {
      downloadPoster(daily);
      setFeedback('saved');
    } catch {
      setFeedback('error');
    }
    feedbackTimer.current = window.setTimeout(() => setFeedback(null), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="ad-rise ad-obsidian relative max-h-[calc(100dvh-2rem)] w-full max-w-[392px] overflow-x-hidden overflow-y-auto rounded-[26px] !bg-[#0b0d14]/96 p-5 text-white"
        onKeyDown={(event) => {
          if (event.key === 'Tab') {
            event.preventDefault();
            (event.target === closeRef.current ? saveRef.current : closeRef.current)?.focus();
          }
        }}
      >
        <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(ellipse at 58% -24%, rgba(159,128,163,0.15), transparent 68%)' }} />
        <div className="relative">
          <header className="flex items-start justify-between gap-3">
            <div>
              <h2 id={titleId} className="text-[19px] font-medium tracking-[0.08em]">今日足迹</h2>
              <p className="mt-1 font-mono text-[11px] text-white/40">{daily.date.replace(/-/g, ' · ')}</p>
            </div>
            <button ref={closeRef} type="button" aria-label="关闭今日足迹" onClick={onClose} className="grid size-8 place-items-center rounded-full text-white/45 transition-colors hover:bg-white/[0.08] hover:text-white">
              <X aria-hidden size={16} />
            </button>
          </header>

          <div className="mt-5 grid grid-cols-3 gap-2 tabular-nums">
            {stats.map(({ label, value, unit, caption }) => (
              <div key={label} className="min-w-0">
                <p className="text-[11px] tracking-[0.08em] text-white/50">{label}</p>
                <p className="mt-1.5 text-[26px] font-light leading-none text-white/95">{value} <span className="text-[11px] text-white/55">{unit}</span></p>
                <p className="mt-1.5 text-[11px] text-white/40">{caption}</p>
              </div>
            ))}
          </div>

          {track && (
            <div className="mt-4 rounded-[16px] border border-white/[0.06] bg-white/[0.03] px-3.5 py-2.5">
              <p className="text-[10.5px] tracking-[0.14em] text-white/40">今日单曲循环最多</p>
              <div className="mt-1 flex items-center justify-between gap-2">
                <p className="truncate text-[13px] text-white/90" title={[track.title, track.artist].filter(Boolean).join(' · ')}>
                  《{track.title}》{track.artist && <span className="text-white/45"> · {track.artist}</span>}
                </p>
                <span className="shrink-0 rounded-full bg-white/[0.06] px-2 py-0.5 text-[11px] tabular-nums text-white/60">{track.count} 次</span>
              </div>
            </div>
          )}

          {providers.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5 text-[11px] text-white/55">
              {providers.map((provider, index) => <span key={index} className="rounded-full bg-white/[0.05] px-2 py-0.5">{provider}</span>)}
            </div>
          )}
          {focusLabels.length > 0 && (
            <div role="group" aria-label="专注标签" className="mt-3 flex flex-wrap gap-1.5 text-[11px] text-white/55">
              {focusLabels.map(([label, minutes]) => (
                <span key={label} title={`${label} ${minutes}m`} className="inline-flex min-w-0 max-w-full items-center gap-1 rounded-full bg-white/[0.05] px-2 py-0.5">
                  <span className="truncate">{label}</span>
                  <span className="shrink-0 tabular-nums">{minutes}m</span>
                </span>
              ))}
            </div>
          )}
          {!hasDailyActivity(daily) && daily.listeningMinutes === 0 && <p className="mt-4 text-[12px] leading-relaxed text-white/45">{EMPTY_MESSAGE}</p>}

          <footer className="mt-5">
            <button ref={saveRef} type="button" onClick={savePoster} className="flex w-full items-center justify-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.07] px-4 py-2.5 text-[12px] text-white/85 transition-colors hover:bg-white/[0.12]">
              <Download aria-hidden size={15} />
              <span aria-live="polite">{feedback === 'saved' ? '已保存卡片 PNG' : feedback === 'error' ? '保存失败，点击重试' : '保存分享卡片'}</span>
            </button>
          </footer>
        </div>
      </section>
    </div>
  );
}
