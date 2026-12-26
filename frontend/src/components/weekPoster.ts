import galaxy from '../assets/space/galaxy.webp';
import starlight from '../assets/space/dust.webp';
import coast from '../assets/clock/lunar-l.webp';
import maria from '../assets/clock/maria.webp';
import { lunarPhase, sunlit } from './lunarPhase';
import type { DailySummary } from '../types/airdesk';
import { weeklyReadings } from './ActivityWeek';

const bands = [
  { metric: 'focus', color: '#b5d8ff' },
  { metric: 'music', color: '#f6c69c' },
  { metric: 'ai', color: '#98e5ce' },
] as const;

async function artwork(src: string) {
  const image = new Image();
  image.src = src;
  await image.decode();
  return image;
}

function paper() {
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D unavailable');
  const ink = '#edf3ff', muted = '#adbbd0';
  const family = '"HarmonyOS Sans SC", "Microsoft YaHei UI", "PingFang SC", system-ui, sans-serif';
  const text = (s: string, x: number, y: number, px: number, color: string, weight = 400,
                align: CanvasTextAlign = 'left', max = 904) => {
    ctx.fillStyle = color;
    ctx.font = `${weight} ${px}px ${family}`;
    ctx.textAlign = align;
    ctx.fillText(s, x, y, max);
  };
  const rule = (x: number, y: number, toX: number, toY: number, color: string) => {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(toX, toY);
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.5;
    ctx.stroke();
  };
  return { canvas, ctx, ink, muted, text, rule, family };
}

