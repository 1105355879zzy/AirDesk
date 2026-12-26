import { useCallback, useEffect, useRef, useState } from 'react';
import type { UseAirDeskResult } from './useAirDesk';

/** Only the live playback snapshot moves the playhead after release. */
export function useTrackSeek(key: string | undefined, post: UseAirDeskResult['postControl']) {
  const [message, setMessage] = useState('');
  const request = useRef<AbortController | null>(null);
  const clearHint = useRef(0);

  useEffect(() => {
    setMessage('');
    return () => {
      window.clearTimeout(clearHint.current);
      request.current?.abort();
      request.current = null;
    };
  }, [key]);

  const seek = useCallback(async (positionMs: number) => {
    if (!key || request.current) return;
    window.clearTimeout(clearHint.current);
    const controller = new AbortController();
    request.current = controller;
    const timeout = window.setTimeout(() => controller.abort(), 3500);
    const hint = window.setTimeout(() => {
      if (request.current === controller) setMessage('正在定位…');
    }, 350);
    let error = '';
    try {
      const response = await post({ type: 'media_seek', seekKey: key, positionMs }, controller.signal);
      const data = await response.json();
      if (!response.ok || !data.ok) {
        error = data.status === 'track_changed' ? '曲目已切换' : '播放器未接受跳转';
      }
    } catch {
      error = controller.signal.aborted ? '跳转超时' : '未连接到播放器';
    } finally {
      window.clearTimeout(timeout);
      window.clearTimeout(hint);
      if (request.current === controller) {
        request.current = null;
        setMessage(error);
        if (error) clearHint.current = window.setTimeout(() => setMessage(''), 2400);
      }
    }
  }, [key, post]);
  return { seek: key ? seek : undefined, message };
}
