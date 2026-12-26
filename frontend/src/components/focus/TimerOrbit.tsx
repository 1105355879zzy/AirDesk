import { timerProgress, type PomodoroState } from '../../hooks/usePomodoro';

/** One dial for the dock preview and the compact timer outside focus. */
export default function TimerOrbit({ timer, size = 46 }: { timer: PomodoroState; size?: number }) {
  const progress = timerProgress(timer);
  const small = size < 36;
  return (
    <svg aria-hidden width={size} height={size} viewBox="-24 -24 48 48" fill="none" stroke="currentColor">
      {!small && <circle r="22" pathLength="60" strokeDasharray=".25 .75" strokeWidth="2" opacity=".6" />}
      <circle r="18" strokeWidth={small ? 2 : 1} opacity=".25" />
      <circle r="18" transform="rotate(-90)" pathLength="1" strokeWidth={small ? 2.6 : 1} strokeDasharray={`${progress} 1`} />
      <circle cy="-18" r={small ? 3 : 2} fill="currentColor" transform={`rotate(${progress * 360})`} />
      {timer.status === 'paused' ? <path d="M-4 -7V7 M4 -7V7" strokeWidth="3" strokeLinecap="round" />
        : timer.status === 'finished' ? <path d="M-9 0L-2 6L9 -6" strokeWidth="3" strokeLinecap="round" />
          : <path d="M0 -9L2 -2L8 0L2 2L0 9L-2 2L-8 0L-2 -2Z" fill="currentColor" />}
    </svg>
  );
}