/** The weekly print contains counts and dates only, even when today's card has personal labels. */
export async function renderWeekPoster(daily: DailySummary) {
  const { canvas, ctx, ink, muted, text, rule } = paper();
  const [sky, disc] = await Promise.all([artwork(starlight), artwork(galaxy)]);
  const star = (x: number, y: number, color: string, lit: boolean) => {
    ctx.save();
    if (lit) {
      const aura = ctx.createRadialGradient(x, y, 0, x, y, 38);
      aura.addColorStop(0, color + 'b0');
      aura.addColorStop(.24, color + '42');
      aura.addColorStop(1, color + '00');
      ctx.fillStyle = aura;
      ctx.fillRect(x - 38, y - 38, 76, 76);
      rule(x, y - 19, x, y + 19, color);
    }
    ctx.beginPath();
    ctx.arc(x, y, 6, 0, Math.PI * 2);
    ctx.fillStyle = lit ? '#ffffff' : '#08101d';
    ctx.fill();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
  };

  ctx.drawImage(sky, -360, 0, 1800, 1350);
  ctx.save();
  ctx.translate(790, 197);
  ctx.rotate(-Math.PI / 6);
  ctx.drawImage(disc, -445, -445, 890, 890);
  ctx.strokeStyle = '#d6e6ff8a';
  ctx.lineWidth = 1;
  for (const [a, b, angle] of [[350, 141, 0], [260, 155, 1.25]]) {
    ctx.beginPath();
    ctx.ellipse(0, 0, a, b, angle, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
  const shade = ctx.createLinearGradient(0, 248, 0, 680);
  shade.addColorStop(0, '#050b1400');
  shade.addColorStop(1, '#050b1499');
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, 1080, 1350);
  star(790, 197, '#eaf3ff', true);
  const series = bands.map(({ metric, color }) => ({ ...weeklyReadings(daily, metric), color }));
  const dates = series[0].days;
  const label = (key: string) => key.replaceAll('-', '.');
  const x = (i: number) => 350 + i * 104;
  text('A I R D E S K', 81, 110, 28, ink, 500);
  text('七日星图', 75, 248, 86, ink, 500);
  text(`${label(dates[0].key)}   —   ${label(daily.date)}`, 80, 321, 27, muted);

  text('日期', 80, 460, 25, muted);
  dates.forEach(({ key }, i) => {
    text(key.slice(5).replace('-', '/'), x(i), 460, 23, i === 6 ? ink : muted, 400, 'center');
    rule(x(i), 505, x(i), 1182, '#c0dbff14');
  });
  series.forEach(({ title, color, days, peak, total, unit }, row) => {
    const top = 500 + row * 236;
    rule(80, top, 1000, top, '#b5c6de36');
    text(title, 80, top + 72, 31, color);
    text(String(total), 76, top + 149, 65, ink, 400, 'left', 225);
    text(unit, 81, top + 195, 23, muted);
    const y = (i: number) => top + 179 - 122 * (days[i].value ?? 0) / peak;
    days.forEach(({ value }, i) => {
      if (value == null || days[i - 1]?.value == null) return;
      rule(x(i - 1), y(i - 1), x(i), y(i), color + 'ac');
    });
    days.forEach(({ value }, i) => {
      if (value == null) {
        text('—', x(i), top + 187, 25, muted, 400, 'center');
        return;
      }
      star(x(i), y(i), color, value > 0);
      text(String(value), x(i), top + 219, 21, muted, 400, 'center', 92);
    });
  });
  rule(80, 1208, 1000, 1208, '#b5c6de36');
  text('AirDesk   /   桌面伴侣屏', 80, 1290, 24, muted);
  if (series.some(s => s.days.some(d => d.value == null))) {
    text('—  暂无记录', 1000, 1290, 23, muted, 400, 'right');
  }
  return canvas.toDataURL('image/png');
}

interface Details {
  providers: string[];
  focusLabels: [string, number][];
  track: DailySummary['topTrack'];
}

export async function renderDailyPoster(daily: DailySummary, archived: boolean, details: Details | null) {
  const { canvas, ctx, ink, muted, text, rule, family } = paper();
  const [shore, moon] = await Promise.all([artwork(coast), artwork(maria)]);
  // Keep the same lunar limb on reprints of a given local evening.
  const phase = lunarPhase(new Date(`${daily.date}T21:00:00`).getTime());
  const { track, providers, focusLabels } = details ?? { track: null, providers: [], focusLabels: [] };
  const concise = !track && !providers.length && !focusLabels.length;
  const sea = concise ? 864 : 690;
  const width = sea * shore.naturalWidth / shore.naturalHeight;
  ctx.fillStyle = '#060e16';
  ctx.fillRect(0, 0, 1080, 1350);
  ctx.drawImage(shore, 1080 - width, 0, width, sea);
  const shade = ctx.createLinearGradient(0, sea * .71, 0, sea);
  shade.addColorStop(0, '#060e1600');
  shade.addColorStop(1, '#060e16');
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, 1080, sea + 1);

  ctx.save();
  ctx.translate(concise ? 724 : 770, sea * .35);
  const radius = concise ? 211 : 166;
  ctx.scale(radius / 160, radius / 160);
  const halo = ctx.createRadialGradient(0, 0, 148, 0, 0, 340);
  halo.addColorStop(0, `rgba(206,237,255,${.07 + phase.fraction * .36})`);
  halo.addColorStop(1, '#dceeff00');
  ctx.fillStyle = halo;
  ctx.fillRect(-340, -340, 680, 680);
  ctx.rotate(-Math.PI / 10);
  ctx.translate(-160, -160);
  ctx.beginPath();
  ctx.arc(160, 160, 160, 0, Math.PI * 2);
  const night = ctx.createLinearGradient(0, 0, 230, 320);
  night.addColorStop(0, '#101d29');
  night.addColorStop(1, '#344c5b');
  ctx.fillStyle = night;
  ctx.fill();
  ctx.strokeStyle = '#daf4ff73';
  ctx.stroke();
  ctx.clip();
  ctx.globalAlpha = .12;
  ctx.drawImage(moon, 0, 0, 320, 320);
  ctx.clip(new Path2D(sunlit(phase.fraction, phase.waxing)));
  ctx.globalAlpha = 1;
  ctx.drawImage(moon, 0, 0, 320, 320);
  ctx.restore();

  text('A I R D E S K', 81, 110, 28, ink, 500);
  text(archived ? '足迹回看' : '今日足迹', 75, 248, 86, ink, 500);
  text(daily.date.replaceAll('-', '.'), 80, 321, 32, '#cfdae7');
  const ruleColor = '#b5c6de38';
  const print = (value: string, x: number, y: number, max: number, px = 30, color = ink) => {
    ctx.font = `400 ${px}px ${family}`;
    if (ctx.measureText(value).width > max) {
      const chars = Array.from(value);
      let lo = 0, hi = chars.length;
      while (lo + 1 < hi) {
        const mid = (lo + hi) >> 1;
        if (ctx.measureText(chars.slice(0, mid).join('') + '…').width <= max) lo = mid;
        else hi = mid;
      }
      value = chars.slice(0, lo).join('') + '…';
    }
    text(value, x, y, px, color, 400, 'left', max);
  };
  const top = concise ? 855 : 635;
  const metrics = [
    ['专注', daily.focusMinutes, '分钟', `${daily.focusSessions ?? 0} 段`],
    ['听歌', daily.songsPlayed, '首', `${daily.listeningMinutes} 分钟`],
    ['AI 完工', daily.aiCompleted, '次', `${Object.keys(daily.aiByProvider).length} 个来源`],
  ] as const;
  metrics.forEach(([label, value, unit, sub], index) => {
    const x = 80 + 319 * index;
    text(label, x, top, 31, bands[index].color);
    text(String(value), x - 4, top + 100, 90, ink, 300, 'left', 250);
    text(`${unit}   /   ${sub}`, x, top + 156, 26, muted);
  });
  if (!concise) {
    const rows = Number(!!track) + Number(!!providers.length) + Number(!!focusLabels.length);
    let y = 862;
    const step = Math.min(150, 345 / rows);
    function title(label: string) {
      rule(80, y, 1000, y, ruleColor);
      text(label, 80, y + 65, 25, muted);
    }
    if (track) {
      title('循环最多');
      print(track.title, 285, y + 48, 710, 34);
      print([`${track.count} 次`, track.artist].filter(Boolean).join('   ·   '), 285, y + 88, 710, 24, muted);
      y += step;
    }
    if (providers.length) {
      title('AI 来源');
      print(providers.join('   ·   '), 285, y + 66, 710, 27);
      y += step;
    }
    if (focusLabels.length) {
      title('专注标签');
      focusLabels.forEach(([name, minutes], i) => {
        const x = 285 + (i % 2) * 373;
        const line = y + (focusLabels.length > 2 ? 46 : 66) + 44 * Math.floor(i / 2);
        print(name, x, line, 243, 27);
        text(`${minutes}m`, x + 334, line, 24, muted, 400, 'right', 88);
      });
    }
  }
  rule(80, 1208, 1000, 1208, ruleColor);
  text('AirDesk   /   桌面伴侣屏', 80, 1290, 24, muted);
  text(`21:00   ·   ${phase.label}   ${phase.percent}%`, 1000, 1290, 24, muted, 400, 'right');
  return canvas.toDataURL('image/png');
}
