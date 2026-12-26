import { useMemo } from 'react';
import { type Reading } from '../hooks/systemHistory';
import { METRICS, plot, RAM_LOAD } from './hardwareChart';

// Compact trace previews stay separate from the full trend sheet so the
// always-mounted dock and system badge do not pull the interactive sheet into
// the first screen bundle.
export function LoadTrace({ samples, metric, compact = false }: {
  samples: Reading[]; metric: 'CPU' | 'GPU' | 'RAM'; compact?: boolean;
}) {
  const { path, area, points } = useMemo(() => plot(samples, metric === 'RAM' ? RAM_LOAD : METRICS[metric], 100), [samples, metric]);
  const last = points.at(-1);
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
