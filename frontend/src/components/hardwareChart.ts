import type { Reading } from '../hooks/systemHistory';
import type { SystemMetrics } from '../types/airdesk';

export type Metric = {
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

export const METRICS = { CPU, GPU, RAM, VRAM, TEMP } as const;
export const ALL_METRICS = Object.values(METRICS);

export function valueOf(metric: Metric, s?: SystemMetrics) {
  if (!s || (!s.gpuAvailable && (metric === GPU || metric === VRAM || metric === TEMP))) return undefined;
  const value = metric.value(s);
  return Number.isFinite(value) ? value : undefined;
}

export function plot(samples: Reading[], metric: Metric, max: number) {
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
      if (points.length) area += 'V120Z';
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

export function scaleFor(metric: Metric, system: SystemMetrics) {
  const total = metric.total?.(system);
  return total && total > 0 ? total : metric === TEMP ? 120 : 100;
}

export { RAM_LOAD };
