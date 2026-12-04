import * as Core from '/m0/arena/index.mjs';
import { ArenaRenderer } from '/web/arena/renderer.js';
import { ArenaAudio } from '/web/arena/audio.js';

const {
  createGame,
  apply,
  step,
  exportStateView,
  serialize,
  deserialize,
  ARENA_W,
  ARENA_H,
  CLASSES,
  FINAL_CLASSES,
  RACES,
  SKILLS,
  RELICS,
  FACILITIES,
  ORDERS,
  PERSONALITIES,
} = Core;

const SAVE_KEY = 'arena_club_save_v1';

// ======================== 카탈로그 정규화 (Array/Object 양쪽 호환) ========================
function normalizeCatalog(raw) {
  const map = {};
  const list = [];
  if (Array.isArray(raw)) {
    for (const item of raw) {
      if (!item || !item.id) continue;
      map[item.id] = item;
      list.push(item);
    }
  } else if (raw && typeof raw === 'object') {
    for (const [k, v] of Object.entries(raw)) {
      if (!v) continue;
      const item = typeof v === 'object' ? { id: v.id || k, ...v } : { id: k, name: String(v) };
      map[item.id] = item;
      list.push(item);
    }
  }
  return { map, list };
}

const CAT = {
  classes: normalizeCatalog(CLASSES),
  finalClasses: normalizeCatalog(FINAL_CLASSES),
  races: normalizeCatalog(RACES),
  skills: normalizeCatalog(SKILLS),
  relics: normalizeCatalog(RELICS),
  facilities: normalizeCatalog(FACILITIES),
  orders: normalizeCatalog(ORDERS),
  personalities: normalizeCatalog(PERSONALITIES),
  staffTypes: normalizeCatalog(Core.STAFF_TYPES),
};

const CLASS_KO = {
  guardian: '수호기사',
  breaker: '파쇄자',
  berserker: '광전사',
  assassin: '암살자',
  lancer: '창병',
  spellblade: '마검사',
  butcher: '도살자',
  archer: '궁수',
  pyromancer: '화염술사',
  cryomancer: '빙결술사',
  electromancer: '뇌전술사',
  cleric: '성직자',
  shaman: '주술사',
  summoner: '소환술사',
  demonLord: '마왕',
  hero: '용사',
  swordmaster: '검성',
  archmage: '대현자',
  saint: '성녀',
};

const FACILITY_KO = {
  hq: { name: '구단 본부', desc: '로스터 정원 확장' },
  training: { name: '훈련장', desc: '훈련 슬롯 및 XP 효율' },
  infirmary: { name: '의무실', desc: '부상 치료 및 폼 회복' },
  academy: { name: '시간의 방', desc: '아카데미 XP/육성서 효율' },
  scout: { name: '스카우트실', desc: '매물 품질 및 감정 효율' },
  vault: { name: '보물 금고', desc: '유물 보관 및 보상 강화' },
};

const STAT_KO = { hp: '체력', pwr: '공격력', def: '방어력', spd: '속도' };
const OPENING_OPTIONS = [
  { id: 'default', label: '기본' },
  { id: 'advance', label: '전진' },
  { id: 'hold', label: '사수' },
  { id: 'flankLeft', label: '좌우회' },
  { id: 'flankRight', label: '우우회' },
  { id: 'retreat', label: '후퇴' },
];

const TARGET_PRIORITY_OPTS = [
  { id: 'nearest', label: '가까운 적' },
  { id: 'threat', label: '고위협' },
  { id: 'support', label: '지원가' },
  { id: 'lowHp', label: '빈사' },
];

const ENGAGE_RANGE_OPTS = [
  { id: 'close', label: '돌진 근접' },
  { id: 'default', label: '표준' },
  { id: 'far', label: '거리 유지' },
];

const COMBO_ROLE_OPTS = [
  { id: 'opener', label: '선공 개시' },
  { id: 'finisher', label: '마무리' },
  { id: 'adaptive', label: '유동적' },
];

const SKILL_TIMING_OPTS = [
  { id: 'open', label: '먼저 쓰기' },
  { id: 'default', label: '기본' },
  { id: 'save', label: '아껴두기' },
  { id: 'emergency', label: '위급 40%↓' },
];

const ORDER_FALLBACK = [
  { id: 'charge', name: '전원 돌격', desc: '3초 공속·이속+22% 치명+12% / 피해+30%' },
  { id: 'protect', name: '후열 사수', desc: '집결+HP12% 보호막 / 3초 공속-20%' },
  { id: 'belRoar', name: '벨의 호령', desc: '쿨-15%·자원+12% / 1.5초 이속-15%' },
];

const BEHAVIOR_KO = {
  tauntWall: '도발 철벽 수호',
  vanguardDive: '선봉 돌파',
  bodyguard: '후열 밀착 경호',
  fortress: '반격 버티기',
  aoeDive: '적진 광역 난사',
  assassinFlank: '후열 암살 침투',
  executeLow: '빈사 처형 사냥',
  duelist: '각개 격파 결투',
  kiteSafe: '최대 사거리 카이팅',
  aoeBombard: '밀집 폭격 포화',
  snipeBack: '후열 저격수',
  ccControl: '군중제어 방해',
  triageHeal: '위급 집중 케어',
  warSupport: '버프·소환 지원',
  disruptor: '약화·저주 교란',
};

const CUSTOM_ICON_CHOICES = ['⚔', '🛡', '🎯', '🔥', '💚', '⚡', '🌪', '👑'];
const ROLE_KO = { tank: '탱커', melee: '근접', ranged: '원거리', support: '지원' };
const ARENA_MAP_OPTIONS = [
  { id: 'open', name: '표준 개활지', favoredTag: '기동·측면', hint: '장애물 없음 — 측면 우회·기동전 유리' },
  { id: 'pillars', name: '쌍둥이 석주', favoredTag: '엄폐·우회', hint: '기둥 2개가 직선 투사체 차단' },
  { id: 'bridge', name: '좁은 용암 다리', favoredTag: '도발·광역', hint: '중앙 좁은 통로 격돌' },
  { id: 'split', name: '쌍갈래 분단 회랑', favoredTag: '분할·암살', hint: '중앙 장벽으로 좌·우 분할전' },
];

function getArenaMapList() {
  const fromCat = view?.catalog?.arenaMaps || view?.catalog?.maps;
  if (Array.isArray(fromCat) && fromCat.length > 0) return fromCat;
  return ARENA_MAP_OPTIONS;
}

function getTacticPresets() {
  return Array.isArray(view?.catalog?.tacticPresets) ? view.catalog.tacticPresets : [];
}

function getClassPresetIds(classId) {
  const rec = view?.catalog?.classPresetIds?.[classId];
  return Array.isArray(rec) ? rec : [];
}

function getCustomTactics() {
  return Array.isArray(view?.customTactics) ? view.customTactics : [];
}

function getMacroConds() {
  const list = Array.isArray(view?.catalog?.macroConds) ? view.catalog.macroConds : [];
  return list.map((c) => ({ id: c.id, label: c.label || c.name || c.id, desc: c.desc || '' }));
}

function getMacroActions() {
  const list = Array.isArray(view?.catalog?.macroActions) ? view.catalog.macroActions : [];
  return list.map((a) => ({ id: a.id, label: a.label || a.name || a.id, desc: a.desc || '' }));
}

function getBehaviorLabel(behaviorId) {
  if (!behaviorId) return '표준 교전';
  return BEHAVIOR_KO[behaviorId] || behaviorId;
}

function getBehaviorOptions() {
  const out = [{ id: '', label: '표준 (기본)' }];
  const seen = new Set(['']);
  const fromCat = view?.catalog?.behaviors;
  if (Array.isArray(fromCat) && fromCat.length > 0) {
    for (const b of fromCat) {
      const id = typeof b === 'string' ? b : b?.id;
      if (!id || seen.has(id)) continue;
      seen.add(id);
      out.push({ id, label: typeof b === 'string' ? getBehaviorLabel(b) : (b.label || b.name || getBehaviorLabel(id)) });
    }
    return out;
  }
  for (const p of getTacticPresets()) {
    if (p?.behavior && !seen.has(p.behavior)) {
      seen.add(p.behavior);
      out.push({ id: p.behavior, label: getBehaviorLabel(p.behavior) });
    }
  }
  return out;
}

function findTacticById(presetId) {
  if (!presetId) return null;
  return getTacticPresets().find((p) => p.id === presetId)
    || getCustomTactics().find((c) => c.id === presetId)
    || null;
}

function getUnitTacticBadge(u) {
  const t = u?.tactics || {};
  const found = findTacticById(t.presetId);
  if (found) {
    return {
      id: found.id,
      icon: found.icon || '⚙',
      name: found.name,
      summary: found.summary || '',
      behavior: found.behavior || t.behavior || 'default',
      isCustom: !getTacticPresets().some((p) => p.id === found.id),
    };
  }
  return {
    id: '',
    icon: '⚙',
    name: getBehaviorLabel(t.behavior),
    summary: '개별 세부 전술 설정',
    behavior: t.behavior || 'default',
    isCustom: false,
  };
}

function getHomePowerForSize(size) {
  const sNum = Number(size) || 5;
  const bySize = view?.schedule?.homePowerBySize;
  if (bySize && Number.isFinite(Number(bySize[sNum]))) {
    return Number(bySize[sNum]) || 0;
  }
  const mode = sNum === 8 ? 'league8' : sNum === 3 ? 'academy3' : 'league5';
  const slots = view?.lineups?.[mode] || [];
  const roster = view?.roster || [];
  let units = slots.map((s) => roster.find((u) => u.id === s.unitId)).filter(Boolean);
  if (units.length === 0) {
    units = [...roster].sort((a, b) => (b.power || 0) - (a.power || 0)).slice(0, sNum);
  }
  return units.reduce((sum, u) => sum + (Number(u.power) || 0), 0);
}

function getVerdictInfo(homePower, oppPower) {
  const hp = Number(homePower) || 0;
  const op = Math.max(1, Number(oppPower) || 1);
  const ratio = hp / op;
  if (ratio >= 1.12) return { text: '우세', cls: 'win' };
  if (ratio <= 0.88) return { text: '열세', cls: 'lose' };
  return { text: '박빙', cls: 'even' };
}

function renderRoleChipsHtml(roleCounts) {
  if (!roleCounts || typeof roleCounts !== 'object') return '';
  const roleOrder = ['tank', 'melee', 'ranged', 'support'];
  return roleOrder
    .filter((rk) => (Number(roleCounts[rk]) || 0) > 0)
    .map((rk) => `<span class="vs-role-chip">${ROLE_KO[rk]} ${Number(roleCounts[rk]) || 0}</span>`)
    .join('');
}

function renderMiniFormationHtml(previewUnits) {
  const cells = new Array(15).fill(null);
  for (const u of (Array.isArray(previewUnits) ? previewUnits : [])) {
    const r = Math.max(0, Math.min(2, Number(u?.row) || 0));
    const col = Math.max(0, Math.min(4, Number(u?.col) || 0));
    cells[r * 5 + col] = u;
  }
  return `
    <div class="mini-formation-grid" aria-label="상대 진형 미리보기">
      ${cells.map((u) => {
        if (!u) return '<div class="mini-cell">·</div>';
        const cls = getClassName(u.classId, u.finalClassId).slice(0, 3);
        return `<div class="mini-cell filled" title="${escHtml(u.name || '')}">${escHtml(cls)} ${Number(u.level) || 1}</div>`;
      }).join('')}
    </div>
  `;
}

function getClassName(classId, finalClassId = null) {
  if (finalClassId) {
    return CAT.finalClasses.map[finalClassId]?.name || CLASS_KO[finalClassId] || finalClassId;
  }
  return CAT.classes.map[classId]?.name || CLASS_KO[classId] || classId || '용병';
}

function getRaceName(raceId) {
  return CAT.races.map[raceId]?.name || raceId || '마족';
}

function getSkillMeta(skillId) {
  return CAT.skills.map[skillId] || { id: skillId, name: skillId, resource: 'mp', desc: '' };
}

function getRelicMeta(relicId) {
  return CAT.relics.map[relicId] || { id: relicId, name: relicId, desc: '' };
}

function getPersonalityMeta(pid) {
  return CAT.personalities.map[pid] || { id: pid, name: pid || '평범', desc: '' };
}

function getOpeningLabel(opId) {
  return OPENING_OPTIONS.find((o) => o.id === opId)?.label || '기본';
}

function fmtNum(n) {
  return Math.round(Number(n) || 0).toLocaleString('ko-KR');
}

function escHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ======================== 플레이로그 기록기 ========================
const playlogTag = new Date().toISOString().replace(/[-:T]/g, '').slice(0, 14);
const playlogFilename = `arena-${playlogTag}-${Math.floor(Math.random() * 900 + 100)}.json`;
const playlogEvents = [];
let playlogDirty = false;

function recordLog(event, payload = {}) {
  playlogEvents.push({
    game: 'arena',
    event,
    ts: Date.now(),
    ...payload,
  });
  playlogDirty = true;
}

