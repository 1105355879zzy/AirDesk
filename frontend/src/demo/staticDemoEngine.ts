import type {
  AiActivityItem,
  AiPhase,
  AiProvider,
  AiStepItem,
  AiTaskState,
  AiTaskStatus,
  AirDeskCommand,
  AirDeskSnapshot,
  AudioOutputDevice,
  LyricLine,
  TabletEcoOptions,
} from '../types/airdesk';

type DemoPreset = 'idle' | 'music' | 'ai_working' | 'ai_waiting' | 'ai_done';

interface DemoTrack {
  title: string;
  artist: string;
  album: string;
  cover: string;
  lyrics: LyricLine[];
}

const DURATION_MS = 36_000;

const TRACKS: DemoTrack[] = [
  {
    title: 'Twilight Coastline',
    artist: 'Harbor Echoes',
    album: 'Dusk Tapes',
    cover: './demo/cover_amber.jpg',
    lyrics: [
      { timeMs: 1000, text: 'Warm horizon fading into indigo', translation: '温暖的地平线正融进深靛蓝暮色' },
      { timeMs: 4800, text: 'Golden ripples drift along the quiet coast', translation: '金色波纹顺着安静的海岸缓缓漂流' },
      { timeMs: 9200, text: 'Leave the noise behind the city glass', translation: '把喧嚣留在城市玻璃幕墙之后' },
      { timeMs: 13800, text: 'Watch the twilight hold its breath for us', translation: '看暮光为我们屏住呼吸的那一刻' },
      { timeMs: 18600, text: 'Soft amber glow across the midnight desk', translation: '柔和的琥珀光漫过深夜书桌' },
      { timeMs: 23800, text: 'Every silent pixel wakes in crystal light', translation: '每一颗静谧像素都在通透光影中苏醒' },
      { timeMs: 29200, text: 'Stay a little longer in this breeze', translation: '在这阵海风里再多停留片刻' },
    ],
  },
  {
    title: 'Aurora Over Still Water',
    artist: 'Northern Drift',
    album: 'Polar Glass',
    cover: './demo/cover_aurora.jpg',
    lyrics: [
      { timeMs: 1000, text: 'Ribbons of emerald across the northern sky', translation: '翡翠般的光带横越北方夜空' },
      { timeMs: 5200, text: 'Violet echoes shimmer on the frozen lake', translation: '紫罗兰回响在冰镜湖面轻轻闪烁' },
      { timeMs: 10000, text: 'Shards of sunset scatter in the midnight wind', translation: '落日碎片在午夜清风中随风飘散' },
      { timeMs: 15200, text: 'Starlight gathers where the quiet mountains meet', translation: '星光汇聚在静谧群山相接之处' },
      { timeMs: 20800, text: 'Breathe in the stillness of a crystal night', translation: '深呼吸这片澄澈夜色的宁静' },
      { timeMs: 26800, text: 'Everything aligns beneath the northern glow', translation: '万物都在极光微芒下悄然归位' },
    ],
  },
];

const AUDIO_OUTPUTS: Omit<AudioOutputDevice, 'isDefault'>[] = [
  { id: 'demo:headphones', name: '耳机 (Realtek USB2.0 Audio)', kind: 'headphones' },
  { id: 'demo:speaker', name: '扬声器 (EDIFIER M30 Plus)', kind: 'speaker' },
  { id: 'demo:display', name: '显示器音频 (HDMI)', kind: 'display' },
];

const SOURCES = ['cloudmusic.exe', 'msedge.exe'];

export class StaticDemoEngine {
  private preset: DemoPreset = 'ai_working';
  private trackIdx = 0;
  private playing = true;
  private positionMs = 9400;
  private anchorAt = Date.now();
  private startedAt = Date.now();
  private volume = 68;
  private muted = false;
  private outputId = AUDIO_OUTPUTS[0].id;
  private preferredSource = 'auto';
  private liked = new Set<number>([0]);
  private ack = new Set<string>();
  private alertSeq = 1;
  private ecoMode = false;
  private ecoOptions: TabletEcoOptions = {
    wifi: true,
    bluetooth: true,
    refresh60hz: true,
    dnd: true,
    backgroundSync: true,
  };
  private songsPlayed = 14;
  private focusMinutes = 50;
  private focusSessions = 2;
  private focusByLabel = new Map([['编码', 35], ['专注', 15]]);

