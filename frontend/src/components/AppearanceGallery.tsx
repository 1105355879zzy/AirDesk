import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent } from 'react';
import { ArrowLeft, Check, ChevronLeft, ChevronRight, Clock, Eye, Music2, RotateCcw, Tablet, Timer, X } from 'lucide-react';
import { CLOCK_SCENES, DEEP_SPACE, MUSIC_LAYOUTS, previewOnly, type Appearance } from '../hooks/useAppearance';
import { useEscape } from '../hooks/useEscape';
import { useSheetMotion } from '../hooks/useSheet';
import { SCENES } from './focus/scenes';
import './appearance.css';

type Group = keyof Appearance;
type Style = Appearance[Group];
export type AppearanceTrial = { page: Group; draft: Appearance; original?: boolean };
const GROUPS: { key: Group; label: string; icon: typeof Clock }[] = [
  { key: 'clock', label: '时钟', icon: Clock },
  { key: 'focus', label: '专注', icon: Timer },
  { key: 'music', label: '音乐', icon: Music2 },
];
const OPTIONS = {
  clock: CLOCK_SCENES,
  focus: SCENES.map(scene => ({ mode: scene.id, label: scene.title, short: scene.name })),
  music: MUSIC_LAYOUTS,
};
const NOTES: Record<Style, string> = {
  galaxy: '上下拖动改变视角，轻点连星。内圈指时，外圈指分',
  lunar: '月亮随日期盈亏，在月面上左右滑动预览月相',
  forest: '薄雾掠过山脊，远处的窗灯忽明忽暗',
  rail: '月色下，一列晚班车驶过高架桥',
  horizon: '日月沿半弧指时，云层和湖面随天气变化',
  orbit: '沿星环拨动调时，一圈 60 分钟。计时结束，山谷迎来日出',
  eclipse: '缆车穿过云海，半程出现金环，到站时塔灯亮起',
  sea: '微光在水面流动，远方只留一座孤碑',
  classic: '平板上封面与歌词并排，支持跳转时轻点一句重听',
  stage: '波峰随当前句沿进度条移动，没有同步歌词时显示封面',
  vinyl: '星尘随音乐流过封面，按住右侧亮星上下拨动可微调进度',
};

// The gallery never mounts a second timer, player or WebGL renderer.
const previews = import.meta.glob<string>('../assets/looks/*.webp', { eager: true, import: 'default' });
const poster = (id: Style, portrait: boolean) => previews[`../assets/looks/${id}${portrait ? '-v' : ''}.webp`];

// The standalone desktop preview reuses the gallery's actual scenes and prints.
export function studioScenes(group: 'clock' | 'focus') {
  return OPTIONS[group].map(({ mode, label }) => ({
    mode, label, note: NOTES[mode], image: poster(mode, false),
  }));
}
const same = (a: Appearance, b: Appearance) => GROUPS.every(({ key }) => a[key] === b[key]);
const PAIRINGS: { name: string; looks: Appearance }[] = [
  { name: '星尘', looks: { clock: 'galaxy', focus: 'orbit', music: 'vinyl' } },
  { name: '望潮', looks: { clock: 'lunar', focus: 'sea', music: 'stage' } },
  { name: '夜行', looks: { clock: 'rail', focus: 'eclipse', music: 'classic' } },
  { name: '松间', looks: { clock: 'forest', focus: 'sea', music: 'classic' } },
  { name: '深空', looks: DEEP_SPACE },
];
const sceneName = (draft: Appearance, key: Group) => OPTIONS[key].find(o => o.mode === draft[key])!.label;

