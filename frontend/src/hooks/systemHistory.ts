import type { SystemMetrics } from '../types/airdesk';

export type MetricId = 'CPU' | 'GPU' | 'RAM' | 'VRAM' | 'TEMP';
export type OpenHistory = (metric: MetricId, trigger: HTMLButtonElement) => void;

// Keep the high-load filter and the indicators on the same thresholds.
export function loadSignals(system: SystemMetrics) {
  const { gpuAvailable, gpuTempC, vramTotalGb, vramUsedGb } = system;
  const cpu = system.cpuPercent >= 80;
  const temp = gpuAvailable && gpuTempC != null && gpuTempC >= 72;
  const vram = gpuAvailable && vramTotalGb != null && vramTotalGb > 0 && vramUsedGb != null
    && vramUsedGb / vramTotalGb >= .85;
  return { cpu, temp, vram, high: cpu || temp || vram };
}

export interface Reading {
  at: number;
  metrics: SystemMetrics;
  gap: boolean;
}

// A probe is shared by all metrics. Inside a break, keep the requested
// instant on the time axis without borrowing a value from either side.
export function probeTime(samples: Reading[], at: number): number | null {
  const last = samples.at(-1);
  if (!last || !Number.isFinite(at)) return null;
  if (at >= last.at) return last.at;
  const next = samples.findIndex(sample => sample.at >= at);
  const right = samples[next];
  if (right.at === at) return at;
  const left = samples[next - 1];
  if (!left || right.gap) {
    // Leave a small hit area for the real endpoints of a disconnected segment.
    if (left && at - left.at <= Math.min(500, right.at - at)) return left.at;
    return right.at - at <= 500 ? right.at : at;
  }
  return at - left.at < right.at - at ? left.at : right.at;
}

// A fresh connection needs enough contiguous data to make a visible line at
// the one-minute scale. Old points across a break don't count towards this.
export function hasRecentTrace(samples: Reading[], id: 'CPU' | 'GPU' | 'RAM') {
  const last = samples.at(-1);
  if (!last) return false;
  for (let i = samples.length - 1; i >= 0; i--) {
    const { metrics, gap, at } = samples[i];
    const value = id === 'GPU' ? (metrics.gpuAvailable ? metrics.gpuPercent : undefined)
      : id === 'RAM' ? metrics.ramPercent : metrics.cpuPercent;
    if (!Number.isFinite(value)) return false;
    if (last.at - at >= 15_000) return true;
    if (gap) return false;
  }
  return false;
}

// Consume the same frames as the badge, including unchanged compact heartbeats.
// Only a mounted graph subscribes, so sampling never wakes the main view.
export class SystemHistory {
  private samples: Reading[] = [];
  private demo = false;
  private gap = true;
  private listeners = new Set<() => void>();

  read = () => this.samples;
  subscribe = (notify: () => void) => {
    this.listeners.add(notify);
    return () => { this.listeners.delete(notify); };
  };

  disconnect() { this.gap = true; }

  record(system: SystemMetrics, at: number, demo: boolean) {
    const last = this.samples.at(-1);
    if (last && (this.demo !== demo || at < last.at)) {
      this.samples = [];
      this.gap = true;
    }
    if (last && !this.gap && at - last.at < 900) return;
    const gap = this.gap || !last || at - last.at > 3500;
    this.demo = demo;
    this.gap = false;
    this.samples = this.samples.filter(point => at - point.at <= 60_000);
    this.samples.push({ at, metrics: system, gap });
    this.listeners.forEach(notify => notify());
  }
}