  private currentPositionMs(now: number): number {
    if (!this.playing) return this.positionMs;
    return (this.positionMs + Math.max(0, now - this.anchorAt)) % DURATION_MS;
  }

  private buildAi(now: number): { activeTask: AiTaskState | null; tasks: AiTaskState[] } {
    type Spec = {
      provider: AiProvider;
      label: string;
      status: AiTaskStatus;
      summary: string;
      done: number;
      titles: string[];
      eventSeq: number;
      trail: Array<[AiPhase, string, string, number]>;
    };

    const presets: Record<DemoPreset, Spec[]> = {
      idle: [],
      music: [],
      ai_working: [
        {
          provider: 'antigravity',
          label: 'Antigravity',
          status: 'working',
          summary: '接入实时状态流与歌词同步',
          done: 2,
          titles: ['检查接口契约', '映射前端状态', '接入实时状态流与歌词同步', '处理断线重连', '全量测试验收'],
          eventSeq: 8,
          trail: [
            ['understand', '查看', 'airdesk.ts', 24],
            ['code', '编辑', 'CoverStage.tsx', 14],
            ['code', '编辑', 'MusicLyricsView.tsx', 9],
            ['code', '编辑', 'DynamicIsland.tsx', 0],
          ],
        },
        {
          provider: 'codex',
          label: 'Codex',
          status: 'working',
          summary: '核查 WebSocket 回归测试',
          done: 0,
          titles: [],
          eventSeq: 4,
          trail: [
            ['understand', '查看', 'test_backend.py', 16],
            ['understand', '排查', 'WebSocket', 8],
            ['understand', '查看', 'ai_monitor.py', 0],
          ],
        },
      ],
      ai_waiting: [
        {
          provider: 'claude',
          label: 'Claude Code',
          status: 'waiting_user',
          summary: '请选择本次省电模式的默认档位？',
          done: 1,
          titles: ['核查平板配置', '确认省电策略', '落地自动恢复', '回归验收'],
          eventSeq: 6,
          trail: [
            ['understand', '查看', 'usb_manager.py', 22],
            ['understand', '排查', '省电策略', 15],
            ['understand', '会诊', '恢复校验', 7],
          ],
        },
        {
          provider: 'codex',
          label: 'Codex',
          status: 'working',
          summary: '验证 USB 自动重连链路',
          done: 2,
          titles: ['检查设备识别', '模拟断连重连', '确认端口映射'],
          eventSeq: 9,
          trail: [
            ['understand', '查看', 'usb_manager.py', 26],
            ['code', '编辑', 'test_backend.py', 18],
            ['verify', '测试', '后端全量', 10],
          ],
        },
      ],
      ai_done: [
        {
          provider: 'codex',
          label: 'Codex',
          status: 'completed',
          summary: '后端快照缓存与全量测试',
          done: 4,
          titles: ['分析快照耗时', '接入内存缓存', '校验缓存失效', '通过全量测试'],
          eventSeq: 11,
          trail: [
            ['understand', '排查', '快照耗时', 31],
            ['code', '编辑', 'main.py', 24],
            ['code', '编辑', 'test_backend.py', 16],
            ['verify', '测试', '后端全量', 5],
          ],
        },
      ],
    };

    const tasks: AiTaskState[] = presets[this.preset].map((s) => {
      const total = s.titles.length;
      const steps: AiStepItem[] = s.titles.map((title, i) => ({
        title,
        status: i < s.done ? 'done' : i === s.done ? 'in_progress' : 'pending',
      }));
      const recentTrail: AiActivityItem[] = s.trail.map(([phase, verb, target, age]) => ({
        phase,
        verb,
        target,
        timestamp: this.startedAt - age * 1000,
      }));
      const latest = recentTrail[recentTrail.length - 1];
      const id = `demo:${s.provider}`;
      const alert = s.status === 'waiting_user' || s.status === 'completed';
      const touchedFiles = Array.from(
        new Set(
          [...recentTrail]
            .reverse()
            .filter((item) => item.verb === '编辑')
            .map((item) => item.target),
        ),
      ).slice(0, 6);

      return {
        id,
        provider: s.provider,
        label: s.label,
        status: s.status,
        summary: s.summary,
        steps,
        stepCurrent: total ? s.done : undefined,
        stepTotal: total || undefined,
        progress: total ? Math.round((s.done / total) * 100) : undefined,
        phase: s.status === 'completed' ? 'review' : latest?.phase,
        actionVerb: s.status === 'completed' ? undefined : latest?.verb,
        actionTarget: s.status === 'completed' ? undefined : latest?.target,
        recentTrail,
        touchedFiles,
        eventSeq: s.eventSeq,
        startedAt: this.startedAt - 35_000,
        updatedAt: now,
        alertSeq: alert ? this.alertSeq : 0,
        needsAttention: alert && !this.ack.has(id),
      };
    });

    return { activeTask: tasks[0] ?? null, tasks };
  }