async function flushPlaylog(manual = false) {
  if (!manual && (!playlogDirty || playlogEvents.length === 0)) return false;
  playlogDirty = false;
  const body = JSON.stringify({
    game: 'arena',
    startedAt: playlogEvents[0]?.ts || Date.now(),
    count: playlogEvents.length,
    events: playlogEvents,
  });
  try {
    const res = await fetch(`/save-log?name=${encodeURIComponent(playlogFilename)}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body,
      keepalive: true,
    });
    if (res.ok) return true;
  } catch {
    // 오프라인/정적 파일 폴백
  }
  if (manual) {
    try {
      const blob = new Blob([body], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = playlogFilename;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1500);
      return true;
    } catch {
      return false;
    }
  }
  return false;
}

// ======================== 앱 상태 & 컨트롤러 ========================
let state = null;
let view = null;

const ui = {
  activeTab: 'match',
  standingsMode: '5',
  standingsExpanded: false,
  mirrorPickerOpen: false,
  bossPreviewOpen: false,
  expandedBoardPreviews: new Set(),
  lineupMode: 'league5',
  quickSlot: null,          // { unitId, row, col } | null (짧은 탭 퀵 바)
  marketSub: 'players',
  watchOnly: false,
  selectedUnitId: null,
  unitSubTab: 'stats',
  showAllPresets: false,
  showTacticAdvanced: false,
  customTacticDraft: null,
  reclassTargetId: '',
  reclassInheritId: '',
  battleSessionKey: null,
  battleResultShownKey: null,
  battleResultPendingTimer: null,
  chainHideTimer: null,
  selectedBattleUnitUid: null,
  dismissedSeasonKey: null,
};

// C36 고정 DOM 참조 캐시 (전투 중 innerHTML 금지)
const battleDom = {
  initialized: false,
  slots: [],         // 8개 고정 슬롯
  heatRow: null,     // 관중 열기 1줄 바
  heatFill: null,
  heatText: null,
  heatAway: null,
  orders: [],        // 3개 고정 작전 버튼
  pauseBtn: null,
  speedBtns: [],     // ×1, ×2, ×3
  autoOrderBtn: null,
};

const audio = new ArenaAudio();
let renderer = null;

// ======================== DOM 요소 캐시 ========================
const $ = (id) => document.getElementById(id);

function showToast(msg, isError = false) {
  const wrap = $('toast-container');
  if (!wrap) return;
  const el = document.createElement('div');
  el.className = `toast-msg${isError ? ' error' : ''}`;
  el.textContent = msg;
  wrap.appendChild(el);
  setTimeout(() => {
    el.remove();
  }, 2400);
}

// ======================== 초기화 & 저장 ========================
function initGameState() {
  const params = new URLSearchParams(window.location.search);
  const seedParam = params.get('seed');
  const resetParam = params.get('reset');

  if (!resetParam) {
    try {
      const saved = localStorage.getItem(SAVE_KEY);
      if (saved) {
        const loaded = deserialize(saved);
        const loadedView = exportStateView(loaded);
        if (loaded && loadedView) {
          state = loaded;
          view = loadedView;
          return;
        }
      }
    } catch {
      // 손상된 세이브는 기존 슬롯을 덮어쓰지 않고 무시한 뒤 메모리에서 새로 시작
    }
  }

  const seed = seedParam !== null && Number.isFinite(Number(seedParam))
    ? Number(seedParam)
    : Math.floor(Date.now() % 1000000);
  state = createGame({ seed });
  view = exportStateView(state);
  saveToLocal();
}

function saveToLocal(silent = true) {
  try {
    const data = serialize(state);
    localStorage.setItem(SAVE_KEY, data);
    if (!silent) showToast('로컬에 구단 상태를 저장했습니다.');
  } catch {
    if (!silent) showToast('저장에 실패했습니다.', true);
  }
}

function processBattleEvents(events, battle) {
  if (!Array.isArray(events) || events.length === 0) return;
  if (typeof audio?.playBattleEvents === 'function') {
    audio.playBattleEvents(events);
  }
  if (typeof audio?.play === 'function') {
    for (const ev of events) {
      if (ev?.type === 'orderTelegraph') {
        audio.play('alarm', 0.85);
      }
    }
  }
  if (renderer && battle && typeof renderer.consumeEvents === 'function') {
    renderer.consumeEvents(events, battle);
  }
}

function dispatch(cmd, opts = {}) {
  audio.unlock();
  const res = apply(state, cmd);
  if (!res || res.ok === false) {
    if (!opts.silentError) {
      audio.play('deny', 0.8);
      showToast(res?.reason || '명령을 실행할 수 없습니다.', true);
    }
    recordLog('cmd_rejected', { type: cmd.type, reason: res?.reason || 'rejected' });
    return res;
  }

  if (res.state) state = res.state;
  view = exportStateView(state);

  processBattleEvents(res.events, view.battle);

  recordLog('cmd', { type: cmd.type, week: view.club.week, season: view.club.season });

  if (!opts.skipSave) {
    saveToLocal(true);
  }
  renderAll();
  return res;
}

// ======================== 전체 화면 렌더 ========================
function renderAll() {
  if (!view) return;
  renderHeader();
  renderIntroBanner();
  renderBottomNavBadges();

  if (ui.activeTab === 'match') renderMatchTab();
  if (ui.activeTab === 'squad') renderSquadTab();
  if (ui.activeTab === 'market') renderMarketTab();
  if (ui.activeTab === 'club') renderClubTab();

  // 열려 있는 모달/시트 동기화
  if (!$('modal-growth').classList.contains('hidden')) renderGrowthModal();
  if (!$('sheet-unit').classList.contains('hidden') && ui.selectedUnitId) renderUnitSheet();
  if (view.draft && view.draft.active && !$('modal-draft').classList.contains('hidden')) {
    renderDraftModal();
  }
  const sKey = `${view.club.season}:${view.club.week}`;
  if (view.schedule.seasonSummary && $('battle-view').classList.contains('hidden') && ui.dismissedSeasonKey !== sKey) {
    openSeasonModal();
  }

  syncBattleOverlayState();
}

function renderHeader() {
  const c = view.club;
  const s = view.schedule;
  const div = Number(c.division) || 4;
  const matchNum = (Number(c.matchCount) || 0) + 1;
  const target = Number(c.promoTarget ?? s?.bossChallenge?.target ?? 4) || 4;
  const prog = Math.max(0, Math.min(target, Number(c.promoProgress ?? s?.bossChallenge?.progress ?? 0) || 0));

  $('hdr-club-name').textContent = c.name || '벨의 마계 구단';
  $('hdr-division-badge').textContent = `${div}부`;
  $('hdr-season-week').textContent = `${div}부 투기장 · 제 ${matchNum}전 (승급 ${prog}/${target})`;

  const modPill = $('hdr-modifier-pill');
  if (c.seasonModifier) {
    modPill.textContent = c.seasonModifier.name;
    modPill.classList.remove('hidden');
  } else {
    modPill.classList.add('hidden');
  }

  $('hdr-gold').textContent = fmtNum(c.gold);
  $('hdr-renown').textContent = fmtNum(c.renown);
  $('hdr-tomes').textContent = fmtNum(c.tomes);
  $('btn-mute').textContent = audio.muted ? '🔇' : '🔊';
}

function renderIntroBanner() {
  const banner = $('intro-banner');
  if (view.club.introSeen) {
    banner.classList.add('hidden');
  } else {
    banner.classList.remove('hidden');
  }
}

function renderBottomNavBadges() {
  const count = view.pendingGrowth?.length || 0;
  const badge = $('nav-growth-badge');
  if (count > 0) {
    badge.textContent = String(count);
    badge.classList.remove('hidden');
  } else {
    badge.classList.add('hidden');
  }
}

// ======================== 1. 경기 탭 (자유 매치 보드 A안 + 승급 보스전) ========================
function renderBossChallengeCard(s, c) {
  const card = $('boss-challenge-card');
  if (!card) return;

  const boss = s?.bossChallenge;
  const div = Number(boss?.division ?? c?.division ?? 4) || 4;
  const target = Math.max(1, Number(boss?.target ?? c?.promoTarget ?? 4) || 4);
  const prog = Math.max(0, Math.min(target, Number(boss?.progress ?? c?.promoProgress ?? 0) || 0));
  const unlocked = Boolean(boss?.unlocked);
  const bossName = boss?.name || `${div}부 승급전 수문장`;
  const mapName = boss?.mapName || '좁은 용암 다리';
  const size = Number(boss?.size) || 5;

  card.classList.toggle('unlocked', unlocked);

  if (!unlocked) {
    const pct = Math.max(0, Math.min(100, (prog / target) * 100));
    card.innerHTML = `
      <div class="boss-head-row">
        <div class="boss-title-group">
          <span class="badge badge-div">${div}부 승급전</span>
          <span class="boss-title">${prog} / ${target}점</span>
        </div>
        <span class="muted-xs">${size}v${size} 보스 도전</span>
      </div>
      <div class="boss-gauge-track" aria-label="승급 보스전 진행도">
        <div class="boss-gauge-fill" style="width:${pct.toFixed(1)}%"></div>
      </div>
      <div class="boss-locked-meta">
        ${div}부 승급전까지 <strong>${prog} / ${target}점</strong> · 보스: <strong>${escHtml(bossName)}</strong> · 🗺 ${escHtml(mapName)}
      </div>
    `;
    return;
  }

  const homePow = getHomePowerForSize(size);
  const bossPow = Number(boss?.power) || 0;
  const verdict = getVerdictInfo(homePow, bossPow);
  const totalPow = Math.max(1, homePow + bossPow);
  const homeShare = Math.max(14, Math.min(86, (homePow / totalPow) * 100));
  const previewOpen = Boolean(ui.bossPreviewOpen);
  const roleHtml = renderRoleChipsHtml(boss?.roleCounts);

  card.innerHTML = `
    <div class="boss-head-row">
      <div class="boss-title-group">
        <span class="badge badge-gold">🔥 승급 보스 해금</span>
        <span class="boss-title">${escHtml(bossName)}</span>
      </div>
      <div class="board-head-actions">
        <span class="badge badge-style">${escHtml(boss?.style || '보스')}</span>
        <span class="badge vs-verdict ${verdict.cls}">${verdict.text}</span>
      </div>
    </div>

    <div class="boss-unlock-vs">
      <span class="board-pow-home">우리(${size}인) ${fmtNum(homePow)}</span>
      <span class="muted-xs">🗺 ${escHtml(mapName)} · Lv.${Number(boss?.avgLevel || 1).toFixed(1)}</span>
      <span class="board-pow-away">보스 ${fmtNum(bossPow)}</span>
    </div>

    <div class="vs-power-bar" aria-label="보스 전력 비교">
      <div class="vs-bar-fill home" style="width:${homeShare.toFixed(1)}%"></div>
      <div class="vs-bar-fill away" style="width:${(100 - homeShare).toFixed(1)}%"></div>
    </div>

    <div class="vs-threat-line">⚠ ${escHtml(boss?.threatSummary || boss?.desc || `${div}부 승급을 건 결전입니다.`)}</div>

    <div class="board-card-foot">
      <div class="board-rewards-row">
        ${roleHtml}
        ${Number(boss?.rewardGold) > 0 ? `<span class="board-rw-chip gold">+${fmtNum(boss.rewardGold)}G</span>` : ''}
        ${Number(boss?.rewardRenown) > 0 ? `<span class="board-rw-chip promo">명성 +${fmtNum(boss.rewardRenown)}</span>` : ''}
      </div>
      ${Array.isArray(boss?.previewUnits) && boss.previewUnits.length > 0 ? `
        <button id="btn-boss-preview" class="btn-xs" type="button">${previewOpen ? '진형 접기 ▴' : '진형 보기 ▾'}</button>
      ` : ''}
    </div>

    ${previewOpen && Array.isArray(boss?.previewUnits) ? `
      <div class="board-preview-wrap">
        ${boss?.mapHint ? `<div class="muted-xs">🗺 ${escHtml(boss.mapHint)}</div>` : ''}
        ${renderMiniFormationHtml(boss.previewUnits)}
      </div>
    ` : ''}

    <button id="btn-play-boss" class="btn-boss-cta" type="button">
      🔥 ${div}부 승급 보스전 도전!
    </button>
  `;
}

function renderMatchBoardCard(card) {
  const cardId = String(card?.id || '');
  const size = Number(card?.size) || 5;
  const kind = String(card?.kind || 'standard');
  const homePow = getHomePowerForSize(size);
  const oppPow = Number(card?.power) || 0;
  const verdict = getVerdictInfo(homePow, oppPow);
  const totalPow = Math.max(1, homePow + oppPow);
  const homeShare = Math.max(14, Math.min(86, (homePow / totalPow) * 100));
  const isExpanded = ui.expandedBoardPreviews.has(cardId);

  const kindBadgeCls = `badge-kind-${['standard', 'academy', 'league8', 'bounty'].includes(kind) ? kind : 'standard'}`;
  const labelText = card?.label || (kind === 'academy' ? '3v3 육성' : kind === 'league8' ? '8v8 대항전' : kind === 'bounty' ? '5v5 강적' : `${size}v${size} 정규`);

  const rwChips = [];
  if (Number(card?.rewardGold) > 0) rwChips.push(`<span class="board-rw-chip gold">+${fmtNum(card.rewardGold)}G</span>`);
  if (Number(card?.promoPoints) > 0) rwChips.push(`<span class="board-rw-chip promo">승급 +${Number(card.promoPoints) || 0}</span>`);
  if (Number(card?.tomesReward) > 0) rwChips.push(`<span class="board-rw-chip tome">육성서 +${Number(card.tomesReward) || 0}</span>`);
  if (Number(card?.rewardRenown) > 0) rwChips.push(`<span class="board-rw-chip">명성 +${fmtNum(card.rewardRenown)}</span>`);
  if (card?.noFormCost) rwChips.push('<span class="board-rw-chip free">폼 소모 0</span>');

  const roleHtml = renderRoleChipsHtml(card?.roleCounts);

  return `
    <article class="board-card kind-${escHtml(kind)}" data-board-card="${escHtml(cardId)}">
      <div class="board-card-badges">
        <div class="board-badges-left">
          <span class="badge ${kindBadgeCls}">${escHtml(labelText)}</span>
          <span class="badge badge-map" title="${escHtml(card?.mapHint || '')}">🗺 ${escHtml(card?.mapName || '표준 개활지')}</span>
        </div>
        <span class="badge vs-verdict ${verdict.cls}">${verdict.text}</span>
      </div>

      <div class="board-opp-row">
        <div class="board-opp-main">
          <span class="board-opp-name">${escHtml(card?.opponentName || '도전 구단')}</span>
          <span class="badge badge-style">${escHtml(card?.style || '균형')}</span>
        </div>
        <span class="muted-xs">평균 Lv.${Number(card?.avgLevel || 1).toFixed(1)}</span>
      </div>

      <div class="board-power-line">
        <span class="board-pow-home">우리(${size}인) ${fmtNum(homePow)}</span>
        <span class="muted-xs">VS</span>
        <span class="board-pow-away">적 ${fmtNum(oppPow)}</span>
      </div>
      <div class="vs-power-bar" aria-label="전력 비교">
        <div class="vs-bar-fill home" style="width:${homeShare.toFixed(1)}%"></div>
        <div class="vs-bar-fill away" style="width:${(100 - homeShare).toFixed(1)}%"></div>
      </div>

      <div class="vs-threat-line">⚠ ${escHtml(card?.threatSummary || '상대 정보 분석 중')}</div>

      ${roleHtml ? `<div class="vs-role-pills">${roleHtml}</div>` : ''}

      ${isExpanded ? `
        <div class="board-preview-wrap">
          <div class="muted-xs">🗺 ${escHtml(card?.mapHint || '투기장 지형 정보')}${card?.mapFavoredTag ? ` · ${escHtml(card.mapFavoredTag)}` : ''}</div>
          ${renderMiniFormationHtml(card?.previewUnits)}
        </div>
      ` : ''}

      <div class="board-card-foot">
        <div class="board-rewards-row">
          ${rwChips.join('') || '<span class="muted-xs">전투 보상</span>'}
        </div>
        <div class="board-foot-btns">
          <button class="btn-xs" data-board-preview="${escHtml(cardId)}" type="button">${isExpanded ? '접기 ▴' : '미리보기 ▾'}</button>
          <button class="btn-board-start" data-board-start="${escHtml(cardId)}" type="button">출전!</button>
        </div>
      </div>
    </article>
  `;
}

function renderMirrorMapPicker() {
  const toggleBtn = $('btn-toggle-mirror');
  const picker = $('mirror-map-picker');
  if (!picker || !toggleBtn) return;

  toggleBtn.setAttribute('aria-expanded', String(ui.mirrorPickerOpen));
  const subEl = $('sub-mirror-desc');
  if (subEl) {
    subEl.textContent = ui.mirrorPickerOpen ? '출전할 지형을 고르세요 ▴' : '지형 4종 선택 테스트 ▾';
  }

  if (!ui.mirrorPickerOpen) {
    picker.classList.add('hidden');
    return;
  }

  picker.classList.remove('hidden');
  const maps = getArenaMapList();
  picker.innerHTML = maps.map((m) => `
    <button class="mirror-map-btn" data-mirror-map="${escHtml(m.id)}" type="button">
      <span class="mirror-map-title">🗺 ${escHtml(m.name)}</span>
      <span class="mirror-map-sub">${escHtml(m.favoredTag || m.hint || '')}</span>
    </button>
  `).join('');
}

function renderMatchTab() {
  const s = view.schedule || {};
  const c = view.club || {};
  $('match-brief-text').textContent = c.rakazuelBrief || '오늘의 매치 보드 3건 중 유리한 전장을 골라 출전하세요.';

  renderBossChallengeCard(s, c);

  const refreshBtn = $('btn-refresh-board');
  if (refreshBtn) {
    const refreshCost = Number(s.boardRefreshCost ?? 100) || 100;
    refreshBtn.textContent = `🔄 새로고침 ${fmtNum(refreshCost)}G`;
  }

  const boardListEl = $('match-board-list');
  const board = Array.isArray(s.matchBoard) ? s.matchBoard : [];
  if (boardListEl) {
    if (board.length > 0) {
      boardListEl.innerHTML = board.map((card) => renderMatchBoardCard(card)).join('');
    } else if (s.nextOpponent) {
      // 구 저장/미전환 상태 호환 폴백 카드
      const fallbackCard = {
        id: 'm0',
        kind: 'standard',
        label: '5v5 정규',
        size: 5,
        mapId: s.nextMap?.id || 'open',
        mapName: s.nextMap?.name || '표준 개활지',
        mapHint: s.nextMap?.hint || '',
        mapFavoredTag: s.nextMap?.favoredTag || '',
        opponentName: s.nextOpponent.name,
        style: s.nextOpponent.style,
        power: s.nextOpponent.power,
        avgLevel: s.nextOpponent.avgLevel,
        roleCounts: s.nextOpponent.roleCounts,
        threatSummary: s.nextOpponent.threatSummary,
        previewUnits: s.nextOpponent.previewUnits,
        rewardGold: 750,
        promoPoints: 1,
      };
      boardListEl.innerHTML = renderMatchBoardCard(fallbackCard);
    } else {
      boardListEl.innerHTML = '<div class="card"><p class="muted-xs">매치 보드를 불러오는 중입니다.</p></div>';
    }
  }

  const btnDraft = $('btn-open-draft');
  if (btnDraft) {
    const cd = Number(s.draftCooldown) || 0;
    btnDraft.disabled = cd > 0 && !(view.draft && view.draft.active);
    $('sub-draft-desc').textContent = view.draft?.active
      ? '진행 중인 드래프트 이어하기'
      : cd > 0
        ? `재사용 대기 ${cd}턴`
        : '공유 풀 8팀 토너먼트';
  }

  renderMirrorMapPicker();
  renderStandingsTable();

  const logs = c.recentLogs || [];
  $('recent-logs-list').innerHTML = logs.length > 0
    ? logs.slice(0, 6).map((l) => `<li>${escHtml(l)}</li>`).join('')
    : '<li>아직 기록된 소식이 없습니다.</li>';
}

function renderStandingsTable() {
  const is5 = ui.standingsMode === '5';
  const rows5 = view.standings?.divisionClubs || [];
  const rows8 = view.standings?.league8Clubs || [];
  const activeRows = is5 ? rows5 : rows8;
  const sorted = [...activeRows].sort((a, b) => (b.pts - a.pts) || (b.w - a.w));

  const playerIdx = [...rows5]
    .sort((a, b) => (b.pts - a.pts) || (b.w - a.w))
    .findIndex((r) => r.isPlayer);
  const playerRow = playerIdx >= 0 ? [...rows5].sort((a, b) => (b.pts - a.pts) || (b.w - a.w))[playerIdx] : null;
  const summaryPill = $('standings-summary-pill');
  if (summaryPill) {
    summaryPill.textContent = playerRow
      ? `${playerIdx + 1}위 · ${Number(playerRow.pts) || 0}pts`
      : '순위 확인';
  }

  const toggleBtn = $('btn-toggle-standings');
  const segWrap = $('standings-seg-wrap');
  const wrap = $('standings-table-wrap');
  const chev = $('standings-chevron');
  if (toggleBtn) toggleBtn.setAttribute('aria-expanded', String(ui.standingsExpanded));
  if (chev) chev.textContent = ui.standingsExpanded ? '▴' : '▾';
  if (segWrap) segWrap.classList.toggle('hidden', !ui.standingsExpanded);
  if (wrap) wrap.classList.toggle('hidden', !ui.standingsExpanded);

  if (!ui.standingsExpanded || !wrap) return;

  $('btn-standings-5').classList.toggle('active', is5);
  $('btn-standings-8').classList.toggle('active', !is5);

  wrap.innerHTML = `
    <table class="rank-table">
      <thead>
        <tr>
          <th>#</th>
          <th class="col-name">구단</th>
          <th>승</th>
          <th>무</th>
          <th>패</th>
          <th>승점</th>
        </tr>
      </thead>
      <tbody>
        ${sorted.map((r, i) => `
          <tr class="${r.isPlayer ? 'is-player' : ''}">
            <td>${i + 1}</td>
            <td class="col-name">${escHtml(r.name)}</td>
            <td>${Number(r.w) || 0}</td>
            <td>${Number(r.d) || 0}</td>
            <td>${Number(r.l) || 0}</td>
            <td><strong>${Number(r.pts) || 0}</strong></td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;
}

// ======================== 2. 선수단 탭 & 진형 배치 ========================
function getMaxLineupForMode(mode) {
  if (mode === 'league8') return 8;
  if (mode === 'academy3') return 3;
  return 5;
}

function getRecommendedPresetsForUnit(u) {
  const all = getTacticPresets();
  if (all.length === 0) return [];
  const recIds = getClassPresetIds(u.classId);
  if (recIds.length > 0) {
    const matched = recIds.map((id) => all.find((p) => p.id === id)).filter(Boolean);
    if (matched.length > 0) return matched;
  }
  return all.slice(0, 4);
}

function renderSquadTab() {
  const pendCount = view.pendingGrowth?.length || 0;
  const inboxBtn = $('btn-growth-inbox');
  if (pendCount > 0) {
    inboxBtn.classList.remove('hidden');
    $('growth-inbox-label').textContent = `성장 선택 ${pendCount}건 대기 중 — 탭하여 카드 고르기`;
  } else {
    inboxBtn.classList.add('hidden');
  }

  document.querySelectorAll('.lineup-mode-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.mode === ui.lineupMode);
  });

  const slots = view.lineups?.[ui.lineupMode] || [];
  const maxSlots = getMaxLineupForMode(ui.lineupMode);
  $('lineup-count-label').textContent = `${slots.length} / ${maxSlots}명`;
  $('lineup-hint').textContent = '드래그로 이동·교체 (보드 밖 드롭=해제) · 짧은 탭=전술/오프닝';

  const slotMap = new Map();
  for (const s of slots) slotMap.set(`${s.row}:${s.col}`, s);

  if (ui.quickSlot) {
    const qEntry = slotMap.get(`${ui.quickSlot.row}:${ui.quickSlot.col}`);
    if (!qEntry || qEntry.unitId !== ui.quickSlot.unitId) {
      ui.quickSlot = null;
    }
  }

  const cellsHtml = [];
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 5; col++) {
      const entry = slotMap.get(`${row}:${col}`);
      const unit = entry ? view.roster.find((u) => u.id === entry.unitId) : null;
      const isQuick = ui.quickSlot && ui.quickSlot.row === row && ui.quickSlot.col === col;
      const cls = ['form-slot'];
      if (unit) cls.push('occupied');
      if (isQuick) cls.push('quick-active');

      if (unit) {
        const clsName = getClassName(unit.classId, unit.finalClassId);
        const tacBadge = getUnitTacticBadge(unit);
        cellsHtml.push(`
          <button class="${cls.join(' ')}" data-row="${row}" data-col="${col}" data-unit-id="${unit.id}" type="button">
            <span class="form-slot-name">${unit.isBel ? '♛' : ''}${escHtml(unit.name)}</span>
            <span class="form-slot-cls">${escHtml(clsName)}</span>
            <span class="form-slot-open">${escHtml(tacBadge.icon)} ${escHtml(getOpeningLabel(entry.opening))}</span>
          </button>
        `);
      } else {
        cellsHtml.push(`
          <button class="${cls.join(' ')}" data-row="${row}" data-col="${col}" type="button">
            <span>+</span>
          </button>
        `);
      }
    }
  }
  $('formation-grid').innerHTML = cellsHtml.join('');

  // 짧은 탭으로 열린 선수 퀵 바 (대표 전술 · 오프닝 · 상세)
  const quickBar = $('squad-quick-bar');
  if (ui.quickSlot) {
    const curEntry = slotMap.get(`${ui.quickSlot.row}:${ui.quickSlot.col}`);
    const curUnit = curEntry ? view.roster.find((u) => u.id === curEntry.unitId) : null;
    if (curEntry && curUnit) {
      quickBar.classList.remove('hidden');
      $('quick-unit-name').textContent = `${curUnit.isBel ? '♛ ' : ''}${curUnit.name}`;
      $('quick-unit-cls').textContent = `Lv.${curUnit.level} ${getClassName(curUnit.classId, curUnit.finalClassId)}`;

      const recPresets = getRecommendedPresetsForUnit(curUnit);
      const customList = getCustomTactics();
      const quickOptions = [...recPresets, ...customList];
      $('quick-tactic-chips').innerHTML = quickOptions.length > 0
        ? quickOptions.map((p) => {
            const isAct = curUnit.tactics?.presetId === p.id;
            return `<button class="chip-btn ${isAct ? 'active' : ''}" data-quick-preset="${escHtml(p.id)}" type="button">${escHtml(p.icon || '⚙')} ${escHtml(p.name)}</button>`;
          }).join('')
        : '<span class="muted-xs">대표 전술 로딩 중</span>';

      $('opening-chips').innerHTML = OPENING_OPTIONS.map((op) => `
        <button class="chip-btn ${(curEntry.opening || 'default') === op.id ? 'active' : ''}" data-opening="${op.id}" type="button">${op.label}</button>
      `).join('');
    } else {
      quickBar.classList.add('hidden');
    }
  } else {
    quickBar.classList.add('hidden');
  }

  // 전체 로스터 카드
  const inLineupIds = new Set(slots.map((s) => s.unitId));
  $('roster-count').textContent = String(view.roster.length);
  $('roster-list').innerHTML = view.roster.map((u) => {
    const deployed = inLineupIds.has(u.id);
    const tacBadge = getUnitTacticBadge(u);
    const statusBadges = [];
    if (u.isBel) statusBadges.push('<span class="badge badge-gold">마왕</span>');
    if (deployed) statusBadges.push('<span class="badge badge-style">출전중</span>');
    if (u.injuryWeeks > 0) statusBadges.push(`<span class="badge badge-mod">부상 ${u.injuryWeeks}주</span>`);
    if (u.academyRestWeeks > 0) statusBadges.push('<span class="badge badge-mod">아카데미 휴식</span>');
    if (u.reclassWeeks > 0) statusBadges.push(`<span class="badge badge-mod">전직훈련 ${u.reclassWeeks}주</span>`);
    if (u.training) statusBadges.push('<span class="badge badge-div">훈련</span>');
    if (u.autoGrow) statusBadges.push('<span class="badge badge-div">자동육성</span>');

    const safeId = escHtml(u.id);
    return `
      <div class="unit-card">
        <div class="unit-card-top">
          <div class="unit-card-main" data-unit-tactics="${safeId}">
            <div class="unit-name-row">
              <span class="unit-name">${u.isBel ? '♛ ' : ''}${escHtml(u.name)}</span>
              <button class="badge badge-cls-btn" data-unit-tactics="${safeId}" type="button">Lv.${Number(u.level) || 1} ${escHtml(getClassName(u.classId, u.finalClassId))}</button>
              <button class="badge badge-tactic-btn ${tacBadge.isCustom ? 'is-custom' : ''}" data-unit-tactics="${safeId}" type="button">${escHtml(tacBadge.icon)} ${escHtml(tacBadge.name)}</button>
            </div>
            <div class="unit-name-row" style="margin-top:3px;">
              <span class="unit-sub">${escHtml(getRaceName(u.raceId))}</span>
              ${statusBadges.join('')}
            </div>
          </div>
          <div class="unit-card-actions">
            <button class="roster-drag-handle ${deployed ? 'is-deployed' : ''}" data-drag-unit="${safeId}" type="button" title="드래그해 진형 칸에 배치 (짧게 탭=자동 배치)">
              ⠿ ${deployed ? '이동' : '배치'}
            </button>
            <button class="btn-xs" data-unit-detail="${safeId}" type="button">상세</button>
          </div>
        </div>
        <div class="unit-stats-mini">
          <span>HP ${fmtNum(u.stats.hp)}</span>
          <span>PWR ${fmtNum(u.stats.pwr)}</span>
          <span>DEF ${fmtNum(u.stats.def)}</span>
          <span>SPD ${fmtNum(u.stats.spd)}</span>
          <span>폼 ${u.form}</span>
        </div>
      </div>
    `;
  }).join('');
}

function findAutoDeployCoords(unit, slots) {
  const occupied = new Set(slots.map((s) => `${s.row}:${s.col}`));
  const clsId = unit?.finalClassId || unit?.classId || '';
  const isBackline = ['archer', 'pyromancer', 'cryomancer', 'electromancer', 'cleric', 'shaman', 'summoner', 'archmage', 'saint'].includes(clsId);
  const rowOrder = isBackline ? [2, 1, 0] : [0, 1, 2];
  const colOrder = [2, 1, 3, 0, 4];
  for (const r of rowOrder) {
    for (const c of colOrder) {
      if (!occupied.has(`${r}:${c}`)) return { row: r, col: c };
    }
  }
  return null;
}

function quickDeployUnit(unitId) {
  const mode = ui.lineupMode;
  const maxSlots = getMaxLineupForMode(mode);
  const current = [...(view.lineups?.[mode] || [])];
  const unit = view.roster.find((u) => u.id === unitId);
  if (!unit) return;

  const existing = current.find((s) => s.unitId === unitId);
  if (existing) {
    ui.quickSlot = { unitId, row: existing.row, col: existing.col };
    renderSquadTab();
    $('main-content').scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  if (current.length >= maxSlots) {
    showToast(`최대 ${maxSlots}명까지 출전 가능합니다. [⠿ 배치]를 기존 칸 위로 드래그해 교체하세요.`, true);
    return;
  }

  const pos = findAutoDeployCoords(unit, current);
  if (!pos) return;
  const next = [...current, { unitId, row: pos.row, col: pos.col, opening: 'default' }];
  audio.play('upgrade', 0.65);
  ui.quickSlot = null;
  dispatch({ type: 'setLineup', mode, slots: next });
  showToast(`${unit.name} 출전 배치`);
}

function moveOrSwapSlot(srcRow, srcCol, dstRow, dstCol) {
  if (srcRow === dstRow && srcCol === dstCol) return;
  const mode = ui.lineupMode;
  const next = (view.lineups?.[mode] || []).map((s) => ({ ...s }));
  const srcItem = next.find((s) => s.row === srcRow && s.col === srcCol);
  if (!srcItem) return;
  const dstItem = next.find((s) => s.row === dstRow && s.col === dstCol);
  if (dstItem) {
    dstItem.row = srcRow;
    dstItem.col = srcCol;
  }
  srcItem.row = dstRow;
  srcItem.col = dstCol;
  audio.play('click', 0.7);
  ui.quickSlot = null;
  dispatch({ type: 'setLineup', mode, slots: next });
}

function removeUnitFromBoard(unitId) {
  const mode = ui.lineupMode;
  const current = view.lineups?.[mode] || [];
  if (!current.some((s) => s.unitId === unitId)) return;
  const next = current.filter((s) => s.unitId !== unitId);
  const u = view.roster.find((x) => x.id === unitId);
  audio.play('click', 0.65);
  ui.quickSlot = null;
  dispatch({ type: 'setLineup', mode, slots: next });
  showToast(`${u?.name || '선수'} 출전 해제`);
}

function placeRosterUnitOnCell(unitId, dstRow, dstCol) {
  const mode = ui.lineupMode;
  const maxSlots = getMaxLineupForMode(mode);
  const current = (view.lineups?.[mode] || []).map((s) => ({ ...s }));
  const unit = view.roster.find((u) => u.id === unitId);
  if (!unit) return;

  const srcItem = current.find((s) => s.unitId === unitId);
  const dstItem = current.find((s) => s.row === dstRow && s.col === dstCol);

  if (srcItem) {
    if (srcItem.row === dstRow && srcItem.col === dstCol) return;
    if (dstItem) {
      dstItem.row = srcItem.row;
      dstItem.col = srcItem.col;
    }
    srcItem.row = dstRow;
    srcItem.col = dstCol;
    audio.play('click', 0.7);
    ui.quickSlot = null;
    dispatch({ type: 'setLineup', mode, slots: current });
    return;
  }

  if (!dstItem && current.length >= maxSlots) {
    showToast(`최대 ${maxSlots}명까지 배치할 수 있습니다. 기존 선수 칸 위로 드롭해 교체하세요.`, true);
    return;
  }

  const next = current.filter((s) => !(s.row === dstRow && s.col === dstCol));
  next.push({ unitId, row: dstRow, col: dstCol, opening: 'default' });
  audio.play('upgrade', 0.7);
  ui.quickSlot = null;
  dispatch({ type: 'setLineup', mode, slots: next });
  if (dstItem) {
    const prevUnit = view.roster.find((x) => x.id === dstItem.unitId);
    showToast(`${prevUnit?.name || '기존 선수'} ↔ ${unit.name} 교체`);
  }
}

function updateQuickSlotOpening(openingId) {
  if (!ui.quickSlot) return;
  const mode = ui.lineupMode;
  const current = (view.lineups?.[mode] || []).map((s) => {
    if (s.row === ui.quickSlot.row && s.col === ui.quickSlot.col) {
      return { ...s, opening: openingId };
    }
    return { ...s };
  });
  dispatch({ type: 'setLineup', mode, slots: current });
}

function removeQuickSlotFromLineup() {
  if (!ui.quickSlot) return;
  removeUnitFromBoard(ui.quickSlot.unitId);
}

// ======================== 선수 상세 바텀시트 ========================
function openUnitSheet(unitId, initialSubTab = null) {
  if (ui.selectedUnitId !== unitId) {
    ui.customTacticDraft = null;
  }
  ui.selectedUnitId = unitId;
  if (initialSubTab) ui.unitSubTab = initialSubTab;
  ui.reclassTargetId = '';
  ui.reclassInheritId = '';
  $('modal-backdrop').classList.remove('hidden');
  $('sheet-unit').classList.remove('hidden');
  renderUnitSheet();
}

function closeAllOverlays() {
  $('modal-backdrop').classList.add('hidden');
  $('sheet-unit').classList.add('hidden');
  $('modal-growth').classList.add('hidden');
  $('modal-draft').classList.add('hidden');
  $('modal-market-action').classList.add('hidden');
  $('modal-battle-unit').classList.add('hidden');
  $('modal-season').classList.add('hidden');
  // 전투 결과 모달은 continue 버튼으로만 닫기 (오작동 방지)
}

function createCustomTacticDraft(u, baseTactic = null) {
  const t = baseTactic || u?.tactics || {};
  const conds = getMacroConds();
  const acts = getMacroActions();
  const baseRules = baseTactic
    ? (Array.isArray(baseTactic.rules)
        ? baseTactic.rules.slice(0, 3).map((r) => ({ cond: r.cond || conds[0]?.id || '', action: r.action || acts[0]?.id || '' }))
        : [])
    : (Array.isArray(t.rules) && t.rules.length > 0
        ? t.rules.slice(0, 3).map((r) => ({ cond: r.cond || conds[0]?.id || '', action: r.action || acts[0]?.id || '' }))
        : (conds[0] && acts[0] ? [{ cond: conds[0].id, action: acts[0].id }] : []));
  return {
    id: baseTactic?.id || '',
    name: baseTactic?.name || `${getClassName(u?.classId)} 맞춤 ${getCustomTactics().length + 1}`,
    icon: baseTactic?.icon || '⚔',
    behavior: t.behavior || null,
    aggression: Number.isFinite(t.aggression) ? t.aggression : 2,
    teamwork: Number.isFinite(t.teamwork) ? t.teamwork : 2,
    targetPriority: t.targetPriority || 'nearest',
    engageRange: t.engageRange || 'default',
    comboRole: t.comboRole || 'adaptive',
    protectBackline: Boolean(t.protectBackline),
    rules: baseRules,
  };
}

function renderCustomTacticEditorHtml() {
  const d = ui.customTacticDraft;
  if (!d) return '';
  const behaviors = getBehaviorOptions();
  const conds = getMacroConds();
  const acts = getMacroActions();

  return `
    <div id="custom-tactic-editor" class="custom-editor-box">
      <div class="card-head compact" style="margin-bottom:2px;">
        <strong style="font-size:12.5px; color:var(--accent-gold);">${d.id ? '맞춤 전술 수정' : '새 맞춤 전술 만들기'}</strong>
        <button id="btn-ct-cancel" class="btn-xs" type="button">취소</button>
      </div>

      <div class="tactic-group">
        <span class="tactic-label">전술 이름 &amp; 아이콘</span>
        <input id="ct-name-input" class="text-input" type="text" maxlength="20" value="${escHtml(d.name)}" placeholder="예: 보스 점사 돌격" />
        <div class="chip-row">
          ${CUSTOM_ICON_CHOICES.map((ic) => `
            <button class="chip-btn ${d.icon === ic ? 'active' : ''}" data-ct-icon="${escHtml(ic)}" type="button">${ic}</button>
          `).join('')}
        </div>
      </div>

      <div class="tactic-group">
        <span class="tactic-label">기본 행동 (Behavior)</span>
        <div class="chip-row">
          ${behaviors.map((b) => `
            <button class="chip-btn ${(d.behavior || '') === b.id ? 'active' : ''}" data-ct-behavior="${escHtml(b.id)}" type="button">${escHtml(b.label)}</button>
          `).join('')}
        </div>
      </div>

      <div class="tactic-group">
        <div class="card-head compact" style="margin:0;">
          <span class="tactic-label">조건 → 행동 매크로 (${d.rules.length}/3줄)</span>
          ${d.rules.length < 3 && conds.length > 0 && acts.length > 0
            ? '<button id="btn-ct-add-rule" class="btn-xs btn-accent-outline" type="button">+ 규칙 추가</button>'
            : ''}
        </div>
        ${conds.length === 0 || acts.length === 0
          ? '<div class="muted-xs">매크로 조건/행동 카탈로그 로딩 대기 중</div>'
          : d.rules.length === 0
            ? '<div class="muted-xs">규칙 없음 — [+ 규칙 추가]로 조건부 행동을 설정하세요</div>'
            : d.rules.map((rule, idx) => `
              <div class="macro-rule-row">
                <select class="macro-select" data-ct-cond="${idx}">
                  ${conds.map((c) => `<option value="${escHtml(c.id)}" ${rule.cond === c.id ? 'selected' : ''}>${escHtml(c.label)}</option>`).join('')}
                </select>
                <span class="macro-arrow">→</span>
                <select class="macro-select" data-ct-action="${idx}">
                  ${acts.map((a) => `<option value="${escHtml(a.id)}" ${rule.action === a.id ? 'selected' : ''}>${escHtml(a.label)}</option>`).join('')}
                </select>
                <button class="icon-btn-sm btn-danger-outline" data-ct-del-rule="${idx}" type="button" aria-label="규칙 삭제">✕</button>
              </div>
            `).join('')
        }
      </div>

      <div class="tactic-group">
        <span class="tactic-label">세부 성향</span>
        <div class="editor-mini-grid">
          <div>
            <div class="muted-xs">공격성 (0~4)</div>
            <div class="seg-5">
              ${[0, 1, 2, 3, 4].map((v) => `<button class="opt-btn ${d.aggression === v ? 'active' : ''}" data-ct-param="aggression" data-val="${v}" type="button">${v}</button>`).join('')}
            </div>
          </div>
          <div>
            <div class="muted-xs">팀워크 (0~4)</div>
            <div class="seg-5">
              ${[0, 1, 2, 3, 4].map((v) => `<button class="opt-btn ${d.teamwork === v ? 'active' : ''}" data-ct-param="teamwork" data-val="${v}" type="button">${v}</button>`).join('')}
            </div>
          </div>
        </div>
        <div class="seg-4" style="margin-top:4px;">
          ${TARGET_PRIORITY_OPTS.map((o) => `<button class="opt-btn ${d.targetPriority === o.id ? 'active' : ''}" data-ct-param="targetPriority" data-val="${o.id}" type="button">${o.label}</button>`).join('')}
        </div>
        <div class="seg-3" style="margin-top:4px;">
          ${ENGAGE_RANGE_OPTS.map((o) => `<button class="opt-btn ${d.engageRange === o.id ? 'active' : ''}" data-ct-param="engageRange" data-val="${o.id}" type="button">${o.label}</button>`).join('')}
        </div>
        <div class="seg-3" style="margin-top:4px;">
          ${COMBO_ROLE_OPTS.map((o) => `<button class="opt-btn ${d.comboRole === o.id ? 'active' : ''}" data-ct-param="comboRole" data-val="${o.id}" type="button">${o.label}</button>`).join('')}
        </div>
        <div class="toggle-row" style="margin-top:4px;">
          <span class="tactic-label">후방 보호 (Protect Backline)</span>
          <button class="switch-btn" id="btn-ct-protect" aria-pressed="${Boolean(d.protectBackline)}" type="button">${d.protectBackline ? 'ON' : 'OFF'}</button>
        </div>
      </div>

      <button id="btn-ct-save" class="btn btn-primary full-width" type="button">저장하고 바로 적용</button>
    </div>
  `;
}

function renderUnitTacticsBodyHtml(u) {
  const t = u.tactics || {};
  const badge = getUnitTacticBadge(u);
  const allPresets = getTacticPresets();
  const recIds = new Set(getClassPresetIds(u.classId));
  const recPresets = getRecommendedPresetsForUnit(u);
  const otherPresets = allPresets.filter((p) => !recIds.has(p.id));
  const customList = getCustomTactics();
  const condMap = new Map(getMacroConds().map((c) => [c.id, c.label]));
  const actMap = new Map(getMacroActions().map((a) => [a.id, a.label]));
  const curRules = Array.isArray(t.rules) ? t.rules : [];

  return `
    <div class="active-tactic-banner">
      <div class="active-tactic-head">
        <strong>${escHtml(badge.icon)} 현재 전술: ${escHtml(badge.name)}</strong>
        <span class="badge badge-style">${escHtml(getBehaviorLabel(t.behavior || badge.behavior))}</span>
      </div>
      <div class="muted-xs">${escHtml(badge.summary || '원탭으로 직업 대표 전술 또는 맞춤 전술을 적용하세요.')}</div>
      ${curRules.length > 0 ? `
        <div class="active-rules-chips">
          ${curRules.map((r) => `<span class="rule-pill">${escHtml(condMap.get(r.cond) || r.cond)} → ${escHtml(actMap.get(r.action) || r.action)}</span>`).join('')}
        </div>
      ` : ''}
    </div>

    <div class="tactic-group">
      <span class="tactic-label">${escHtml(getClassName(u.classId, u.finalClassId))} 추천 대표 전술 (원탭 적용)</span>
      ${recPresets.length > 0 ? `
        <div class="tactic-preset-grid">
          ${recPresets.map((p) => `
            <button class="tactic-preset-card ${t.presetId === p.id ? 'active' : ''}" data-apply-preset="${escHtml(p.id)}" type="button">
              <div class="tp-head">
                <span class="tp-icon">${escHtml(p.icon || '⚔')}</span>
                <span class="tp-name">${escHtml(p.name)}</span>
              </div>
              <div class="tp-desc">${escHtml(p.summary || '')}</div>
            </button>
          `).join('')}
        </div>
      ` : '<div class="muted-xs">대표 전술 목록이 아직 로드되지 않았습니다.</div>'}

      ${otherPresets.length > 0 ? `
        <button id="btn-toggle-all-presets" class="btn-xs full-width" type="button">
          ${ui.showAllPresets ? '다른 계열 전술 접기 ▴' : `다른 계열 전술 더 보기 (${otherPresets.length}종) ▾`}
        </button>
        ${ui.showAllPresets ? `
          <div class="tactic-preset-grid">
            ${otherPresets.map((p) => `
              <button class="tactic-preset-card ${t.presetId === p.id ? 'active' : ''}" data-apply-preset="${escHtml(p.id)}" type="button">
                <div class="tp-head">
                  <span class="tp-icon">${escHtml(p.icon || '⚔')}</span>
                  <span class="tp-name">${escHtml(p.name)}</span>
                </div>
                <div class="tp-desc">${escHtml(p.summary || '')}</div>
              </button>
            `).join('')}
          </div>
        ` : ''}
      ` : ''}
    </div>

    <div class="tactic-group">
      <div class="card-head compact" style="margin:0;">
        <span class="tactic-label">내 맞춤 전술 (${customList.length}개 · 원탭 적용)</span>
        <button id="btn-new-custom-tactic" class="btn-xs btn-gold-outline" type="button">+ 새 맞춤 전술 만들기</button>
      </div>
      ${customList.length > 0 ? `
        <div class="custom-tactic-list">
          ${customList.map((ct) => `
            <div class="custom-tactic-item ${t.presetId === ct.id ? 'active' : ''}">
              <button class="ct-apply-btn" data-apply-preset="${escHtml(ct.id)}" type="button">
                <span class="ct-title">${escHtml(ct.icon || '★')} ${escHtml(ct.name)}</span>
                <span class="ct-sub">${escHtml(getBehaviorLabel(ct.behavior))} · 매크로 ${(ct.rules || []).length}줄</span>
              </button>
              <div class="ct-ops">
                <button class="icon-btn-sm" data-edit-custom="${escHtml(ct.id)}" type="button" aria-label="수정">✎</button>
                <button class="icon-btn-sm btn-danger-outline" data-del-custom="${escHtml(ct.id)}" type="button" aria-label="삭제">✕</button>
              </div>
            </div>
          `).join('')}
        </div>
      ` : '<div class="muted-xs">저장된 맞춤 전술이 없습니다. 나만의 매크로 전술을 만들어 저장해 보세요.</div>'}
      ${renderCustomTacticEditorHtml()}
    </div>

    <div class="tactic-group">
      <button id="btn-toggle-adv-tactics" class="btn-xs full-width" type="button">
        ${ui.showTacticAdvanced ? '상세 슬라이더 · 스킬 타이밍 접기 ▴' : '상세 슬라이더 · 스킬 타이밍 직접 조정 ▾'}
      </button>
      ${ui.showTacticAdvanced ? `
        <div class="adv-tactic-box">
          <div class="tactic-group">
            <span class="tactic-label">공격성 (0 신중 ~ 4 광폭)</span>
            <div class="seg-5">
              ${[0, 1, 2, 3, 4].map((v) => `<button class="opt-btn ${t.aggression === v ? 'active' : ''}" data-tac="aggression" data-val="${v}" type="button">${v}</button>`).join('')}
            </div>
          </div>
          <div class="tactic-group">
            <span class="tactic-label">팀워크 (0 단독 ~ 4 협력)</span>
            <div class="seg-5">
              ${[0, 1, 2, 3, 4].map((v) => `<button class="opt-btn ${t.teamwork === v ? 'active' : ''}" data-tac="teamwork" data-val="${v}" type="button">${v}</button>`).join('')}
            </div>
          </div>
          <div class="tactic-group">
            <span class="tactic-label">타겟 우선순위</span>
            <div class="seg-4">
              ${TARGET_PRIORITY_OPTS.map((o) => `<button class="opt-btn ${t.targetPriority === o.id ? 'active' : ''}" data-tac="targetPriority" data-val="${o.id}" type="button">${o.label}</button>`).join('')}
            </div>
          </div>
          <div class="tactic-group">
            <span class="tactic-label">교전 거리</span>
            <div class="seg-3">
              ${ENGAGE_RANGE_OPTS.map((o) => `<button class="opt-btn ${t.engageRange === o.id ? 'active' : ''}" data-tac="engageRange" data-val="${o.id}" type="button">${o.label}</button>`).join('')}
            </div>
          </div>
          <div class="tactic-group">
            <span class="tactic-label">콤보 역할</span>
            <div class="seg-3">
              ${COMBO_ROLE_OPTS.map((o) => `<button class="opt-btn ${t.comboRole === o.id ? 'active' : ''}" data-tac="comboRole" data-val="${o.id}" type="button">${o.label}</button>`).join('')}
            </div>
          </div>
          <div class="toggle-row">
            <span class="tactic-label">후방 보호 (Protect Backline)</span>
            <button class="switch-btn" data-tac-toggle="protectBackline" aria-pressed="${Boolean(t.protectBackline)}" type="button">
              ${t.protectBackline ? 'ON' : 'OFF'}
            </button>
          </div>
          <div class="tactic-group">
            <span class="tactic-label">스킬별 사용 타이밍</span>
            ${(u.skills || []).map((sk) => {
              const meta = getSkillMeta(sk.skillId);
              const curTiming = t.skillTimings?.[sk.skillId] || 'default';
              return `
                <div class="skill-row-box">
                  <strong style="font-size:12px;">${escHtml(meta.name)}</strong>
                  <div class="seg-4">
                    ${SKILL_TIMING_OPTS.map((st) => `
                      <button class="opt-btn ${curTiming === st.id ? 'active' : ''}" data-sk-time="${sk.skillId}" data-val="${st.id}" type="button">${st.label}</button>
                    `).join('')}
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      ` : ''}
    </div>
  `;
}

function renderUnitSheet() {
  const u = view.roster.find((x) => x.id === ui.selectedUnitId);
  if (!u) {
    closeAllOverlays();
    return;
  }

  document.querySelectorAll('.unit-sub-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.usub === ui.unitSubTab);
  });

  $('sheet-unit-header').innerHTML = `
    <div class="card-head compact">
      <div>
        <div class="unit-name-row">
          <h2 class="modal-title">${u.isBel ? '♛ ' : ''}${escHtml(u.name)}</h2>
          <span class="badge badge-div">Lv.${Number(u.level) || 1}</span>
        </div>
        <div class="unit-sub">
          ${escHtml(getRaceName(u.raceId))} · ${escHtml(getClassName(u.classId, u.finalClassId))}
          · XP ${u.xp}/${u.xpNext} · 폼 ${u.form}
        </div>
      </div>
      <button id="btn-close-unit-sheet" class="icon-btn" type="button">✕</button>
    </div>
    <div class="mkt-actions">
      <button class="btn-xs btn-accent-outline" data-uact="tome" type="button" ${view.club.tomes <= 0 ? 'disabled' : ''}>육성서 (${view.club.tomes})</button>
      <button class="btn-xs" data-uact="train" type="button">${u.training ? '훈련 해제' : '훈련 배정'}</button>
      <button class="btn-xs" data-uact="heal" type="button" ${u.injuryWeeks <= 0 && u.form >= 90 ? 'disabled' : ''}>치료/회복</button>
      <button class="btn-xs ${u.autoGrow ? 'btn-gold-outline' : ''}" data-uact="autogrow" type="button">자동육성 ${u.autoGrow ? 'ON' : 'OFF'}</button>
      ${u.isBel ? '' : '<button class="btn-xs btn-danger-outline" data-uact="sell" type="button">매각/방출</button>'}
    </div>
  `;

  const body = $('sheet-unit-body');
  if (ui.unitSubTab === 'stats') {
    const p = getPersonalityMeta(u.personalityId);
    body.innerHTML = `
      <div class="detail-grid-4">
        ${['hp', 'pwr', 'def', 'spd'].map((k) => `
          <div class="stat-box">
            <div>
              <div class="muted-xs">${STAT_KO[k]}</div>
              <strong>${fmtNum(u.stats[k])}</strong>
            </div>
            <span class="pot-badge pot-${u.potentials?.[k] || 'C'}">포텐 ${u.potentials?.[k] || 'C'}</span>
          </div>
        `).join('')}
      </div>
      <div class="stat-box">
        <span>자원 MP / SP</span>
        <strong>MP ${fmtNum(u.stats.mp)}(+${u.stats.mpRegen}/s) · SP ${fmtNum(u.stats.sp)}(+${u.stats.spRegen}/s)</strong>
      </div>
      <div class="stat-box">
        <div>
          <strong>성격: ${escHtml(p.name)}</strong>
          <div class="muted-xs">${escHtml(p.desc || '전투 성향 및 기본 전술 반영')}</div>
        </div>
      </div>
      <div>
        <div class="tactic-label" style="margin-bottom:5px;">보유 스킬</div>
        ${(u.skills || []).map((sk) => {
          const meta = getSkillMeta(sk.skillId);
          return `
            <div class="skill-row-box" style="margin-bottom:5px;">
              <div class="card-head compact" style="margin:0;">
                <strong>${escHtml(meta.name)} <span class="badge badge-style">Lv.${sk.level}${sk.spec ? ` · 전문화 ${sk.spec}` : ''}</span></strong>
                <span class="muted-xs">${(meta.resource || 'mp').toUpperCase()}</span>
              </div>
              <div class="muted-xs">${escHtml(meta.desc || '')}</div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  } else if (ui.unitSubTab === 'tactics') {
    body.innerHTML = renderUnitTacticsBodyHtml(u);
  } else if (ui.unitSubTab === 'adv') {
    const bag = view.club.relicBag || [];
    const neutralChoices = CAT.classes.list.filter((c) => c.id !== u.classId);
    if (!ui.reclassTargetId && neutralChoices[0]) ui.reclassTargetId = neutralChoices[0].id;
    if (!ui.reclassInheritId && u.skills?.[0]) ui.reclassInheritId = u.skills[0].skillId;

    const targetMeta = CAT.classes.map[ui.reclassTargetId];
    const targetRes = targetMeta?.resource || targetMeta?.primaryResource || 'sp';

    body.innerHTML = `
      <div class="tactic-group">
        <span class="tactic-label">유물 슬롯 (2칸)</span>
        ${[0, 1].map((slotIdx) => {
          const equippedUid = u.relics?.[slotIdx] || null;
          const eqItem = bag.find((b) => b.uid === equippedUid);
          const eqMeta = eqItem ? getRelicMeta(eqItem.relicId) : null;
          return `
            <div class="skill-row-box">
              <div class="card-head compact" style="margin:0;">
                <strong>슬롯 ${slotIdx + 1}: ${eqMeta ? escHtml(eqMeta.name) : '비어 있음'}</strong>
                ${equippedUid ? `<button class="btn-xs btn-danger-outline" data-unequip-slot="${slotIdx}" type="button">해제</button>` : ''}
              </div>
              ${eqMeta ? `<div class="muted-xs">${escHtml(eqMeta.desc || '')}</div>` : ''}
              <div class="chip-row">
                ${bag.map((b) => {
                  const rm = getRelicMeta(b.relicId);
                  return `<button class="chip-btn ${b.uid === equippedUid ? 'active' : ''}" data-equip-slot="${slotIdx}" data-relic-uid="${b.uid}" type="button">${escHtml(rm.name)}</button>`;
                }).join('') || '<span class="muted-xs">보유 유물 없음 (시장에서 구매)</span>'}
              </div>
            </div>
          `;
        }).join('')}
      </div>

      <div class="skill-row-box">
        <strong style="font-size:12.5px; color:var(--accent-gold);">원석 개조 전직 (${u.isBel ? '벨 자유 전직 무료' : '800G + 1주 훈련'})</strong>
        <div class="muted-xs">목표 중립 직업과 계승 스킬 1개를 고르면 새 직업 주 자원(${targetRes.toUpperCase()})으로 자동 환산 계승됩니다.</div>
        <div class="tactic-label">1) 목표 직업 선택</div>
        <div class="chip-row">
          ${neutralChoices.map((c) => `
            <button class="chip-btn ${ui.reclassTargetId === c.id ? 'active' : ''}" data-reclass-target="${c.id}" type="button">${escHtml(c.name || CLASS_KO[c.id] || c.id)}</button>
          `).join('')}
        </div>
        <div class="tactic-label">2) 계승 스킬 1개 선택</div>
        <div class="chip-row">
          ${(u.skills || []).map((sk) => {
            const sm = getSkillMeta(sk.skillId);
            return `<button class="chip-btn ${ui.reclassInheritId === sk.skillId ? 'active' : ''}" data-reclass-inherit="${sk.skillId}" type="button">${escHtml(sm.name)} (${(sm.resource || 'mp').toUpperCase()}→${targetRes.toUpperCase()})</button>`;
          }).join('')}
        </div>
        <button id="btn-confirm-reclass" class="btn btn-primary" style="margin-top:4px;" type="button">
          ${u.isBel ? '벨 자유 전직 실행 (무료)' : '원석 개조 전직 실행 (800G · 1주)'}
        </button>
      </div>

      <div class="skill-row-box">
        <strong style="font-size:12.5px; color:var(--accent-violet);">최종 전직 (신화 티어)</strong>
        <div class="chip-row">
          ${CAT.finalClasses.list.map((fc) => `
            <button class="btn-xs ${u.finalClassId === fc.id ? 'btn-gold-outline' : 'btn-accent-outline'}" data-promote-final="${fc.id}" type="button">
              ${escHtml(fc.name || CLASS_KO[fc.id] || fc.id)}
            </button>
          `).join('')}
        </div>
      </div>
    `;
  } else {
    const cr = u.career || {};
    body.innerHTML = `
      <div class="detail-grid-4">
        <div class="stat-box"><span>출전 경기</span><strong>${fmtNum(cr.matches)}</strong></div>
        <div class="stat-box"><span>승리</span><strong>${fmtNum(cr.wins)}</strong></div>
        <div class="stat-box"><span>처치</span><strong>${fmtNum(cr.kills)}</strong></div>
        <div class="stat-box"><span>MVP</span><strong>${fmtNum(cr.mvps)}</strong></div>
        <div class="stat-box"><span>누적 피해</span><strong>${fmtNum(cr.damage)}</strong></div>
        <div class="stat-box"><span>누적 치유</span><strong>${fmtNum(cr.healing)}</strong></div>
        <div class="stat-box"><span>시장 가치</span><strong>${fmtNum(u.marketValue)}G</strong></div>
        <div class="stat-box"><span>주급</span><strong>${fmtNum(u.wage)}G</strong></div>
      </div>
    `;
  }
}

// ======================== 성장 선택 일괄 대기함 ========================
function openGrowthModal() {
  $('modal-backdrop').classList.remove('hidden');
  $('modal-growth').classList.remove('hidden');
  renderGrowthModal();
}

function renderGrowthModal() {
  const list = view.pendingGrowth || [];
  $('growth-modal-title').textContent = `성장 선택 (${list.length}건)`;
  const stage = $('growth-cards-stage');
  const foot = $('growth-modal-foot');

  if (list.length === 0) {
    $('growth-unit-sub').textContent = '대기 중인 성장 선택이 모두 완료되었습니다.';
    stage.className = 'growth-cards-stage cols-1';
    stage.innerHTML = '<div class="stat-box"><span>모두 처리 완료!</span><strong>좋습니다</strong></div>';
    foot.classList.add('hidden');
    return;
  }

  foot.classList.remove('hidden');
  const item = list[0];
  $('growth-unit-sub').textContent = `${item.unitName} · ${item.kind === 'statRoll' ? '능력치 포텐 굴림 (4택1)' : item.kind === 'skillCard' ? '신스킬 카드 (3택1)' : 'Lv.20 전문화 (2택1)'}`;

  $('btn-growth-reroll').disabled = item.kind === 'specCard' || Boolean(item.rerolled);
  $('btn-growth-reroll').textContent = item.rerolled ? '리롤 완료' : '리롤';

  if (item.kind === 'statRoll') {
    stage.className = 'growth-cards-stage';
    stage.innerHTML = (item.cards || []).map((c, idx) => {
      const tierCls = c.tier === 'S+' ? 'tier-Sp' : `tier-${c.tier || 'C'}`;
      return `
        <button class="g-card ${tierCls}" style="animation-delay:${idx * 0.05}s" data-g-stat="${c.stat}" data-g-id="${item.id}" type="button">
          <span class="g-card-tier">등급 ${escHtml(c.tier)} · 굴림 ${c.roll ?? '-'}</span>
          <span class="g-card-title">${STAT_KO[c.stat] || c.stat} +${c.delta}</span>
          <span class="g-card-desc">영구 기본 스탯 상승</span>
        </button>
      `;
    }).join('');
  } else if (item.kind === 'skillCard') {
    stage.className = 'growth-cards-stage cols-1';
    stage.innerHTML = (item.cards || []).map((c, idx) => `
      <button class="g-card tier-${c.rarity || 'T1'}" style="animation-delay:${idx * 0.05}s" data-g-skill="${c.skillId}" data-g-id="${item.id}" type="button">
        <div class="card-head compact" style="margin:0;">
          <span class="g-card-tier">${escHtml(c.rarity || 'T1')} · ${escHtml(c.tag || '스킬')}</span>
          <span class="muted-xs">${(c.resource || 'mp').toUpperCase()} ${c.cost || 0}</span>
        </div>
        <span class="g-card-title">${escHtml(c.name)}</span>
        <span class="g-card-desc">${escHtml(c.desc || '')}</span>
      </button>
    `).join('');
  } else {
    stage.className = 'growth-cards-stage cols-1';
    stage.innerHTML = (item.branches || []).map((b, idx) => `
      <button class="g-card tier-A" style="animation-delay:${idx * 0.06}s" data-g-spec="${b.branch}" data-g-sk="${item.skillId}" data-g-id="${item.id}" type="button">
        <span class="g-card-tier">전문화 ${escHtml(b.branch)} · ${escHtml(item.skillName || '')}</span>
        <span class="g-card-title">${escHtml(b.name)}</span>
        <span class="g-card-desc" style="color:var(--accent-emerald);">+ ${escHtml(b.pro)}</span>
        <span class="g-card-desc" style="color:var(--accent-crimson);">- ${escHtml(b.con)}</span>
      </button>
    `).join('');
  }
}

// ======================== 3. 시장 탭 ========================
function renderMarketTab() {
  document.querySelectorAll('#tab-market .subtab-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.market === ui.marketSub);
  });
  $('market-players-pane').classList.toggle('hidden', ui.marketSub !== 'players');
  $('market-relics-pane').classList.toggle('hidden', ui.marketSub !== 'relics');
  $('market-staff-pane').classList.toggle('hidden', ui.marketSub !== 'staff');

  const m = view.market || { candidates: [], relics: [], staff: [] };

  if (ui.marketSub === 'players') {
    $('btn-filter-watch').classList.toggle('active', ui.watchOnly);
    const list = ui.watchOnly ? m.candidates.filter((c) => c.watched) : m.candidates;
    $('market-candidates-list').innerHTML = list.length === 0
      ? '<div class="card"><p class="muted-xs">표시할 매물이 없습니다.</p></div>'
      : list.map((c) => {
          const potHtml = c.scouted && c.potentials
            ? `<div class="pot-row">
                ${['hp', 'pwr', 'def', 'spd'].map((k) => `<span class="pot-badge pot-${c.potentials[k]}">${STAT_KO[k]} ${c.potentials[k]}</span>`).join('')}
                <span class="badge badge-mod">부상위험: ${c.injuryRisk === 'high' ? '높음' : c.injuryRisk === 'mid' ? '보통' : '낮음'}</span>
              </div>`
            : `<div class="muted-xs">숨은 포텐(D~S) 미공개 · 스카우트 감정 시 즉시 공개</div>`;
          return `
            <div class="mkt-card">
              <div class="card-head compact" style="margin:0;">
                <div>
                  <div class="unit-name-row">
                    <strong>${escHtml(c.name)}</strong>
                    ${c.isChampion ? '<span class="badge badge-gold">챔피언</span>' : ''}
                    ${c.sellerClubName ? `<span class="badge badge-style">${escHtml(c.sellerClubName)}</span>` : ''}
                  </div>
                  <div class="unit-sub">Lv.${c.level} · ${escHtml(getRaceName(c.raceId))} ${escHtml(getClassName(c.classId))} · ${escHtml(getPersonalityMeta(c.personalityId).name)}</div>
                </div>
                <strong style="color:var(--accent-gold);">${fmtNum(c.price)}G</strong>
              </div>
              <div class="unit-stats-mini">
                <span>HP ${fmtNum(c.stats?.hp)}</span>
                <span>PWR ${fmtNum(c.stats?.pwr)}</span>
                <span>DEF ${fmtNum(c.stats?.def)}</span>
                <span>SPD ${fmtNum(c.stats?.spd)}</span>
              </div>
              ${potHtml}
              <div class="mkt-actions">
                ${!c.scouted ? `<button class="btn-xs btn-gold-outline" data-m-scout="${c.id}" type="button">감정 (${c.scoutCost || 250}G)</button>` : ''}
                <button class="btn-xs btn-accent-outline" data-m-buy="${c.id}" type="button">영입</button>
                <button class="btn-xs ${c.watched ? 'btn-gold-outline' : ''}" data-m-watch="${c.id}" type="button">${c.watched ? '★ 관심중' : '☆ 관심'}</button>
                <button class="btn-xs" data-m-trade="${c.id}" type="button">맞교환</button>
                <button class="btn-xs" data-m-loan="${c.id}" type="button">임대 (${fmtNum(c.loanFee || 300)}G)</button>
              </div>
            </div>
          `;
        }).join('');
  } else if (ui.marketSub === 'relics') {
    $('market-relic-bag-count').textContent = String(view.club.relicBag?.length || 0);
    $('market-relics-list').innerHTML = (m.relics || []).map((r) => `
      <div class="mkt-card">
        <div class="card-head compact" style="margin:0;">
          <div>
            <strong>${escHtml(r.name)}</strong>
            <span class="badge badge-div">${escHtml(r.rarity || '일반')}</span>
          </div>
          <button class="btn-xs btn-gold-outline" data-m-relic="${r.relicId || r.id}" type="button">구매 ${fmtNum(r.price)}G</button>
        </div>
        <div class="muted-xs">${escHtml(r.desc || '')}</div>
      </div>
    `).join('');
  } else {
    $('market-staff-list').innerHTML = (m.staff || []).map((st) => `
      <div class="mkt-card">
        <div class="card-head compact" style="margin:0;">
          <div>
            <strong>${escHtml(st.name)}</strong>
            <span class="badge badge-style">${escHtml(st.type)} +${st.bonusPct}%</span>
          </div>
          <button class="btn-xs btn-accent-outline" data-m-staff="${st.id}" type="button">고용 ${fmtNum(st.price)}G</button>
        </div>
        <div class="muted-xs">${escHtml(st.desc || '')}</div>
      </div>
    `).join('');
  }
}

function openMarketScoutReveal(candidate) {
  if (!candidate) return;
  $('modal-backdrop').classList.remove('hidden');
  $('modal-market-action').classList.remove('hidden');
  $('mkt-modal-title').textContent = `스카우트 감정 결과 — ${candidate.name}`;
  const p = candidate.potentials || {};
  $('mkt-modal-body').innerHTML = `
    <div class="highlight-box">라카즈엘 정밀 감정 완료! 숨겨진 성장 포텐셜이 공개되었습니다.</div>
    <div class="growth-cards-stage">
      ${['hp', 'pwr', 'def', 'spd'].map((k) => {
        const tier = p[k] || 'C';
        return `
          <div class="g-card tier-${tier}">
            <span class="g-card-tier">${STAT_KO[k]} 포텐셜</span>
            <span class="g-card-title">${tier} 등급</span>
          </div>
        `;
      }).join('')}
    </div>
    <div class="stat-box">
      <span>부상 위험도</span>
      <strong>${candidate.injuryRisk === 'high' ? '높음' : candidate.injuryRisk === 'mid' ? '보통' : '낮음'}</strong>
    </div>
    <button id="btn-mkt-reveal-ok" class="btn btn-primary full-width" type="button">확인</button>
  `;
}

function openTradeModal(candidateId) {
  const cand = view.market.candidates.find((c) => c.id === candidateId);
  if (!cand) return;
  const tradable = view.roster.filter((u) => !u.isBel);
  $('modal-backdrop').classList.remove('hidden');
  $('modal-market-action').classList.remove('hidden');
  $('mkt-modal-title').textContent = `맞교환 제안 — ${cand.name}`;
  if (tradable.length === 0) {
    $('mkt-modal-body').innerHTML = '<p class="muted-xs">교환할 수 있는 동료 선수가 없습니다 (마왕 벨 제외).</p>';
    return;
  }
  $('mkt-modal-body').innerHTML = `
    <div class="muted-xs">보낼 내 선수를 선택하면 차액 골드와 함께 즉시 맞교환합니다.</div>
    <div class="draft-pool-grid">
      ${tradable.map((u) => {
        const delta = Math.max(0, (cand.price || 500) - (u.marketValue || 400));
        return `
          <button class="mkt-card" style="text-align:left; cursor:pointer;" data-trade-give="${escHtml(u.id)}" data-trade-take="${escHtml(cand.id)}" data-trade-delta="${delta}" type="button">
            <div class="card-head compact" style="margin:0;">
              <strong>${escHtml(u.name)} (Lv.${Number(u.level) || 1} ${escHtml(getClassName(u.classId))})</strong>
              <strong style="color:var(--accent-gold);">추가금 ${fmtNum(delta)}G</strong>
            </div>
            <div class="muted-xs">추정 가치 ${fmtNum(u.marketValue)}G ↔ 상대 ${fmtNum(cand.price)}G</div>
          </button>
        `;
      }).join('')}
    </div>
  `;
}

function openLoanModal(candidateId) {
  const cand = view.market.candidates.find((c) => c.id === candidateId);
  if (!cand) return;
  const unitFee = cand.loanFee || 90;
  $('modal-backdrop').classList.remove('hidden');
  $('modal-market-action').classList.remove('hidden');
  $('mkt-modal-title').textContent = `단기 임대 — ${cand.name}`;
  $('mkt-modal-body').innerHTML = `
    <div class="muted-xs">임대 기간(1~8주) 동안 로스터에 합류해 출전하며, 주당 ${fmtNum(unitFee)}G가 선불 청구됩니다.</div>
    <div class="modal-foot split">
      <button class="btn btn-primary" data-loan-take="${cand.id}" data-loan-weeks="2" type="button">2주 (${fmtNum(unitFee * 2)}G)</button>
      <button class="btn btn-ghost" data-loan-take="${cand.id}" data-loan-weeks="4" type="button">4주 (${fmtNum(unitFee * 4)}G)</button>
      <button class="btn btn-ghost" data-loan-take="${cand.id}" data-loan-weeks="8" type="button">8주 (${fmtNum(unitFee * 8)}G)</button>
    </div>
  `;
}



// ======================== 4. 구단 탭 ========================
function renderClubTab() {
  const c = view.club;
  const sm = c.storyMilestone || { stage: 1, title: '4부 지하 투기장', goal: '리그 상위권 도약', cleared: false };
  $('story-stage-badge').textContent = `Stage ${sm.stage}${sm.cleared ? ' 완료' : ''}`;
  $('story-title').textContent = sm.title;
  $('story-goal').textContent = sm.goal;

  document.querySelectorAll('.lad-step').forEach((el) => {
    const d = Number(el.dataset.div);
    el.classList.toggle('active', d === c.division);
    el.classList.toggle('done', d > c.division);
  });

  const facKeys = ['hq', 'training', 'infirmary', 'academy', 'scout', 'vault'];
  const facCosts = [0, 2000, 10000, 20000, 35000];
  $('facilities-grid').innerHTML = facKeys.map((fk) => {
    const lv = c.facilities?.[fk] || 1;
    const meta = CAT.facilities.map[fk] || FACILITY_KO[fk] || { name: fk, desc: '' };
    const nextCost = meta.costs?.[lv - 1] ?? facCosts[lv] ?? 20000;
    const maxed = lv >= (meta.maxLevel || 4);
    return `
      <div class="fac-card">
        <div>
          <div class="card-head compact" style="margin:0;">
            <span class="fac-title">${escHtml(meta.name)}</span>
            <span class="badge badge-div">Lv.${lv}/4</span>
          </div>
          <div class="fac-desc">${escHtml(meta.desc || FACILITY_KO[fk]?.desc || '')}</div>
        </div>
        <button class="btn-xs btn-gold-outline" data-fac-up="${fk}" type="button" ${maxed ? 'disabled' : ''}>
          ${maxed ? 'MAX' : `강화 ${fmtNum(nextCost)}G`}
        </button>
      </div>
    `;
  }).join('');

  const staff = c.staff || [];
  $('club-staff-count').textContent = String(staff.length);
  $('club-staff-list').innerHTML = staff.length === 0
    ? '<p class="muted-xs">고용된 스태프가 없습니다. 시장 탭에서 고용할 수 있습니다.</p>'
    : staff.map((s) => `
        <div class="stat-box">
          <div>
            <strong>${escHtml(s.name)}</strong>
            <div class="muted-xs">${escHtml(s.desc || '')}</div>
          </div>
          <span class="badge badge-style">+${s.bonusPct}%</span>
        </div>
      `).join('');

  const fin = c.lastFinance || { sponsor: 0, prize: 0, sales: 0, wages: 0, net: 0 };
  $('finance-table').innerHTML = `
    <div class="fin-row"><span>스폰서 수입</span><strong>+${fmtNum(fin.sponsor)}G</strong></div>
    <div class="fin-row"><span>대회 상금</span><strong>+${fmtNum(fin.prize)}G</strong></div>
    <div class="fin-row"><span>이적 매각</span><strong>+${fmtNum(fin.sales)}G</strong></div>
    <div class="fin-row"><span>주급 지출</span><strong>-${fmtNum(fin.wages)}G</strong></div>
    <div class="fin-row" style="grid-column:1 / -1;"><span>지난 주 순수익</span><strong style="color:${fin.net >= 0 ? 'var(--accent-emerald)' : 'var(--accent-crimson)'};">${fin.net >= 0 ? '+' : ''}${fmtNum(fin.net)}G</strong></div>
  `;

  const wageOn = Boolean(c.featureUp?.weeklyWages);
  const wBtn = $('btn-toggle-wages');
  wBtn.setAttribute('aria-pressed', String(wageOn));
  wBtn.textContent = wageOn ? 'ON' : 'OFF';

  const autoOrderOn = Boolean(c.featureUp?.autoOrder);
  const aoBtn = $('btn-toggle-auto-order');
  if (aoBtn) {
    aoBtn.setAttribute('aria-pressed', String(autoOrderOn));
    aoBtn.textContent = autoOrderOn ? 'ON' : 'OFF';
  }

  const pct = Math.round(audio.volume * 100);
  $('rng-volume').value = String(pct);
  $('lbl-volume').textContent = `${pct}%`;
}

// ======================== 드래프트 컵 & 시즌 결산 모달 ========================
function openDraftModal() {
  $('modal-backdrop').classList.remove('hidden');
  $('modal-draft').classList.remove('hidden');
  renderDraftModal();
}

function renderDraftModal() {
  const d = view.draft;
  const body = $('draft-body');
  if (!d || !d.active) {
    $('draft-title').textContent = '드래프트 컵 참가';
    body.innerHTML = `
      <p class="muted-xs">8개 구단이 공유 풀에서 선수를 번갈아 픽해 즉석 토너먼트를 치릅니다. 우승 시 드래프트 선수 1명을 영입할 수 있습니다!</p>
      <div class="modal-foot split">
        <button class="btn btn-primary" data-draft-enter="3" type="button">3v3 드래프트 시작</button>
        <button class="btn btn-ghost" data-draft-enter="5" type="button">5v5 드래프트 시작</button>
      </div>
    `;
    return;
  }

  $('draft-title').textContent = `드래프트 컵 (${d.size}v${d.size})`;
  if (d.phase === 'picking') {
    body.innerHTML = `
      <div class="stat-box">
        <span>내 픽 (${(d.playerPicks || []).length}/${d.size})</span>
        <span>AI 픽 (${(d.aiPicks || []).length}/${d.size})</span>
      </div>
      <div class="muted-xs">공유 풀에서 영입할 선수를 탭하세요:</div>
      <div class="draft-pool-grid">
        ${(d.pool || []).map((c) => `
          <button class="mkt-card" style="text-align:left; cursor:pointer;" data-draft-pick="${c.id}" type="button">
            <div class="card-head compact" style="margin:0;">
              <strong>${escHtml(c.name)}</strong>
              <span class="badge badge-style">Lv.${c.level} ${escHtml(getClassName(c.classId))}</span>
            </div>
            <div class="unit-stats-mini">
              <span>HP ${fmtNum(c.stats?.hp)}</span>
              <span>PWR ${fmtNum(c.stats?.pwr)}</span>
              <span>DEF ${fmtNum(c.stats?.def)}</span>
              <span>SPD ${fmtNum(c.stats?.spd)}</span>
            </div>
          </button>
        `).join('')}
      </div>
    `;
  } else if (d.phase === 'ready' || d.phase === 'bracket') {
    const roundLabel = d.round === 3 ? '결승전 (Final)' : d.round === 2 ? '준결승 (SF)' : '8강전 (QF)';
    body.innerHTML = `
      <div class="highlight-box">현재 라운드: <strong>${roundLabel}</strong> · 내 스쿼드 ${(d.playerPicks || []).length}명 준비 완료!</div>
      <div class="chip-row">
        ${(d.playerPicks || []).map((p) => `<span class="badge badge-div">${escHtml(p.name)} (${escHtml(getClassName(p.classId))})</span>`).join('')}
      </div>
      <button id="btn-draft-battle" class="btn btn-primary full-width" type="button">${roundLabel} 출전!</button>
    `;
  } else if (d.phase === 'claim') {
    body.innerHTML = `
      <div class="highlight-box">드래프트 컵 우승! 내 픽 중 1명을 구단에 영구 영입하세요.</div>
      <div class="draft-pool-grid">
        ${(d.playerPicks || []).map((p) => `
          <button class="mkt-card" style="text-align:left; cursor:pointer;" data-draft-claim="${p.id}" type="button">
            <strong>${escHtml(p.name)}</strong>
            <span class="muted-xs">Lv.${p.level} ${escHtml(getClassName(p.classId))} — 탭하여 영입</span>
          </button>
        `).join('')}
      </div>
    `;
  } else {
    body.innerHTML = `<p class="muted-xs">이번 드래프트 컵이 종료되었습니다.</p>`;
  }
}

function openSeasonModal() {
  const sum = view.schedule.seasonSummary;
  if (!sum) return;
  $('modal-backdrop').classList.remove('hidden');
  $('modal-season').classList.remove('hidden');
  $('season-modal-title').textContent = `시즌 ${sum.season || view.club.season} 결산`;
  const rec = sum.record || { w: sum.w || 0, d: sum.d || 0, l: sum.l || 0 };
  const mvpName = sum.awards?.mvp?.name || sum.mvpName || '-';
  const nextDiv = sum.newDivision || sum.nextDivision || view.club.division;
  const headline = sum.headline || sum.promotionText || (
    sum.champion ? '1부 리그 챔피언 등극! 마왕성 탈환!' :
    sum.promoted ? `${sum.division}부 ${sum.rank}위 — ${nextDiv}부 승격 확정!` :
    sum.relegated ? `${sum.division}부 ${sum.rank}위 — ${nextDiv}부 강등 (다음 시즌 반등 도전!)` :
    `${sum.division || view.club.division}부 ${sum.rank || '-'}위 · 30주 완주 (${sum.cupResult || '컵 종료'})`
  );
  const rankNum = Number(sum.rank);
  const rankText = Number.isFinite(rankNum) && rankNum > 0 ? String(rankNum) : '-';
  const recW = Number(rec.w) || 0;
  const recD = Number(rec.d) || 0;
  const recL = Number(rec.l) || 0;
  const safeNextDiv = Number(nextDiv) || Number(view.club.division) || 4;
  $('season-modal-body').innerHTML = `
    <div class="highlight-box">${escHtml(headline)}</div>
    <div class="detail-grid-4">
      <div class="stat-box"><span>최종 순위</span><strong>${rankText}위</strong></div>
      <div class="stat-box"><span>승/무/패</span><strong>${recW}/${recD}/${recL}</strong></div>
      <div class="stat-box"><span>시즌 MVP</span><strong>${escHtml(mvpName)}</strong></div>
      <div class="stat-box"><span>다음 디비전</span><strong>${safeNextDiv}부</strong></div>
    </div>
  `;
}

// ======================== 실시간 전투 UI (C36 고정 DOM 제자리 갱신) ========================
function buildBattleDomOnce() {
  if (battleDom.initialized) return;
  battleDom.initialized = true;

  // 1) 4열 × 2행 = 8개 고정 선수 미니 카드
  const grid = $('battle-unit-grid');
  const slots = [];
  for (let i = 0; i < 8; i++) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'b-unit-card is-empty';

    const head = document.createElement('div');
    head.className = 'b-u-head';
    const nameEl = document.createElement('span');
    nameEl.className = 'b-u-name';
    nameEl.textContent = '-';
    const clsEl = document.createElement('span');
    clsEl.className = 'b-u-cls';
    clsEl.textContent = '';
    head.append(nameEl, clsEl);

    const hpTrack = document.createElement('div');
    hpTrack.className = 'b-bar-track';
    const hpFill = document.createElement('div');
    hpFill.className = 'b-bar-fill b-bar-hp';
    const shieldFill = document.createElement('div');
    shieldFill.className = 'b-bar-shield';
    hpTrack.append(hpFill, shieldFill);

    const resPair = document.createElement('div');
    resPair.className = 'b-res-pair';
    const mpTrack = document.createElement('div');
    mpTrack.className = 'b-bar-track thin';
    const mpFill = document.createElement('div');
    mpFill.className = 'b-bar-fill b-bar-mp';
    mpTrack.appendChild(mpFill);

    const spTrack = document.createElement('div');
    spTrack.className = 'b-bar-track thin';
    const spFill = document.createElement('div');
    spFill.className = 'b-bar-fill b-bar-sp';
    spTrack.appendChild(spFill);
    resPair.append(mpTrack, spTrack);

    const skillEl = document.createElement('div');
    skillEl.className = 'b-u-skill';
    skillEl.textContent = '-';

    btn.append(head, hpTrack, resPair, skillEl);
    const slotRef = { root: btn, nameEl, clsEl, hpFill, shieldFill, mpFill, spFill, skillEl, boundUid: null };
    btn.addEventListener('click', () => {
      if (!slotRef.boundUid || !view.battle) return;
      openBattleUnitModal(slotRef.boundUid);
    });
    slots.push(slotRef);
    grid.appendChild(btn);
  }
  battleDom.slots = slots;

  // 2) 관중 열기 게이지 1줄 바
  const heatRow = $('battle-heat-row');
  const heatFill = document.createElement('div');
  heatFill.className = 'b-heat-fill';
  const heatInner = document.createElement('div');
  heatInner.className = 'b-heat-inner';
  const heatText = document.createElement('span');
  heatText.className = 'b-heat-text';
  heatText.textContent = '🔥 열기 0% (처치·스킬·피격으로 충전)';
  const heatAway = document.createElement('span');
  heatAway.className = 'b-heat-away';
  heatAway.textContent = '적 0%';
  heatInner.append(heatText, heatAway);
  heatRow.append(heatFill, heatInner);
  battleDom.heatRow = heatRow;
  battleDom.heatFill = heatFill;
  battleDom.heatText = heatText;
  battleDom.heatAway = heatAway;

  // 3) 감독 작전 3버튼
  const ordersRow = $('battle-orders-row');
  const orderList = ORDER_FALLBACK.map((fb) => {
    const fromCat = CAT.orders.map[fb.id];
    return {
      id: fb.id,
      name: fromCat?.name || fb.name,
      desc: fb.desc || fromCat?.desc || '',
    };
  });
  battleDom.orders = orderList.map((ord) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'b-order-btn';
    const nameEl = document.createElement('span');
    nameEl.className = 'b-order-name';
    nameEl.textContent = ord.name;
    const subEl = document.createElement('span');
    subEl.className = 'b-order-sub';
    subEl.textContent = ord.desc;
    btn.append(nameEl, subEl);
    btn.addEventListener('click', () => {
      dispatch({ type: 'issueOrder', orderId: ord.id });
    });
    ordersRow.appendChild(btn);
    return { root: btn, nameEl, subEl, orderId: ord.id, baseName: ord.name, baseDesc: ord.desc };
  });

  // 4) 일시정지 + 배속(×1/×2/×3) + 자동 작전 토글 컨트롤
  const ctrlRow = $('battle-controls-row');
  const pauseBtn = document.createElement('button');
  pauseBtn.type = 'button';
  pauseBtn.className = 'b-ctrl-btn';
  pauseBtn.textContent = '⏸ 일시정지';
  pauseBtn.addEventListener('click', () => {
    if (!view.battle) return;
    dispatch({ type: 'setBattlePause', paused: !view.battle.paused });
  });
  ctrlRow.appendChild(pauseBtn);
  battleDom.pauseBtn = pauseBtn;

  battleDom.speedBtns = [1, 2, 3].map((spd) => {
    const sb = document.createElement('button');
    sb.type = 'button';
    sb.className = 'b-ctrl-btn';
    sb.textContent = `×${spd}`;
    sb.addEventListener('click', () => {
      dispatch({ type: 'setBattleSpeed', speed: spd });
    });
    ctrlRow.appendChild(sb);
    return { spd, el: sb };
  });

  const autoBtn = document.createElement('button');
  autoBtn.type = 'button';
  autoBtn.className = 'b-ctrl-btn b-ctrl-auto';
  autoBtn.textContent = '🤖 자동';
  autoBtn.setAttribute('aria-pressed', 'false');
  autoBtn.addEventListener('click', () => {
    if (!view?.club) return;
    audio.play('click', 0.7);
    const cur = Boolean(view.battle?.autoOrder ?? view.club.featureUp?.autoOrder);
    dispatch({ type: 'setFeatureUp', key: 'autoOrder', value: !cur });
  });
  ctrlRow.appendChild(autoBtn);
  battleDom.autoOrderBtn = autoBtn;
}

function syncBattleOverlayState() {
  const b = view.battle;
  const bv = $('battle-view');
  if (!b || b.finished) {
    if (!bv.classList.contains('hidden')) {
      bv.classList.add('hidden');
      $('modal-battle-result').classList.add('hidden');
      $('modal-battle-unit').classList.add('hidden');
      $('modal-backdrop').classList.add('hidden');
    }
    ui.battleSessionKey = null;
    ui.battleResultShownKey = null;
    if (ui.battleResultPendingTimer) {
      clearTimeout(ui.battleResultPendingTimer);
      ui.battleResultPendingTimer = null;
    }
    return;
  }

  buildBattleDomOnce();
  const key = `${b.mode}:${b.title}:${b.opponentName}:${b.units?.length || 0}`;
  if (bv.classList.contains('hidden') || ui.battleSessionKey !== key) {
    ui.battleSessionKey = key;
    ui.battleResultShownKey = null;
    bv.classList.remove('hidden');
    $('sheet-unit').classList.add('hidden');
    $('modal-battle-result').classList.add('hidden');
    $('modal-backdrop').classList.add('hidden');
    $('battle-chain-banner').classList.add('hidden');
    $('battle-enemy-order-banner')?.classList.add('hidden');
    $('battle-away-order-buff')?.classList.add('hidden');
    if (renderer) {
      renderer.reset();
      renderer.resizeToStage($('canvas-stage'));
    }
  }

  updateBattleDomInPlace(b);
}

// 매 프레임 호출 가능 — innerHTML 절대 금지, 제자리 속성만 갱신(C36)
function updateBattleDomInPlace(b) {
  if (!b || !battleDom.initialized) return;

  $('battle-mode-title').textContent = b.title || '투기장 전투';
  $('battle-opp-name').textContent = `vs ${b.opponentName || '상대'}`;
  const mapBadge = $('battle-map-badge');
  if (mapBadge) {
    if (b.mapName) {
      mapBadge.textContent = `🗺 ${b.mapName}`;
      mapBadge.title = b.mapHint || '';
      mapBadge.classList.remove('hidden');
    } else {
      mapBadge.classList.add('hidden');
    }
  }
  $('battle-timer').textContent = `${Math.max(0, b.time ?? b.maxTime ?? 0).toFixed(1)}s`;
  $('battle-sudden-badge').classList.toggle('hidden', !b.suddenDeath);
  $('btn-battle-mute').textContent = audio.muted ? '🔇' : '🔊';

  const buffPill = $('battle-order-buff');
  if (b.activeOrderBuff) {
    buffPill.textContent = `${b.activeOrderBuff.name} ${Math.ceil(b.activeOrderBuff.remaining)}s`;
    buffPill.classList.remove('hidden');
  } else {
    buffPill.classList.add('hidden');
  }

  const awayBuffPill = $('battle-away-order-buff');
  if (awayBuffPill) {
    if (b.activeAwayOrderBuff) {
      awayBuffPill.textContent = `적: ${b.activeAwayOrderBuff.name} ${Math.ceil(b.activeAwayOrderBuff.remaining)}s`;
      awayBuffPill.classList.remove('hidden');
    } else {
      awayBuffPill.classList.add('hidden');
    }
  }

  const enemyBanner = $('battle-enemy-order-banner');
  if (enemyBanner) {
    if (b.awayOrderTelegraph) {
      const tName = b.awayOrderTelegraph.name || '작전';
      const tRem = Math.max(0, Number(b.awayOrderTelegraph.remaining ?? 0));
      enemyBanner.textContent = `⚠ 상대 감독 「${tName}」 예고 ${tRem.toFixed(1)}s!`;
      enemyBanner.classList.remove('hidden');
    } else {
      enemyBanner.classList.add('hidden');
    }
  }

  // 4×2 고정 슬롯 갱신
  const allUnits = b.units || [];
  const homeMain = allUnits.filter((u) => u.side === 'home' && !u.isSummon);
  const homeSummons = allUnits.filter((u) => u.side === 'home' && u.isSummon);
  const displayList = [...homeMain, ...homeSummons].slice(0, 8);

  for (let i = 0; i < 8; i++) {
    const slot = battleDom.slots[i];
    const u = displayList[i];
    if (!u) {
      slot.boundUid = null;
      slot.root.disabled = true;
      slot.root.classList.add('is-empty');
      slot.root.classList.remove('is-dead', 'is-ready');
      slot.nameEl.textContent = '빈 슬롯';
      slot.clsEl.textContent = '';
      slot.hpFill.style.width = '0%';
      slot.shieldFill.style.width = '0%';
      slot.mpFill.style.width = '0%';
      slot.spFill.style.width = '0%';
      slot.skillEl.textContent = '-';
      continue;
    }

    slot.boundUid = u.uid;
    slot.root.disabled = false;
    slot.root.classList.remove('is-empty');
    slot.root.classList.toggle('is-dead', !u.alive);
    slot.root.classList.toggle('is-ready', Boolean(u.alive && u.primarySkillReady));

    slot.nameEl.textContent = `${u.isBel ? '♛' : ''}${u.name || ''}`;
    slot.clsEl.textContent = getClassName(u.classId, u.finalClassId).slice(0, 3);

    const hpPct = Math.max(0, Math.min(100, ((u.hp || 0) / Math.max(1, u.maxHp || 1)) * 100));
    const shPct = Math.max(0, Math.min(100, ((u.shield || 0) / Math.max(1, u.maxHp || 1)) * 100));
    const mpPct = Math.max(0, Math.min(100, ((u.mp || 0) / Math.max(1, u.maxMp || 1)) * 100));
    const spPct = Math.max(0, Math.min(100, ((u.sp || 0) / Math.max(1, u.maxSp || 1)) * 100));

    slot.hpFill.style.width = `${hpPct.toFixed(1)}%`;
    slot.shieldFill.style.width = `${shPct.toFixed(1)}%`;
    slot.mpFill.style.width = `${mpPct.toFixed(1)}%`;
    slot.spFill.style.width = `${spPct.toFixed(1)}%`;

    if (!u.alive) {
      slot.skillEl.textContent = '전투불능';
    } else if (u.primarySkillReady) {
      slot.skillEl.textContent = `★ ${u.primarySkillName || '스킬 준비'}`;
    } else {
      slot.skillEl.textContent = `${u.primarySkillName || '스킬'} ${Math.ceil(u.primarySkillCd || 0)}s`;
    }
  }

  // 관중 열기 게이지 바 갱신
  const heatMax = Math.max(1, b.heatMax ?? 100);
  const homeHeat = Math.max(0, Math.min(heatMax, b.homeHeat ?? 0));
  const homeHeatPct = Math.min(100, (homeHeat / heatMax) * 100);
  const awayHeat = Math.max(0, Math.min(heatMax, b.awayHeat ?? 0));
  const awayHeatPct = Math.min(100, (awayHeat / heatMax) * 100);
  const cd = Math.max(0, b.orderCooldown || 0);
  const used = b.ordersUsed ?? 0;
  const maxOrd = b.maxOrders ?? 1;
  const awayUsed = b.awayOrdersUsed ?? 0;
  const noLeft = used >= maxOrd;
  const heatReady = homeHeat >= heatMax;

  if (battleDom.heatRow) {
    battleDom.heatFill.style.width = `${(noLeft ? 100 : homeHeatPct).toFixed(1)}%`;
    battleDom.heatRow.classList.toggle('is-ready', heatReady && !noLeft);
    battleDom.heatRow.classList.toggle('is-used', noLeft);

    if (noLeft) {
      battleDom.heatText.textContent = `✓ 감독 작전 사용 완료 (${used}/${maxOrd})`;
    } else if (heatReady) {
      battleDom.heatText.textContent = '🔥 열기 100% — 작전 1회 개방!';
    } else {
      battleDom.heatText.textContent = `🔥 열기 ${Math.floor(homeHeatPct)}% (처치·스킬·피격으로 충전)`;
    }

    const hasTelegraph = Boolean(b.awayOrderTelegraph);
    const awayDone = awayUsed >= maxOrd;
    battleDom.heatAway.classList.toggle('is-telegraph', hasTelegraph);
    battleDom.heatAway.classList.toggle('is-used', !hasTelegraph && awayDone);
    if (hasTelegraph) {
      battleDom.heatAway.textContent = '적 예고!';
    } else if (awayDone) {
      battleDom.heatAway.textContent = '적 완료';
    } else {
      battleDom.heatAway.textContent = `적 ${Math.floor(awayHeatPct)}%`;
    }
  }

  // 감독 작전 3버튼 갱신
  for (const ob of battleDom.orders) {
    const isQueued = b.queuedOrder === ob.orderId;
    const hasOtherQueued = Boolean(b.queuedOrder) && !isQueued;
    const isReady = heatReady && !noLeft && !isQueued && !hasOtherQueued && (cd <= 0 || b.paused);
    ob.root.classList.toggle('is-queued', isQueued);
    ob.root.classList.toggle('is-ready', isReady);
    ob.root.disabled = noLeft || hasOtherQueued || (!heatReady && !isQueued) || (cd > 0 && !b.paused && !isQueued);

    if (isQueued) {
      ob.subEl.textContent = '예약됨 (재개 시 발동)';
    } else if (hasOtherQueued) {
      ob.subEl.textContent = '다른 작전 예약됨';
    } else if (noLeft) {
      ob.subEl.textContent = `사용 완료 (${used}/${maxOrd})`;
    } else if (!heatReady) {
      ob.subEl.textContent = ob.baseDesc || `열기 ${Math.floor(homeHeatPct)}%`;
    } else if (cd > 0) {
      ob.subEl.textContent = b.paused ? '일시정지 예약 가능' : `쿨 ${Math.ceil(cd)}s`;
    } else {
      ob.subEl.textContent = ob.baseDesc;
    }
  }

  // 일시정지 & 배속 & 자동 작전 버튼
  battleDom.pauseBtn.textContent = b.paused ? '▶ 재개' : '⏸ 일시정지';
  battleDom.pauseBtn.classList.toggle('paused', Boolean(b.paused));

  for (const sb of battleDom.speedBtns) {
    sb.el.classList.toggle('active', b.speed === sb.spd);
  }

  if (battleDom.autoOrderBtn) {
    const autoOrderOn = Boolean(b.autoOrder ?? view?.club?.featureUp?.autoOrder);
    battleDom.autoOrderBtn.classList.toggle('active', autoOrderOn);
    battleDom.autoOrderBtn.setAttribute('aria-pressed', String(autoOrderOn));
    battleDom.autoOrderBtn.textContent = autoOrderOn ? '🤖 자동 ON' : '🤖 자동';
  }
}

function showChainBanner(side, count) {
  const el = $('battle-chain-banner');
  el.textContent = `${side === 'away' ? '적군 ' : ''}${count}연쇄 처치!`;
  el.classList.remove('hidden');
  if (ui.chainHideTimer) clearTimeout(ui.chainHideTimer);
  ui.chainHideTimer = setTimeout(() => {
    el.classList.add('hidden');
  }, 1700);
}

function openBattleUnitModal(uid) {
  if (!view.battle) return;
  if (!view.battle.paused) {
    dispatch({ type: 'setBattlePause', paused: true }, { skipSave: true });
  }
  const u = (view.battle.units || []).find((x) => x.uid === uid);
  if (!u) return;
  if (renderer) renderer.setSelectedUnit(uid);

  $('modal-backdrop').classList.remove('hidden');
  $('modal-battle-unit').classList.remove('hidden');
  $('bu-title').textContent = `${u.isBel ? '♛ ' : ''}${u.name} (${getClassName(u.classId, u.finalClassId)})`;
  $('bu-body').innerHTML = `
    <div class="detail-grid-4">
      <div class="stat-box"><span>HP</span><strong>${fmtNum(u.hp)} / ${fmtNum(u.maxHp)}</strong></div>
      <div class="stat-box"><span>보호막</span><strong>${fmtNum(u.shield)}</strong></div>
      <div class="stat-box"><span>MP</span><strong>${fmtNum(u.mp)} / ${fmtNum(u.maxMp)}</strong></div>
      <div class="stat-box"><span>SP</span><strong>${fmtNum(u.sp)} / ${fmtNum(u.maxSp)}</strong></div>
      <div class="stat-box"><span>준 피해</span><strong>${fmtNum(u.dmgDealt)}</strong></div>
      <div class="stat-box"><span>치유량</span><strong>${fmtNum(u.healDone)}</strong></div>
      <div class="stat-box"><span>받은 피해</span><strong>${fmtNum(u.dmgTaken)}</strong></div>
      <div class="stat-box"><span>CC / 처치</span><strong>${u.ccCount || 0} / ${u.kills || 0}</strong></div>
    </div>
    <div class="stat-box">
      <span>핵심 스킬</span>
      <strong>${escHtml(u.primarySkillName || '-')} (${u.primarySkillReady ? '준비 완료' : `${Math.ceil(u.primarySkillCd || 0)}s`})</strong>
    </div>
  `;
}

function openBattleResultModal() {
  const b = view.battle;
  if (!b || !b.done) return;

  $('modal-backdrop').classList.remove('hidden');
  $('modal-battle-result').classList.remove('hidden');

  $('res-mode-label').textContent = b.title || '경기 결과';
  const winTxt = b.winner === 'home' ? '승리!' : b.winner === 'away' ? '패배' : '무승부';
  $('res-winner-title').textContent = `${winTxt} (vs ${b.opponentName})`;
  $('res-winner-title').style.color = b.winner === 'home' ? 'var(--accent-gold)' : b.winner === 'away' ? 'var(--accent-crimson)' : 'var(--accent-cyan)';

  const mvpUnit = (b.units || []).find((u) => u.unitId === b.mvpUnitId || u.uid === b.mvpUnitId);
  $('res-mvp-badge').textContent = `MVP ${mvpUnit ? mvpUnit.name : '-'}`;
  $('res-highlight-box').textContent = `결정적 하이라이트: ${b.highlightText || '치열한 투기장 혈투가 펼쳐졌습니다.'}`;

  const rw = b.rewards;
  if (rw && (rw.gold || rw.renown || rw.xpEach || rw.tomes || rw.promoPoints || rw.chestText)) {
    const chips = [];
    if (rw.gold) chips.push(`<span class="reward-chip" style="color:var(--accent-gold);">+${fmtNum(rw.gold)}G</span>`);
    if (rw.renown) chips.push(`<span class="reward-chip" style="color:var(--accent-violet);">명성 +${fmtNum(rw.renown)}</span>`);
    if (rw.promoPoints) chips.push(`<span class="reward-chip" style="color:#d6c2ff;">승급 +${Number(rw.promoPoints) || 0}</span>`);
    if (rw.xpEach) chips.push(`<span class="reward-chip" style="color:var(--accent-cyan);">경험치 +${fmtNum(rw.xpEach)}</span>`);
    if (rw.tomes) chips.push(`<span class="reward-chip" style="color:var(--accent-emerald);">육성서 +${fmtNum(rw.tomes)}</span>`);
    if (rw.chestText) chips.push(`<span class="reward-chip">${escHtml(rw.chestText)}</span>`);
    $('res-rewards-row').innerHTML = chips.join('');
  } else {
    $('res-rewards-row').innerHTML = '<span class="muted-xs">보상 없음</span>';
  }

  const promoBanner = $('res-promo-banner');
  if (promoBanner) {
    const promoPts = Number(rw?.promoPoints) || 0;
    const div = Number(view.club?.division) || 4;
    const curProg = Number(view.club?.promoProgress ?? view.schedule?.bossChallenge?.progress ?? 0) || 0;
    const target = Number(view.club?.promoTarget ?? view.schedule?.bossChallenge?.target ?? 4) || 4;
    const isBoss = b.mode === 'boss';

    if (isBoss && b.winner === 'home') {
      promoBanner.textContent = div > 1
        ? `👑 ${div}부 승급 보스전 승리! 계속하기를 누르면 ${div - 1}부 투기장으로 승격합니다!`
        : '👑 1부 마왕성 챔피언 등극! 마계 최고의 구단입니다!';
      promoBanner.classList.remove('hidden');
    } else if (isBoss && b.winner !== 'home') {
      promoBanner.textContent = '보스전 아쉽게 패배 — 패널티 없이 재정비 후 언제든 재도전할 수 있습니다.';
      promoBanner.classList.remove('hidden');
    } else if (promoPts > 0) {
      const nextProg = Math.min(target, curProg + promoPts);
      promoBanner.textContent = nextProg >= target
        ? `🔥 승급 포인트 +${promoPts} 획득! (${target}/${target} 달성 — 승급 보스전이 해금됩니다!)`
        : `📈 승급 포인트 +${promoPts} 획득! (보스전까지 ${nextProg} / ${target})`;
      promoBanner.classList.remove('hidden');
    } else {
      promoBanner.classList.add('hidden');
    }
  }

  const homeUnits = (b.units || []).filter((u) => u.side === 'home' && !u.isSummon);
  const awayUnits = (b.units || []).filter((u) => u.side === 'away' && !u.isSummon);
  const ordered = [...homeUnits, ...awayUnits];

  $('res-stats-tbody').innerHTML = ordered.map((u) => `
    <tr style="${u.side === 'home' ? '' : 'opacity:0.75;'}">
      <td>${u.side === 'home' ? '🟦' : '🟥'} ${escHtml(u.name)}${u.unitId === b.mvpUnitId ? ' ★' : ''}</td>
      <td>${fmtNum(u.dmgDealt)}</td>
      <td>${fmtNum(u.healDone)}</td>
      <td>${fmtNum(u.dmgTaken)}</td>
      <td>${u.ccCount || 0}</td>
      <td>${u.kills || 0}</td>
    </tr>
  `).join('');
}

// ======================== 실시간 전투 루프 ========================
let lastRafTs = 0;

function battleLoop(ts) {
  if (!lastRafTs) lastRafTs = ts;
  const dt = Math.min(0.05, Math.max(0, (ts - lastRafTs) / 1000));
  lastRafTs = ts;

  if (view && view.battle) {
    const b = view.battle;
    if (!b.paused && !b.done) {
      const res = step(state, dt);
      if (res && res.state) state = res.state;
      view = exportStateView(state);
      if (res && Array.isArray(res.events) && res.events.length > 0) {
        processBattleEvents(res.events, view.battle);
      }
    }

    const latest = view.battle;
    if (latest) {
      updateBattleDomInPlace(latest);
      if (renderer) renderer.render(latest, dt);

      if (latest.done && ui.battleResultShownKey !== ui.battleSessionKey) {
        ui.battleResultShownKey = ui.battleSessionKey;
        recordLog('battle_end', {
          mode: latest.mode,
          winner: latest.winner,
          highlight: latest.highlightText,
        });
        flushPlaylog(false);
        ui.battleResultPendingTimer = setTimeout(() => {
          ui.battleResultPendingTimer = null;
          if (view.battle && view.battle.done) {
            openBattleResultModal();
          }
        }, 380);
      }
    }
  }

  requestAnimationFrame(battleLoop);
}

function switchMainTab(tab) {
  if (!tab || tab === ui.activeTab) return;
  ui.activeTab = tab;
  document.querySelectorAll('.nav-btn').forEach((n) => n.classList.toggle('active', n.dataset.tab === tab));
  document.querySelectorAll('.tab-panel').forEach((p) => p.classList.toggle('active', p.id === `tab-${tab}`));
  renderAll();
}

function setupFormationDragAndDrop() {
  const drag = {
    active: false,
    started: false,
    pointerId: null,
    sourceKind: null,
    unitId: null,
    srcRow: -1,
    srcCol: -1,
    startX: 0,
    startY: 0,
    srcEl: null,
    ghostEl: null,
    hoverCell: null,
    suppressClickUntil: 0,
  };

  function clearHover() {
    if (drag.hoverCell) {
      drag.hoverCell.classList.remove('drag-over');
      drag.hoverCell = null;
    }
  }

  function cleanupDrag() {
    clearHover();
    if (drag.srcEl) {
      drag.srcEl.classList.remove('is-dragging');
      drag.srcEl = null;
    }
    if (drag.ghostEl) {
      drag.ghostEl.remove();
      drag.ghostEl = null;
    }
    drag.active = false;
    drag.started = false;
    drag.pointerId = null;
    drag.sourceKind = null;
    drag.unitId = null;
    drag.srcRow = -1;
    drag.srcCol = -1;
  }

  function createGhost(unit, x, y) {
    const el = document.createElement('div');
    el.className = 'drag-ghost';
    const clsName = getClassName(unit.classId, unit.finalClassId);
    el.innerHTML = `
      <div class="dg-name">${unit.isBel ? '♛ ' : ''}${escHtml(unit.name)}</div>
      <div class="dg-cls">${escHtml(clsName)} Lv.${unit.level}</div>
      <div class="dg-hint">칸 위로 이동</div>
    `;
    el.style.left = `${x}px`;
    el.style.top = `${y - 14}px`;
    document.body.appendChild(el);
    return el;
  }

  $('formation-grid').addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const cell = e.target.closest('.form-slot.occupied');
    if (!cell || !cell.dataset.unitId) return;
    cleanupDrag();
    drag.active = true;
    drag.pointerId = e.pointerId;
    drag.sourceKind = 'slot';
    drag.unitId = cell.dataset.unitId;
    drag.srcRow = Number(cell.dataset.row);
    drag.srcCol = Number(cell.dataset.col);
    drag.startX = e.clientX;
    drag.startY = e.clientY;
    drag.srcEl = cell;
  });

  $('roster-list').addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const handle = e.target.closest('.roster-drag-handle');
    if (!handle || !handle.dataset.dragUnit) return;
    cleanupDrag();
    drag.active = true;
    drag.pointerId = e.pointerId;
    drag.sourceKind = 'roster';
    drag.unitId = handle.dataset.dragUnit;
    drag.startX = e.clientX;
    drag.startY = e.clientY;
    drag.srcEl = handle;
  });

  window.addEventListener('pointermove', (e) => {
    if (!drag.active || e.pointerId !== drag.pointerId) return;
    const dist = Math.hypot(e.clientX - drag.startX, e.clientY - drag.startY);
    if (!drag.started) {
      if (dist < 8) return;
      const unit = view?.roster?.find((u) => u.id === drag.unitId);
      if (!unit) {
        cleanupDrag();
        return;
      }
      drag.started = true;
      drag.srcEl?.classList.add('is-dragging');
      drag.ghostEl = createGhost(unit, e.clientX, e.clientY);
    }

    if (drag.ghostEl) {
      drag.ghostEl.style.left = `${e.clientX}px`;
      drag.ghostEl.style.top = `${e.clientY - 14}px`;
    }

    const mainEl = $('main-content');
    if (mainEl) {
      const mr = mainEl.getBoundingClientRect();
      if (e.clientY < mr.top + 48 && mainEl.scrollTop > 0) mainEl.scrollTop -= 14;
      else if (e.clientY > mr.bottom - 48) mainEl.scrollTop += 14;
    }

    const hit = document.elementFromPoint(e.clientX, e.clientY);
    const targetCell = hit?.closest?.('.form-slot') || null;
    const insideBoard = Boolean(hit?.closest?.('#formation-grid'));

    if (drag.hoverCell !== targetCell) {
      clearHover();
      if (targetCell) {
        targetCell.classList.add('drag-over');
        drag.hoverCell = targetCell;
      }
    }

    if (drag.ghostEl) {
      const hintEl = drag.ghostEl.querySelector('.dg-hint');
      if (drag.sourceKind === 'slot') {
        const willRemove = !insideBoard;
        drag.ghostEl.classList.toggle('will-remove', willRemove);
        if (hintEl) {
          hintEl.textContent = willRemove
            ? '놓으면 출전 해제'
            : targetCell
              ? (targetCell.classList.contains('occupied') ? '놓으면 자리 교체' : '놓으면 이동')
              : '칸 위로 이동';
        }
      } else if (hintEl) {
        drag.ghostEl.classList.remove('will-remove');
        hintEl.textContent = targetCell
          ? (targetCell.classList.contains('occupied') ? '놓으면 선수 교체' : '놓으면 배치')
          : '위 3×5 진형 칸에 놓으세요';
      }
    }
  });

  window.addEventListener('pointerup', (e) => {
    if (!drag.active || e.pointerId !== drag.pointerId) return;
    const { started, sourceKind, unitId, srcRow, srcCol } = drag;
    const cx = e.clientX;
    const cy = e.clientY;
    cleanupDrag();
    drag.suppressClickUntil = Date.now() + 260;

    if (started) {
      const overlayOpen = !$('sheet-unit').classList.contains('hidden')
        || !$('modal-backdrop').classList.contains('hidden')
        || !$('battle-view').classList.contains('hidden');
      if (overlayOpen) return;
      const hit = document.elementFromPoint(cx, cy);
      const targetCell = hit?.closest?.('.form-slot') || null;
      const insideBoard = Boolean(hit?.closest?.('#formation-grid'));
      if (sourceKind === 'slot') {
        if (targetCell) {
          moveOrSwapSlot(srcRow, srcCol, Number(targetCell.dataset.row), Number(targetCell.dataset.col));
        } else if (!insideBoard) {
          removeUnitFromBoard(unitId);
        }
      } else if (sourceKind === 'roster' && targetCell) {
        placeRosterUnitOnCell(unitId, Number(targetCell.dataset.row), Number(targetCell.dataset.col));
      }
      return;
    }

    // 8px 미만 짧은 탭
    if (sourceKind === 'slot') {
      audio.play('click', 0.65);
      ui.quickSlot = { unitId, row: srcRow, col: srcCol };
      renderSquadTab();
    } else if (sourceKind === 'roster') {
      quickDeployUnit(unitId);
    }
  });

  window.addEventListener('pointercancel', (e) => {
    if (!drag.active || e.pointerId !== drag.pointerId) return;
    cleanupDrag();
  });
  window.addEventListener('blur', cleanupDrag);

  return () => drag.suppressClickUntil;
}

