import { memo, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, type PointerEvent } from 'react';
import { ChevronLeft, Crosshair, Eye, EyeOff, X } from 'lucide-react';
import { useEscape } from '../hooks/useEscape';
import { useSheetMotion } from '../hooks/useSheet';
import { probeTime, type MetricId, type Reading, type SystemHistory } from '../hooks/systemHistory';
import type { SystemMetrics } from '../types/airdesk';
import './hardware.css';

type Metric = {
  label: string;
  title: string;
  value: (s: SystemMetrics) => number | undefined;
  unit: string;
  total?: (s: SystemMetrics) => number | undefined;
};

const CPU: Metric = { label: 'CPU', title: '处理器负载', value: s => s.cpuPercent, unit: '%' };
const GPU: Metric = { label: 'GPU', title: '图形负载', value: s => s.gpuPercent, unit: '%' };
const RAM: Metric = { label: '内存', title: '内存占用', value: s => s.ramUsedGb, total: s => s.ramTotalGb, unit: 'GB' };
const RAM_LOAD: Metric = { label: 'RAM', title: '内存占比', value: s => s.ramPercent, unit: '%' };
const VRAM: Metric = { label: '显存', title: '显存占用', value: s => s.vramUsedGb, total: s => s.vramTotalGb, unit: 'GB' };
const TEMP: Metric = { label: '温度', title: '显卡温度', value: s => s.gpuTempC, unit: '°C' };
const METRICS = { CPU, GPU, RAM, VRAM, TEMP };
const ALL_METRICS = Object.values(METRICS);
function valueOf(metric: Metric, s?: SystemMetrics) {
  if (!s || (!s.gpuAvailable && (metric === GPU || metric === VRAM || metric === TEMP))) return undefined;
  const value = metric.value(s);
  return Number.isFinite(value) ? value : undefined;
}

function plot(samples: Reading[], metric: Metric, max: number) {
  const now = samples.at(-1)?.at ?? 0;
  const points: { sample: Reading; x: number; y: number; value: number }[] = [];
  let peak: typeof points[number] | undefined;
  let sum = 0;
  let path = '';
  let area = '';
  let gap = true;
  for (const sample of samples) {
    const { at, metrics, gap: disconnected } = sample;
    const value = valueOf(metric, metrics);
    if (value == null) {
      gap = true;
      continue;
    }
    const x = 400 * (1 - (now - at) / 60000);
    const y = 120 * (1 - Math.max(0, Math.min(1, value / max)));
    const coord = `${x.toFixed(2)} ${y.toFixed(2)}`;
    if (gap || disconnected) {
      if (points.length) area += `V120Z`;
      area += `M${x.toFixed(2)} 120L${coord}`;
      path += `M${coord}h.01`;
    } else {
      area += `L${coord}`;
      path += `L${coord}`;
    }
    gap = false;
    const point = { sample, x, y, value };
    points.push(point);
    sum += value;
    if (!peak || value >= peak.value) peak = point;
  }
  return { path, area: area ? area + 'V120Z' : '', points, now, peak, avg: points.length ? sum / points.length : undefined };
}

function scaleFor(metric: Metric, system: SystemMetrics) {
  const total = metric.total?.(system);
  return total && total > 0 ? total : metric === TEMP ? 120 : 100;
}

// Use the same time window and connection breaks as the full chart.
export function LoadTrace({ samples, metric, compact = false }: {
  samples: Reading[]; metric: 'CPU' | 'GPU' | 'RAM'; compact?: boolean;
}) {
  const { path, area, points } = useMemo(() => plot(samples, metric === 'RAM' ? RAM_LOAD : METRICS[metric], 100), [samples, metric]);
  const last = points.at(-1);
  // Fill the small, unlabelled preview as the first minute accumulates. Keep
  // internal breaks and the time axis of the labelled charts intact.
  const left = compact && points.length > 1 ? Math.min(points[0].x, 300) : 0;
  return (
    <svg aria-hidden className="ad-load-trace" data-metric={metric} viewBox={`${left} 0 ${400 - left} 120`} preserveAspectRatio="none">
      {!compact && <path d="M0 120H400M0 60H400" stroke="currentColor" opacity=".16" vectorEffect="non-scaling-stroke" />}
      <path d={area} fill="currentColor" opacity=".11" />
      <path d={path} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"
        strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      {compact && last && last.sample === samples.at(-1) && (
        <path d={`M400 ${last.y}h.01`} stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      )}
    </svg>
  );
}

