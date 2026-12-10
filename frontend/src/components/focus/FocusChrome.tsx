/**
 * Focus page — control chrome.
 *
 * One set of buttons, one rail vocabulary, two finishes:
 *
 *   eclipse  machine-labelled, amber on stone: square tick pixels, a square
 *            cursor with a hairline ring, underlines that read like engraved
 *            panel etchings, tiny square separators.
 *   sea      museum-light: hairline ticks, a round cursor, short centred
 *            light-lines under the primary action, hairline rules.
 *
 * Every class string below is written out in full so Tailwind can see it.
 */
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import type { FocusSceneId } from './types';
import { SCENES, sceneReady } from './scenes';

type Kind = 'plain' | 'strong';

const BTN: Record<FocusSceneId, Record<Kind, string> & { base: string }> = {
  eclipse: {
    base: 'group relative min-h-[44px] shrink-0 px-3 text-[12px] tracking-[0.34em] transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-25',
    plain: 'text-[rgba(204,176,146,0.6)] hover:text-[rgba(255,214,164,0.95)]',
    strong: 'text-[rgba(246,206,164,0.92)] hover:text-[rgba(255,238,212,1)]',
  },
  sea: {
    base: 'group relative min-h-[44px] shrink-0 px-3 text-[12px] tracking-[0.3em] transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-25',
    plain: 'text-[rgba(255,255,255,0.52)] hover:text-[rgba(255,255,255,0.86)]',
    strong: 'text-[rgba(255,255,255,0.92)] hover:text-white',
  },
};

/** Text tones for the readout column, so the copy belongs to the scene too. */
export const TEXT: Record<
  FocusSceneId,
  { label: string; state: string; today: string; ambient: string; music: string; musicOn: string }
> = {
  eclipse: {
    label: 'text-[rgba(216,192,168,0.66)] hover:text-[rgba(255,214,164,0.95)]',
    state: 'text-[rgba(255,214,164,0.88)]',
    today: 'text-[rgba(214,190,166,0.46)]',
    ambient: 'text-[rgba(240,182,124,0.48)]',
    // the song line belongs to the same warm-umber family as the rest of the
    // eclipse copy — never the cold white of the sea finish
    music: 'text-[rgba(212,184,152,0.5)] hover:text-[rgba(255,216,170,0.94)]',
    musicOn: 'text-[rgba(250,208,158,0.72)]',
  },
  sea: {
    label: 'text-white/60 hover:text-white/85',
    state: 'text-white/78',
    today: 'text-white/48',
    ambient: 'text-white/42',
    music: 'text-white/45 hover:text-white/70',
    musicOn: 'text-white/60',
  },
};

interface UnderlineProps {
  scene: FocusSceneId;
  variant: 'solid' | 'dashed';
  pulse?: boolean;
}

function Underline({ scene, variant, pulse }: UnderlineProps) {
  const common = 'pointer-events-none absolute bottom-[9px] h-px';
  if (scene === 'eclipse') {
    const style =
      variant === 'dashed'
        ? {
            backgroundImage:
              'repeating-linear-gradient(90deg, rgba(240,164,74,0.6) 0 2px, rgba(240,164,74,0) 2px 5px)',
          }
        : {
            background:
              'linear-gradient(90deg, rgba(240,164,74,0.16) 0%, rgba(255,212,154,0.66) 50%, rgba(240,164,74,0.16) 100%)',
          };
    return <span aria-hidden className={`${common} inset-x-2.5 ${pulse ? 'ad-fd-soft' : ''}`} style={style} />;
  }
  return (
    <span
      aria-hidden
      className={`${common} left-1/2 w-3 -translate-x-1/2 transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-5 ${
        pulse ? 'ad-fd-soft' : ''
      }`}
      style={{
        background:
          variant === 'dashed'
            ? 'repeating-linear-gradient(90deg, rgba(255,255,255,0.5) 0 2px, rgba(255,255,255,0) 2px 5px)'
            : 'rgba(255,255,255,0.46)',
      }}
    />
  );
}

export interface SceneButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  scene: FocusSceneId;
  kind?: Kind;
  underline?: 'none' | 'solid' | 'dashed';
  /** Slow, low-amplitude breath on the underline (running / finished emphasis). */
  pulse?: boolean;
  children: ReactNode;
}

