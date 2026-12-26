import { useEffect, useState } from 'react';
import type { AirDeskCommand, TabletEcoOptions } from '../types/airdesk';

type EcoCommand = Extract<AirDeskCommand, { type: 'tablet_eco_options' | 'tablet_eco_mode' }>;
type Post = (cmd: AirDeskCommand, signal?: AbortSignal) => Promise<Response>;
type Changes = Partial<TabletEcoOptions>;

const matches = (options: TabletEcoOptions, changes: Changes) =>
  (Object.keys(changes) as (keyof TabletEcoOptions)[]).every(key => options[key] === changes[key]);

/** The server saves a whole set of preferences. Keep newer touches separate
 * until both the receipt and the live state for the preceding write arrive. */
export function useTabletEco(post: Post, connected: boolean, applying: boolean, enabled: boolean,
  options: TabletEcoOptions) {
  const [edits, setEdits] = useState<Changes | null>(null);
  const [request, setRequest] = useState<EcoCommand | null>(null);
  const [accepted, setAccepted] = useState(false);
  const [error, setError] = useState('');
  const savingOptions = request?.type === 'tablet_eco_options';
  const displayed = savingOptions ? request.ecoOptions : options;
  const busy = !!(edits || request || applying);
  const confirmed = savingOptions ? matches(options, request.ecoOptions) : enabled === request?.enabled;

  useEffect(() => {
    if (!connected) {
      setEdits(null);
      setRequest(null);
      setAccepted(false);
      setError('');
    }
  }, [connected]);

  useEffect(() => {
    if (!connected || applying || request || !edits) return;
    if (matches(options, edits)) {
      setEdits(null);
      return;
    }
    const id = window.setTimeout(() => {
      setRequest({ type: 'tablet_eco_options', ecoOptions: { ...options, ...edits } });
      setEdits(null);
    }, 180);
    return () => window.clearTimeout(id);
  }, [connected, applying, request, edits, options]);

  useEffect(() => {
    if (!request || !connected) return;
    let active = true;
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 30000);
    const save = async () => {
      try {
        const response = await post(request, controller.signal);
        const receipt = await response.json() as { ok?: boolean; status?: string };
        if (!active) return;
        // A disconnected tablet can accept the preference but cannot apply
        // or restore the OS settings until it is plugged in again.
        const deferred = request.type === 'tablet_eco_mode' &&
          receipt.status === (request.enabled ? 'waiting' : 'restore_pending');
        if (response.ok && (receipt.ok || deferred)) {
          setAccepted(true);
          return;
        }
        setError('设置未完全生效，请核对后重试');
      } catch {
        if (!active) return;
        setError('未收到电脑确认，请核对当前设置');
      } finally {
        window.clearTimeout(timeout);
      }
      setEdits(null);
      setRequest(null);
    };
    void save();
    return () => {
      active = false;
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [request, connected, post]);

  useEffect(() => {
    if (!accepted) return;
    if (confirmed) {
      setAccepted(false);
      setRequest(null);
      return;
    }
    const id = window.setTimeout(() => {
      setAccepted(false);
      setRequest(null);
      setEdits(null);
      setError('电脑尚未同步，请核对当前设置');
    }, 4000);
    return () => window.clearTimeout(id);
  }, [accepted, confirmed]);

  useEffect(() => {
    if (!error) return;
    const id = window.setTimeout(() => setError(''), 5000);
    return () => window.clearTimeout(id);
  }, [error]);

  return {
    options: edits ? { ...displayed, ...edits } : displayed,
    busy, error,
    locked: !connected || (!savingOptions && (applying || !!request)),
    toggle(key: keyof TabletEcoOptions) {
      setError('');
      setEdits(prev => ({ ...prev, [key]: !(prev?.[key] ?? displayed[key]) }));
    },
    toggleMode() {
      setError('');
      setRequest({ type: 'tablet_eco_mode', enabled: !enabled });
    },
  };
}
