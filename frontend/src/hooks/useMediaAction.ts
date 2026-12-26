import { useEffect, useRef, useState } from 'react';
import type { AirDeskCommand } from '../types/airdesk';

type Action = Extract<AirDeskCommand, { type: 'media_like_toggle' | 'media_set_audio_output' | 'media_play_pause' }>;
type Target = boolean | string;
type Receipt = { target: Target; phase: 'sending' | 'sent' | 'confirmed' | 'failed'; error?: string; hotkeySent?: boolean };

/** A control reply and the matching live snapshot can arrive in either order. */
export function useMediaAction(
  post: ((cmd: AirDeskCommand, signal?: AbortSignal) => Promise<Response>) | undefined,
  current: Target | undefined,
  scope: string,
) {
  const [receipt, setReceipt] = useState<Receipt | null>(null);
  const request = useRef<AbortController | null>(null);
  const busy = receipt?.phase === 'sending' || receipt?.phase === 'sent';

  useEffect(() => {
    setReceipt(null);
    return () => {
      request.current?.abort();
      request.current = null;
    };
  }, [scope]);

  useEffect(() => {
    if (!receipt || receipt.phase === 'sending') return;
    const { target, phase } = receipt;
    if (phase === 'sent' && current === target) {
      setReceipt({ ...receipt, phase: 'confirmed' });
      return;
    }
    const timer = window.setTimeout(() => {
      setReceipt(phase === 'sent' ? { target, phase: 'failed', error: 'unconfirmed' } : null);
    }, phase === 'confirmed' ? 1600 : 2800);
    return () => window.clearTimeout(timer);
  }, [receipt, current]);

  const run = async (command: Action, target: Target) => {
    if (!post || busy || request.current) return;
    const controller = new AbortController();
    request.current = controller;
    const timeout = window.setTimeout(() => controller.abort(), 3500);
    setReceipt({ target, phase: 'sending' });
    try {
      const response = await post(command, controller.signal);
      const data = await response.json() as { ok?: boolean; status?: string };
      if (request.current !== controller) return;
      setReceipt(response.ok && data.ok
        // NetEase hotkeys update the server snapshot optimistically for eight seconds.
        ? { target, phase: 'sent', hotkeySent: data.status === 'sent' }
        : { target, phase: 'failed', error: data.status });
    } catch {
      if (request.current === controller) {
        setReceipt({ target, phase: 'failed', error: controller.signal.aborted ? 'timeout' : 'offline' });
      }
    } finally {
      window.clearTimeout(timeout);
      if (request.current === controller) request.current = null;
    }
  };

  return { run, receipt, busy };
}
