import { Thermometer } from 'lucide-react';
import type { TabletBattery } from '../types/airdesk';

const STATUS = {
  charging: '充电中', discharging: '放电中', not_charging: '未充电', full: '已充满', unknown: '',
};

function LevelTrace({ levels }: { levels: NonNullable<TabletBattery['levelHistory']> }) {
  const duration = levels.at(-1)?.[0];
  if (!duration || levels.length < 2) return null;
  const values = levels.map(([, level]) => level);
  const high = Math.max(...values);
  const low = Math.min(...values);
  // A single percentage point should never occupy the entire chart.
  const y = (level: number) => 24 + (high + low - level * 2) * 18 / Math.max(6, high - low);
  const line = levels.map(([seconds, level], index) => index
    ? `H${4 + 292 * seconds / duration}V${y(level)}` : `M4 ${y(level)}`).join('');
  return (
    <svg viewBox="0 0 300 48" className="ad-battery-trace" preserveAspectRatio="none" aria-hidden>
      <path d="M4 3V45M77 3V45M150 3V45M223 3V45M296 3V45" stroke="currentColor" opacity=".18" strokeDasharray="2 4" />
      <path d={line} stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinejoin="round" />
      <circle cx="296" cy={y(values.at(-1)!)} r="3.2" fill="currentColor" />
    </svg>
  );
}

export default function BatteryReadout({ battery, usb }: { battery?: TabletBattery | null; usb: boolean }) {
  const { percent, powered, status = 'unknown', temperatureC, trendMinutes, startPercent, levelHistory = [] } = battery ?? {};
  const source = powered == null ? '' : powered ? '已接电' : '未接电';
  const label = !battery ? '暂无电量读数' : [source, STATUS[status]].filter(Boolean).join(' · ') || '平板电量';
  const delta = startPercent == null || percent == null ? null : percent - startPercent;
  const unchanged = levelHistory.every(([, level]) => level === percent);
  return (
    <div className="ad-battery" aria-label={import.meta.env.VITE_STATIC_DEMO === '1' ? '模拟电量' : '平板电量'}
      role="group" data-trend={delta == null || !delta ? undefined : delta > 0 ? 'up' : 'down'}>
      <div className="ad-battery-head">
        <strong>{percent == null ? '—' : <>{percent}<small>%</small></>}</strong>
        <div className="ad-battery-details">
          <span>{label}</span>
          {temperatureC != null && <span className="ad-battery-temp" aria-label={`电池温度 ${temperatureC} 摄氏度`}>
            <Thermometer size={14} aria-hidden />{temperatureC}°C
          </span>}
        </div>
      </div>
      <LevelTrace levels={levelHistory} />
      <div className="ad-battery-change text-xs">
        {!battery ? (usb ? '等待平板报告电量' : '连接 USB 后可查看')
          : delta == null ? '满 5 分钟显示电量变化' : <>
            近 {trendMinutes} 分钟
            <span>{!delta ? unchanged ? '电量持平' : `回到 ${percent}%` : `${startPercent}% → ${percent}%`}</span>
          </>}
      </div>
    </div>
  );
}
