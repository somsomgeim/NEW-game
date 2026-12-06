// 검증된 SFX 연동 (/web/assets/sfx/s4/*.ogg)
// - 랜덤 바리에이션(1..3) 재생
// - 동시 재생 상한 + 카테고리별 쿨다운 스로틀
// - 음량 조절 · 음소거 토글 (localStorage 저장)
// - 오디오 로드/재생 실패 시 무음 폴백 (절대 에러 0)

const STORAGE_MUTED = 'arena_sfx_muted_v1';
const STORAGE_VOLUME = 'arena_sfx_volume_v1';
const SFX_BASE = new URL('../assets/sfx/s4', import.meta.url).href;

const SOUND_KEYS = [
  'hit', 'swing',
  'hitBig', 'skillHit', 'skillHit2',
  'skillCast', 'skillCast2',
  'bolt', 'dodge', 'dash', 'heal',
  'horn', 'waveStart',
  'alarm', 'belDown',
  'levelup', 'upgrade',
  'click', 'tab', 'bank', 'deny',
];

const COOLDOWN_MS = {
  hit: 45,
  swing: 55,
  hitBig: 60,
  skillHit: 60,
  skillHit2: 70,
  skillCast: 75,
  skillCast2: 75,
  bolt: 65,
  dodge: 80,
  dash: 80,
  heal: 90,
  horn: 150,
  waveStart: 200,
  alarm: 120,
  belDown: 200,
  levelup: 120,
  upgrade: 120,
  click: 35,
  tab: 35,
  bank: 70,
  deny: 70,
};

export class ArenaAudio {
  constructor() {
    this.muted = false;
    this.volume = 0.7;
    this.activeCount = 0;
    this.maxConcurrent = 8;
    this.lastPlayedAt = new Map();
    this.failedUrls = new Set();
    this.pool = new Map();
    this.unlocked = false;

    this._loadPrefs();
  }

  _loadPrefs() {
    try {
      const m = localStorage.getItem(STORAGE_MUTED);
      if (m !== null) this.muted = m === '1';
      const v = Number(localStorage.getItem(STORAGE_VOLUME));
      if (Number.isFinite(v) && v >= 0 && v <= 1) this.volume = v;
    } catch {
      // localStorage 접근 불가 시 기본값 유지
    }
  }

  _savePrefs() {
    try {
      localStorage.setItem(STORAGE_MUTED, this.muted ? '1' : '0');
      localStorage.setItem(STORAGE_VOLUME, String(this.volume));
    } catch {
      // 무시
    }
  }

  unlock() {
    this.unlocked = true;
  }

  setMuted(muted) {
    this.muted = Boolean(muted);
    this._savePrefs();
    return this.muted;
  }

  toggleMute() {
    return this.setMuted(!this.muted);
  }

  setVolume(vol01) {
    const clamped = Math.max(0, Math.min(1, Number(vol01) || 0));
    this.volume = clamped;
    this._savePrefs();
    return this.volume;
  }

  preloadCore() {
    if (typeof Audio === 'undefined') return;
    // 초반 반응성을 위해 UI·타격 핵심 음원 일부를 비동기 선로딩
    const warm = ['click', 'tab', 'hit', 'hitBig', 'horn', 'waveStart'];
    for (const key of warm) {
      this._getAudioInstance(`${SFX_BASE}/${key}-1.ogg`);
    }
  }

  _getAudioInstance(url) {
    if (typeof Audio === 'undefined' || this.failedUrls.has(url)) return null;
    try {
      let list = this.pool.get(url);
      if (!list) {
        list = [];
        this.pool.set(url, list);
      }
      for (const el of list) {
        if (el.paused || el.ended) return el;
      }
      if (list.length < 3) {
        const audio = new Audio(url);
        audio.preload = 'auto';
        audio.addEventListener('error', () => {
          this.failedUrls.add(url);
        });
        list.push(audio);
        return audio;
      }
      return list[0];
    } catch {
      this.failedUrls.add(url);
      return null;
    }
  }

  play(key, gainMul = 1) {
    if (this.muted || this.volume <= 0.001) return;
    if (!SOUND_KEYS.includes(key)) return;
    if (typeof Audio === 'undefined') return;

    const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
    const minGap = COOLDOWN_MS[key] || 50;
    const prev = this.lastPlayedAt.get(key) || 0;
    if (now - prev < minGap) return;
    if (this.activeCount >= this.maxConcurrent) return;

    const variant = Math.floor(Math.random() * 3) + 1;
    const url = `${SFX_BASE}/${key}-${variant}.ogg`;
    const audio = this._getAudioInstance(url);
    if (!audio) return;

    this.lastPlayedAt.set(key, now);
    try {
      audio.volume = Math.max(0, Math.min(1, this.volume * gainMul));
      audio.currentTime = 0;
      this.activeCount += 1;

      let released = false;
      const release = () => {
        if (released) return;
        released = true;
        this.activeCount = Math.max(0, this.activeCount - 1);
      };
      audio.onended = release;
      audio.onerror = () => {
        this.failedUrls.add(url);
        release();
      };

      const p = audio.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {
          release();
        });
      }
      // ended 미발생 대비 안전 해제
      setTimeout(release, 1800);
    } catch {
      this.activeCount = Math.max(0, this.activeCount - 1);
    }
  }

  playBattleEvents(events) {
    if (!Array.isArray(events) || events.length === 0) return;
    for (const ev of events) {
      if (!ev || !ev.type) continue;
      switch (ev.type) {
        case 'hit':
          if (ev.crit) {
            this.play('hitBig', 0.95);
          } else if (ev.isSkill) {
            this.play('skillHit', 0.85);
          } else {
            this.play('hit', 0.65);
          }
          break;
        case 'dodge':
          this.play('dodge', 0.75);
          break;
        case 'heal':
          this.play('heal', 0.75);
          break;
        case 'shield':
          this.play('skillCast2', 0.65);
          break;
        case 'skillWindup':
          this.play('skillCast', 0.7);
          break;
        case 'skillBurst':
          this.play('skillHit2', 0.9);
          break;
        case 'projectile':
          this.play('bolt', 0.55);
          break;
        case 'ko':
          this.play(ev.isBel ? 'belDown' : 'alarm', 0.9);
          break;
        case 'order':
          this.play('horn', 0.95);
          break;
        case 'battleEnd':
          this.play(ev.winner === 'home' ? 'levelup' : 'waveStart', 0.95);
          break;
        default:
          break;
      }
    }
  }
}