  snapshot(now = Date.now()): AirDeskSnapshot {
    const showMusic = this.preset === 'music' || this.preset === 'ai_working' || this.preset === 'ai_waiting';
    const track = TRACKS[this.trackIdx % TRACKS.length];
    const sourceApp = this.preferredSource === 'auto' ? SOURCES[0] : this.preferredSource;
    const canLike = sourceApp === SOURCES[0];

    return {
      media: showMusic
        ? {
            isAvailable: true,
            isPlaying: this.playing,
            title: track.title,
            artist: track.artist,
            album: track.album,
            sourceApp,
            coverDataUrl: track.cover,
            positionMs: this.currentPositionMs(now),
            durationMs: DURATION_MS,
            positionUpdatedAt: now,
            lyrics: track.lyrics,
            lyricsStatus: 'synced',
            volume: this.volume,
            isMuted: this.muted,
            audioOutputs: AUDIO_OUTPUTS.map((d) => ({ ...d, isDefault: d.id === this.outputId })),
            activeAudioOutputId: this.outputId,
            canLike,
            isLiked: canLike && this.liked.has(this.trackIdx % TRACKS.length),
            availableSources: SOURCES,
            preferredSource: this.preferredSource,
          }
        : {
            isAvailable: false,
            isPlaying: false,
            title: '',
            artist: '',
            album: '',
            sourceApp: '',
            coverDataUrl: undefined,
            positionMs: 0,
            durationMs: 0,
            positionUpdatedAt: now,
            lyrics: [],
            lyricsStatus: 'none',
            volume: this.volume,
            isMuted: this.muted,
            audioOutputs: AUDIO_OUTPUTS.map((d) => ({ ...d, isDefault: d.id === this.outputId })),
            activeAudioOutputId: this.outputId,
            availableSources: SOURCES,
            preferredSource: this.preferredSource,
          },
      ai: this.buildAi(now),
      system: {
        cpuPercent: 18.4,
        ramPercent: 44.8,
        ramUsedGb: 14.3,
        ramTotalGb: 32,
        gpuAvailable: true,
        gpuName: 'NVIDIA GeForce RTX 4070',
        gpuPercent: 13,
        vramUsedGb: 2.1,
        vramTotalGb: 12,
        gpuTempC: 49,
      },
      weather: {
        available: true,
        tempC: 21,
        condition: 'clear',
        label: '晴',
        city: '本地',
        updatedAt: this.startedAt,
      },
      meta: {
        serverTimeMs: now,
        usbConnected: true,
        deviceModel: 'Online Preview',
        port: 18720,
        demoMode: true,
        tabletEcoMode: this.ecoMode,
        tabletEcoApplied: this.ecoMode,
        tabletEcoSummary: this.ecoMode ? ['纯前端省电样式演示'] : [],
        tabletEcoOptions: { ...this.ecoOptions },
      },
      daily: {
        date: new Date(now).toISOString().slice(0, 10),
        songsPlayed: this.songsPlayed,
        listeningMinutes: Math.max(12, Math.round(this.songsPlayed * 3.4)),
        topTrack: {
          title: TRACKS[0].title,
          artist: TRACKS[0].artist,
          count: 4,
        },
        aiCompleted: 7,
        aiByProvider: { antigravity: 3, codex: 2, claude: 2 },
        focusMinutes: this.focusMinutes,
        focusSessions: this.focusSessions,
        focusByLabel: Object.fromEntries(this.focusByLabel),
      },
    };
  }