// ======================== 이벤트 바인딩 ========================
function bindEvents() {
  // 첫 제스처 오디오 언락
  document.addEventListener('pointerdown', () => audio.unlock(), { once: true });

  // 음소거 버튼 (헤더 & 전투)
  $('btn-mute').addEventListener('click', () => {
    audio.toggleMute();
    renderHeader();
  });
  $('btn-battle-mute').addEventListener('click', () => {
    audio.toggleMute();
    if (view.battle) updateBattleDomInPlace(view.battle);
    renderHeader();
  });

  // 인트로 닫기
  $('btn-dismiss-intro').addEventListener('click', () => {
    audio.play('click');
    dispatch({ type: 'dismissIntro' });
  });

  // 하단 4대 탭
  $('bottom-nav').addEventListener('click', (e) => {
    const btn = e.target.closest('.nav-btn');
    if (!btn) return;
    const tab = btn.dataset.tab;
    if (!tab || tab === ui.activeTab) return;
    audio.play('tab', 0.7);
    switchMainTab(tab);
  });

  // 경기 탭 버튼들 (자유 매치 보드 A안 + 보스전 + 모의전 지형 선택)
  $('btn-goto-squad')?.addEventListener('click', () => {
    audio.play('tab', 0.7);
    switchMainTab('squad');
    $('main-content').scrollTop = 0;
  });

  $('boss-challenge-card')?.addEventListener('click', (e) => {
    if (e.target.closest('#btn-play-boss')) {
      audio.play('waveStart');
      dispatch({ type: 'startBossMatch', autoFill: true });
      return;
    }
    if (e.target.closest('#btn-boss-preview')) {
      audio.play('click', 0.6);
      ui.bossPreviewOpen = !ui.bossPreviewOpen;
      renderBossChallengeCard(view.schedule, view.club);
    }
  });

  $('btn-refresh-board')?.addEventListener('click', () => {
    audio.play('click');
    const r = dispatch({ type: 'refreshMatchBoard' });
    if (r && r.ok !== false) {
      ui.expandedBoardPreviews.clear();
      showToast('매치 보드 3건을 새로고침했습니다.');
    }
  });

  $('match-board-list')?.addEventListener('click', (e) => {
    const startBtn = e.target.closest('[data-board-start]');
    if (startBtn) {
      const boardId = startBtn.dataset.boardStart;
      audio.play('waveStart');
      const r = dispatch({ type: 'startBoardMatch', boardId, autoFill: true });
      if (r && r.ok === false && r.reason && r.reason.includes('명령')) {
        // 미병합 코어 폴백
        dispatch({ type: 'startMatch', mode: 'league', autoFill: true });
      }
      return;
    }
    const prevBtn = e.target.closest('[data-board-preview]');
    if (prevBtn) {
      const cardId = prevBtn.dataset.boardPreview;
      audio.play('click', 0.6);
      if (ui.expandedBoardPreviews.has(cardId)) ui.expandedBoardPreviews.delete(cardId);
      else ui.expandedBoardPreviews.add(cardId);
      renderMatchTab();
    }
  });

  $('btn-open-draft')?.addEventListener('click', () => {
    audio.play('click');
    openDraftModal();
  });

  $('btn-toggle-mirror')?.addEventListener('click', () => {
    audio.play('click', 0.65);
    ui.mirrorPickerOpen = !ui.mirrorPickerOpen;
    renderMirrorMapPicker();
  });

  $('mirror-map-picker')?.addEventListener('click', (e) => {
    const mapBtn = e.target.closest('[data-mirror-map]');
    if (!mapBtn) return;
    audio.play('waveStart');
    ui.mirrorPickerOpen = false;
    dispatch({ type: 'startMatch', mode: 'mirror', mapId: mapBtn.dataset.mirrorMap, autoFill: true });
  });

  $('btn-toggle-standings')?.addEventListener('click', () => {
    audio.play('click', 0.6);
    ui.standingsExpanded = !ui.standingsExpanded;
    renderStandingsTable();
  });

  $('btn-standings-5')?.addEventListener('click', () => {
    ui.standingsMode = '5';
    renderStandingsTable();
  });
  $('btn-standings-8')?.addEventListener('click', () => {
    ui.standingsMode = '8';
    renderStandingsTable();
  });

  // 선수단 탭
  $('btn-growth-inbox').addEventListener('click', () => {
    audio.play('click');
    openGrowthModal();
  });

  document.querySelectorAll('.lineup-mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      audio.play('tab', 0.7);
      ui.lineupMode = btn.dataset.mode;
      ui.quickSlot = null;
      renderSquadTab();
    });
  });

  const dragSuppress = setupFormationDragAndDrop();

  $('formation-grid').addEventListener('click', (e) => {
    if (Date.now() < dragSuppress()) return;
    const cell = e.target.closest('.form-slot');
    if (!cell) return;
    const row = Number(cell.dataset.row);
    const col = Number(cell.dataset.col);
    const uid = cell.dataset.unitId;
    if (uid) {
      audio.play('click', 0.65);
      ui.quickSlot = { unitId: uid, row, col };
      renderSquadTab();
    } else if (ui.quickSlot) {
      audio.play('click', 0.55);
      ui.quickSlot = null;
      renderSquadTab();
    }
  });

  $('btn-close-quick-bar')?.addEventListener('click', () => {
    audio.play('click', 0.6);
    ui.quickSlot = null;
    renderSquadTab();
  });

  $('btn-quick-detail')?.addEventListener('click', () => {
    if (!ui.quickSlot) return;
    audio.play('click');
    openUnitSheet(ui.quickSlot.unitId, 'tactics');
  });

  $('quick-tactic-chips')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-quick-preset]');
    if (!btn || !ui.quickSlot) return;
    audio.play('upgrade', 0.65);
    const r = dispatch({ type: 'applyTacticPreset', unitId: ui.quickSlot.unitId, presetId: btn.dataset.quickPreset });
    if (r && r.ok !== false) showToast('전술을 적용했습니다.');
  });

  $('opening-chips').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-opening]');
    if (!btn) return;
    audio.play('click');
    updateQuickSlotOpening(btn.dataset.opening);
  });

  $('btn-remove-from-lineup').addEventListener('click', () => {
    audio.play('click');
    removeQuickSlotFromLineup();
  });

  $('btn-auto-optimize-relics').addEventListener('click', () => {
    audio.play('upgrade');
    const r = dispatch({ type: 'autoOptimizeRelics' });
    if (r && r.ok !== false) showToast('유물을 최적 선수에게 일괄 배정했습니다.');
  });

  $('roster-list').addEventListener('click', (e) => {
    const handle = e.target.closest('.roster-drag-handle');
    if (handle) {
      if (Date.now() < dragSuppress()) return;
      quickDeployUnit(handle.dataset.dragUnit);
      return;
    }
    const tacEl = e.target.closest('[data-unit-tactics]');
    if (tacEl) {
      audio.play('click');
      openUnitSheet(tacEl.dataset.unitTactics, 'tactics');
      return;
    }
    const detailEl = e.target.closest('[data-unit-detail]');
    if (detailEl) {
      audio.play('click');
      openUnitSheet(detailEl.dataset.unitDetail, 'stats');
    }
  });

  // 선수 상세 바텀시트
  $('sheet-unit').addEventListener('click', (e) => {
    if (e.target.closest('#btn-close-unit-sheet')) {
      audio.play('click');
      closeAllOverlays();
      return;
    }
    const subBtn = e.target.closest('.unit-sub-btn');
    if (subBtn) {
      audio.play('tab', 0.7);
      ui.unitSubTab = subBtn.dataset.usub;
      renderUnitSheet();
      return;
    }

    const u = view.roster.find((x) => x.id === ui.selectedUnitId);
    if (!u) return;

    const actEl = e.target.closest('[data-uact]');
    if (actEl) {
      const act = actEl.dataset.uact;
      if (act === 'tome') {
        audio.play('levelup');
        dispatch({ type: 'useTome', unitId: u.id });
      } else if (act === 'train') {
        audio.play('click');
        dispatch({ type: 'assignTraining', unitId: u.id, active: !u.training });
      } else if (act === 'heal') {
        audio.play('heal');
        dispatch({ type: 'healUnit', unitId: u.id });
      } else if (act === 'autogrow') {
        audio.play('click');
        dispatch({ type: 'toggleAutoGrow', unitId: u.id, enabled: !u.autoGrow });
      } else if (act === 'sell') {
        audio.play('bank');
        const r = dispatch({ type: 'sellUnit', unitId: u.id });
        if (r && r.ok !== false) closeAllOverlays();
      }
      return;
    }

    const presetBtn = e.target.closest('[data-apply-preset]');
    if (presetBtn) {
      audio.play('upgrade', 0.65);
      const r = dispatch({ type: 'applyTacticPreset', unitId: u.id, presetId: presetBtn.dataset.applyPreset });
      if (r && r.ok !== false) showToast('전술 프리셋을 적용했습니다.');
      return;
    }

    if (e.target.closest('#btn-toggle-all-presets')) {
      audio.play('click', 0.6);
      ui.showAllPresets = !ui.showAllPresets;
      renderUnitSheet();
      return;
    }

    if (e.target.closest('#btn-toggle-adv-tactics')) {
      audio.play('click', 0.6);
      ui.showTacticAdvanced = !ui.showTacticAdvanced;
      renderUnitSheet();
      return;
    }

    if (e.target.closest('#btn-new-custom-tactic')) {
      audio.play('click', 0.65);
      ui.customTacticDraft = createCustomTacticDraft(u, null);
      renderUnitSheet();
      return;
    }

    const editCt = e.target.closest('[data-edit-custom]');
    if (editCt) {
      audio.play('click', 0.65);
      const ct = getCustomTactics().find((x) => x.id === editCt.dataset.editCustom);
      if (ct) {
        ui.customTacticDraft = createCustomTacticDraft(u, ct);
        renderUnitSheet();
      }
      return;
    }

    const delCt = e.target.closest('[data-del-custom]');
    if (delCt) {
      audio.play('click', 0.65);
      const tid = delCt.dataset.delCustom;
      const r = dispatch({ type: 'deleteCustomTactic', tacticId: tid });
      if (r && r.ok !== false) {
        if (ui.customTacticDraft?.id === tid) ui.customTacticDraft = null;
        showToast('맞춤 전술을 삭제했습니다.');
      }
      return;
    }

    if (e.target.closest('#btn-ct-cancel')) {
      audio.play('click', 0.6);
      ui.customTacticDraft = null;
      renderUnitSheet();
      return;
    }

    const ctIcon = e.target.closest('[data-ct-icon]');
    if (ctIcon && ui.customTacticDraft) {
      audio.play('click', 0.55);
      ui.customTacticDraft.icon = ctIcon.dataset.ctIcon;
      renderUnitSheet();
      return;
    }

    const ctBeh = e.target.closest('[data-ct-behavior]');
    if (ctBeh && ui.customTacticDraft) {
      audio.play('click', 0.55);
      ui.customTacticDraft.behavior = ctBeh.dataset.ctBehavior || null;
      renderUnitSheet();
      return;
    }

    if (e.target.closest('#btn-ct-add-rule') && ui.customTacticDraft) {
      const conds = getMacroConds();
      const acts = getMacroActions();
      if (ui.customTacticDraft.rules.length < 3 && conds[0] && acts[0]) {
        audio.play('click', 0.55);
        ui.customTacticDraft.rules.push({ cond: conds[0].id, action: acts[0].id });
        renderUnitSheet();
      }
      return;
    }

    const delRule = e.target.closest('[data-ct-del-rule]');
    if (delRule && ui.customTacticDraft) {
      audio.play('click', 0.55);
      const idx = Number(delRule.dataset.ctDelRule);
      ui.customTacticDraft.rules.splice(idx, 1);
      renderUnitSheet();
      return;
    }

    const ctParam = e.target.closest('[data-ct-param]');
    if (ctParam && ui.customTacticDraft) {
      audio.play('click', 0.55);
      const key = ctParam.dataset.ctParam;
      const raw = ctParam.dataset.val;
      ui.customTacticDraft[key] = (key === 'aggression' || key === 'teamwork') ? Number(raw) : raw;
      renderUnitSheet();
      return;
    }

    if (e.target.closest('#btn-ct-protect') && ui.customTacticDraft) {
      audio.play('click', 0.55);
      ui.customTacticDraft.protectBackline = !ui.customTacticDraft.protectBackline;
      renderUnitSheet();
      return;
    }

    if (e.target.closest('#btn-ct-save') && ui.customTacticDraft) {
      const d = ui.customTacticDraft;
      const name = (d.name || '').trim();
      if (!name) {
        showToast('맞춤 전술 이름을 입력하세요.', true);
        $('ct-name-input')?.focus();
        return;
      }
      const payload = {
        ...(d.id ? { id: d.id } : {}),
        name,
        icon: d.icon || '⚔',
        behavior: d.behavior || null,
        aggression: d.aggression,
        teamwork: d.teamwork,
        targetPriority: d.targetPriority,
        engageRange: d.engageRange,
        comboRole: d.comboRole,
        protectBackline: Boolean(d.protectBackline),
        rules: (d.rules || []).filter((r) => r && r.cond && r.action).slice(0, 3),
      };
      const saveRes = dispatch({ type: 'saveCustomTactic', tactic: payload });
      if (saveRes && saveRes.ok !== false) {
        const list = getCustomTactics();
        const savedEv = Array.isArray(saveRes.events)
          ? saveRes.events.find((ev) => ev?.type === 'customTacticSaved')
          : null;
        const savedId = savedEv?.tacticId
          || saveRes.tacticId
          || saveRes.id
          || saveRes.tactic?.id
          || (d.id && list.some((x) => x.id === d.id) ? d.id : null)
          || list.slice().reverse().find((x) => x.name === name)?.id
          || list[list.length - 1]?.id;
        ui.customTacticDraft = null;
        if (savedId) {
          dispatch({ type: 'applyTacticPreset', unitId: u.id, presetId: savedId });
        }
        audio.play('levelup', 0.75);
        showToast(`맞춤 전술 "${name}" 저장 및 적용 완료!`);
      }
      return;
    }

    const tacBtn = e.target.closest('[data-tac]');
    if (tacBtn) {
      audio.play('click', 0.6);
      const key = tacBtn.dataset.tac;
      const rawVal = tacBtn.dataset.val;
      const val = (key === 'aggression' || key === 'teamwork') ? Number(rawVal) : rawVal;
      dispatch({ type: 'setUnitTactics', unitId: u.id, tactics: { ...u.tactics, [key]: val, presetId: null } });
      return;
    }

    const tacTog = e.target.closest('[data-tac-toggle]');
    if (tacTog) {
      audio.play('click', 0.6);
      const key = tacTog.dataset.tacToggle;
      dispatch({ type: 'setUnitTactics', unitId: u.id, tactics: { ...u.tactics, [key]: !u.tactics?.[key], presetId: null } });
      return;
    }

    const skTime = e.target.closest('[data-sk-time]');
    if (skTime) {
      audio.play('click', 0.6);
      const nextTimings = { ...(u.tactics?.skillTimings || {}), [skTime.dataset.skTime]: skTime.dataset.val };
      dispatch({ type: 'setUnitTactics', unitId: u.id, tactics: { ...u.tactics, skillTimings: nextTimings } });
      return;
    }

    const eqBtn = e.target.closest('[data-equip-slot]');
    if (eqBtn) {
      audio.play('upgrade');
      dispatch({
        type: 'equipRelic',
        unitId: u.id,
        slot: Number(eqBtn.dataset.equipSlot),
        relicId: eqBtn.dataset.relicUid,
      });
      return;
    }

    const unEqBtn = e.target.closest('[data-unequip-slot]');
    if (unEqBtn) {
      audio.play('click');
      dispatch({
        type: 'equipRelic',
        unitId: u.id,
        slot: Number(unEqBtn.dataset.unequipSlot),
        relicId: null,
      });
      return;
    }

    const recTarget = e.target.closest('[data-reclass-target]');
    if (recTarget) {
      audio.play('click', 0.6);
      ui.reclassTargetId = recTarget.dataset.reclassTarget;
      renderUnitSheet();
      return;
    }

    const recInherit = e.target.closest('[data-reclass-inherit]');
    if (recInherit) {
      audio.play('click', 0.6);
      ui.reclassInheritId = recInherit.dataset.reclassInherit;
      renderUnitSheet();
      return;
    }

    if (e.target.closest('#btn-confirm-reclass')) {
      audio.play('upgrade');
      const r = dispatch({
        type: 'reclassUnit',
        unitId: u.id,
        targetClassId: ui.reclassTargetId,
        inheritSkillId: ui.reclassInheritId || undefined,
      });
      if (r && r.ok !== false) showToast('직업 전직(원석 개조)을 완료했습니다!');
      return;
    }

    const promBtn = e.target.closest('[data-promote-final]');
    if (promBtn) {
      audio.play('levelup');
      const r = dispatch({
        type: 'promoteFinalClass',
        unitId: u.id,
        finalClassId: promBtn.dataset.promoteFinal,
      });
      if (r && r.ok !== false) showToast('신화 최종 전직을 달성했습니다!');
    }
  });

  $('sheet-unit').addEventListener('input', (e) => {
    if (e.target.id === 'ct-name-input' && ui.customTacticDraft) {
      ui.customTacticDraft.name = e.target.value;
    }
  });

  $('sheet-unit').addEventListener('change', (e) => {
    if (!ui.customTacticDraft) return;
    if (e.target.dataset.ctCond != null) {
      const idx = Number(e.target.dataset.ctCond);
      if (ui.customTacticDraft.rules[idx]) {
        ui.customTacticDraft.rules[idx].cond = e.target.value;
      }
    } else if (e.target.dataset.ctAction != null) {
      const idx = Number(e.target.dataset.ctAction);
      if (ui.customTacticDraft.rules[idx]) {
        ui.customTacticDraft.rules[idx].action = e.target.value;
      }
    }
  });

  // 성장 대기함 모달
  $('btn-close-growth').addEventListener('click', () => {
    audio.play('click');
    closeAllOverlays();
  });
  $('btn-growth-later').addEventListener('click', () => {
    audio.play('click');
    closeAllOverlays();
  });
  $('btn-growth-auto-all').addEventListener('click', () => {
    audio.play('levelup');
    dispatch({ type: 'autoResolveGrowth' });
    if ((view.pendingGrowth?.length || 0) === 0) closeAllOverlays();
  });
  $('btn-growth-reroll').addEventListener('click', () => {
    const first = view.pendingGrowth?.[0];
    if (!first) return;
    audio.play('click');
    dispatch({ type: 'rerollChoice', choiceId: first.id });
  });
  $('growth-cards-stage').addEventListener('click', (e) => {
    const statBtn = e.target.closest('[data-g-stat]');
    if (statBtn) {
      audio.play('levelup');
      dispatch({ type: 'chooseStatRoll', choiceId: statBtn.dataset.gId, stat: statBtn.dataset.gStat });
      if ((view.pendingGrowth?.length || 0) === 0) closeAllOverlays();
      return;
    }
    const skBtn = e.target.closest('[data-g-skill]');
    if (skBtn) {
      audio.play('upgrade');
      dispatch({ type: 'chooseSkillCard', choiceId: skBtn.dataset.gId, skillId: skBtn.dataset.gSkill });
      if ((view.pendingGrowth?.length || 0) === 0) closeAllOverlays();
      return;
    }
    const spBtn = e.target.closest('[data-g-spec]');
    if (spBtn) {
      audio.play('upgrade');
      dispatch({
        type: 'chooseSpecialization',
        choiceId: spBtn.dataset.gId,
        skillId: spBtn.dataset.gSk,
        branch: spBtn.dataset.gSpec,
      });
      if ((view.pendingGrowth?.length || 0) === 0) closeAllOverlays();
    }
  });

  // 시장 탭
  document.querySelectorAll('#tab-market .subtab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      audio.play('tab', 0.7);
      ui.marketSub = btn.dataset.market;
      renderMarketTab();
    });
  });
  $('btn-filter-watch').addEventListener('click', () => {
    audio.play('click', 0.6);
    ui.watchOnly = !ui.watchOnly;
    renderMarketTab();
  });
  $('tab-market').addEventListener('click', (e) => {
    const sc = e.target.closest('[data-m-scout]');
    if (sc) {
      const cid = sc.dataset.mScout;
      const r = dispatch({ type: 'scoutCandidate', candidateId: cid });
      if (r && r.ok !== false) {
        audio.play('levelup');
        const revealed = view.market.candidates.find((c) => c.id === cid);
        openMarketScoutReveal(revealed);
      }
      return;
    }
    const buy = e.target.closest('[data-m-buy]');
    if (buy) {
      const r = dispatch({ type: 'buyCandidate', candidateId: buy.dataset.mBuy });
      if (r && r.ok !== false) {
        audio.play('bank');
        showToast('선수를 영입했습니다!');
      }
      return;
    }
    const wat = e.target.closest('[data-m-watch]');
    if (wat) {
      audio.play('click', 0.6);
      dispatch({ type: 'toggleWatchlist', candidateId: wat.dataset.mWatch });
      return;
    }
    const tr = e.target.closest('[data-m-trade]');
    if (tr) {
      audio.play('click');
      openTradeModal(tr.dataset.mTrade);
      return;
    }
    const ln = e.target.closest('[data-m-loan]');
    if (ln) {
      audio.play('click');
      openLoanModal(ln.dataset.mLoan);
      return;
    }
    const rel = e.target.closest('[data-m-relic]');
    if (rel) {
      const r = dispatch({ type: 'buyRelic', relicId: rel.dataset.mRelic });
      if (r && r.ok !== false) {
        audio.play('bank');
        showToast('유물을 구매했습니다.');
      }
      return;
    }
    const st = e.target.closest('[data-m-staff]');
    if (st) {
      const r = dispatch({ type: 'hireStaff', staffId: st.dataset.mStaff });
      if (r && r.ok !== false) {
        audio.play('bank');
        showToast('스태프를 고용했습니다.');
      }
    }
  });

  // 시장 액션 모달
  $('btn-close-mkt-modal').addEventListener('click', closeAllOverlays);
  $('modal-market-action').addEventListener('click', (e) => {
    if (e.target.closest('#btn-mkt-reveal-ok')) {
      closeAllOverlays();
      return;
    }
    const trBtn = e.target.closest('[data-trade-give]');
    if (trBtn) {
      const r = dispatch({
        type: 'tradeUnit',
        giveUnitId: trBtn.dataset.tradeGive,
        takeCandidateId: trBtn.dataset.tradeTake,
        goldDelta: Number(trBtn.dataset.tradeDelta),
      });
      if (r && r.ok !== false) {
        audio.play('bank');
        closeAllOverlays();
        showToast('맞교환이 성사되었습니다!');
      }
      return;
    }
    const lnBtn = e.target.closest('[data-loan-take]');
    if (lnBtn) {
      const r = dispatch({
        type: 'loanCandidate',
        candidateId: lnBtn.dataset.loanTake,
        weeks: Number(lnBtn.dataset.loanWeeks),
      });
      if (r && r.ok !== false) {
        audio.play('bank');
        closeAllOverlays();
        showToast('선수를 임대 영입했습니다!');
      }
    }
  });

  // 구단 탭
  $('tab-club').addEventListener('click', (e) => {
    const fac = e.target.closest('[data-fac-up]');
    if (fac) {
      const r = dispatch({ type: 'upgradeFacility', facilityId: fac.dataset.facUp });
      if (r && r.ok !== false) {
        audio.play('upgrade');
        showToast('구단 시설을 증축했습니다!');
      }
    }
  });
  $('btn-toggle-wages').addEventListener('click', () => {
    audio.play('click');
    const cur = Boolean(view.club.featureUp?.weeklyWages);
    dispatch({ type: 'setFeatureUp', key: 'weeklyWages', value: !cur });
  });
  $('btn-toggle-auto-order').addEventListener('click', () => {
    audio.play('click');
    const cur = Boolean(view.club.featureUp?.autoOrder);
    dispatch({ type: 'setFeatureUp', key: 'autoOrder', value: !cur });
  });
  $('rng-volume').addEventListener('input', (e) => {
    const vol = Number(e.target.value) / 100;
    audio.setVolume(vol);
    $('lbl-volume').textContent = `${Math.round(vol * 100)}%`;
  });
  $('btn-save-local').addEventListener('click', () => {
    audio.play('click');
    saveToLocal(false);
  });
  $('btn-load-local').addEventListener('click', () => {
    audio.play('click');
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) {
        showToast('저장된 로컬 데이터가 없습니다.', true);
        return;
      }
      const nextState = deserialize(raw);
      const nextView = exportStateView(nextState);
      state = nextState;
      view = nextView;
      renderAll();
      showToast('저장된 구단을 불러왔습니다.');
    } catch {
      showToast('불러오기에 실패했습니다.', true);
    }
  });
  $('btn-save-playlog').addEventListener('click', async () => {
    audio.play('click');
    const ok = await flushPlaylog(true);
    showToast(ok ? '플레이로그를 저장했습니다.' : '플레이로그 저장 실패', !ok);
  });
  $('btn-new-campaign').addEventListener('click', () => {
    audio.play('waveStart');
    const newSeed = Math.floor(Date.now() % 1000000);
    state = createGame({ seed: newSeed });
    view = exportStateView(state);
    saveToLocal(true);
    ui.quickSlot = null;
    ui.customTacticDraft = null;
    ui.expandedBoardPreviews.clear();
    ui.bossPreviewOpen = false;
    ui.mirrorPickerOpen = false;
    ui.standingsExpanded = false;
    renderAll();
    showToast(`새 구단을 창단했습니다 (seed ${newSeed}).`);
  });

  // 드래프트 모달
  $('btn-close-draft').addEventListener('click', closeAllOverlays);
  $('modal-draft').addEventListener('click', (e) => {
    const ent = e.target.closest('[data-draft-enter]');
    if (ent) {
      audio.play('waveStart');
      dispatch({ type: 'enterDraft', size: Number(ent.dataset.draftEnter) });
      return;
    }
    const pk = e.target.closest('[data-draft-pick]');
    if (pk) {
      audio.play('click');
      dispatch({ type: 'draftPick', candidateId: pk.dataset.draftPick });
      return;
    }
    if (e.target.closest('#btn-draft-battle')) {
      audio.play('waveStart');
      closeAllOverlays();
      dispatch({ type: 'startDraftBattle' });
      return;
    }
    const cl = e.target.closest('[data-draft-claim]');
    if (cl) {
      audio.play('levelup');
      const r = dispatch({ type: 'claimDraftWinner', unitId: cl.dataset.draftClaim });
      if (r && r.ok !== false) {
        closeAllOverlays();
        showToast('드래프트 우승 선수를 영입했습니다!');
      }
    }
  });

  // 전투 중 선수 상세 팝업
  const resumeFromBu = () => {
    audio.play('click');
    if (renderer) renderer.setSelectedUnit(null);
    $('modal-battle-unit').classList.add('hidden');
    $('modal-backdrop').classList.add('hidden');
    if (view.battle && view.battle.paused && !view.battle.done) {
      dispatch({ type: 'setBattlePause', paused: false }, { skipSave: true });
    }
  };
  $('btn-close-bu').addEventListener('click', resumeFromBu);
  $('btn-resume-from-bu').addEventListener('click', resumeFromBu);

  // 경기 결과 모달 계속하기 (autoAdvance: true — 자동으로 1턴 갱신 + 새 매치 보드 3장)
  $('btn-res-continue').addEventListener('click', () => {
    audio.play('click');
    const prevMatchCount = Number(view.club.matchCount) || 0;
    const prevDiv = Number(view.club.division) || 4;
    const prevUnlocked = Boolean(view.schedule?.bossChallenge?.unlocked);
    const prevGrowthCount = view.pendingGrowth?.length || 0;
    const wasDebut = prevMatchCount === 0;

    $('modal-battle-result').classList.add('hidden');
    $('modal-backdrop').classList.add('hidden');
    ui.expandedBoardPreviews.clear();

    const battleMode = view.battle?.mode;
    const isFreeNoTurn = battleMode === 'mirror' || battleMode === 'draft';
    dispatch({ type: 'finishMatch', autoAdvance: !isFreeNoTurn });

    const newDiv = Number(view.club.division) || 4;
    const newUnlocked = Boolean(view.schedule?.bossChallenge?.unlocked);
    const newGrowthCount = view.pendingGrowth?.length || 0;

    if (newDiv < prevDiv) {
      audio.play('levelup');
      showToast(`👑 ${newDiv}부 투기장으로 승격했습니다!`);
    } else if (!prevUnlocked && newUnlocked) {
      audio.play('levelup');
      showToast(`🔥 ${newDiv}부 승급 보스전이 해금되었습니다!`);
    }

    if (wasDebut && newGrowthCount > 0) {
      openGrowthModal();
    } else if (newGrowthCount > prevGrowthCount) {
      showToast(`성장 선택 ${newGrowthCount}건이 도착했습니다! 선수단 탭에서 확인하세요.`);
    }
    flushPlaylog(false);
  });

  // 시즌 결산 모달
  $('btn-close-season').addEventListener('click', () => {
    audio.play('levelup');
    ui.dismissedSeasonKey = `${view.club.season}:${view.club.week}`;
    closeAllOverlays();
    dispatch({ type: 'dismissSeasonSummary' }, { silentError: true });
  });

  // 백드롭 클릭 시 닫기 (결과 모달 제외)
  $('modal-backdrop').addEventListener('click', () => {
    if (!$('modal-battle-result').classList.contains('hidden')) return;
    if (!$('modal-battle-unit').classList.contains('hidden')) {
      resumeFromBu();
      return;
    }
    closeAllOverlays();
  });

  // 리사이즈 대응
  if (typeof ResizeObserver !== 'undefined') {
    const ro = new ResizeObserver(() => {
      if (renderer && !$('battle-view').classList.contains('hidden')) {
        renderer.resizeToStage($('canvas-stage'));
      }
    });
    ro.observe($('canvas-stage'));
  } else {
    window.addEventListener('resize', () => {
      if (renderer && !$('battle-view').classList.contains('hidden')) {
        renderer.resizeToStage($('canvas-stage'));
      }
    });
  }
}

// ======================== 부트스트랩 ========================
function boot() {
  renderer = new ArenaRenderer($('arena-canvas'), {
    onChainKill: (side, count) => showChainBanner(side, count),
  });
  audio.preloadCore();
  initGameState();
  bindEvents();
  renderAll();
  recordLog('boot', {
    arenaW: ARENA_W,
    arenaH: ARENA_H,
    week: view.club.week,
    season: view.club.season,
  });
  requestAnimationFrame(battleLoop);
}

boot();