type HardwareTrendProps = {
  history: SystemHistory;
  initialMetric: MetricId;
  system: SystemMetrics;
  connected: boolean;
  demo: boolean;
  close: () => void;
  docked?: boolean;
  leaving?: boolean;
};

function HardwareTrend({ history, initialMetric, system, connected, demo, close, docked = false, leaving = false }: HardwareTrendProps) {
  const samples = useSyncExternalStore(history.subscribe, history.read);
  const [selection, setSelection] = useState(METRICS[initialMetric]);
  const [probe, setProbe] = useState<number | null>(null);
  const [atEdge, setAtEdge] = useState(false);
  const [compare, setCompare] = useState(true);
  const closeButton = useRef<HTMLButtonElement>(null);
  const chart = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: number; rect: DOMRect; previous: number | null; lastX?: number } | null>(null);
  const pendingProbe = useRef<number | null>(null);
  const probeFrame = useRef<number | null>(null);
  useEscape(!docked && !leaving, close);
  const sheetRef = useSheetMotion(leaving);
  const commitProbe = (value: number | null) => {
    if (probeFrame.current != null) cancelAnimationFrame(probeFrame.current);
    probeFrame.current = null;
    pendingProbe.current = value;
    setProbe(value);
  };
  const queueProbe = (value: number | null) => {
    pendingProbe.current = value;
    if (probeFrame.current != null) return;
    probeFrame.current = requestAnimationFrame(() => {
      probeFrame.current = null;
      setProbe(pendingProbe.current);
    });
  };
  useEffect(() => () => {
    if (probeFrame.current != null) cancelAnimationFrame(probeFrame.current);
  }, []);
  // A new badge tap can reverse the exit before this instance unmounts.
  useLayoutEffect(() => {
    if (leaving) return;
    drag.current = null;
    setAtEdge(false);
    if (!docked) setSelection(METRICS[initialMetric]);
    setProbe(null);
  }, [leaving, docked, initialMetric, demo]);
  useEffect(() => {
    if (leaving) return;
    const frame = requestAnimationFrame(() => closeButton.current?.focus({ preventScroll: true }));
    return () => cancelAnimationFrame(frame);
  }, [leaving]);
  const latest = samples.at(-1)?.metrics ?? system;
  const options = ALL_METRICS.filter(m => valueOf(m, latest) != null);
  const metric = options.includes(selection) ? selection : CPU;
  const partner = metric === CPU && options.includes(GPU) ? GPU : metric === GPU ? CPU : undefined;
  const total = metric.total?.(latest);
  const max = scaleFor(metric, latest);
  // Both traces and the small previews reuse the same paths while scrubbing.
  const plots = useMemo(() => new Map(ALL_METRICS.map(m =>
    [m, plot(samples, m, scaleFor(m, latest))] as const)), [samples, latest]);
  const { path, area, points, now, peak, avg } = plots.get(metric)!;
  const format = (value?: number) => value == null ? '—' : value.toFixed(metric.unit === 'GB' ? 1 : 0);
  const pinned = probe != null && probe <= now && probe >= now - 60_000;
  const active = pinned ? samples.find(sample => sample.at === probe) : samples.at(-1);
  const selected = points.find(point => point.sample === active);
  const overlay = partner && compare ? plots.get(partner) : undefined;
  const pairPoint = overlay?.points.find(point => point.sample === active);
  const scan = (event: PointerEvent<HTMLDivElement>, release = false) => {
    const session = drag.current;
    if (!session || session.id !== event.pointerId) return;
    const { rect } = session;
    const offset = rect.right - event.clientX;
    const edge = offset <= 6;
    setAtEdge(edge && !release);
    // Holding still, even across a heartbeat, must keep the chosen instant.
    if (edge) queueProbe(null);
    else if (session.lastX !== event.clientX) {
      const at = now - Math.round(60000 * Math.min(1, offset / rect.width));
      queueProbe(probeTime(samples, at));
    }
    session.lastX = event.clientX;
    if (release) {
      commitProbe(pendingProbe.current);
      drag.current = null;
    }
  };
  const age = pinned ? Math.round((now - probe) / 1000) : 0;
  const stamp = pinned && new Date(probe).toTimeString().slice(0, 8);
  const cursor = pinned ? 100 * (1 - (now - probe) / 60000) : 100;
  return (
    <div ref={docked ? undefined : sheetRef} className={docked ? 'contents' : 'ad-hardware-backdrop ad-sheet'} inert={leaving}
      onClick={e => { if (e.target === e.currentTarget) close(); }}>
      <section className={docked ? 'ad-hardware ad-dock-panel absolute bottom-[calc(100%+12px)] left-1/2 -translate-x-1/2' : 'ad-hardware'}
        data-metric={metric.label}
        role={leaving ? undefined : 'dialog'} aria-modal={docked || leaving ? undefined : true} aria-label="硬件趋势" tabIndex={-1}
        onKeyDown={e => {
          if (docked || e.key !== 'Tab') return;
          const stops = e.currentTarget.querySelectorAll<HTMLElement>('button:enabled, [tabindex="0"]');
          const first = stops[0], last = stops[stops.length - 1];
          if (e.shiftKey ? e.target === first : e.target === last) {
            e.preventDefault();
            (e.shiftKey ? last : first).focus();
          }
        }}>
        <header>
          {docked && <button ref={closeButton} type="button" aria-label="返回控制中心" onClick={close}><ChevronLeft size={18} /></button>}
          <h2>硬件趋势</h2>
          <span role="status" data-connected={connected}>{!connected ? '已断开 · 暂停更新' : `${demo ? '演示 · ' : ''}近 60 秒`}</span>
          {!docked && <button ref={closeButton} type="button" aria-label="关闭硬件趋势" onClick={close}><X size={17} /></button>}
        </header>
        <div className="ad-hardware-readout">
          <div className="ad-hardware-primary">
            <span>{metric.title}{total ? ` / ${+total.toFixed(1)} GB` : ''}</span>
            <strong>{format(selected?.value)}{selected && <small>{metric.unit}</small>}</strong>
          </div>
          <div className="ad-hardware-stats">
            {partner && <button type="button" className="ad-hardware-pair"
              aria-label={`对照 ${partner.label}`} aria-pressed={compare}
              aria-description={compare ? (pairPoint ? `${format(pairPoint.value)}%` : '未采样') : undefined}
              onClick={() => setCompare(value => !value)}>
              <span>{compare ? <Eye size={14} aria-hidden /> : <EyeOff size={14} aria-hidden />}{partner.label}</span>
              {compare ? (pairPoint ? `${format(pairPoint.value)}%` : '—') : <span>对照</span>}
            </button>}
            <div><span>平均</span>{format(avg)}{avg != null && metric.unit !== 'GB' && metric.unit}</div>
            <button type="button" className="ad-hardware-peak" disabled={!peak} aria-label={`定位峰值 ${format(peak?.value)}${metric.unit}`}
              data-selected={pinned && active != null && active === peak?.sample}
              onClick={() => peak && setProbe(peak.sample.at)}>
              <span><Crosshair size={14} aria-hidden />峰值</span>{format(peak?.value)}{peak && metric.unit !== 'GB' && metric.unit}
            </button>
          </div>
        </div>
        <div ref={chart} className="ad-hardware-chart" role="slider" aria-label={`查看${metric.title}历史值`} tabIndex={0}
          aria-valuemin={-60} aria-valuemax={0} aria-valuenow={-age}
          aria-valuetext={`${stamp || (connected ? '最新' : '断开前')}，${selected ? format(selected.value) + metric.unit : '未采样'}${
            overlay && partner ? `，${partner.label} ${pairPoint ? format(pairPoint.value) + '%' : '未采样'}` : ''}`}
          onPointerDown={e => {
            if (!e.isPrimary || e.button !== 0) return;
            drag.current = { id: e.pointerId, rect: e.currentTarget.getBoundingClientRect(), previous: probe };
            pendingProbe.current = probe;
            e.currentTarget.setPointerCapture(e.pointerId);
            scan(e);
          }}
          onPointerMove={e => {
            if (e.isPrimary && e.currentTarget.hasPointerCapture(e.pointerId)) scan(e);
          }}
          onPointerUp={e => scan(e, true)}
          onLostPointerCapture={e => {
            if (drag.current?.id !== e.pointerId) return;
            commitProbe(drag.current.previous);
            drag.current = null;
            setAtEdge(false);
          }}
          onKeyDown={e => {
            if (!samples.length) return;
            const at = pinned ? probe : now;
            if (e.key === 'Home') setProbe(samples[0].at);
            else if (e.key === 'End') setProbe(null);
            else if (e.key === 'ArrowLeft') setProbe((samples.filter(s => s.at < at).at(-1) ?? samples[0]).at);
            else if (e.key === 'ArrowRight') setProbe(samples.find(s => s.at > at)?.at ?? null);
            else return;
            e.preventDefault();
          }}>
          <svg viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden>
            <defs>
              <linearGradient id="ad-hardware-tint" x2="0" y2="1">
                <stop stopColor="currentColor" stopOpacity=".21" />
                <stop offset="1" stopColor="currentColor" stopOpacity=".018" />
              </linearGradient>
            </defs>
            <path d="M0 0H400M0 30H400M0 60H400M0 90H400M0 120H400"
              fill="none" stroke="#def5fa16" vectorEffect="non-scaling-stroke" />
            <path d="M100 0V120M200 0V120M300 0V120" stroke="#def5fa22" strokeDasharray="1 4" vectorEffect="non-scaling-stroke" />
            <path d={area} fill="url(#ad-hardware-tint)" />
            {avg != null && <path d={`M0 ${120 * (1 - Math.min(1, avg / max))}H400`}
              stroke="#d5dbea" strokeWidth="1" strokeDasharray="4 5" opacity=".4" vectorEffect="non-scaling-stroke" />}
            {overlay && <path className="ad-pair-line" d={overlay.path} fill="none" stroke="currentColor"
              strokeWidth="1.45" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />}
            <path d={path} stroke="currentColor" fill="none" strokeWidth="2.15" strokeLinejoin="round"
              strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          </svg>
          <span className="ad-hardware-scale" aria-hidden>
            <span>{format(max)}</span><span>{format(max / 2)}</span><span>0</span>
          </span>
          {peak && <span className="ad-peak-mark" aria-hidden style={{ left: `${peak.x / 4}%`, top: `${peak.y / 1.2}%` }} />}
          {pinned && <span className="ad-hardware-guide" aria-hidden style={{ left: `${cursor}%` }} />}
          {pairPoint && <i className="ad-pair-point" style={{ left: `${pairPoint.x / 4}%`, top: `${pairPoint.y / 1.2}%` }} />}
          {selected && <i data-scan={!!pinned} style={{ left: `${selected.x / 4}%`, top: `${selected.y / 1.2}%` }} />}
        </div>
        <div className="ad-hardware-time">
          <span>60 秒前</span>
          {atEdge ? <span className="ad-edge-hint">松手回到最新</span> : pinned ? (
            <button type="button" aria-label="回到最新采样" onClick={() => {
              setProbe(null);
              chart.current?.focus({ preventScroll: true });
            }}>
              <time>{stamp}</time>{!selected && <span>未采样</span>}回到最新
            </button>
          ) : <span>{points.length < 2 ? (connected ? '正在采样' : '监控已暂停') : '滑动选取时刻'}</span>}
          <span>{connected ? '现在' : '断开前'}</span>
        </div>
        <div className="ad-hardware-tabs" role="group" aria-label="硬件指标">
          {options.map(m => {
            const value = valueOf(m, active?.metrics);
            return (
              <button type="button" key={m.label} aria-pressed={metric === m}
                data-comparing={compare && partner === m}
                onClick={() => setSelection(m)}>
                <span>{m.label}</span>
                <span>{value == null ? '—' : value.toFixed(m.unit === 'GB' ? 1 : 0) + (m.unit === 'GB' ? 'G' : m.unit)}</span>
                <svg aria-hidden viewBox="0 0 400 120" preserveAspectRatio="none">
                  <path d={plots.get(m)!.path} fill="none" stroke="currentColor" strokeWidth="1.35"
                    vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" />
                  {pinned && <path d={`M${cursor * 4} 0V120`}
                    stroke="currentColor" opacity=".68" vectorEffect="non-scaling-stroke" />}
                </svg>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}

// The parent receives a compact system snapshot on every WebSocket heartbeat.
// Once the history store has a sample, this sheet already has its own precise
// subscription and can skip those unrelated parent renders.
export default memo(HardwareTrend, (previous, next) => {
  if (previous.history !== next.history || previous.initialMetric !== next.initialMetric ||
      previous.connected !== next.connected || previous.demo !== next.demo ||
      previous.close !== next.close || previous.docked !== next.docked ||
      previous.leaving !== next.leaving) return false;
  return previous.system === next.system || next.history.read().length > 0;
});
