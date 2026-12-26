export function friendlySourceName(raw: string): string {
  const lower = raw.toLowerCase();
  if (!raw || lower === 'auto') return '自动跟随';
  if (lower.includes('cloudmusic')) return '网易云音乐';
  if (lower.includes('qqmusic')) return 'QQ 音乐';
  if (lower.includes('kugou')) return '酷狗音乐';
  if (lower.includes('spotify')) return 'Spotify';
  if (lower.includes('applemusic')) return 'Apple Music';
  if (lower.includes('msedge')) return 'Edge';
  if (lower.includes('chrome')) return 'Chrome';
  if (lower.includes('firefox')) return 'Firefox';
  return raw.replace(/\.exe$/i, '').slice(0, 16);
}

export function formatTrackTime(ms: number): string {
  const total = Math.max(0, Math.floor(ms / 1000));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}
