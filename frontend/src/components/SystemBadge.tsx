import { memo, useSyncExternalStore } from 'react';
import { ChevronLeft, ChevronRight, Thermometer, Unplug } from 'lucide-react';
import { useStoredBoolean } from '../hooks/useAirDesk';
import { hasRecentTrace, loadSignals, type MetricId, type OpenHistory, type SystemHistory } from '../hooks/systemHistory';
import type { SystemMetrics } from '../types/airdesk';
import { LoadTrace } from './HardwareTrend';

interface SystemBadgeProps {
  system: SystemMetrics;
  history: SystemHistory;
  hiddenByDock?: boolean;
  offline: boolean;
  onOpenHistory: OpenHistory;
}

function Reading({ label, percent, value, hot, open }: {
  label: Exclude<MetricId, 'TEMP'>; percent?: number; value?: string; hot?: boolean; open: OpenHistory;
}) {
  const level = percent != null && Number.isFinite(percent) ? Math.round(percent) : null;
  const text = value ?? (level == null ? '—' : `${level}%`);
  return (
    <button type="button" className="ad-system-open ad-reading" data-metric={label} data-hot={hot}
      aria-label={`${label} ${text}，查看趋势`} aria-haspopup="dialog" onClick={e => open(label, e.currentTarget)}>
      <span>{label}</span>
      <span>{text}</span>
    </button>
  );
}

const pauseSampling = () => () => {};

const PocketMeters = memo(function PocketMeters({ history, system, onOpenHistory, hiddenByDock }: Omit<SystemBadgeProps, 'offline'>) {
  // Keep both focus targets mounted even if a warning changes while the chart is open.
  const samples = useSyncExternalStore(hiddenByDock ? pauseSampling : history.subscribe, history.read);
  const { cpu, temp, vram } = loadSignals(system);
  const { cpuPercent, gpuAvailable, gpuPercent, ramPercent, gpuTempC, vramUsedGb, vramTotalGb } = system;
  const meter = (id: MetricId, label: string, value: string, hot = false) => (
    <button type="button" className="ad-pocket-meter" data-metric={id} data-hot={hot}
      aria-label={`${label} ${value}，查看趋势`} title={`${label} ${value}`} aria-haspopup="dialog"
      onClick={e => onOpenHistory(id, e.currentTarget)}>
      <span>{label}</span>
      {!hot && id !== 'TEMP' && id !== 'VRAM' && hasRecentTrace(samples, id)
        ? <LoadTrace samples={samples} metric={id} compact />
        : <strong>{value}</strong>}
    </button>
  );
  const memoryWarning = vram && vramUsedGb != null && vramTotalGb
    ? meter('VRAM', '显存', `${Math.round(100 * vramUsedGb / vramTotalGb)}%`, true) : null;
  return (
    <>
      {temp && memoryWarning && !cpu ? memoryWarning : meter('CPU', 'CPU', `${Math.round(cpuPercent)}%`, cpu)}
      {temp && gpuTempC != null ? meter('TEMP', '温度', `${Math.round(gpuTempC)}°C`, true)
        : memoryWarning ? memoryWarning
        : gpuAvailable && gpuPercent != null ? meter('GPU', 'GPU', `${Math.round(gpuPercent)}%`)
        : meter('RAM', 'RAM', `${Math.round(ramPercent)}%`)}
    </>
  );
}, (prev, next) => Boolean(prev.hiddenByDock && next.hiddenByDock));

export default memo(function SystemBadge({ system, history, hiddenByDock = false, offline, onOpenHistory }: SystemBadgeProps) {
  const [compact, setCompact] = useStoredBoolean('airdesk:compactSystem', true);
  const expanded = !compact;
  const { cpuPercent, gpuAvailable, gpuPercent, ramPercent, gpuTempC, vramUsedGb, vramTotalGb } = system;

  const signals = loadSignals(system);

  return (
    <div className="ad-system flex h-11 min-w-11 flex-row-reverse items-center"
      inert={hiddenByDock} aria-hidden={hiddenByDock}>
      {offline ? (
        <button type="button" className="ad-system-open grid h-11 place-items-center" onClick={e => onOpenHistory('CPU', e.currentTarget)}
          aria-haspopup="dialog" aria-label="监控已暂停，查看断开前的硬件趋势">
          <span className="ad-offline-reading"><Unplug size={15} />监控已暂停</span>
        </button>
      ) : <>
        <button
          type="button"
          onClick={() => setCompact(expanded)}
          aria-expanded={expanded}
          aria-label={expanded ? '收起系统状态' : '展开系统状态'}
          className="ad-system-toggle grid size-11 place-items-center"
          title={expanded ? '收起为曲线' : '展开全部读数'}
        >
          {expanded ? <ChevronLeft size={18} aria-hidden /> : <ChevronRight size={18} aria-hidden />}
        </button>
        <div className="ad-pocket-open" inert={expanded} aria-hidden={expanded} role="group" aria-label="硬件概览">
          <PocketMeters history={history} system={system} hiddenByDock={hiddenByDock || expanded} onOpenHistory={onOpenHistory} />
        </div>
        <div className="ad-readings-clip" inert={!expanded} aria-hidden={!expanded}>
          <div className="ad-readings" role="group" aria-label="查看近一分钟硬件趋势">
            <Reading label="CPU" percent={cpuPercent} hot={signals.cpu} open={onOpenHistory} />
            {gpuAvailable ? (
              <>
                {gpuPercent != null ? <Reading label="GPU" percent={gpuPercent} open={onOpenHistory} />
                  : <Reading label="RAM" percent={ramPercent} open={onOpenHistory} />}
                {vramUsedGb != null && vramTotalGb != null && vramTotalGb > 0 && (
                  <Reading label="VRAM" hot={signals.vram} open={onOpenHistory}
                    value={`${vramUsedGb.toFixed(1)}/${Math.round(vramTotalGb)}G`} />
                )}
                {gpuTempC != null && (
                  <button type="button" className="ad-system-open ad-temperature" data-hot={signals.temp}
                    aria-label={`显卡温度 ${Math.round(gpuTempC)}°C，查看趋势`} aria-haspopup="dialog"
                    onClick={e => onOpenHistory('TEMP', e.currentTarget)}>
                    <Thermometer aria-hidden size={15} />
                    {Math.round(gpuTempC)}°C
                  </button>
                )}
              </>
            ) : (
              <Reading label="RAM" percent={ramPercent} open={onOpenHistory} />
            )}
          </div>
        </div>
      </>}
    </div>
  );
});
