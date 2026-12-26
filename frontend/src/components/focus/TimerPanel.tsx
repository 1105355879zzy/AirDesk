import { Check, ChevronRight, Coffee, Eclipse, Pause, Play, Plus, RotateCcw, Square, Timer } from 'lucide-react';
import FocusDigits from './FocusDigits';
import { workPresetFor } from '../../hooks/focusJournal';
import { BREAK_MINUTES, canExtend, countdownCaption, finishLabel, formatElapsed, formatTimer, formatWorkTime, startBreak, timerProgress, type UsePomodoroResult } from '../../hooks/usePomodoro';

const PRESETS = [
  { minutes: 15, label: '短冲刺' },
  { minutes: 25, label: '番茄专注' },
  { minutes: 45, label: '深度工作' },
];

export default function TimerPanel({ timer, close, openFocus }: {
  timer: UsePomodoroResult; close: () => void; openFocus: () => void;
}) {
  const { status, kind, mode, breakMinutes } = timer;
  const running = status === 'running';
  const active = running || status === 'paused';
  const resting = kind === 'break';
  const canFinish = resting || timer.elapsedMs >= 60_000;
  const work = workPresetFor(timer);
  const clock = formatWorkTime(work);
  const progress = timerProgress(timer);
  const next = () => {
    timer.resumeWork();
    close();
  };
  const label = active ? timer.label : work.label;
  const showWatch = (active ? mode : work.mode) === 'stopwatch';
  const time = active ? formatTimer(timer) : formatElapsed(showWatch ? 0 : work.totalMs);
  const action = active ? running ? '暂停' : '继续'
    : status === 'finished' ? resting ? '回到专注' : '再来一轮' : '开始';
  const caption = active && !running ? '已暂停' : showWatch ? '正计时' : active ? countdownCaption(timer) : '倒计时';
  return (
    <div className="ad-timer-panel">
      <div>
        {status === 'finished' && (
          <button className="ad-timer-done" type="button" onClick={() => { timer.dismiss(); close(); }}>
            <Check size={16} /><span className="truncate">已结束 · {timer.label}</span><span>清除提醒</span>
          </button>
        )}
        <button type="button" className="ad-timer-face" onClick={active ? timer.togglePause : next}
          aria-label={active ? action : `${action} · ${label} ${clock}`} aria-description={active ? `${label} ${time} ${caption}` : undefined}>
          <span className="ad-timer-label"><span className="truncate">{label}</span><span>{caption}</span></span>
          <FocusDigits value={time} scene="orbit" finished={false} />
          <span className="ad-timer-key">{running ? <Pause size={15} fill="currentColor" /> : <Play size={14} fill="currentColor" />}{action}</span>
          {active && <span className="ad-timer-track" aria-hidden><i style={{ transform: `scaleX(${progress})` }} /></span>}
        </button>
        {active ? (
          <div className="ad-timer-actions">
            {mode === 'countdown' && <button type="button" disabled={!canExtend(timer)}
              aria-label={canExtend(timer) ? '加时 5 分钟' : '加时已达上限'} onClick={timer.extend}>
              <Plus size={15} />5 分钟
            </button>}
            <button type="button" onClick={() => {
              timer.finishSession();
              close();
            }}>
              {canFinish ? <Square size={13} /> : <RotateCcw size={15} />}
              {finishLabel(timer)}
            </button>
          </div>
        ) : (
          <div className="ad-timer-presets">
            {PRESETS.map(({ minutes, label }) => (
              <button key={minutes} type="button" onClick={() => { timer.start(minutes, label); close(); }}>
                <strong>{minutes}<small>分</small></strong>{label}
              </button>
            ))}
            <button type="button" onClick={() => { timer.startStopwatch(); close(); }}>
              <Timer size={18} />正计时
            </button>
          </div>
        )}
      </div>
      <div className="ad-timer-rest">
        <div className="ad-control-row">
          <Coffee size={16} /><span>{active && resting ? '下次休息' : '休息时长'}</span>
          <div className="ad-choices" role="group" aria-label="休息时长">
            {BREAK_MINUTES.map(m => (
              <button type="button" key={m} aria-pressed={breakMinutes === m}
                aria-label={`休息时长 ${m} 分钟`} onClick={() => timer.setBreakMinutes(m)}>{m} 分</button>
            ))}
          </div>
        </div>
        <div className="ad-timer-links">
          {!active && <button type="button" onClick={() => { startBreak(timer); close(); }}>休息 {breakMinutes} 分钟</button>}
          {active && resting && <button type="button" className="ad-timer-next" onClick={next}
            aria-label={`结束休息并开始${work.label}，${clock}`}>
            <Play size={13} fill="currentColor" /><span className="truncate">回到{work.label}</span><span>{clock}</span>
          </button>}
          <button type="button" onClick={openFocus}><Eclipse size={16} />专注页<ChevronRight size={14} /></button>
        </div>
      </div>
    </div>
  );
}