// Leave the printed frame in place until its replacement is ready. Keys let
// React keep the loaded image when it becomes the only layer again.
function Print({ mode, portrait, alt = '' }: { mode: Style; portrait: boolean; alt?: string }) {
  const src = poster(mode, portrait);
  const [base, setBase] = useState(src);
  return (
    <div className="ad-look-print" data-portrait={portrait}>
      <img key={base} src={base} alt={base === src ? alt : ''} draggable={false} />
      {src !== base && <img key={src} src={src} alt={alt} draggable={false} onLoad={e => {
        const image = e.currentTarget;
        if (matchMedia('(prefers-reduced-motion: reduce)').matches || document.hidden) return setBase(src);
        const fade = image.animate({ opacity: [0, 1] }, { duration: 205, easing: 'ease-out', fill: 'both' });
        fade.onfinish = () => { if (image.isConnected) setBase(src); };
      }} />}
    </div>
  );
}

type Swipe = { id: number; x: number; y: number; surface: HTMLElement; still: boolean };
function settle(start: Swipe | null) {
  if (!start) return;
  start.surface.style.removeProperty('translate');
  start.surface.removeAttribute('data-dragging');
}

export default function AppearanceGallery({ initialGroup, current, onCancel, onApply, livePage, trial, onTrial, hasMusic, leaving }: {
  initialGroup: Group | 'outfit'; current: Appearance; onCancel: () => void; onApply: (next: Appearance) => void;
  livePage: Group; trial: AppearanceTrial | null; onTrial: (trial: AppearanceTrial | null) => void; hasMusic: boolean; leaving: boolean;
}) {
  const attach = useSheetMotion(leaving);
  const trying = trial?.page;
  const [draft, setDraft] = useState(current);
  const [group, setGroup] = useState<Group>(initialGroup === 'outfit' ? 'clock' : initialGroup);
  const [portrait, setPortrait] = useState(() => matchMedia('(orientation: portrait)').matches);
  const [overview, setOverview] = useState(initialGroup === 'outfit');
  const panel = useRef<HTMLDivElement>(null);
  const source = useRef<DOMRect | null>(null);
  const swipe = useRef<Swipe | null>(null);
  const dragged = useRef(false);
  const closing = useRef(false);
  useLayoutEffect(() => {
    // Opening the same entry before its exit finishes reuses the surface,
    // but a cancelled outfit must not become the next draft.
    if (closing.current && !leaving) {
      setDraft(current);
      setOverview(initialGroup === 'outfit');
      setGroup(initialGroup === 'outfit' ? 'clock' : initialGroup);
      setPortrait(matchMedia('(orientation: portrait)').matches);
      panel.current?.focus({ preventScroll: true });
    }
    closing.current = leaving;
  }, [current, initialGroup, leaving]);
  const options = OPTIONS[group];
  const index = options.findIndex(option => option.mode === draft[group]);
  const selected = options[index];
  const pairing = PAIRINGS.findIndex(p => same(p.looks, draft));
  const edits = GROUPS.filter(({ key }) => current[key] !== draft[key]);
  const changed = edits.length > 0;
  const standby = trying === 'music' && !hasMusic;
  const canCompare = !standby && draft[group] !== current[group];
  const displayed = trial?.original ? OPTIONS[group].find(o => o.mode === current[group])! : selected;
  const ambience = overview ? draft.clock : group === 'music' ? 'album' : draft[group];
  const returnToGallery = () => onTrial(null);
  useEscape(!leaving, trying ? returnToGallery : onCancel);

  useEffect(() => {
    const mq = matchMedia('(orientation: portrait)');
    const turn = () => { settle(swipe.current); swipe.current = null; setPortrait(mq.matches); };
    mq.addEventListener('change', turn);
    return () => mq.removeEventListener('change', turn);
  }, []);

  const select = (i: number) => {
    if (standby || trial?.original) return;
    const next = { ...draft, [group]: options[(i + options.length) % options.length].mode };
    setDraft(next);
    if (trying) onTrial({ page: group, draft: next });
  };

  const advance = (step: number) => {
    if (trying || !overview) return select(index + step);
    const start = pairing < 0 && step < 0 ? 0 : pairing;
    setDraft(PAIRINGS[(start + step + PAIRINGS.length) % PAIRINGS.length].looks);
  };

  const tile = (key: Group) => `.ad-outfit-pages [data-group=${key}] .ad-look-print`;
  const showGroup = (key: Group) => {
    if (overview) source.current = panel.current?.querySelector(tile(key))?.getBoundingClientRect() ?? null;
    setGroup(key);
    setOverview(false);
  };

  const showOverview = () => {
    source.current = panel.current?.querySelector('.ad-look-frame .ad-look-print')?.getBoundingClientRect() ?? null;
    setOverview(true);
  };

  useLayoutEffect(() => {
    const start = source.current;
    source.current = null;
    if (!start || trying || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const image = panel.current?.querySelector<HTMLElement>(overview ? tile(group) : '.ad-look-frame .ad-look-print');
    const a = start, b = image?.getBoundingClientRect();
    if (!image || !b?.width) return;
    const x = a.x - b.x + (a.width - b.width) / 2;
    const y = a.y - b.y + (a.height - b.height) / 2;
    const move = image.animate([
      { transform: `translate(${x}px,${y}px) scale(${a.width / b.width})`, opacity: 1 },
      { transform: 'none', opacity: 1 },
    ], { duration: 290, easing: 'cubic-bezier(.25,.06,.16,1)' });
    const cancel = () => move.cancel();
    window.addEventListener('resize', cancel);
    return () => { cancel(); window.removeEventListener('resize', cancel); };
  }, [overview, trying, group, portrait, selected.mode]);

  const tryPage = (page: Group) => {
    settle(swipe.current);
    swipe.current = null;
    setGroup(page);
    onTrial({ page, draft });
  };
  const compare = () => {
    if (canCompare && !trial?.original) onTrial({ page: group, draft: { ...draft, [group]: current[group] }, original: true });
  };
  const release = () => {
    if (trial?.original) onTrial({ page: group, draft });
  };
  // A rotation, another window, or the player going away may swallow pointerup.
  useEffect(() => {
    if (!trial?.original) return;
    if (!canCompare) { release(); return; }
    window.addEventListener('blur', release);
    window.addEventListener('resize', release);
    document.addEventListener('visibilitychange', release);
    return () => {
      window.removeEventListener('blur', release);
      window.removeEventListener('resize', release);
      document.removeEventListener('visibilitychange', release);
    };
  }, [trial, canCompare, group, draft, onTrial]);
  const save = (
    <button type="button" className="ad-look-save" title={previewOnly ? '仅本次应用' : undefined}
      aria-label={changed ? `应用${edits.length}页：${edits.map(edit => edit.label).join('、')}` : '应用'}
      disabled={!changed || trial?.original} onClick={() => onApply(draft)}>
      <Check size={17} /><span>应用</span>{edits.length > 1 && <span className="ad-look-count">{edits.length}页</span>}
    </button>
  );
  const cancelSwipe = (e: PointerEvent<HTMLDivElement>) => {
    if (swipe.current?.id !== e.pointerId) return;
    settle(swipe.current);
    swipe.current = null;
  };
  const gestures = {
    onPointerDown(e: PointerEvent<HTMLDivElement>) {
      if (!e.isPrimary || e.button !== 0 || standby || trial?.original) return;
      const button = (e.target as Element).closest('button');
      if (trying && button) return;
      dragged.current = false;
      swipe.current = { id: e.pointerId, x: e.clientX, y: e.clientY, surface: e.currentTarget,
        still: !!trying || matchMedia('(prefers-reduced-motion: reduce)').matches };
      (button ?? e.currentTarget).setPointerCapture(e.pointerId);
    },
    onPointerMove(e: PointerEvent<HTMLDivElement>) {
      const start = swipe.current;
      if (start?.id !== e.pointerId) return;
      const dx = e.clientX - start.x;
      if (!dragged.current && Math.abs(dx) <= Math.max(7, Math.abs(e.clientY - start.y))) return;
      dragged.current = true;
      if (start.still) return;
      start.surface.dataset.dragging = 'true';
      start.surface.style.translate = `${38 * Math.tanh(dx / 95)}px`;
    },
    onPointerCancel: cancelSwipe,
    onLostPointerCapture: cancelSwipe,
    onPointerUp(e: PointerEvent<HTMLDivElement>) {
      const start = swipe.current;
      if (start?.id !== e.pointerId) return;
      cancelSwipe(e);
      const dx = e.clientX - start.x;
      if (Math.abs(dx) > Math.max(42, Math.abs(e.clientY - start.y) * 1.5)) {
        dragged.current = true;
        advance(dx < 0 ? 1 : -1);
      }
    },
  };

  // Returning from a tile unmounts the focused button. Keep arrow navigation
  // inside the dialog on devices with a keyboard attached.
  const wasTrying = useRef<boolean | null>(null);
  useEffect(() => {
    if (leaving) return;
    if (!trying && wasTrying.current) panel.current?.querySelector<HTMLButtonElement>('.ad-look-preview')?.focus({ preventScroll: true });
    else if (wasTrying.current !== Boolean(trying) || document.activeElement === document.body) panel.current?.focus({ preventScroll: true });
    wasTrying.current = Boolean(trying);
  }, [overview, trying, standby, leaving]);

  return (
    <div className="ad-appearance" ref={attach} inert={leaving} onKeyDown={event => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      advance(event.key === 'ArrowLeft' ? -1 : 1);
    }}>
      <div role="dialog" aria-label={trying ? '实景试看' : '外观'} aria-modal="true" tabIndex={-1} ref={panel} className="ad-look-dialog">
        {trying && <div className="ad-trial" {...gestures}>
          <div className="ad-trial-bar">
            <button type="button" aria-label="返回外观" onClick={returnToGallery}><ArrowLeft size={18} /><span>返回</span></button>
            <div className="ad-trial-tabs" role="group" aria-label="试看页面">
              {GROUPS.map(({ key, label, icon: Icon }) => (
                <button key={key} type="button" aria-pressed={key === trying} aria-label={label} onClick={() => tryPage(key)}>
                  <Icon size={16} /><span>{label}</span>
                </button>
              ))}
            </div>
            <div className="ad-trial-style">
              {!standby && <button type="button" aria-label="上一款" onClick={() => select(index - 1)}><ChevronLeft size={17} /></button>}
              {standby ? <span>播放后可试看</span> : (
                <button type="button" className="ad-trial-compare" disabled={!canCompare}
                  aria-label={canCompare ? `${selected.label}，按住对比原来的${sceneName(current, group)}` : selected.label}
                  aria-pressed={Boolean(trial?.original)} onContextMenu={e => e.preventDefault()}
                  onPointerDown={e => {
                    if (!e.isPrimary || e.button !== 0) return;
                    e.currentTarget.setPointerCapture(e.pointerId);
                    compare();
                  }}
                  onPointerUp={release} onPointerCancel={release} onLostPointerCapture={release} onBlur={release}
                  onKeyDown={e => {
                    if (e.key !== ' ' && e.key !== 'Enter') return;
                    e.preventDefault();
                    if (!e.repeat) compare();
                  }}
                  onKeyUp={e => { if (e.key === ' ' || e.key === 'Enter') release(); }}>
                  <span aria-live="polite">{displayed.mode === 'rail'
                    ? <><span className="ad-long-name">蓝调</span>末班车</>
                    : 'short' in displayed ? displayed.short : displayed.label}</span>
                  {canCompare && <small>{trial?.original ? '原来的样式' : '按住对比'}</small>}
                </button>
              )}
              {!standby && <button type="button" aria-label="下一款" onClick={() => select(index + 1)}><ChevronRight size={17} /></button>}
            </div>
            {save}
          </div>
        </div>}

        <div className="ad-looks" data-ambience={ambience} data-portrait={portrait} inert={!!trying}>
          <div className="ad-looks-inner">
            <header>
              <button type="button" aria-label="取消外观更改" onClick={onCancel}>
                <X size={17} />取消
              </button>
              <div className="ad-look-groups" role="group" aria-label="选择页面">
                <button type="button" aria-pressed={overview} onClick={showOverview}>搭配</button>
                {GROUPS.map(({ key, label }) => (
                  <button key={key} type="button" aria-pressed={!overview && key === group} onClick={() => showGroup(key)}>
                    {label}
                    {current[key] !== draft[key] && <i aria-label="已更改" />}
                  </button>
                ))}
              </div>
              {save}
            </header>
            <div className="ad-look-heading">
              <div aria-live="polite">
                <h2>{overview ? PAIRINGS[pairing]?.name ?? (changed ? '自选搭配' : '当前搭配') : selected.label}</h2>
                <p>{!overview ? NOTES[selected.mode] : changed ? `已更改${edits.map(edit => edit.label).join('、')}`
                  : pairing >= 0 ? '当前搭配' : '轻点画面，单独换一页'}</p>
              </div>
              <button type="button" className="ad-look-rotate" aria-label={`${overview ? '整套' : ''}预览${portrait ? '横屏' : '竖屏'}`}
                onClick={() => setPortrait(!portrait)}>
                <Tablet size={17} style={{ rotate: portrait ? '90deg' : '0deg' }} />
                <span>{portrait ? '看横屏' : '看竖屏'}</span>
              </button>
            </div>
            {overview ? (
              <div className="ad-outfit-pages" aria-live="polite" {...gestures}>
                {GROUPS.map(({ key, label }) => (
                  <button type="button" key={key} data-group={key} data-edited={current[key] !== draft[key]}
                    onClick={e => { if (!e.detail || !dragged.current) showGroup(key); }}>
                    <Print key={String(portrait)} mode={draft[key]} portrait={portrait} />
                    <span><small>{label}</small>{sceneName(draft, key)}<ChevronRight size={15} /></span>
                  </button>
                ))}
              </div>
            ) : (
              <div className="ad-look-detail">
                <div className="ad-look-frame" {...gestures}>
                  <Print key={String(portrait)} mode={selected.mode} portrait={portrait} alt={`${selected.label}${portrait ? '竖屏' : '横屏'}预览`} />
                </div>
                <div className="ad-look-options" role="group" aria-label="场景">
                  {options.map((option, i) => (
                    <button type="button" key={option.mode} data-mode={option.mode} aria-label={option.label} aria-pressed={i === index} onClick={() => select(i)}>
                      <img alt="" src={poster(option.mode, false)} draggable={false} />
                      {'short' in option ? <>
                        <span className="ad-look-full">{option.label}</span>
                        <span className="ad-look-short">{option.short}</span>
                      </> : <span>{option.label}</span>}
                      {i === index && <Check size={16} />}
                    </button>
                  ))}
                </div>
              </div>
            )}
            <footer>
              <button type="button" className="ad-look-set" disabled={overview ? !changed : current[group] === draft[group]}
                onClick={() => setDraft(overview ? current : { ...draft, [group]: current[group] })}>
                <RotateCcw size={15} />{overview ? '还原' : '还原本页'}
              </button>
              {overview ? (
                <div className="ad-outfit-choices" role="group" aria-label="整套搭配">
                  {PAIRINGS.map(({ name, looks }, i) => (
                    <button type="button" key={name} aria-pressed={pairing === i} onClick={() => setDraft(looks)}>{name}</button>
                  ))}
                </div>
              ) : <span className="ad-look-current">当前 · {sceneName(current, group)}</span>}
              <button type="button" className="ad-look-preview" onClick={() => tryPage(overview ? livePage : group)}>
                <Eye size={17} />实景试看
              </button>
            </footer>
          </div>
        </div>
      </div>
    </div>
  );
}