  apply(cmd: AirDeskCommand, now = Date.now()): boolean {
    switch (cmd.type) {
      case 'demo_mode': {
        const nextPreset: DemoPreset = cmd.enabled ? (cmd.preset ?? this.preset) : 'ai_working';
        this.preset = nextPreset;
        this.startedAt = now;
        this.anchorAt = now;
        this.positionMs = 9400;
        this.playing = nextPreset === 'music' || nextPreset === 'ai_working' || nextPreset === 'ai_waiting';
        this.ack.clear();
        if (nextPreset === 'ai_waiting' || nextPreset === 'ai_done') this.alertSeq += 1;
        return true;
      }
      case 'media_play_pause':
        this.positionMs = this.currentPositionMs(now);
        this.anchorAt = now;
        this.playing = !this.playing;
        return true;
      case 'media_next':
        this.trackIdx = (this.trackIdx + 1) % TRACKS.length;
        this.songsPlayed += 1;
        this.positionMs = 1200;
        this.anchorAt = now;
        this.playing = true;
        return true;
      case 'media_prev':
        this.trackIdx = (this.trackIdx - 1 + TRACKS.length) % TRACKS.length;
        this.songsPlayed += 1;
        this.positionMs = 1200;
        this.anchorAt = now;
        this.playing = true;
        return true;
      case 'media_volume':
        this.volume = Math.max(0, Math.min(100, Math.round(cmd.volume)));
        return true;
      case 'media_mute_toggle':
        this.muted = !this.muted;
        return true;
      case 'media_like_toggle': {
        const idx = this.trackIdx % TRACKS.length;
        if (this.liked.has(idx)) this.liked.delete(idx);
        else this.liked.add(idx);
        return true;
      }
      case 'media_set_source':
        this.preferredSource = cmd.source;
        return true;
      case 'media_set_audio_output':
        if (AUDIO_OUTPUTS.some((d) => d.id === cmd.deviceId)) {
          this.outputId = cmd.deviceId;
          return true;
        }
        return false;
      case 'ai_acknowledge':
        if (cmd.taskId) this.ack.add(cmd.taskId);
        return true;
      case 'tablet_eco_mode':
        this.ecoMode = Boolean(cmd.enabled);
        return true;
      case 'tablet_eco_options':
        this.ecoOptions = { ...this.ecoOptions, ...cmd.ecoOptions };
        return true;
      case 'pomodoro_completed': {
        const minutes = Math.max(1, Math.min(240, Math.round(cmd.minutes)));
        const label = Array.from(cmd.label?.trim() ?? '').slice(0, 16).join('') || '专注';
        this.focusMinutes += minutes;
        this.focusSessions += 1;
        this.focusByLabel.set(label, (this.focusByLabel.get(label) ?? 0) + minutes);
        if (this.focusByLabel.size > 12) {
          this.focusByLabel = new Map([...this.focusByLabel].sort((a, b) => b[1] - a[1]).slice(0, 12));
        }
        return true;
      }
      default:
        return false;
    }
  }
}