export function SceneButton({
  scene,
  kind = 'plain',
  underline = 'none',
  pulse = false,
  className = '',
  children,
  ...rest
}: SceneButtonProps) {
  const t = BTN[scene];
  return (
    <button type="button" {...rest} className={`${t.base} ${t[kind]} ${className}`}>
      <span className="relative z-10">{children}</span>
      {underline !== 'none' && <Underline scene={scene} variant={underline} pulse={pulse} />}
    </button>
  );
}

/** Separator between two actions: a 3px pixel in eclipse, a soft dot at sea. */
export function SceneDot({ scene, className = '' }: { scene: FocusSceneId; className?: string }) {
  return (
    <span
      aria-hidden
      className={`inline-block shrink-0 align-middle ${
        scene === 'eclipse'
          ? 'h-[3px] w-[3px] bg-[rgba(240,164,74,0.42)]'
          : 'h-[2px] w-[2px] rounded-full bg-[rgba(255,255,255,0.3)]'
      } ${className}`}
    />
  );
}

/** Separator between two modes: a hairline slash, quieter per scene. */
export function SceneSlash({ scene }: { scene: FocusSceneId }) {
  return (
    <span
      aria-hidden
      className={`px-1 ${scene === 'eclipse' ? 'text-[rgba(240,164,74,0.22)]' : 'text-white/15'}`}
    >
      /
    </span>
  );
}

/** Vertical rule before the primary action. */
export function SceneRule({ scene }: { scene: FocusSceneId }) {
  return (
    <span
      aria-hidden
      className={`mx-2.5 h-3 w-px shrink-0 ${scene === 'eclipse' ? 'bg-[rgba(240,164,74,0.24)]' : 'bg-white/15'}`}
    />
  );
}

export interface SceneSwitchProps {
  active: FocusSceneId;
  onPick: (id: FocusSceneId) => void;
}

export function SceneSwitch({ active, onPick }: SceneSwitchProps) {
  const eclipse = active === 'eclipse';
  return (
    <div
      role="radiogroup"
      aria-label="专注场景"
      className={`flex items-center text-[11px] ${eclipse ? 'tracking-[0.34em]' : 'tracking-[0.3em]'}`}
    >
      {SCENES.map((s, i) => {
        const ready = sceneReady(s.id);
        const on = s.id === active;
        return (
          <span key={s.id} className="flex items-center">
            {i > 0 && (
              <span className={eclipse ? 'px-0.5 text-[rgba(240,164,74,0.22)]' : 'px-0.5 text-white/15'}>/</span>
            )}
            <button
              type="button"
              role="radio"
              aria-checked={on}
              disabled={!ready}
              title={ready ? s.title : `${s.title} · 即将开放`}
              onClick={() => onPick(s.id)}
              className={`relative flex min-h-[40px] items-center px-2.5 transition-colors duration-300 disabled:cursor-default ${
                eclipse
                  ? on
                    ? 'text-[rgba(255,214,164,0.95)]'
                    : ready
                      ? 'text-[rgba(206,180,152,0.36)] hover:text-[rgba(255,214,164,0.82)]'
                      : 'text-[rgba(206,180,152,0.18)]'
                  : on
                    ? 'text-white/85'
                    : ready
                      ? 'text-white/35'
                      : 'text-white/18'
              }`}
            >
              {eclipse && (
                <span
                  aria-hidden
                  className={`mr-2 h-[3px] w-[3px] transition-opacity duration-500 ${
                    on ? 'bg-[rgba(255,212,154,0.9)] opacity-100' : 'opacity-0'
                  }`}
                />
              )}
              <span>{s.name}</span>
              <span
                aria-hidden
                className={`absolute bottom-[6px] h-px transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  eclipse
                    ? `left-2.5 right-2.5 ${on ? 'opacity-100' : 'opacity-0'}`
                    : `left-1/2 -translate-x-1/2 ${on ? 'w-4 opacity-100' : 'w-0 opacity-0'}`
                }`}
                style={{ background: eclipse ? 'rgba(240,164,74,0.52)' : 'rgba(255,255,255,0.45)' }}
              />
            </button>
          </span>
        );
      })}
    </div>
  );
}
