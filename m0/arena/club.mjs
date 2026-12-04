// 마계 투기장 — 30주 시즌 구단 경영 엔진 (Track A, Y-461)
// 1층: 에슬라봉 원작 30주 달력·경제 비율 그대로 / 2층: 벨·라카즈엘·원석 개조 전직·감독 작전·주급 스위치
// 규칙: 순수 ESM · Math.random / Date.now / window / document 사용 금지.

import {
  rand, randInt, pick, weightedPick, shuffle, hashSeed,
  RACES, CLASSES, CLASS_BY_ID, RACE_BY_ID, FINAL_CLASSES, FINAL_BY_ID, SKILLS, COMMON_SKILL_IDS,
  RELICS, RELIC_BY_ID, FACILITIES, STAFF_TYPES, STAFF_NAMES, PERSONALITIES, PERSONALITY_BY_ID,
  SEASON_MODIFIERS, ROLL_TIERS, ROLL_STAT_SCALE, POTENTIAL_GRADES, POTENTIAL_MULT,
  SKILL_RARITY_WEIGHTS, SKILL_PITY, STYLES, RIVAL_CLUBS, DIVISION_LEVEL,
  WIN_PRIZE, DRAW_PRIZE, LOSS_PRIZE, LEAGUE8_WEEKS, LEAGUE8_FINAL_WEEK, SPECIAL_WEEKS, CUP_WEEKS,
  SEASON_WEEKS, SPECIAL_TOURNAMENTS, NAME_HEAD, NAME_TAIL, NAME_TITLE, STORY_STAGES,
  TACTIC_PRESETS, TACTIC_PRESET_BY_ID, TACTIC_BEHAVIORS, CLASS_PRESET_IDS,
  MACRO_CONDS, MACRO_ACTIONS, MACRO_COND_BY_ID, MACRO_ACTION_BY_ID, MACRO_MAX_RULES,
  ARENA_MAPS, ARENA_MAP_BY_ID,
  COMMON_STYLE_IDS, PROMO_TARGET, BOARD_REFRESH_COST, DIVISION_BOSSES, CHAMPION_TROPHY,
} from './data.mjs';
import {
  createBattle, stepBattle, runToEnd, setPaused, setSpeed, issueOrder as battleIssueOrder, battleView, normalizeBattle,
} from './battle.mjs';

const STATE_VERSION = 1;
const STAT_KEYS = ['hp', 'pwr', 'def', 'spd'];
const MODE_SIZE = { league: 5, league8: 8, academy: 3, cup: 5, mirror: 5, draft: 5, boss: 5 };
const LINEUP_KEY = { league: 'league5', league8: 'league8', academy: 'academy3', cup: 'league5', mirror: 'league5', boss: 'league5' };
// 아카데미 상대 스타일 후보(보스 전용 스타일 추가 전 목록과 동일 — 기존 결정성 유지)
const ACADEMY_STYLE_IDS = [...COMMON_STYLE_IDS, 'fourKings', 'heroParty'];
const BOARD_IDS = ['m0', 'm1', 'm2'];
const BOARD_SIZE_MODE = { 3: 'academy', 5: 'league', 8: 'league8' };
const LINEUP_CAP = { league5: 5, league8: 8, academy3: 3 };
const OPENINGS = ['default', 'advance', 'hold', 'flankLeft', 'flankRight', 'retreat'];
const RECLASS_COST = 800;
const SCOUT_COST = 250;
const MAX_STAFF = 3;
const MAX_SKILLS = 5;
// 맞춤 전술(Y-464)
const MAX_CUSTOM_TACTICS = 20;
const TACTIC_NAME_MAX = 24;
const TARGET_PRIORITIES = ['nearest', 'threat', 'support', 'lowHp'];
const ENGAGE_RANGES = ['close', 'default', 'far'];
const COMBO_ROLES = ['opener', 'finisher', 'adaptive'];
const MAP_ROTATION = ['open', 'pillars', 'bridge', 'split'];
const MAP_MODE_OFFSET = { league: 0, league8: 1, academy: 2, cup: 3, mirror: 0, draft: 1 };

// ─────────────────────────────────────────────────────────────
// 작은 도구
// ─────────────────────────────────────────────────────────────
function newId(state, prefix) {
  state.idc += 1;
  return `${prefix}${state.idc}`;
}

function log(state, text) {
  state.club.recentLogs.unshift(`S${state.club.season} W${state.club.week} · ${text}`);
  if (state.club.recentLogs.length > 12) {
    state.club.recentLogs.length = 12;
  }
}

function genName(holder) {
  return `${pick(holder, NAME_TITLE)}${pick(holder, NAME_HEAD)}${pick(holder, NAME_TAIL)}${pick(holder, NAME_TAIL)}`;
}

function clone(o) {
  return JSON.parse(JSON.stringify(o));
}

function fail(reason, state) {
  return { ok: false, reason, events: [], state };
}

function okRes(state, events = [], extra = {}) {
  return { ok: true, events, state, ...extra };
}

function facLevel(state, id) {
  return state.club.facilities[id] || 1;
}

function staffBonus(state, type) {
  let v = 0;
  for (const s of state.club.staff) {
    if (s.type === type) {
      v += s.bonusPct;
    }
  }
  return v / 100;
}

function rosterCap(state) {
  return 10 + 2 * (facLevel(state, 'hq') - 1);
}

function vaultCap(state) {
  return 8 + 4 * (facLevel(state, 'vault') - 1);
}

function trainingSlots(state) {
  return 1 + facLevel(state, 'training');
}

function findUnit(state, unitId) {
  return state.roster.find((u) => u.id === unitId) || null;
}

function xpNext(level) {
  return 100 + 40 * (level - 1);
}

// ─────────────────────────────────────────────────────────────
// 선수 생성
// ─────────────────────────────────────────────────────────────
function rollPotential(holder, quality) {
  // quality 0(폐급)~3(챔피언)
  const weights = [
    [35, 35, 20, 8, 2],
    [15, 30, 30, 18, 7],
    [5, 15, 35, 30, 15],
    [0, 5, 25, 40, 30],
  ][Math.max(0, Math.min(3, quality))];
  const entries = POTENTIAL_GRADES.map((g, i) => ({ g, weight: weights[i] }));
  return weightedPick(holder, entries).g;
}

// 대표 전술(프리셋/맞춤)의 전투 필드만 뽑는다(skillTimings 제외)
function presetTacticFields(preset) {
  const out = {
    presetId: preset.id,
    behavior: TACTIC_BEHAVIORS.includes(preset.behavior) ? preset.behavior : null,
    rules: (preset.rules || []).map((r) => ({ cond: r.cond, action: r.action })),
  };
  for (const k of ['aggression', 'teamwork', 'targetPriority', 'engageRange', 'comboRole', 'protectBackline']) {
    if (preset[k] !== undefined) {
      out[k] = preset[k];
    }
  }
  return out;
}

function classDefaultPreset(classId) {
  const ids = CLASS_PRESET_IDS[classId];
  return ids && ids.length ? TACTIC_PRESET_BY_ID[ids[0]] : null;
}

function defaultTactics(personalityId, cls, skills) {
  const p = PERSONALITY_BY_ID[personalityId] || PERSONALITY_BY_ID.calm;
  const preset = classDefaultPreset(cls.id);
  const t = {
    aggression: 2,
    teamwork: 2,
    targetPriority: 'nearest',
    engageRange: 'default',
    comboRole: 'adaptive',
    protectBackline: cls.role === 'tank',
    presetId: null,
    behavior: null,
    rules: [],
    skillTimings: {},
    ...clone(p.tactics || {}),
    // 직업 기본 대표 전술(Y-464): CLASS_PRESET_IDS[직업][0]
    ...(preset ? presetTacticFields(preset) : {}),
  };
  if (!t.skillTimings) {
    t.skillTimings = {};
  }
  for (const s of skills) {
    if (!t.skillTimings[s.skillId]) {
      t.skillTimings[s.skillId] = 'default';
    }
  }
  return t;
}

function baseStatsFor(cls, level, potentials) {
  const st = { ...cls.base };
  for (const k of STAT_KEYS) {
    st[k] = st[k] + cls.growth[k] * (level - 1) * POTENTIAL_MULT[potentials[k]];
  }
  st.mp = cls.base.mp + 3 * (level - 1);
  st.sp = cls.base.sp + 3 * (level - 1);
  return roundStats(st);
}

function roundStats(st) {
  return {
    hp: Math.round(st.hp),
    pwr: Math.round(st.pwr * 10) / 10,
    def: Math.round(st.def * 10) / 10,
    spd: Math.round(st.spd * 10) / 10,
    mp: Math.round(st.mp),
    sp: Math.round(st.sp),
    mpRegen: Math.round(st.mpRegen * 10) / 10,
    spRegen: Math.round(st.spRegen * 10) / 10,
  };
}

function skillsForLevel(cls, level) {
  const n = level >= 15 ? 4 : level >= 10 ? 3 : level >= 5 ? 2 : 1;
  return cls.skills.slice(0, n).map((id) => ({ skillId: id, level: 1, spec: null }));
}

export function makeUnit(state, holder, opts) {
  const cls = CLASS_BY_ID[opts.classId] || pick(holder, CLASSES);
  const race = RACE_BY_ID[opts.raceId] || pick(holder, RACES);
  const level = opts.level || 1;
  const quality = opts.quality == null ? 1 : opts.quality;
  const potentials = opts.potentials || {
    hp: rollPotential(holder, quality),
    pwr: rollPotential(holder, quality),
    def: rollPotential(holder, quality),
    spd: rollPotential(holder, quality),
  };
  const personalityId = opts.personalityId || pick(holder, PERSONALITIES).id;
  const skills = opts.skills || skillsForLevel(cls, level);
  const risk = opts.injuryRisk || weightedPick(holder, [{ r: 'low', weight: 50 }, { r: 'mid', weight: 35 }, { r: 'high', weight: 15 }]).r;
  const u = {
    id: opts.id || newId(state, 'u'),
    name: opts.name || genName(holder),
    isBel: !!opts.isBel,
    raceId: race.id,
    classId: cls.id,
    finalClassId: null,
    level,
    xp: 0,
    xpNext: xpNext(level),
    stats: baseStatsFor(cls, level, potentials),
    potentials,
    personalityId,
    form: opts.form == null ? 80 : opts.form,
    injuryWeeks: 0,
    injuryRisk: risk,
    academyRestWeeks: 0,
    academyRestPending: false,
    reclassWeeks: 0,
    reclassTo: null,
    training: false,
    autoGrow: false,
    skills,
    inheritedSkillId: null,
    relics: [null, null],
    tactics: defaultTactics(personalityId, cls, skills),
    career: { matches: 0, wins: 0, kills: 0, damage: 0, healing: 0, mvps: 0 },
    marketValue: 0,
    wage: 0,
    loanedWeeks: 0,
    isChampion: !!opts.isChampion,
    skillUpgrades: 0,
  };
  refreshValue(u);
  return u;
}

function potScore(p) {
  let s = 0;
  for (const k of STAT_KEYS) {
    s += POTENTIAL_MULT[p[k]];
  }
  return s / 4;
}

function refreshValue(u) {
  const riskMult = { low: 1.05, mid: 1, high: 0.85 }[u.injuryRisk] || 1;
  let skillQ = 1;
  for (const s of u.skills) {
    const r = SKILLS[s.skillId] ? SKILLS[s.skillId].rarity : 'T1';
    skillQ += { T1: 0.02, T2: 0.05, T3: 0.1, T4: 0.2 }[r];
  }
  let v = 500 * (1 + (u.level - 1) * 0.25) * potScore(u.potentials) * skillQ * riskMult;
  if (u.isChampion) {
    v *= 13;
  }
  if (u.finalClassId) {
    v *= 2;
  }
  u.marketValue = Math.round(v / 10) * 10;
  u.wage = Math.round(20 + u.level * 8 + (u.isChampion ? 120 : 0));
  u.xpNext = xpNext(u.level);
}

function unitPower(u) {
  return Math.round(u.stats.hp / 10 + u.stats.pwr * 2 + u.stats.def + u.stats.spd * 0.5 + u.level * 3);
}

// ─────────────────────────────────────────────────────────────
// 게임 생성
// ─────────────────────────────────────────────────────────────
export function createGame(opts = {}) {
  const seed = (opts.seed == null ? 461 : opts.seed) >>> 0;
  const state = {
    version: STATE_VERSION,
    seed,
    rng: hashSeed('arena', seed) || 1,
    tick: 0,
    idc: 0,
    club: {
      name: opts.clubName || '망한 마왕 구단',
      season: 1,
      week: 1,
      division: 4,
      gold: 1500,
      renown: 100,
      tomes: 0,
      introSeen: false,
      seasonModifier: null,
      featureUp: { weeklyWages: !!(opts.featureUp && opts.featureUp.weeklyWages), autoOrder: !!(opts.featureUp && opts.featureUp.autoOrder) },
      facilities: { hq: 1, training: 1, infirmary: 1, academy: 1, scout: 1, vault: 1 },
      staff: [],
      relicBag: [],
      rakazuelBrief: '',
      storyMilestone: { ...STORY_STAGES[4], cleared: false },
      lastFinance: { sponsor: 0, prize: 0, sales: 0, wages: 0, net: 0 },
      weekFinance: { sponsor: 0, prize: 0, sales: 0, wages: 0, net: 0 },
      recentLogs: [],
      skillPity: 0,
      debutRollGiven: false,
      trophies: [],
      customTactics: [],
      // A안 자유 매치 보드(Y-465): 누적 경기 수·승급 게이지·보드 사용 여부
      matchCount: 0,
      promoProgress: 0,
      freeBoard: false,
    },
    schedule: {
      week: 1,
      nextOpponent: null,
      leagueDone: false,
      league8Due: false,
      league8Done: false,
      academyDone: false,
      cupDue: false,
      cupDone: false,
      cupStage: null,
      cupAlive: false,
      cupBracket: [],
      specialDue: false,
      specialOptions: [],
      specialEntered: null,
      draftCooldown: 0,
      seasonSummary: null,
      matchBoard: [],
      boardNonce: 0,
      lastBoardUnitIds: [],
    },
    standings: { divisionClubs: [], league8Clubs: [] },
    roster: [],
    lineups: { league5: [], league8: [], academy3: [] },
    pendingGrowth: [],
    market: { candidates: [], relics: [], staff: [] },
    draft: null,
    battle: null,
    matchCounter: 0,
  };
  // 초기 6인: 마왕 벨 + 폐급 5명
  const bel = makeUnit(state, state, {
    id: 'bel',
    name: '마왕 벨',
    isBel: true,
    raceId: 'demon',
    classId: 'spellblade',
    level: 3,
    potentials: { hp: 'A', pwr: 'S', def: 'B', spd: 'A' },
    personalityId: 'proud',
    injuryRisk: 'low',
    form: 90,
  });
  bel.skills = [{ skillId: 's_runeSlash', level: 1, spec: null }, { skillId: 's_arcaneBurst', level: 1, spec: null }];
  bel.tactics = defaultTactics('proud', CLASS_BY_ID.spellblade, bel.skills);
  refreshValue(bel);
  state.roster.push(bel);
  const junk = [
    { classId: 'guardian', raceId: 'orc' },
    { classId: 'berserker', raceId: 'goblin' },
    { classId: 'archer', raceId: 'elf' },
    { classId: 'cleric', raceId: 'human' },
    // 원석: 마법사인데 HP/PWR 포텐 S — 원석 개조 전직 시연용
    { classId: 'pyromancer', raceId: 'slime', potentials: { hp: 'S', pwr: 'S', def: 'C', spd: 'D' } },
  ];
  for (const j of junk) {
    state.roster.push(makeUnit(state, state, { ...j, level: 1, quality: 0, form: 75 }));
  }
  // 시작 유물 1개(벨 장착)
  const startRelic = { uid: newId(state, 'r'), relicId: 'thunderTriad' };
  state.club.relicBag.push(startRelic);
  bel.relics[0] = startRelic.uid;
  setupDivision(state);
  setupLeague8(state);
  autoLineup(state, 'league5');
  autoLineup(state, 'league8');
  autoLineup(state, 'academy3');
  refreshMarket(state, true);
  refreshWeek(state);
  log(state, '라카즈엘: "마왕님, 지하 4부 투기장에서 다시 시작입니다."');
  return state;
}

function setupDivision(state) {
  const div = state.club.division;
  const defs = RIVAL_CLUBS[div];
  const clubs = [{ clubId: 'player', name: state.club.name, isPlayer: true, style: 'balanced', race: 'demon', w: 0, d: 0, l: 0, pts: 0, power: 0, levelOffset: 0 }];
  defs.forEach((d, i) => {
    clubs.push({
      clubId: `d${div}c${i}`,
      name: d.name,
      isPlayer: false,
      style: d.style,
      race: d.race,
      boss: !!d.boss,
      w: 0, d: 0, l: 0, pts: 0,
      power: 0,
      levelOffset: (i % 3) - 1 + (d.boss ? 2 : 0),
    });
  });
  state.standings.divisionClubs = clubs;
  const prevStory = state.club.storyMilestone;
  state.club.storyMilestone = { ...STORY_STAGES[div], cleared: !!(prevStory && prevStory.stage === STORY_STAGES[div].stage && prevStory.cleared) };
  for (const c of clubs) {
    c.power = clubPower(state, c);
  }
}

function setupLeague8(state) {
  const div = state.club.division;
  const pool = shuffle(state, RIVAL_CLUBS[div]).slice(0, 5);
  const clubs = [{ clubId: 'player', name: state.club.name, isPlayer: true, style: 'balanced', race: 'demon', w: 0, d: 0, l: 0, pts: 0, levelOffset: 0 }];
  pool.forEach((d, i) => {
    clubs.push({ clubId: `l8d${div}c${i}`, name: `${d.name} 8인대`, isPlayer: false, style: d.style, race: d.race, w: 0, d: 0, l: 0, pts: 0, levelOffset: (i % 3) - 1 });
  });
  state.standings.league8Clubs = clubs;
}

function aiLevel(state, club) {
  const base = DIVISION_LEVEL[state.club.division];
  return Math.max(1, base + Math.floor((state.club.week - 1) / 4) + (club.levelOffset || 0));
}

function clubPower(state, club) {
  if (club.isPlayer) {
    const lu = state.lineups.league5.map((s) => findUnit(state, s.unitId)).filter(Boolean);
    if (!lu.length) {
      return 0;
    }
    return Math.round(lu.reduce((a, u) => a + unitPower(u), 0) / lu.length);
  }
  const lvl = aiLevel(state, club);
  const cls = CLASS_BY_ID[STYLES[club.style].pool[0]];
  return Math.round((cls.base.hp + cls.growth.hp * (lvl - 1)) / 10 + (cls.base.pwr + cls.growth.pwr * (lvl - 1)) * 2 + (cls.base.def + cls.growth.def * (lvl - 1)) + lvl * 3);
}

// 결정성 AI 팀(미리보기와 실제 경기가 동일)
function genAITeam(state, club, size, tag, levelBonus = 0) {
  const holder = { rng: hashSeed(state.seed, state.club.season, state.club.week, club.clubId, tag, size) || 1 };
  const style = STYLES[club.style] || STYLES.balanced;
  const lvl = aiLevel(state, club) + levelBonus;
  const div = state.club.division;
  const specs = [];
  const classes = [];
  for (let i = 0; i < size; i++) {
    classes.push(style.pool[i % style.pool.length]);
  }
  const ordered = shuffle(holder, classes);
  for (let i = 0; i < size; i++) {
    const classId = ordered[i];
    const cls = CLASS_BY_ID[classId];
    const raceId = rand(holder) < 0.6 ? club.race : pick(holder, RACES).id;
    const level = Math.max(1, lvl + randInt(holder, -1, 1));
    const pot = { hp: 'B', pwr: 'B', def: 'B', spd: 'B' };
    const personalityId = pick(holder, PERSONALITIES).id;
    const skills = skillsForLevel(cls, level);
    let finalClassId = null;
    if (club.style === 'heroParty' && i === 0 && level >= 16) {
      finalClassId = 'hero';
      skills.push({ skillId: 'f_heroJudgment', level: 1, spec: null });
    }
    const relics = [];
    if (div <= 2) {
      relics.push(pick(holder, RELICS).id);
    }
    if (div === 1 && rand(holder) < 0.5) {
      relics.push(pick(holder, RELICS).id);
    }
    specs.push({
      unitId: null,
      name: genName(holder),
      isBel: false,
      raceId,
      classId,
      finalClassId,
      level,
      stats: baseStatsFor(cls, level, pot),
      form: 80,
      personalityId,
      skills,
      relics,
      tactics: defaultTactics(personalityId, cls, skills),
      isMerc: false,
    });
  }
  return specs;
}

function autoSlotsFor(specsOrUnits, roleOf) {
  // 역할별 기본 진형: 전열(tank/melee) row0, 원거리 row1, 지원 row2
  const rows = { 0: [], 1: [], 2: [] };
  const slots = [];
  for (const item of specsOrUnits) {
    const role = roleOf(item);
    let row = role === 'tank' || role === 'melee' ? 0 : role === 'ranged' ? 1 : 2;
    if (rows[row].length >= 5) {
      row = [0, 1, 2].find((r) => rows[r].length < 5);
    }
    const colOrder = [2, 1, 3, 0, 4];
    const col = colOrder[rows[row].length];
    rows[row].push(item);
    slots.push({ item, row, col, opening: role === 'tank' ? 'advance' : 'default' });
  }
  return slots;
}

function aiLineup(specs) {
  return autoSlotsFor(specs, (s) => CLASS_BY_ID[s.classId].role).map((sl) => ({ spec: sl.item, row: sl.row, col: sl.col, opening: sl.opening }));
}

// ─────────────────────────────────────────────────────────────
// 라인업
// ─────────────────────────────────────────────────────────────
function availableFor(state, u, mode) {
  if (u.injuryWeeks > 0 || u.reclassWeeks > 0) {
    return false;
  }
  if (mode !== 'academy' && u.academyRestWeeks > 0) {
    return false;
  }
  return true;
}

function autoLineup(state, key) {
  const cap = LINEUP_CAP[key];
  const mode = key === 'academy3' ? 'academy' : 'league';
  let pool = state.roster.filter((u) => availableFor(state, u, mode));
  if (key === 'academy3') {
    pool = pool.slice().sort((a, b) => a.level - b.level || (a.id < b.id ? -1 : 1));
  } else {
    pool = pool.slice().sort((a, b) => (b.isBel ? 1 : 0) - (a.isBel ? 1 : 0) || unitPower(b) - unitPower(a));
  }
  const chosen = pool.slice(0, cap);
  const slots = autoSlotsFor(chosen, (u) => CLASS_BY_ID[u.classId].role);
  state.lineups[key] = slots.map((s) => ({ unitId: s.item.id, row: s.row, col: s.col, opening: s.opening }));
}

function specFromUnit(state, u) {
  const relicIds = u.relics.map((uid) => {
    if (!uid) {
      return null;
    }
    const r = state.club.relicBag.find((x) => x.uid === uid);
    return r ? r.relicId : null;
  });
  return {
    unitId: u.id,
    name: u.name,
    isBel: u.isBel,
    raceId: u.raceId,
    classId: u.classId,
    finalClassId: u.finalClassId,
    level: u.level,
    stats: u.stats,
    form: u.form,
    personalityId: u.personalityId,
    skills: u.skills.map((s) => ({ skillId: s.skillId, level: s.level, spec: s.spec, resourceOverride: s.resourceOverride || null })),
    relics: relicIds,
    tactics: u.tactics,
    isMerc: false,
  };
}

function mercSpec(state, idx) {
  const holder = { rng: hashSeed(state.seed, 'merc', state.club.season, state.club.week, idx) || 1 };
  const classId = pick(holder, ['guardian', 'berserker', 'archer', 'lancer']);
  const cls = CLASS_BY_ID[classId];
  const pot = { hp: 'C', pwr: 'C', def: 'C', spd: 'C' };
  const skills = skillsForLevel(cls, 1);
  const personalityId = 'calm';
  return {
    unitId: null,
    name: `임시 용병 ${genName(holder)}`,
    isBel: false,
    raceId: pick(holder, RACES).id,
    classId,
    finalClassId: null,
    level: 1,
    stats: baseStatsFor(cls, 1, pot),
    form: 70,
    personalityId,
    skills,
    relics: [],
    tactics: defaultTactics(personalityId, cls, skills),
    isMerc: true,
  };
}

function buildHomeLineup(state, mode, autoFill) {
  const key = LINEUP_KEY[mode];
  const size = MODE_SIZE[mode];
  const used = new Set();
  const out = [];
  const occupied = new Set();
  for (const s of state.lineups[key]) {
    const u = findUnit(state, s.unitId);
    if (!u || used.has(u.id) || !availableFor(state, u, mode) || out.length >= size) {
      continue;
    }
    used.add(u.id);
    occupied.add(`${s.row}:${s.col}`);
    out.push({ spec: specFromUnit(state, u), row: s.row, col: s.col, opening: s.opening || 'default', unitId: u.id });
  }
  const freeSlot = (pref) => {
    const rows = [pref, 0, 1, 2].filter((v, i, a) => a.indexOf(v) === i);
    for (const r of rows) {
      for (const c of [2, 1, 3, 0, 4]) {
        if (!occupied.has(`${r}:${c}`)) {
          occupied.add(`${r}:${c}`);
          return { row: r, col: c };
        }
      }
    }
    return { row: 2, col: 4 };
  };
  if (autoFill !== false && out.length < size) {
    const pool = state.roster
      .filter((u) => !used.has(u.id) && availableFor(state, u, mode))
      .sort((a, b) => (mode === 'academy' ? a.level - b.level : unitPower(b) - unitPower(a)));
    for (const u of pool) {
      if (out.length >= size) {
        break;
      }
      const role = CLASS_BY_ID[u.classId].role;
      const pos = freeSlot(role === 'tank' || role === 'melee' ? 0 : role === 'ranged' ? 1 : 2);
      used.add(u.id);
      out.push({ spec: specFromUnit(state, u), row: pos.row, col: pos.col, opening: 'default', unitId: u.id });
    }
  }
  // 결원은 무료 임시 용병으로(막힘 0)
  let mi = 0;
  while (out.length < size) {
    const pos = freeSlot(0);
    out.push({ spec: mercSpec(state, mi), row: pos.row, col: pos.col, opening: 'default', unitId: null });
    mi += 1;
  }
  return out;
}

// ─────────────────────────────────────────────────────────────
// 주간 상태
// ─────────────────────────────────────────────────────────────
function roundRobinOpponent(n, round, team) {
  // 원형 방식: 0번 고정, 나머지 회전
  const others = [];
  for (let i = 1; i < n; i++) {
    others.push(i);
  }
  const r = round % (n - 1);
  const rot = others.slice(r).concat(others.slice(0, r));
  const arr = [0, ...rot];
  const pairs = [];
  for (let i = 0; i < n / 2; i++) {
    pairs.push([arr[i], arr[n - 1 - i]]);
  }
  if (team == null) {
    return pairs;
  }
  for (const [a, b] of pairs) {
    if (a === team) {
      return b;
    }
    if (b === team) {
      return a;
    }
  }
  return -1;
}

function currentLeagueOpponent(state) {
  const clubs = state.standings.divisionClubs;
  const idx = roundRobinOpponent(clubs.length, state.club.week - 1, 0);
  return clubs[idx];
}

function currentLeague8Opponent(state) {
  const clubs = state.standings.league8Clubs;
  const w = state.club.week;
  if (w === LEAGUE8_FINAL_WEEK) {
    // 순위 결정전: 우리 바로 위(1위면 2위) 팀과
    const sorted = sortStandings(clubs);
    const myRank = sorted.findIndex((c) => c.isPlayer);
    return myRank === 0 ? sorted[1] : sorted[myRank - 1];
  }
  const round = LEAGUE8_WEEKS.indexOf(w);
  const idx = roundRobinOpponent(clubs.length, Math.max(0, round), 0);
  return clubs[idx];
}

function sortStandings(list) {
  return list.slice().sort((a, b) => b.pts - a.pts || b.w - a.w || a.l - b.l || (a.name < b.name ? -1 : 1));
}

// 선수 1명 전투력(unitPower와 같은 공식) — 홈·상대 공정 비교용
function specPower(spec) {
  const st = spec.stats;
  return Math.round(st.hp / 10 + st.pwr * 2 + st.def + st.spd * 0.5 + spec.level * 3);
}

function roleCountsOf(classIds) {
  const rc = { tank: 0, melee: 0, ranged: 0, support: 0 };
  for (const id of classIds) {
    const cls = CLASS_BY_ID[id];
    if (cls && rc[cls.role] !== undefined) {
      rc[cls.role] += 1;
    }
  }
  return rc;
}

function uniqueClassNames(classIds, roles) {
  const out = [];
  for (const id of classIds) {
    const cls = CLASS_BY_ID[id];
    if (cls && roles.includes(cls.role) && !out.includes(cls.name)) {
      out.push(cls.name);
    }
  }
  return out;
}

// 상대 실제 구성 기반 위협 1줄 요약(Y-464)
function threatSummaryOf(classIds) {
  const rc = roleCountsOf(classIds);
  const back = rc.ranged + rc.support;
  const front = rc.tank + rc.melee;
  if (back >= 3) {
    return `${uniqueClassNames(classIds, ['ranged', 'support']).join('·')} 후열 ${back}명 화력 주의 · 후열 암살/도발 추천`;
  }
  if (classIds.includes('assassin') && classIds.filter((c) => c === 'assassin').length >= 2) {
    return '암살자 다수 후열 침투 주의 · 후열 밀착 경호/도발 추천';
  }
  if (front >= 4) {
    return `${uniqueClassNames(classIds, ['tank', 'melee']).join('·')} 전열 ${front}명 난전 주의 · 광역 난사/카이팅 추천`;
  }
  if (rc.support >= 2) {
    return `지원가 ${rc.support}명 지구전 주의 · 후열 저격/빈사 처형 추천`;
  }
  if (classIds.includes('summoner')) {
    return '소환 물량 주의 · 밀집 폭격/광역 난사 추천';
  }
  if (rc.tank >= 2) {
    return `탱커 ${rc.tank}명 방어벽 주의 · 군중제어/광역 폭격 추천`;
  }
  return '균형 잡힌 구성 · 직업 대표 전술 유지 추천';
}

function previewOf(state, club, size, tag) {
  const specs = genAITeam(state, club, size, tag);
  const slots = aiLineup(specs);
  const avg = specs.reduce((a, s) => a + s.level, 0) / specs.length;
  const classIds = specs.map((s) => s.classId);
  return {
    clubId: club.clubId,
    name: club.name,
    style: STYLES[club.style] ? STYLES[club.style].name : club.style,
    // 출전 선수 전투력 합계(schedule.homePower와 같은 공식, Y-464)
    power: specs.reduce((a, s) => a + specPower(s), 0),
    avgLevel: Math.round(avg * 10) / 10,
    previewUnits: slots.map((s) => ({ name: s.spec.name, classId: s.spec.classId, finalClassId: s.spec.finalClassId, level: s.spec.level, row: s.row, col: s.col })),
    roleCounts: roleCountsOf(classIds),
    threatSummary: threatSummaryOf(classIds),
  };
}

// 주차별 투기장 지형 로테이션(Y-464): W1 정규전은 개활지, 이후 결정적 순환
export function mapIdForMatch(state, mode) {
  if (state.club.week === 1 && mode === 'league') {
    return 'open';
  }
  const off = MAP_MODE_OFFSET[mode] || 0;
  const n = ((state.seed >>> 0) + state.club.season * 37 + state.club.week * 7 + off) >>> 0;
  return MAP_ROTATION[n % MAP_ROTATION.length];
}

function mapInfo(id) {
  const m = ARENA_MAP_BY_ID[id] || ARENA_MAP_BY_ID.open;
  return { id: m.id, name: m.name, hint: m.hint, favoredTag: m.favoredTag };
}

function refreshWeek(state) {
  const w = state.club.week;
  const sc = state.schedule;
  sc.week = w;
  sc.leagueDone = false;
  sc.league8Due = LEAGUE8_WEEKS.includes(w) || w === LEAGUE8_FINAL_WEEK;
  sc.league8Done = false;
  sc.academyDone = false;
  sc.cupDue = !!(CUP_WEEKS[w] && sc.cupAlive);
  sc.cupDone = false;
  sc.cupStage = sc.cupAlive ? (CUP_WEEKS[w] || sc.cupStage) : null;
  sc.specialDue = SPECIAL_WEEKS.includes(w);
  if (sc.specialDue) {
    const holder = { rng: hashSeed(state.seed, 'special', state.club.season, w) || 1 };
    sc.specialOptions = shuffle(holder, SPECIAL_TOURNAMENTS).slice(0, 2).map((t) => ({ ...t }));
    sc.specialEntered = null;
  } else if (!sc.specialEntered) {
    sc.specialOptions = [];
  }
  for (const c of state.standings.divisionClubs) {
    c.power = clubPower(state, c);
  }
  const opp = currentLeagueOpponent(state);
  sc.nextOpponent = previewOf(state, opp, 5, 'league');
  buildMatchBoard(state);
  state.club.rakazuelBrief = makeBrief(state);
}

function makeBrief(state) {
  const sc = state.schedule;
  const opp = sc.nextOpponent;
  const styleTips = {
    '균형': '빈틈이 없는 상대입니다. 기본 진형으로 차분히 맞서시지요.',
    '난전': '근접 난전을 즐기는 놈들입니다. 후열 사수 작전을 아껴 두십시오.',
    '거북이 수비': '방패 뒤에 숨는 상대입니다. 범위 스킬로 뭉친 곳을 노리십시오.',
    '기습 암살': '암살자가 후열을 노립니다. 전열에 후방 보호를 켜 두시지요.',
    '마법 포격': '범위 마법이 매섭습니다. 모으기 고리를 보면 흩어지십시오.',
    '소환 물량': '소환수가 쏟아집니다. 본체를 먼저 노리십시오.',
    '원거리 사격': '화살이 빗발칩니다. 돌격 작전으로 거리를 좁히시지요.',
    '옛 사천왕': '마왕님의 옛 부하들입니다. 벨의 호령으로 기세를 보여 주십시오.',
    '용사 파티': '용사 파티 올스타입니다. 모든 것을 걸 때입니다, 마왕님.',
    '측면 기동': '양 측면으로 파고드는 용병들입니다. 후열에 경호를 붙이시지요.',
    '타락 마도': '타락한 마도 포격입니다. 뭉치지 말고 기둥을 방패로 쓰십시오.',
  };
  const parts = [];
  const boss = DIVISION_BOSSES[state.club.division];
  if (state.club.promoProgress >= PROMO_TARGET && boss) {
    parts.push(`${state.club.division}부 승급 보스전 「${boss.name}」이 열렸습니다! 전술과 배치를 가다듬어 도전하시지요.`);
  } else if (sc.matchBoard && sc.matchBoard.length > 0) {
    const left = Math.max(0, PROMO_TARGET - (state.club.promoProgress || 0));
    parts.push(`오늘의 매치 보드 3건이 준비되었습니다! 지형과 상성을 보고 상대를 고르시지요(승급 보스전까지 ${left}점).`);
  } else if (opp) {
    parts.push(`이번 주 상대는 「${opp.name}」(${opp.style}, 평균 Lv ${opp.avgLevel}). ${styleTips[opp.style] || ''}`);
  }
  if (sc.league8Due) {
    parts.push(state.club.week === LEAGUE8_FINAL_WEEK ? '8v8 순위 결정전이 열립니다.' : '이번 주는 8v8 리그도 있습니다.');
  }
  if (sc.cupDue) {
    parts.push(`챔피언스 컵 ${sc.cupStage} 경기가 기다립니다.`);
  }
  if (sc.specialDue) {
    parts.push('무료 특별 대회 신청을 받습니다.');
  }
  if (state.club.freeBoard) {
    const prog = state.club.promoProgress || 0;
    parts.push(prog >= PROMO_TARGET ? '승급 보스전이 열렸습니다! 준비되면 도전하시지요.' : `승급 게이지 ${prog}/${PROMO_TARGET}.`);
  }
  if (state.pendingGrowth.length) {
    parts.push(`성장 선택 ${state.pendingGrowth.length}건이 대기 중입니다.`);
  }
  const injured = state.roster.filter((u) => u.injuryWeeks > 0).length;
  if (injured) {
    parts.push(`부상자 ${injured}명.`);
  }
  return parts.join(' ');
}

// ─────────────────────────────────────────────────────────────
// 경기 시작·진행·종료
// ─────────────────────────────────────────────────────────────
function battleSeasonMods(state) {
  const m = state.club.seasonModifier;
  if (!m) {
    return {};
  }
  const def = SEASON_MODIFIERS.find((x) => x.id === m.id);
  return def && def.battle ? { ...def.battle } : {};
}

function startMatch(state, cmd) {
  const mode = cmd.mode;
  if (state.battle && !state.battle.finished) {
    return fail('진행 중인 경기가 있다', state);
  }
  if (mode === 'draft') {
    return startDraftBattle(state);
  }
  if (!MODE_SIZE[mode]) {
    return fail('알 수 없는 경기 모드', state);
  }
  if (mode === 'boss') {
    return fail('승급 보스전은 startBossMatch로 시작한다', state);
  }
  let mapId = mapIdForMatch(state, mode);
  if (mode === 'mirror' && cmd.mapId !== undefined) {
    if (typeof cmd.mapId !== 'string' || !Object.prototype.hasOwnProperty.call(ARENA_MAP_BY_ID, cmd.mapId)) {
      return fail('알 수 없는 투기장 지형', state);
    }
    mapId = cmd.mapId;
  }
  const sc = state.schedule;
  let away;
  let title;
  let oppName;
  let oppClubId = null;
  const size = MODE_SIZE[mode];
  if (mode === 'league') {
    if (sc.leagueDone) {
      return fail('이번 주 정규 리그는 이미 치렀다', state);
    }
    const opp = currentLeagueOpponent(state);
    away = aiLineup(genAITeam(state, opp, size, 'league'));
    title = `${state.club.division}부 정규 리그 W${state.club.week}`;
    oppName = opp.name;
    oppClubId = opp.clubId;
  } else if (mode === 'league8') {
    if (!sc.league8Due) {
      return fail('이번 주는 8v8 리그가 없다(W8·W12·W16·W20·W23·W25)', state);
    }
    if (sc.league8Done) {
      return fail('이번 주 8v8 리그는 이미 치렀다', state);
    }
    const opp = currentLeague8Opponent(state);
    away = aiLineup(genAITeam(state, opp, size, 'league8'));
    title = state.club.week === LEAGUE8_FINAL_WEEK ? '8v8 순위 결정전' : `8v8 리그 W${state.club.week}`;
    oppName = opp.name;
    oppClubId = opp.clubId;
  } else if (mode === 'academy') {
    if (sc.academyDone) {
      return fail('이번 주 아카데미는 이미 치렀다', state);
    }
    const fake = { clubId: `academy${state.club.week}`, name: '라이벌 아카데미', style: pick({ rng: hashSeed(state.seed, 'acs', state.club.week) || 1 }, ACADEMY_STYLE_IDS), race: 'human', levelOffset: -2 };
    away = aiLineup(genAITeam(state, fake, size, 'academy'));
    title = `3v3 아카데미 W${state.club.week}`;
    oppName = fake.name;
  } else if (mode === 'cup') {
    if (!sc.cupDue || sc.cupDone) {
      return fail('이번 주 챔피언스 컵 경기가 없다', state);
    }
    const opp = cupOpponent(state);
    away = aiLineup(genAITeam(state, opp, size, `cup${sc.cupStage}`, sc.cupStage === 'F' ? 2 : 1));
    title = `챔피언스 컵 ${sc.cupStage}`;
    oppName = opp.name;
    oppClubId = opp.clubId;
  } else if (mode === 'mirror') {
    const homeSlots = buildHomeLineup(state, 'mirror', true);
    away = homeSlots.map((s) => ({ spec: { ...clone(s.spec), unitId: null, name: `거울 ${s.spec.name}`, isBel: false }, row: s.row, col: s.col, opening: s.opening }));
    title = '모의전(거울)';
    oppName = '거울 구단';
  }
  return launchBattle(state, { mode, title, oppName, oppClubId, away, mapId, autoFill: cmd.autoFill });
}

// 공통 경기 생성(정규·보드·보스 공용)
function launchBattle(state, o) {
  const home = buildHomeLineup(state, o.mode, o.autoFill);
  state.matchCounter += 1;
  const b = createBattle({
    mode: o.mode,
    title: o.title,
    opponentName: o.oppName,
    home,
    away: o.away,
    seed: hashSeed(state.seed, state.club.season, state.club.week, o.mode, state.matchCounter),
    seasonMods: battleSeasonMods(state),
    autoOrder: !!state.club.featureUp.autoOrder,
    mapId: o.mapId,
  });
  b.oppClubId = o.oppClubId || null;
  b.homeUnitIds = home.map((h) => h.unitId).filter(Boolean);
  if (o.board) {
    b.board = o.board;
  }
  if (o.boss) {
    b.boss = o.boss;
  }
  state.battle = b;
  const ev = { type: 'matchStart', mode: o.mode, title: o.title, opponentName: o.oppName, mapId: b.mapId };
  if (o.board) {
    ev.boardId = o.board.id;
  }
  if (o.boss) {
    ev.boss = true;
  }
  return okRes(state, [ev]);
}

// ─────────────────────────────────────────────────────────────
// A안 자유 매치 보드(3택1) + 승급 보스전 (Y-465 ARENA-F7)
// ─────────────────────────────────────────────────────────────
function prizeMultOf(state) {
  const m = state.club.seasonModifier;
  const def = m ? SEASON_MODIFIERS.find((x) => x.id === m.id) : null;
  return 1 + ((def && def.club && def.club.prize) || 0);
}

function homePowerBySize(state) {
  const out = {};
  for (const size of [3, 5, 8]) {
    out[size] = buildHomeLineup(state, BOARD_SIZE_MODE[size], true).reduce((a, sl) => a + specPower(sl.spec), 0);
  }
  return out;
}

function diffTagOf(power, homePower) {
  if (!homePower) {
    return '위험';
  }
  const r = power / homePower;
  if (r < 0.85) {
    return '여유';
  }
  if (r < 1.1) {
    return '호각';
  }
  if (r < 1.3) {
    return '강적';
  }
  return '위험';
}

// 상대 미리보기(previewOf와 같은 계산, 레벨 보정 포함)
function teamPreview(state, club, size, tag, levelBonus) {
  const specs = genAITeam(state, club, size, tag, levelBonus);
  const slots = aiLineup(specs);
  const classIds = specs.map((x) => x.classId);
  return {
    power: specs.reduce((a, x) => a + specPower(x), 0),
    avgLevel: Math.round((specs.reduce((a, x) => a + x.level, 0) / specs.length) * 10) / 10,
    previewUnits: slots.map((x) => ({ name: x.spec.name, classId: x.spec.classId, finalClassId: x.spec.finalClassId, level: x.spec.level, row: x.row, col: x.col })),
    roleCounts: roleCountsOf(classIds),
    threatSummary: threatSummaryOf(classIds),
  };
}

function boardCard(state, id, kind, club, mapId, nonce, homePowers) {
  const div = state.club.division;
  const win = WIN_PRIZE[div];
  const pm = prizeMultOf(state);
  const defs = {
    standard: { label: '표준 5v5 투기장전', size: 5, gold: Math.round(win * pm), renown: 8, promo: 1, tomes: 0, lvBonus: 0 },
    academy: { label: '3v3 아카데미 육성전', size: 3, gold: 0, renown: 3, promo: 1, tomes: 2 + (facLevel(state, 'academy') >= 3 ? 1 : 0), lvBonus: 0 },
    league8: { label: '8v8 대규모 대항전', size: 8, gold: Math.round(win * 1.4 * pm), renown: 15, promo: 2, tomes: 0, lvBonus: 0 },
    bounty: { label: '현상금 강적 매치', size: 5, gold: Math.round(win * 1.5 * pm), renown: 15, promo: 2, tomes: 0, lvBonus: 1 },
  };
  const d = defs[kind];
  const ref = {
    clubId: `bd${nonce}${id}_${club.clubId}`,
    name: kind === 'academy' ? `${club.name} 아카데미` : kind === 'league8' ? `${club.name} 8인대` : kind === 'bounty' ? `현상수배 ${club.name}` : club.name,
    style: club.style,
    race: club.race,
    levelOffset: kind === 'academy' ? -2 : (club.levelOffset || 0),
  };
  const tag = `board:${id}:${nonce}`;
  const pv = teamPreview(state, ref, d.size, tag, d.lvBonus);
  const m = mapInfo(mapId);
  return {
    id,
    kind,
    label: d.label,
    mode: BOARD_SIZE_MODE[d.size],
    size: d.size,
    mapId: m.id,
    mapName: m.name,
    mapHint: m.hint,
    mapFavoredTag: m.favoredTag,
    opponentName: ref.name,
    style: STYLES[ref.style] ? STYLES[ref.style].name : ref.style,
    styleId: ref.style,
    power: pv.power,
    avgLevel: pv.avgLevel,
    roleCounts: pv.roleCounts,
    threatSummary: pv.threatSummary,
    previewUnits: pv.previewUnits,
    rewardGold: d.gold,
    rewardRenown: d.renown,
    promoPoints: d.promo,
    tomesReward: d.tomes,
    noFormCost: kind === 'academy',
    diffTag: diffTagOf(pv.power, homePowers[d.size]),
    src: { club: ref, tag, levelBonus: d.lvBonus },
  };
}

// 매 턴 3장: m0 표준 5v5 · m1 3v3 아카데미(짝수 경기 수)/8v8 대항전(홀수) · m2 현상금 강적(비-개활지)
function buildMatchBoard(state) {
  const c = state.club;
  const sc = state.schedule;
  const count = c.matchCount || 0;
  const nonce = sc.boardNonce || 0;
  const holder = { rng: hashSeed(state.seed, 'board', c.season, c.week, count, nonce, c.division) || 1 };
  const bountyMap = pick(holder, ['pillars', 'bridge', 'split']);
  const rest = shuffle(holder, MAP_ROTATION.filter((m) => m !== bountyMap));
  let m0Map = rest[0];
  let m1Map = rest[1];
  if (count === 0) {
    // 첫 경기는 개활지 표준전으로 가볍게
    m0Map = 'open';
    m1Map = rest.find((m) => m !== 'open');
  }
  const rivals = shuffle(holder, state.standings.divisionClubs.filter((x) => !x.isPlayer));
  const usedStyles = [];
  const usedClubs = [];
  const takeClub = () => {
    let club = rivals.find((x) => !usedClubs.includes(x.clubId) && !usedStyles.includes(x.style));
    if (!club) {
      const base = rivals.find((x) => !usedClubs.includes(x.clubId)) || rivals[0] || { clubId: 'free', name: '떠돌이 투사단', race: 'human', levelOffset: 0 };
      const style = COMMON_STYLE_IDS.find((st) => !usedStyles.includes(st)) || 'balanced';
      club = { ...base, style };
    }
    usedClubs.push(club.clubId);
    usedStyles.push(club.style);
    return club;
  };
  const homePowers = homePowerBySize(state);
  const m1Kind = count % 2 === 0 ? 'academy' : 'league8';
  sc.matchBoard = [
    boardCard(state, 'm0', 'standard', takeClub(), m0Map, nonce, homePowers),
    boardCard(state, 'm1', m1Kind, takeClub(), m1Map, nonce, homePowers),
    boardCard(state, 'm2', 'bounty', takeClub(), bountyMap, nonce, homePowers),
  ];
}

function boardCardView(card, homePowers) {
  const v = clone(card);
  delete v.src;
  v.diffTag = diffTagOf(card.power, homePowers[card.size]);
  return v;
}

function bossClubOf(state) {
  const boss = DIVISION_BOSSES[state.club.division];
  return { clubId: `boss${boss.division}`, name: boss.name, style: boss.style, race: boss.race || 'human', levelOffset: 0 };
}

function bossChallengeView(state) {
  const c = state.club;
  const boss = DIVISION_BOSSES[c.division];
  const pv = teamPreview(state, bossClubOf(state), boss.size, `boss${boss.division}`, boss.bonusLv);
  const m = mapInfo(boss.mapId);
  return {
    unlocked: (c.promoProgress || 0) >= PROMO_TARGET,
    division: boss.division,
    name: boss.name,
    style: STYLES[boss.style] ? STYLES[boss.style].name : boss.style,
    styleId: boss.style,
    mapId: m.id,
    mapName: m.name,
    mapHint: m.hint,
    size: boss.size,
    power: pv.power,
    avgLevel: pv.avgLevel,
    roleCounts: pv.roleCounts,
    threatSummary: pv.threatSummary,
    previewUnits: pv.previewUnits,
    rewardGold: boss.rewardGold,
    rewardRenown: boss.rewardRenown,
    nextDivision: boss.nextDivision,
    desc: boss.desc,
    progress: c.promoProgress || 0,
    target: PROMO_TARGET,
  };
}

function startBoardMatch(state, cmd) {
  if (state.battle && !state.battle.finished) {
    return fail('진행 중인 경기가 있다', state);
  }
  const card = (state.schedule.matchBoard || []).find((x) => x.id === cmd.boardId);
  if (!card) {
    return fail('매치 보드에 없는 카드', state);
  }
  const away = aiLineup(genAITeam(state, card.src.club, card.size, card.src.tag, card.src.levelBonus));
  state.club.freeBoard = true;
  return launchBattle(state, {
    mode: card.mode,
    title: card.label,
    oppName: card.opponentName,
    away,
    mapId: card.mapId,
    autoFill: cmd.autoFill,
    board: {
      id: card.id,
      kind: card.kind,
      label: card.label,
      rewardGold: card.rewardGold,
      rewardRenown: card.rewardRenown,
      promoPoints: card.promoPoints,
      tomesReward: card.tomesReward,
      noFormCost: card.noFormCost,
    },
  });
}

function startBossMatch(state, cmd) {
  if (state.battle && !state.battle.finished) {
    return fail('진행 중인 경기가 있다', state);
  }
  const c = state.club;
  if ((c.promoProgress || 0) < PROMO_TARGET) {
    return fail(`승급 게이지가 부족하다 (${c.promoProgress || 0}/${PROMO_TARGET})`, state);
  }
  const boss = DIVISION_BOSSES[c.division];
  const away = aiLineup(genAITeam(state, bossClubOf(state), boss.size, `boss${boss.division}`, boss.bonusLv));
  c.freeBoard = true;
  return launchBattle(state, {
    mode: 'boss',
    title: boss.division === 1 ? '1부 최종 결전' : `${boss.division}부 승급 보스전`,
    oppName: boss.name,
    away,
    mapId: boss.mapId,
    autoFill: cmd.autoFill,
    boss: { division: boss.division, name: boss.name, rewardGold: boss.rewardGold, rewardRenown: boss.rewardRenown, nextDivision: boss.nextDivision },
  });
}

function refreshMatchBoard(state) {
  if (state.battle && !state.battle.finished) {
    return fail('진행 중인 경기가 있다', state);
  }
  if (!canSpend(state, BOARD_REFRESH_COST)) {
    return fail(`골드 부족(${BOARD_REFRESH_COST}G 필요)`, state);
  }
  state.club.gold -= BOARD_REFRESH_COST;
  state.schedule.boardNonce = (state.schedule.boardNonce || 0) + 1;
  buildMatchBoard(state);
  log(state, `매치 보드 새로고침 (-${BOARD_REFRESH_COST}G)`);
  return okRes(state, [{ type: 'matchBoardRefreshed', cost: BOARD_REFRESH_COST }]);
}

// 보드·보스 경기 결과 반영(정규 순위표와 무관)
function settleBoardResult(state, b, result, events) {
  const c = state.club;
  const sc = state.schedule;
  sc.lastBoardUnitIds = b.homeUnitIds.slice();
  if (b.board) {
    if (result === 'win') {
      const before = c.promoProgress || 0;
      c.promoProgress = Math.min(PROMO_TARGET, before + b.board.promoPoints);
      if (before < PROMO_TARGET && c.promoProgress >= PROMO_TARGET) {
        log(state, `승급 게이지 ${PROMO_TARGET}/${PROMO_TARGET} — 「${DIVISION_BOSSES[c.division].name}」 승급 보스전 개방!`);
        events.push({ type: 'bossUnlocked', division: c.division });
      }
    }
    // 첫 보드 경기 직후 데뷔 C~S+ 포텐 굴림(정규 W1 데뷔전과 같은 보상)
    if (!c.debutRollGiven) {
      c.debutRollGiven = true;
      const target = (b.mvpUnitId && findUnit(state, b.mvpUnitId)) || findUnit(state, 'bel');
      if (target) {
        pushGrowth(state, target, 'statRoll', events, true);
      }
    }
    return;
  }
  const boss = DIVISION_BOSSES[b.boss.division] || DIVISION_BOSSES[c.division];
  if (result !== 'win') {
    log(state, `「${boss.name}」에게 막혔다 — 승급 게이지는 그대로, 언제든 재도전 가능`);
    return;
  }
  c.promoProgress = 0;
  for (const u of state.roster) {
    u.form = 100;
  }
  if (boss.division > 1) {
    c.division = boss.nextDivision;
    c.trophies.push(`${boss.division}부 승급전 「${boss.name}」 격파`);
    setupDivision(state);
    setupLeague8(state);
    log(state, `「${boss.name}」 격파! ${boss.division}부 → ${c.division}부 승격`);
    events.push({ type: 'divisionPromoted', from: boss.division, to: c.division });
  } else {
    if (!c.trophies.includes(CHAMPION_TROPHY)) {
      c.trophies.push(CHAMPION_TROPHY);
    }
    c.storyMilestone.cleared = true;
    log(state, '용사 파티 올스타 아르토를 꺾었다! 마왕성 탈환 — 챔피언 방어전은 계속된다');
    events.push({ type: 'castleReclaimed' });
  }
  sc.nextOpponent = previewOf(state, currentLeagueOpponent(state), 5, 'league');
  buildMatchBoard(state);
}

function finishMatch(state, cmd) {
  const b = state.battle;
  if (!b) {
    return fail('진행 중인 경기가 없다', state);
  }
  if (b.finished) {
    return fail('이미 정산한 경기다', state);
  }
  const events = [];
  if (!b.done) {
    runToEnd(b, events);
  }
  const isBossLoss = b.mode === 'boss' && b.winner !== 'home';
  settleBattle(state, b, events);
  state.battle = null;
  // 경기 완료 = 1턴(Y-465): 모의전·드래프트·보스전 패배(무패널티 재도전)는 절대 턴을 소비하지 않는다.
  const canAutoAdvance = b.mode !== 'mirror' && b.mode !== 'draft' && !isBossLoss;
  const autoAdvance = canAutoAdvance && (cmd && cmd.autoAdvance !== undefined ? !!cmd.autoAdvance : true);
  if (autoAdvance) {
    const r = advanceWeek(state);
    events.push(...r.events);
  }
  return okRes(state, events);
}

function previewBattleRewards(state, b) {
  const mode = b.mode;
  const div = state.club.division;
  const result = b.winner === 'home' ? 'win' : b.winner === 'away' ? 'loss' : 'draw';
  const prizeMult = 1 + ((state.club.seasonModifier && SEASON_MODIFIERS.find((m) => m.id === state.club.seasonModifier.id)?.club?.prize) || 0);
  let gold = 0;
  let renown = 0;
  let xpBase = 0;
  let tomes = 0;
  if (b.board || b.boss) {
    return boardRewards(state, b, result);
  }
  if (mode === 'league' || mode === 'league8' || mode === 'cup') {
    const base = result === 'win' ? WIN_PRIZE[div] : result === 'draw' ? DRAW_PRIZE : LOSS_PRIZE;
    const mult = mode === 'league8' ? 0.6 : mode === 'cup' ? 2 : 1;
    gold = Math.round(base * mult * prizeMult);
    renown = result === 'win' ? 5 : result === 'draw' ? 2 : 1;
    if (mode === 'cup' && result === 'win') {
      renown += 5;
    }
    xpBase = result === 'win' ? 60 : result === 'draw' ? 45 : 35;
  } else if (mode === 'academy') {
    tomes = 2 + (facLevel(state, 'academy') >= 3 ? 1 : 0);
    xpBase = Math.round((result === 'win' ? 70 : 50) * (1 + 0.2 * (facLevel(state, 'academy') - 1)));
  } else if (mode === 'mirror') {
    xpBase = 15;
  } else if (mode === 'draft') {
    xpBase = 0;
  }
  if (gold > 0) {
    let greedy = 0;
    for (const id of b.homeUnitIds) {
      const u = findUnit(state, id);
      if (u && PERSONALITY_BY_ID[u.personalityId].mods.gold) {
        greedy += PERSONALITY_BY_ID[u.personalityId].mods.gold;
      }
    }
    gold = Math.round(gold * (1 + greedy));
  }
  const xpMult = 1 + 0.15 * (facLevel(state, 'training') - 1) + staffBonus(state, 'training');
  const xpEach = Math.round(xpBase * xpMult);
  const isCupFinalWin = mode === 'cup' && result === 'win' && state.schedule.cupStage === 'F';
  if (isCupFinalWin) {
    gold += 5000;
    renown += 50;
  }
  const isDebut = mode === 'league' && !state.club.debutRollGiven && state.club.season === 1 && state.club.week === 1;
  const chestText = isCupFinalWin
    ? '🏆 챔피언스 컵 우승 보너스 (+5,000G · 명성 +50 포함)'
    : isDebut ? '✨ 데뷔전 C~S+ 포텐 굴림 지급!' : '';
  const promoPoints = b.board && result === 'win' ? (b.board.promoPoints || 0) : 0;
  return { gold, renown, xpEach, tomes, promoPoints, chestText };
}

function boardRewards(state, b, result) {
  const src = b.board || b.boss;
  const isAcademy = b.board && b.board.kind === 'academy';
  let gold = 0;
  let renown = 0;
  let xpBase = 0;
  let tomes = b.board ? b.board.tomesReward : 0;
  if (result === 'win') {
    gold = src.rewardGold;
    renown = src.rewardRenown;
  } else if (!isAcademy && !b.boss) {
    gold = Math.round((result === 'draw' ? DRAW_PRIZE : LOSS_PRIZE) * prizeMultOf(state));
    renown = result === 'draw' ? 2 : 1;
  }
  if (b.boss) {
    xpBase = result === 'win' ? 80 : 40;
  } else if (isAcademy) {
    xpBase = Math.round((result === 'win' ? 70 : 50) * (1 + 0.2 * (facLevel(state, 'academy') - 1)));
  } else {
    xpBase = result === 'win' ? 60 : result === 'draw' ? 45 : 35;
  }
  const xpMult = 1 + 0.15 * (facLevel(state, 'training') - 1) + staffBonus(state, 'training');
  const xpEach = Math.round(xpBase * xpMult);
  let chestText = '';
  if (b.boss && result === 'win') {
    chestText = b.boss.division === 1 ? `👑 마왕성 탈환! (+${gold}G · 명성 +${renown})` : `👑 승급 보스 격파! ${b.boss.division}부 → ${b.boss.nextDivision}부 (+${gold}G · 명성 +${renown})`;
  } else if (b.board && !state.club.debutRollGiven) {
    chestText = '✨ 데뷔전 C~S+ 포텐 굴림 지급!';
  }
  const promoPoints = b.board && result === 'win' ? (b.board.promoPoints || 0) : 0;
  return { gold, renown, xpEach, tomes, promoPoints, chestText };
}

function settleBattle(state, b, events) {
  b.finished = true;
  const mode = b.mode;
  const sc = state.schedule;
  const result = b.winner === 'home' ? 'win' : b.winner === 'away' ? 'loss' : 'draw';
  const baseRw = previewBattleRewards(state, b);
  const gold = baseRw.gold;
  const renown = baseRw.renown;
  const tomes = baseRw.tomes;
  const xpEach = baseRw.xpEach;
  let chestText = '';
  // 상자
  if (result === 'win' && (mode === 'league' || mode === 'league8' || mode === 'cup')) {
    const chestChance = 0.25 + 0.05 * (facLevel(state, 'vault') - 1) + staffBonus(state, 'treasure');
    if (rand(state) < chestChance) {
      if (state.club.relicBag.length < vaultCap(state) && rand(state) < 0.5) {
        const relic = pick(state, RELICS);
        state.club.relicBag.push({ uid: newId(state, 'r'), relicId: relic.id });
        chestText = `보물 상자: 유물 「${relic.name}」`;
      } else {
        state.club.tomes += 1;
        chestText = '보물 상자: 육성서 1권';
      }
    }
  }
  state.club.gold += gold;
  state.club.weekFinance.prize += gold;
  state.club.renown += renown;
  state.club.tomes += tomes;
  // 선수 기록·성장
  const mvpUnit = b.mvpUnitId ? findUnit(state, b.mvpUnitId) : null;
  for (const cu of b.units) {
    if (cu.side !== 'home' || cu.isSummon || !cu.unitId) {
      continue;
    }
    const u = findUnit(state, cu.unitId);
    if (!u) {
      continue;
    }
    if (mode !== 'mirror' && mode !== 'draft') {
      u.career.matches += 1;
      u.career.wins += result === 'win' ? 1 : 0;
      u.career.kills += cu.kills;
      u.career.damage += Math.round(cu.dmgDealt);
      u.career.healing += Math.round(cu.healDone);
      if (mvpUnit && mvpUnit.id === u.id) {
        u.career.mvps += 1;
      }
    }
    const isBossLoss = mode === 'boss' && result !== 'win';
    if ((mode === 'league' || mode === 'league8' || mode === 'cup' || mode === 'boss') && !isBossLoss) {
      u.form = Math.max(30, u.form - 8);
    }
    if (mode === 'academy') {
      u.academyRestWeeks = state.schedule.leagueDone ? 2 : 1;
    }
    if (xpEach > 0) {
      const race = RACE_BY_ID[u.raceId];
      gainXp(state, u, Math.round(xpEach * (race.xpMult || 1)), events);
    }
    // 부상 판정(쓰러진 선수 — 모의전·드래프트·아카데미·보스전 패배 무패널티 재도전은 제외)
    if (!cu.alive && mode !== 'mirror' && mode !== 'draft' && mode !== 'academy' && !isBossLoss) {
      const base = { low: 0.06, mid: 0.12, high: 0.2 }[u.injuryRisk] || 0.1;
      const chance = Math.max(0.01, base - 0.01 * (facLevel(state, 'infirmary') - 1) - staffBonus(state, 'medical') * 0.5);
      if (rand(state) < chance) {
        u.injuryWeeks = 1 + (rand(state) < 0.3 ? 1 : 0);
        log(state, `${u.name} 부상 (${u.injuryWeeks}주)`);
      }
    }
    refreshValue(u);
  }
  state.club.matchCount = (state.club.matchCount || 0) + 1;
  // 대회별 진행
  if (b.board || b.boss) {
    settleBoardResult(state, b, result, events);
  } else if (mode === 'league') {
    sc.leagueDone = true;
    recordResult(state.standings.divisionClubs, 'player', b.oppClubId, result);
    simulateAIRound(state, state.standings.divisionClubs, state.club.week - 1, 'league');
    // W1 데뷔전 직후 첫 C~S+ 포텐 굴림 확정 지급
    if (!state.club.debutRollGiven && state.club.season === 1 && state.club.week === 1) {
      state.club.debutRollGiven = true;
      const target = mvpUnit || findUnit(state, 'bel');
      if (target) {
        pushGrowth(state, target, 'statRoll', events, true);
      }
    }
  } else if (mode === 'league8') {
    sc.league8Done = true;
    recordResult(state.standings.league8Clubs, 'player', b.oppClubId, result);
    if (state.club.week !== LEAGUE8_FINAL_WEEK) {
      simulateAIRound(state, state.standings.league8Clubs, LEAGUE8_WEEKS.indexOf(state.club.week), 'league8');
    }
  } else if (mode === 'academy') {
    sc.academyDone = true;
  } else if (mode === 'cup') {
    sc.cupDone = true;
    if (result === 'win') {
      if (sc.cupStage === 'F') {
        sc.cupAlive = false;
        state.club.trophies.push(`S${state.club.season} 챔피언스 컵`);
        log(state, '챔피언스 컵 우승! 상금 5,000G (총 지급액 포함)');
      } else {
        log(state, `챔피언스 컵 ${sc.cupStage} 통과`);
      }
    } else {
      sc.cupAlive = false;
      log(state, `챔피언스 컵 ${sc.cupStage} 탈락 — 시즌은 계속된다`);
    }
  } else if (mode === 'draft') {
    draftAfterBattle(state, result, events);
  }
  b.rewards = { gold, renown, xpEach, tomes, chestText };
  const resultKo = { win: '승리', draw: '무승부', loss: '패배' }[result];
  log(state, `${b.title} vs ${b.opponentName} — ${resultKo}${gold ? ` (+${gold}G)` : ''}`);
  events.push({ type: 'matchSettled', mode, result, rewards: b.rewards });
  state.club.rakazuelBrief = makeBrief(state);
}

function recordResult(list, aId, bId, resultForA) {
  const a = list.find((c) => c.clubId === aId);
  const b = list.find((c) => c.clubId === bId);
  if (!a) {
    return;
  }
  if (resultForA === 'win') {
    a.w += 1;
    a.pts += 3;
    if (b) {
      b.l += 1;
    }
  } else if (resultForA === 'draw') {
    a.d += 1;
    a.pts += 1;
    if (b) {
      b.d += 1;
      b.pts += 1;
    }
  } else {
    a.l += 1;
    if (b) {
      b.w += 1;
      b.pts += 3;
    }
  }
}

function simulateAIRound(state, list, round, tag) {
  const pairs = roundRobinOpponent(list.length, Math.max(0, round), null);
  for (const [i, j] of pairs) {
    if (i === 0 || j === 0) {
      continue;
    }
    const a = list[i];
    const c = list[j];
    const pa = Math.max(1, aiLevel(state, a));
    const pc = Math.max(1, aiLevel(state, c));
    const r = rand(state);
    const draw = 0.15;
    const pWin = (1 - draw) * (pa / (pa + pc));
    if (r < pWin) {
      recordResult(list, a.clubId, c.clubId, 'win');
    } else if (r < pWin + draw) {
      recordResult(list, a.clubId, c.clubId, 'draw');
    } else {
      recordResult(list, a.clubId, c.clubId, 'loss');
    }
  }
  void tag;
}

// ─────────────────────────────────────────────────────────────
// 챔피언스 컵
// ─────────────────────────────────────────────────────────────
function setupCup(state) {
  const sorted = sortStandings(state.standings.divisionClubs);
  const rank = sorted.findIndex((c) => c.isPlayer) + 1;
  const sc = state.schedule;
  if (rank > 8) {
    sc.cupAlive = false;
    sc.cupBracket = [];
    log(state, `정규 리그 ${rank}위 — 챔피언스 컵 진출 실패(상위 8팀까지)`);
    return;
  }
  // 정본: 정규 리그 상위 8팀 결선 (우리 디비전 타 7팀을 순위순 대진으로 편성)
  const others = sorted.filter((c) => !c.isPlayer).slice(0, 7).map((c, idx) => ({
    ...c,
    levelOffset: idx < 2 ? 2 : idx < 4 ? 1 : 0,
  }));
  sc.cupBracket = others;
  sc.cupAlive = true;
  log(state, `정규 리그 ${rank}위 — 챔피언스 컵 8강 진출!`);
}

function cupOpponent(state) {
  const sc = state.schedule;
  const idx = { QF: 0, SF: 1, F: 2 }[sc.cupStage] || 0;
  const list = sc.cupBracket.length ? sc.cupBracket : state.standings.divisionClubs.filter((c) => !c.isPlayer);
  // 라운드가 오를수록 강한 상대(손님 구단 우선)
  const sorted = list.slice().sort((a, b) => (a.levelOffset || 0) - (b.levelOffset || 0));
  const pickIdx = Math.min(sorted.length - 1, idx * 2 + (state.club.season % 2));
  return sorted[pickIdx];
}

// ─────────────────────────────────────────────────────────────
// 성장
// ─────────────────────────────────────────────────────────────
function gainXp(state, u, amount, events) {
  if (amount <= 0) {
    return;
  }
  u.xp += amount;
  let guard = 0;
  while (u.xp >= xpNext(u.level) && guard < 50) {
    u.xp -= xpNext(u.level);
    levelUp(state, u, events);
    guard += 1;
  }
  u.xpNext = xpNext(u.level);
}

function levelUp(state, u, events) {
  u.level += 1;
  const cls = CLASS_BY_ID[u.classId];
  for (const k of STAT_KEYS) {
    u.stats[k] = Math.round((u.stats[k] + cls.growth[k] * POTENTIAL_MULT[u.potentials[k]]) * 10) / 10;
  }
  u.stats.hp = Math.round(u.stats.hp);
  u.stats.mp += 3;
  u.stats.sp += 3;
  events.push({ type: 'levelUp', unitId: u.id, name: u.name, level: u.level });
  log(state, `${u.name} Lv ${u.level} 달성`);
  if (u.level === 2 || u.level === 5 || u.level === 10) {
    pushGrowth(state, u, 'skillCard', events);
  }
  if (u.level % 3 === 0) {
    pushGrowth(state, u, 'statRoll', events);
  }
  if (u.level === 20) {
    pushGrowth(state, u, 'specCard', events);
  }
  if (u.level === 14 || u.level === 34 || u.level === 54) {
    for (const s of u.skills) {
      s.level += 1;
    }
    u.skillUpgrades += 1;
    log(state, `${u.name} 스킬 업그레이드 (Lv ${u.level})`);
  }
}

function rollTier(holder, potential) {
  const shift = POTENTIAL_GRADES.indexOf(potential) - 2; // D:-2 … S:+2
  const entries = ROLL_TIERS.map((t, i) => ({ ...t, weight: Math.max(0.5, t.weight * (1 + shift * 0.25 * (i - 1.5) / 1.5)) }));
  return weightedPick(holder, entries);
}

function makeStatCards(state, u) {
  return STAT_KEYS.map((stat) => {
    const t = rollTier(state, u.potentials[stat]);
    const roll = randInt(state, t.min, t.max);
    return { stat, tier: t.tier, roll, delta: roll * ROLL_STAT_SCALE[stat] };
  });
}

function makeSkillCards(state, u) {
  const owned = new Set(u.skills.map((s) => s.skillId));
  const cls = CLASS_BY_ID[u.classId];
  const pool = [...cls.skills, ...COMMON_SKILL_IDS].filter((id) => !owned.has(id));
  const cards = [];
  const used = new Set();
  for (let i = 0; i < 3 && pool.length > used.size; i++) {
    state.club.skillPity += 1;
    let rarity = weightedPick(state, SKILL_RARITY_WEIGHTS).rarity;
    if (state.club.skillPity >= SKILL_PITY) {
      rarity = 'T4';
    }
    let cands = pool.filter((id) => !used.has(id) && SKILLS[id].rarity === rarity);
    if (!cands.length) {
      cands = pool.filter((id) => !used.has(id));
    }
    const id = pick(state, cands);
    used.add(id);
    const s = SKILLS[id];
    if (s.rarity === 'T4') {
      state.club.skillPity = 0;
    }
    cards.push({ skillId: s.id, name: s.name, rarity: s.rarity, tag: s.tag, resource: s.resource, cost: s.cost, desc: s.desc });
  }
  return cards;
}

function pushGrowth(state, u, kind, events, guaranteed) {
  const g = { id: newId(state, 'g'), unitId: u.id, unitName: u.name, kind, rerolled: false };
  if (kind === 'statRoll') {
    g.cards = makeStatCards(state, u);
    if (guaranteed) {
      g.debut = true;
    }
  } else if (kind === 'skillCard') {
    g.cards = makeSkillCards(state, u);
    if (!g.cards.length) {
      return;
    }
  } else if (kind === 'specCard') {
    const target = u.skills.find((s) => !s.spec) || u.skills[0];
    if (!target) {
      return;
    }
    const def = SKILLS[target.skillId];
    g.skillId = def.id;
    g.skillName = def.name;
    g.branches = ['A', 'B'].map((br) => ({ branch: br, name: def.branches[br].name, pro: def.branches[br].pro, con: def.branches[br].con }));
  }
  state.pendingGrowth.push(g);
  events.push({ type: 'growthPending', choiceId: g.id, unitId: u.id, kind });
  if (u.autoGrow) {
    resolveGrowthAuto(state, g, events);
  }
}

function applyGrowth(state, g, choice, events) {
  const u = findUnit(state, g.unitId);
  state.pendingGrowth = state.pendingGrowth.filter((x) => x.id !== g.id);
  if (!u) {
    return;
  }
  if (g.kind === 'statRoll') {
    const card = g.cards.find((c) => c.stat === choice.stat) || g.cards[0];
    u.stats[card.stat] = Math.round((u.stats[card.stat] + card.delta) * 10) / 10;
    events.push({ type: 'statRolled', unitId: u.id, stat: card.stat, tier: card.tier, delta: card.delta });
    log(state, `${u.name} 포텐 굴림 ${card.tier} — ${card.stat.toUpperCase()} +${card.delta}`);
  } else if (g.kind === 'skillCard') {
    const card = g.cards.find((c) => c.skillId === choice.skillId) || g.cards[0];
    const has = u.skills.find((s) => s.skillId === card.skillId);
    if (has) {
      has.level += 1;
    } else {
      if (u.skills.length >= MAX_SKILLS) {
        const idx = u.skills.map((s, i) => ({ s, i })).reverse().find((x) => x.s.skillId !== u.inheritedSkillId && x.i > 0);
        u.skills.splice(idx ? idx.i : u.skills.length - 1, 1);
      }
      u.skills.push({ skillId: card.skillId, level: 1, spec: null });
      u.tactics.skillTimings[card.skillId] = 'default';
    }
    events.push({ type: 'skillLearned', unitId: u.id, skillId: card.skillId, rarity: card.rarity });
    log(state, `${u.name} 신스킬 「${card.name}」(${card.rarity}) 습득`);
  } else if (g.kind === 'specCard') {
    const s = u.skills.find((x) => x.skillId === g.skillId);
    if (s) {
      s.spec = choice.branch === 'B' ? 'B' : 'A';
    }
    events.push({ type: 'specChosen', unitId: u.id, skillId: g.skillId, branch: choice.branch });
    log(state, `${u.name} 「${g.skillName}」 전문화 ${choice.branch === 'B' ? 'B' : 'A'}`);
  }
  refreshValue(u);
}

function recommendChoice(state, g) {
  const u = findUnit(state, g.unitId);
  if (g.kind === 'statRoll') {
    const role = u ? CLASS_BY_ID[u.classId].role : 'melee';
    const pref = role === 'tank' ? { hp: 1.3, def: 1.3, pwr: 0.9, spd: 0.8 } : role === 'support' ? { hp: 1.1, def: 1, pwr: 1.1, spd: 1.1 } : { hp: 0.9, def: 0.8, pwr: 1.3, spd: 1.1 };
    const tierRank = { C: 1, B: 2, A: 3, S: 4, 'S+': 5 };
    let best = g.cards[0];
    let bs = -1;
    for (const c of g.cards) {
      const s = tierRank[c.tier] * 10 + c.roll * pref[c.stat];
      if (s > bs) {
        bs = s;
        best = c;
      }
    }
    return { stat: best.stat };
  }
  if (g.kind === 'skillCard') {
    const rank = { T1: 1, T2: 2, T3: 3, T4: 4 };
    let best = g.cards[0];
    for (const c of g.cards) {
      if (rank[c.rarity] > rank[best.rarity]) {
        best = c;
      }
    }
    return { skillId: best.skillId };
  }
  return { branch: 'A' };
}

function resolveGrowthAuto(state, g, events) {
  applyGrowth(state, g, recommendChoice(state, g), events);
}

// ─────────────────────────────────────────────────────────────
// 이적시장
// ─────────────────────────────────────────────────────────────
function refreshMarket(state, initial) {
  const holder = state;
  const keep = state.market.candidates.filter((c) => c.watched);
  const count = 5 + facLevel(state, 'scout');
  const out = keep.slice();
  const div = state.club.division;
  const baseLvl = DIVISION_LEVEL[div];
  const scoutQ = staffBonus(state, 'scout') > 0.15 ? 1 : 0;
  while (out.length < count) {
    const champion = !initial && rand(holder) < 0.08 + 0.02 * (facLevel(state, 'scout') - 1);
    const level = champion ? baseLvl + randInt(holder, 3, 6) : Math.max(1, baseLvl + randInt(holder, -1, 2));
    const u = makeUnit(state, holder, { level, quality: champion ? 3 : randInt(holder, 0, 2) + scoutQ, isChampion: champion });
    const price = Math.round(u.marketValue * (0.9 + rand(holder) * 0.3) / 10) * 10;
    const seller = rand(holder) < 0.5 ? pick(holder, RIVAL_CLUBS[div]).name : null;
    out.push({
      id: newId(state, 'c'),
      unit: u,
      scouted: false,
      price,
      watched: false,
      sellerClubName: seller,
      loanFee: Math.round(price * 0.12 / 10) * 10,
    });
  }
  state.market.candidates = out;
  // 유물·스태프
  const relicCount = 4;
  const relics = [];
  for (let i = 0; i < relicCount; i++) {
    const r = pick(holder, RELICS);
    const disc = 1 - staffBonus(state, 'treasure');
    relics.push({ id: newId(state, 'mr'), relicId: r.id, name: r.name, rarity: r.rarity, price: Math.round(r.price * disc), desc: r.desc });
  }
  state.market.relics = relics;
  const staff = [];
  const types = Object.keys(STAFF_TYPES);
  for (let i = 0; i < 3; i++) {
    const type = pick(holder, types);
    const rarity = weightedPick(holder, [{ r: 'T1', weight: 55 }, { r: 'T2', weight: 30 }, { r: 'T3', weight: 12 }, { r: 'T4', weight: 3 }]).r;
    const bonusPct = { T1: 10, T2: 18, T3: 28, T4: 40 }[rarity];
    staff.push({
      id: newId(state, 'ms'),
      type,
      name: pick(holder, STAFF_NAMES[type]),
      rarity,
      price: { T1: 600, T2: 1500, T3: 3500, T4: 7000 }[rarity],
      bonusPct,
      desc: `${STAFF_TYPES[type].desc} (+${bonusPct}%)`,
      wage: Math.round(bonusPct * 3),
    });
  }
  state.market.staff = staff;
}

function scoutCost(state) {
  return Math.round(SCOUT_COST * (1 - 0.1 * (facLevel(state, 'scout') - 1)) * (1 - staffBonus(state, 'scout')));
}

function canSpend(state, amount) {
  return state.club.gold >= amount && state.club.gold >= 0;
}

function addToRoster(state, u) {
  if (state.roster.length >= rosterCap(state)) {
    return false;
  }
  u.form = Math.max(u.form, 70);
  state.roster.push(u);
  return true;
}

// ─────────────────────────────────────────────────────────────
// 드래프트 컵
// ─────────────────────────────────────────────────────────────
function enterDraft(state, cmd) {
  if (state.schedule.draftCooldown > 0) {
    return fail(`드래프트 컵 쿨다운 ${state.schedule.draftCooldown}주`, state);
  }
  if (state.draft && state.draft.active) {
    return fail('이미 드래프트 진행 중', state);
  }
  if (cmd.size !== undefined && cmd.size !== 3 && cmd.size !== 5) {
    return fail('드래프트 규모는 3 또는 5여야 한다', state);
  }
  const size = cmd.size === 3 ? 3 : 5;
  const holder = { rng: hashSeed(state.seed, 'draft', state.club.season, state.club.week, state.matchCounter) || 1 };
  const lvl = DIVISION_LEVEL[state.club.division] + 2;
  const pool = [];
  for (let i = 0; i < size * 2 + 4; i++) {
    const u = makeUnit(state, holder, { level: Math.max(1, lvl + randInt(holder, -1, 2)), quality: randInt(holder, 1, 3) });
    pool.push({ id: newId(state, 'dp'), unit: u, power: unitPower(u) });
  }
  state.draft = { active: true, size, phase: 'picking', pool, playerPicks: [], aiPicks: [], round: 1, won: false, rngSeed: holder.rng };
  return okRes(state, [{ type: 'draftStart', size }]);
}

function draftPick(state, cmd) {
  const d = state.draft;
  if (!d || !d.active || d.phase !== 'picking') {
    return fail('드래프트 픽 단계가 아니다', state);
  }
  const idx = d.pool.findIndex((p) => p.id === cmd.candidateId);
  if (idx < 0) {
    return fail('풀에 없는 선수', state);
  }
  d.playerPicks.push(d.pool[idx]);
  d.pool.splice(idx, 1);
  // AI가 번갈아 최강 선수 픽
  if (d.aiPicks.length < d.size && d.pool.length) {
    let bi = 0;
    for (let i = 1; i < d.pool.length; i++) {
      if (d.pool[i].power > d.pool[bi].power) {
        bi = i;
      }
    }
    d.aiPicks.push(d.pool[bi]);
    d.pool.splice(bi, 1);
  }
  if (d.playerPicks.length >= d.size) {
    d.phase = 'ready';
  }
  return okRes(state, [{ type: 'draftPicked', candidateId: cmd.candidateId }]);
}

function startDraftBattle(state) {
  const d = state.draft;
  if (!d || !d.active || d.phase !== 'ready') {
    return fail('드래프트 경기를 시작할 수 없다', state);
  }
  if (state.battle && !state.battle.finished) {
    return fail('진행 중인 경기가 있다', state);
  }
  const roundName = { 1: '8강', 2: '4강', 3: '결승' }[d.round];
  const homeSpecs = d.playerPicks.map((p) => ({ ...specFromUnit(state, p.unit), unitId: null }));
  const holder = { rng: hashSeed(d.rngSeed, d.round) || 1 };
  const oppSpecs = d.aiPicks.map((p) => {
    const s = { ...specFromUnit(state, p.unit), unitId: null };
    s.level += d.round - 1;
    return s;
  });
  while (oppSpecs.length < d.size) {
    const u = makeUnit(state, holder, { level: DIVISION_LEVEL[state.club.division] + d.round, quality: 1 });
    oppSpecs.push({ ...specFromUnit(state, u), unitId: null });
  }
  const home = aiLineup(homeSpecs);
  home.forEach((h, i) => {
    h.spec.draftIdx = i;
  });
  state.matchCounter += 1;
  const b = createBattle({
    mode: 'draft',
    title: `드래프트 컵 ${roundName}`,
    opponentName: `드래프트 ${roundName} 상대`,
    home,
    away: aiLineup(oppSpecs),
    seed: hashSeed(state.seed, 'draftB', d.round, state.matchCounter),
    seasonMods: battleSeasonMods(state),
    autoOrder: !!state.club.featureUp.autoOrder,
    mapId: mapIdForMatch(state, 'draft'),
  });
  b.homeUnitIds = [];
  state.battle = b;
  d.phase = 'bracket';
  return okRes(state, [{ type: 'matchStart', mode: 'draft', title: b.title, opponentName: b.opponentName }]);
}

function draftAfterBattle(state, result, events) {
  const d = state.draft;
  if (!d) {
    return;
  }
  if (result === 'win') {
    if (d.round >= 3) {
      d.won = true;
      d.phase = 'claim';
      events.push({ type: 'draftWon' });
      log(state, '드래프트 컵 우승! 드래프트 선수 1명을 영입할 수 있다');
    } else {
      d.round += 1;
      d.phase = 'ready';
    }
  } else {
    d.phase = 'done';
    d.active = false;
    state.schedule.draftCooldown = 2;
    log(state, `드래프트 컵 ${{ 1: '8강', 2: '4강', 3: '결승' }[d.round]} 탈락`);
  }
}

function claimDraftWinner(state, cmd) {
  const d = state.draft;
  if (!d || d.phase !== 'claim') {
    return fail('영입할 드래프트 보상이 없다', state);
  }
  const p = d.playerPicks.find((x) => x.id === cmd.unitId || x.unit.id === cmd.unitId);
  if (!p) {
    return fail('드래프트 픽에 없는 선수', state);
  }
  if (!addToRoster(state, clone(p.unit))) {
    return fail('로스터 정원이 가득 찼다(본부 업그레이드 필요)', state);
  }
  d.phase = 'done';
  d.active = false;
  state.schedule.draftCooldown = 3;
  log(state, `드래프트 우승 보상으로 ${p.unit.name} 영입`);
  return okRes(state, [{ type: 'unitJoined', unitId: p.unit.id }]);
}

// ─────────────────────────────────────────────────────────────
// 주 진행
// ─────────────────────────────────────────────────────────────
function autoPlay(state, mode, events) {
  const r = startMatch(state, { mode, autoFill: true });
  if (!r.ok) {
    return;
  }
  const sink = [];
  runToEnd(state.battle, sink);
  settleBattle(state, state.battle, events);
  events.push({ type: 'autoPlayed', mode, winner: state.battle.winner });
}

function advanceWeek(state) {
  const events = [];
  if (state.battle && !state.battle.finished) {
    const sink = [];
    if (!state.battle.done) {
      runToEnd(state.battle, sink);
    }
    settleBattle(state, state.battle, events);
  }
  state.battle = null;
  const sc = state.schedule;
  const freeBoard = !!state.club.freeBoard;
  // 의무 경기 자동 진행(라카즈엘 대리 지휘) — A안 자유 매치 보드에서는 건너뛴다(Y-465)
  if (!freeBoard) {
    if (!sc.leagueDone) {
      autoPlay(state, 'league', events);
    }
    if (sc.league8Due && !sc.league8Done) {
      autoPlay(state, 'league8', events);
    }
    if (sc.cupDue && !sc.cupDone) {
      autoPlay(state, 'cup', events);
    }
  }
  state.battle = null;
  if (state.draft && state.draft.active && state.draft.phase === 'bracket') {
    state.draft.phase = 'ready';
  }
  // 특별 대회 결과
  if (sc.specialEntered) {
    resolveSpecial(state, events);
  }
  // 선수 주간 처리
  const playedIds = new Set();
  if (freeBoard) {
    // 자유 보드: 이번 턴 실제 출전 선수만 휴식 회복 감소(아카데미전이면 1군이 쉰다)
    for (const id of sc.lastBoardUnitIds || []) {
      playedIds.add(id);
    }
    sc.lastBoardUnitIds = [];
  } else {
    for (const s of state.lineups.league5) {
      playedIds.add(s.unitId);
    }
  }
  const fin = state.club.weekFinance;
  for (const u of state.roster.slice()) {
    if (u.injuryWeeks > 0) {
      u.injuryWeeks -= 1;
      if (u.injuryWeeks === 0) {
        log(state, `${u.name} 부상 회복`);
      }
    }
    if (u.reclassWeeks > 0) {
      u.reclassWeeks -= 1;
      if (u.reclassWeeks === 0 && u.reclassTo) {
        completeReclass(state, u, events);
      }
    }
    if (u.academyRestWeeks > 0) {
      u.academyRestWeeks -= 1;
    }
    const rec = 6 + 2 * (facLevel(state, 'infirmary') - 1) + Math.round(staffBonus(state, 'medical') * 20);
    u.form = Math.min(100, u.form + (playedIds.has(u.id) ? 2 : rec));
    if (u.training) {
      const xp = Math.round(50 * (1 + 0.15 * (facLevel(state, 'training') - 1) + staffBonus(state, 'training')));
      gainXp(state, u, xp, events);
      u.form = Math.max(30, u.form - 4);
    }
    if (u.loanedWeeks > 0) {
      u.loanedWeeks -= 1;
      if (u.loanedWeeks === 0) {
        state.roster = state.roster.filter((x) => x.id !== u.id);
        unequipAll(state, u);
        log(state, `임대 종료: ${u.name} 복귀`);
      }
    }
    refreshValue(u);
  }
  // 재정
  const sponsor = Math.round(150 + 50 * (5 - state.club.division) + state.club.renown * 0.5);
  state.club.gold += sponsor;
  fin.sponsor += sponsor;
  if (state.club.featureUp.weeklyWages) {
    let wages = 0;
    for (const u of state.roster) {
      if (!u.isBel) {
        wages += u.wage;
      }
    }
    for (const s of state.club.staff) {
      wages += s.wage || 0;
    }
    state.club.gold -= wages;
    fin.wages += wages;
  }
  fin.net = fin.sponsor + fin.prize + fin.sales - fin.wages;
  state.club.lastFinance = { ...fin };
  state.club.weekFinance = { sponsor: 0, prize: 0, sales: 0, wages: 0, net: 0 };
  if (sc.draftCooldown > 0) {
    sc.draftCooldown -= 1;
  }
  // 주 넘김
  const prevWeek = state.club.week;
  if (prevWeek === LEAGUE8_FINAL_WEEK) {
    setupCup(state);
  }
  if (prevWeek >= SEASON_WEEKS) {
    endSeason(state, events);
  } else {
    state.club.week += 1;
  }
  // W15 시즌 변형 규칙 교체(시즌 2부터)
  if (state.club.season >= 2 && state.club.week === 15) {
    rollSeasonModifier(state, true);
  }
  refreshMarket(state, false);
  // 결원 시 라인업 자동 보정
  for (const key of ['league5', 'league8', 'academy3']) {
    state.lineups[key] = state.lineups[key].filter((s) => findUnit(state, s.unitId));
    if (state.lineups[key].length < LINEUP_CAP[key]) {
      autoLineup(state, key);
    }
  }
  refreshWeek(state);
  events.push({ type: 'weekAdvanced', season: state.club.season, week: state.club.week });
  return okRes(state, events);
}

function rollSeasonModifier(state, swap) {
  const prev = state.club.seasonModifier ? state.club.seasonModifier.id : null;
  const cands = SEASON_MODIFIERS.filter((m) => m.id !== prev);
  const m = pick(state, cands);
  state.club.seasonModifier = { id: m.id, name: m.name, desc: m.desc };
  log(state, `${swap ? '시즌 변형 규칙 교체' : '시즌 변형 규칙'}: 「${m.name}」 ${m.desc}`);
}

function endSeason(state, events) {
  const sorted = sortStandings(state.standings.divisionClubs);
  const rank = sorted.findIndex((c) => c.isPlayer) + 1;
  const me = sorted[rank - 1];
  const oldDiv = state.club.division;
  let newDiv = oldDiv;
  let promoted = false;
  let relegated = false;
  const freeBoard = !!state.club.freeBoard;
  // 자유 보드(Y-465): 디비전은 승급 보스전으로만 오르고 순위 강등·승격은 없다
  if (!freeBoard && rank <= 4 && oldDiv > 1) {
    newDiv = oldDiv - 1;
    promoted = true;
  } else if (!freeBoard && rank >= 7 && oldDiv < 4) {
    newDiv = oldDiv + 1;
    relegated = true;
  }
  const champion = !freeBoard && rank === 1;
  if (champion) {
    state.club.trophies.push(`S${state.club.season} ${oldDiv}부 리그 우승`);
  }
  if (oldDiv === 1 && champion) {
    state.club.storyMilestone.cleared = true;
    log(state, '용사 파티 올스타를 꺾었다! 마왕성 탈환!');
  }
  // 개인상
  let mvp = null;
  for (const u of state.roster) {
    if (!mvp || u.career.mvps > mvp.career.mvps) {
      mvp = u;
    }
  }
  let topKill = null;
  for (const u of state.roster) {
    if (!topKill || u.career.kills > topKill.career.kills) {
      topKill = u;
    }
  }
  const summary = {
    season: state.club.season,
    division: oldDiv,
    rank,
    record: { w: me.w, d: me.d, l: me.l, pts: me.pts },
    promoted,
    relegated,
    newDivision: newDiv,
    champion,
    cupResult: state.club.trophies.includes(`S${state.club.season} 챔피언스 컵`) ? '우승' : '탈락/미진출',
    awards: {
      mvp: mvp ? { unitId: mvp.id, name: mvp.name, mvps: mvp.career.mvps } : null,
      topKiller: topKill ? { unitId: topKill.id, name: topKill.name, kills: topKill.career.kills } : null,
    },
    storyCleared: state.club.storyMilestone.cleared,
    freeBoard,
  };
  state.schedule.seasonSummary = summary;
  events.push({ type: 'seasonEnd', summary });
  log(state, `시즌 ${state.club.season} 종료 — ${oldDiv}부 ${rank}위${promoted ? ' · 승격!' : relegated ? ' · 강등' : ''}`);
  state.club.season += 1;
  state.club.week = 1;
  state.club.division = newDiv;
  setupDivision(state);
  setupLeague8(state);
  state.schedule.cupAlive = false;
  state.schedule.cupBracket = [];
  state.schedule.cupStage = null;
  rollSeasonModifier(state, false);
}

function resolveSpecial(state, events) {
  const sc = state.schedule;
  const t = SPECIAL_TOURNAMENTS.find((x) => x.id === sc.specialEntered);
  sc.specialEntered = null;
  sc.specialOptions = [];
  if (!t) {
    return;
  }
  const best = state.roster.slice().sort((a, b) => unitPower(b) - unitPower(a))[0];
  const myPow = best ? unitPower(best) : 10;
  const oppPow = 20 + DIVISION_LEVEL[state.club.division] * 8;
  const win = rand(state) < myPow / (myPow + oppPow) + 0.1;
  if (win) {
    state.club.gold += t.reward.gold || 0;
    state.club.weekFinance.prize += t.reward.gold || 0;
    state.club.tomes += t.reward.tomes || 0;
    state.club.renown += t.reward.renown || 0;
    if (t.reward.relic && state.club.relicBag.length < vaultCap(state)) {
      const r = pick(state, RELICS);
      state.club.relicBag.push({ uid: newId(state, 'r'), relicId: r.id });
    }
    log(state, `특별 대회 「${t.name}」 우승!`);
  } else {
    state.club.gold += 200;
    state.club.weekFinance.prize += 200;
    log(state, `특별 대회 「${t.name}」 참가상 200G`);
  }
  events.push({ type: 'specialResult', tournamentId: t.id, win });
}

// ─────────────────────────────────────────────────────────────
// 전직
// ─────────────────────────────────────────────────────────────
function reclassUnit(state, cmd) {
  const u = findUnit(state, cmd.unitId);
  if (!u) {
    return fail('선수를 찾을 수 없다', state);
  }
  const target = CLASS_BY_ID[cmd.targetClassId];
  if (!target) {
    return fail('알 수 없는 직업', state);
  }
  if (target.id === u.classId) {
    return fail('이미 같은 직업이다', state);
  }
  if (u.finalClassId) {
    return fail('최종 전직한 선수는 원석 개조를 할 수 없다', state);
  }
  if (u.reclassWeeks > 0) {
    return fail('이미 전직 훈련 중이다', state);
  }
  if (cmd.inheritSkillId && !u.skills.find((s) => s.skillId === cmd.inheritSkillId)) {
    return fail('계승할 스킬을 보유하고 있지 않다', state);
  }
  const events = [];
  if (u.isBel) {
    // 벨: 무료 자유 전직(즉시)
    u.reclassTo = { classId: target.id, inheritSkillId: cmd.inheritSkillId || null };
    completeReclass(state, u, events);
    return okRes(state, events);
  }
  if (!canSpend(state, RECLASS_COST)) {
    return fail(`골드 부족(원석 개조 ${RECLASS_COST}G, 적자 중에는 불가)`, state);
  }
  state.club.gold -= RECLASS_COST;
  u.reclassTo = { classId: target.id, inheritSkillId: cmd.inheritSkillId || null };
  completeReclass(state, u, events);
  u.reclassWeeks = 1;
  log(state, `${u.name} 원석 개조 전직 완료 → ${target.name} (적응 훈련 1주)`);
  events.push({ type: 'reclassStarted', unitId: u.id, targetClassId: target.id });
  return okRes(state, events);
}

function completeReclass(state, u, events) {
  const target = CLASS_BY_ID[u.reclassTo.classId];
  const inheritId = u.reclassTo.inheritSkillId;
  const oldCls = CLASS_BY_ID[u.classId];
  // 능력치: 직업 기본값 차이만큼 이동(키운 만큼은 유지)
  for (const k of ['hp', 'pwr', 'def', 'spd', 'mp', 'sp', 'mpRegen', 'spRegen']) {
    u.stats[k] = Math.max(1, Math.round((u.stats[k] - oldCls.base[k] + target.base[k]) * 10) / 10);
  }
  u.stats.hp = Math.round(u.stats.hp);
  const newSkills = skillsForLevel(target, u.level);
  if (inheritId) {
    const old = u.skills.find((s) => s.skillId === inheritId);
    const inheritedEntry = {
      skillId: inheritId,
      level: old ? old.level : 1,
      spec: old ? old.spec : null,
      // 새 직업 주 자원으로 자동 환산
      resourceOverride: SKILLS[inheritId].resource !== target.resource ? target.resource : null,
    };
    if (!newSkills.find((s) => s.skillId === inheritId)) {
      newSkills.push(inheritedEntry);
    }
    u.inheritedSkillId = inheritId;
  } else {
    u.inheritedSkillId = null;
  }
  u.classId = target.id;
  u.skills = newSkills.slice(0, MAX_SKILLS);
  u.tactics.skillTimings = {};
  for (const s of u.skills) {
    u.tactics.skillTimings[s.skillId] = 'default';
  }
  // 기본 대표 전술이 새 직업 추천 목록에 없으면 새 직업 기본 대표 전술로 교체(맞춤 전술은 유지)
  const curPreset = u.tactics.presetId;
  if (!curPreset || (TACTIC_PRESET_BY_ID[curPreset] && !(CLASS_PRESET_IDS[target.id] || []).includes(curPreset))) {
    const np = classDefaultPreset(target.id);
    if (np) {
      u.tactics = { ...u.tactics, ...presetTacticFields(np) };
    }
  }
  u.reclassTo = null;
  u.reclassWeeks = 0;
  refreshValue(u);
  events.push({ type: 'reclassDone', unitId: u.id, classId: target.id, inheritedSkillId: u.inheritedSkillId });
  log(state, `${u.name} → ${target.name} 전직 완료${u.inheritedSkillId ? ` (「${SKILLS[u.inheritedSkillId].name}」 계승)` : ''}`);
}

function promoteFinalClass(state, cmd) {
  const u = findUnit(state, cmd.unitId);
  if (!u) {
    return fail('선수를 찾을 수 없다', state);
  }
  const f = FINAL_BY_ID[cmd.finalClassId];
  if (!f) {
    return fail('알 수 없는 최종 전직', state);
  }
  if (u.finalClassId) {
    return fail('이미 최종 전직했다', state);
  }
  if (f.belOnly && !u.isBel) {
    return fail('마왕은 벨 전용이다', state);
  }
  if (u.isBel && f.id !== 'demonLord') {
    return fail('벨의 최종 전직은 마왕이다', state);
  }
  if (u.level < f.reqLevel) {
    return fail(`Lv ${f.reqLevel} 필요`, state);
  }
  if (Array.isArray(f.from) && !f.from.includes(u.classId)) {
    return fail(`${f.name}은(는) 이 직업에서 전직할 수 없다`, state);
  }
  u.finalClassId = f.id;
  if (!u.skills.find((s) => s.skillId === f.skillId)) {
    if (u.skills.length >= MAX_SKILLS) {
      u.skills.pop();
    }
    u.skills.push({ skillId: f.skillId, level: 1, spec: null });
    u.tactics.skillTimings[f.skillId] = 'default';
  }
  refreshValue(u);
  log(state, `${u.name} 최종 전직 — 「${f.name}」 각성!`);
  return okRes(state, [{ type: 'finalClass', unitId: u.id, finalClassId: f.id }]);
}

// ─────────────────────────────────────────────────────────────
// 유물
// ─────────────────────────────────────────────────────────────
function unequipAll(state, u) {
  u.relics = [null, null];
}

function equipRelic(state, cmd) {
  const u = findUnit(state, cmd.unitId);
  if (!u) {
    return fail('선수를 찾을 수 없다', state);
  }
  const slot = cmd.slot === 1 ? 1 : 0;
  if (cmd.relicId == null) {
    u.relics[slot] = null;
    return okRes(state);
  }
  const equipped = new Set();
  for (const r of state.roster) {
    for (const x of r.relics) {
      if (x) {
        equipped.add(x);
      }
    }
  }
  let item = state.club.relicBag.find((r) => r.uid === cmd.relicId);
  if (!item) {
    item = state.club.relicBag.find((r) => r.relicId === cmd.relicId && !equipped.has(r.uid));
  }
  if (!item) {
    return fail('보관함에 없는 유물', state);
  }
  // 다른 선수가 끼고 있으면 해제
  for (const r of state.roster) {
    r.relics = r.relics.map((x) => (x === item.uid ? null : x));
  }
  u.relics[slot] = item.uid;
  return okRes(state);
}

function autoOptimizeRelics(state) {
  for (const u of state.roster) {
    u.relics = [null, null];
  }
  const rank = { T1: 1, T2: 2, T3: 3, T4: 4 };
  const bag = state.club.relicBag.slice().sort((a, b) => rank[RELIC_BY_ID[b.relicId].rarity] - rank[RELIC_BY_ID[a.relicId].rarity] || (a.uid < b.uid ? -1 : 1));
  const starters = state.lineups.league5.map((s) => findUnit(state, s.unitId)).filter(Boolean);
  const order = [...starters, ...state.roster.filter((u) => !starters.includes(u))];
  const prefer = (u, relicId) => {
    const role = CLASS_BY_ID[u.classId].role;
    const table = {
      tank: ['guardianOath', 'thornMail', 'lastStand', 'phoenixFeather', 'emberCloak', 'mirrorShield'],
      melee: ['vampFang', 'critLens', 'bloodFeast', 'thunderTriad', 'swiftBoots', 'phoenixFeather'],
      ranged: ['critLens', 'thunderTriad', 'echoRune', 'quickStart', 'manaSpring', 'lastStand'],
      support: ['manaSpring', 'echoRune', 'quickStart', 'mirrorShield', 'lastStand', 'guardianOath'],
    }[role];
    const i = table.indexOf(relicId);
    return i < 0 ? 10 : i;
  };
  const used = new Set();
  for (let slot = 0; slot < 2; slot++) {
    for (const u of order) {
      let best = null;
      let bs = 1e9;
      for (const r of bag) {
        if (used.has(r.uid) || u.relics.some((x) => x && state.club.relicBag.find((q) => q.uid === x)?.relicId === r.relicId)) {
          continue;
        }
        const s = prefer(u, r.relicId) - rank[RELIC_BY_ID[r.relicId].rarity] * 2;
        if (s < bs) {
          bs = s;
          best = r;
        }
      }
      if (best) {
        u.relics[slot] = best.uid;
        used.add(best.uid);
      }
    }
  }
  return okRes(state, [{ type: 'relicsOptimized', count: used.size }]);
}

// ─────────────────────────────────────────────────────────────
// 명령 디스패처
// ─────────────────────────────────────────────────────────────
function validateSlots(state, mode, slots) {
  const cap = LINEUP_CAP[mode];
  if (!cap) {
    return '알 수 없는 라인업 모드';
  }
  if (!Array.isArray(slots) || slots.length > cap) {
    return `라인업은 최대 ${cap}명`;
  }
  const ids = new Set();
  const pos = new Set();
  for (const s of slots) {
    if (!findUnit(state, s.unitId)) {
      return `없는 선수 ${s.unitId}`;
    }
    if (ids.has(s.unitId)) {
      return '같은 선수를 두 번 넣을 수 없다';
    }
    ids.add(s.unitId);
    const row = s.row | 0;
    const col = s.col | 0;
    if (row < 0 || row > 2 || col < 0 || col > 4) {
      return '진형 칸이 범위를 벗어났다(3×5)';
    }
    const k = `${row}:${col}`;
    if (pos.has(k)) {
      return '같은 칸에 두 선수를 둘 수 없다';
    }
    pos.add(k);
    if (s.opening && !OPENINGS.includes(s.opening)) {
      return `알 수 없는 오프닝 행동 ${s.opening}`;
    }
  }
  return null;
}

// ─────────────────────────────────────────────────────────────
// 대표 전술·맞춤 전술(Y-464 · ARENA-F4)
// ─────────────────────────────────────────────────────────────
// 매크로 규칙 검증: 배열·최대 3줄·유효 조건/행동 ID만 허용. 잘못되면 null
function validRules(rules) {
  if (!Array.isArray(rules) || rules.length > MACRO_MAX_RULES) {
    return null;
  }
  const out = [];
  for (const r of rules) {
    if (
      !r || typeof r !== 'object' || Array.isArray(r)
      || typeof r.cond !== 'string' || !Object.prototype.hasOwnProperty.call(MACRO_COND_BY_ID, r.cond)
      || typeof r.action !== 'string' || !Object.prototype.hasOwnProperty.call(MACRO_ACTION_BY_ID, r.action)
    ) {
      return null;
    }
    out.push({ cond: r.cond, action: r.action });
  }
  return out;
}

function findTacticPreset(state, presetId) {
  if (typeof presetId !== 'string') {
    return null;
  }
  if (Object.prototype.hasOwnProperty.call(TACTIC_PRESET_BY_ID, presetId)) {
    return TACTIC_PRESET_BY_ID[presetId];
  }
  return (state.club.customTactics || []).find((t) => t.id === presetId) || null;
}

// 맞춤 전술 입력을 검증해 정규화한다. 오류면 { error }
function normalizeCustomTactic(input, base) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return { error: '전술 형식 오류' };
  }
  const out = base ? clone(base) : {
    icon: '⭐',
    behavior: null,
    aggression: 2,
    teamwork: 2,
    targetPriority: 'nearest',
    engageRange: 'default',
    comboRole: 'adaptive',
    protectBackline: false,
    rules: [],
  };
  if (input.name !== undefined || !base) {
    const name = typeof input.name === 'string' ? input.name.trim() : '';
    if (!name) {
      return { error: '전술 이름이 비어 있다' };
    }
    out.name = name.slice(0, TACTIC_NAME_MAX);
  }
  if (input.icon !== undefined) {
    if (typeof input.icon !== 'string' || !input.icon.trim()) {
      return { error: '아이콘 형식 오류' };
    }
    out.icon = input.icon.trim().slice(0, 4);
  }
  if (input.behavior !== undefined) {
    if (input.behavior !== null && (typeof input.behavior !== 'string' || !TACTIC_BEHAVIORS.includes(input.behavior))) {
      return { error: '알 수 없는 대표 행동' };
    }
    out.behavior = input.behavior;
  }
  if (input.aggression !== undefined) {
    if (typeof input.aggression !== 'number' || !Number.isFinite(input.aggression)) {
      return { error: '공격성 형식 오류' };
    }
    out.aggression = Math.max(0, Math.min(4, input.aggression | 0));
  }
  if (input.teamwork !== undefined) {
    if (typeof input.teamwork !== 'number' || !Number.isFinite(input.teamwork)) {
      return { error: '팀워크 형식 오류' };
    }
    out.teamwork = Math.max(0, Math.min(4, input.teamwork | 0));
  }
  if (input.targetPriority !== undefined) {
    if (!TARGET_PRIORITIES.includes(input.targetPriority)) {
      return { error: '알 수 없는 표적 우선순위' };
    }
    out.targetPriority = input.targetPriority;
  }
  if (input.engageRange !== undefined) {
    if (!ENGAGE_RANGES.includes(input.engageRange)) {
      return { error: '알 수 없는 교전 거리' };
    }
    out.engageRange = input.engageRange;
  }
  if (input.comboRole !== undefined) {
    if (!COMBO_ROLES.includes(input.comboRole)) {
      return { error: '알 수 없는 콤보 역할' };
    }
    out.comboRole = input.comboRole;
  }
  if (input.protectBackline !== undefined) {
    if (typeof input.protectBackline !== 'boolean') {
      return { error: '후방 보호 형식 오류' };
    }
    out.protectBackline = input.protectBackline;
  }
  if (input.rules !== undefined) {
    const rules = validRules(input.rules);
    if (!rules) {
      return { error: `매크로는 최대 ${MACRO_MAX_RULES}줄, 유효한 조건·행동만 쓸 수 있다` };
    }
    out.rules = rules;
  }
  return { tactic: out };
}

function nextCustomTacticId(state) {
  let n = 0;
  for (const t of state.club.customTactics) {
    const m = /^ct_(\d+)$/.exec(t.id);
    if (m) {
      n = Math.max(n, Number(m[1]));
    }
  }
  return `ct_${n + 1}`;
}

function saveCustomTactic(state, cmd) {
  const list = state.club.customTactics;
  const input = cmd.tactic;
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return fail('전술 형식 오류', state);
  }
  const existing = typeof input.id === 'string' ? list.find((t) => t.id === input.id) : null;
  if (!existing && list.length >= MAX_CUSTOM_TACTICS) {
    return fail(`맞춤 전술은 최대 ${MAX_CUSTOM_TACTICS}개까지 저장할 수 있다`, state);
  }
  const r = normalizeCustomTactic(input, existing);
  if (r.error) {
    return fail(r.error, state);
  }
  let id;
  if (existing) {
    id = existing.id;
    Object.assign(existing, r.tactic, { id });
    // 같은 맞춤 전술을 쓰고 있는 모든 선수의 실제 전술도 즉시 동기화
    const synced = presetTacticFields(existing);
    for (const u of state.roster) {
      if (u.tactics && u.tactics.presetId === id) {
        const skillTimings = { ...(u.tactics.skillTimings || {}) };
        u.tactics = { ...u.tactics, ...synced, skillTimings };
      }
    }
  } else {
    id = nextCustomTacticId(state);
    list.push({ id, ...r.tactic });
  }
  log(state, `맞춤 전술 「${r.tactic.name}」 ${existing ? '수정' : '저장'}`);
  return okRes(state, [{ type: 'customTacticSaved', tacticId: id, updated: !!existing }], { tacticId: id });
}

function deleteCustomTactic(state, cmd) {
  const list = state.club.customTactics;
  const idx = list.findIndex((t) => t.id === cmd.tacticId);
  if (idx < 0) {
    return fail('맞춤 전술을 찾을 수 없다', state);
  }
  const [removed] = list.splice(idx, 1);
  let cleared = 0;
  for (const u of state.roster) {
    if (u.tactics && u.tactics.presetId === removed.id) {
      u.tactics.presetId = null;
      cleared += 1;
    }
  }
  log(state, `맞춤 전술 「${removed.name}」 삭제`);
  return okRes(state, [{ type: 'customTacticDeleted', tacticId: removed.id, clearedUnits: cleared }]);
}

function applyTacticPreset(state, cmd) {
  const u = findUnit(state, cmd.unitId);
  if (!u) {
    return fail('선수를 찾을 수 없다', state);
  }
  const preset = findTacticPreset(state, cmd.presetId);
  if (!preset) {
    return fail('알 수 없는 전술', state);
  }
  const skillTimings = { ...((u.tactics && u.tactics.skillTimings) || {}) };
  u.tactics = { ...u.tactics, ...presetTacticFields(preset), skillTimings };
  return okRes(state, [{ type: 'tacticApplied', unitId: u.id, presetId: preset.id }]);
}

export function applyCommand(state, cmd) {
  if (!cmd || typeof cmd.type !== 'string') {
    return fail('명령 형식 오류', state);
  }
  const c = state.club;
  const b = state.battle;
  switch (cmd.type) {
    case 'dismissIntro':
      c.introSeen = true;
      return okRes(state);
    case 'setFeatureUp': {
      if (cmd.key !== 'weeklyWages' && cmd.key !== 'autoOrder') {
        return fail('알 수 없는 스위치', state);
      }
      if (cmd.key === 'autoOrder') {
        c.featureUp.autoOrder = !!cmd.value;
        if (b) {
          b.autoOrder = c.featureUp.autoOrder;
        }
        log(state, `열기 100% 자동 작전 ${c.featureUp.autoOrder ? '켜짐' : '꺼짐'}`);
        return okRes(state);
      }
      c.featureUp.weeklyWages = !!cmd.value;
      log(state, `주급 모드 ${c.featureUp.weeklyWages ? '켜짐' : '꺼짐'}`);
      return okRes(state);
    }
    case 'startMatch':
      return startMatch(state, cmd);
    case 'setBattlePause': {
      if (!b || b.finished) {
        return fail('진행 중인 경기가 없다', state);
      }
      const events = [];
      setPaused(b, cmd.paused, events);
      return okRes(state, events);
    }
    case 'setBattleSpeed': {
      if (!b || b.finished) {
        return fail('진행 중인 경기가 없다', state);
      }
      setSpeed(b, cmd.speed);
      return okRes(state);
    }
    case 'issueOrder': {
      if (!b || b.finished) {
        return fail('진행 중인 경기가 없다', state);
      }
      const events = [];
      const r = battleIssueOrder(b, cmd.orderId, events);
      if (!r.ok) {
        return fail(r.reason, state);
      }
      return okRes(state, events, { queued: !!r.queued });
    }
    case 'finishMatch':
      return finishMatch(state, cmd);
    case 'advanceWeek':
      return advanceWeek(state);
    case 'startBoardMatch':
      return startBoardMatch(state, cmd);
    case 'startBossMatch':
      return startBossMatch(state, cmd);
    case 'refreshMatchBoard':
      return refreshMatchBoard(state);
    case 'setLineup': {
      const err = validateSlots(state, cmd.mode, cmd.slots);
      if (err) {
        return fail(err, state);
      }
      state.lineups[cmd.mode] = cmd.slots.map((s) => ({ unitId: s.unitId, row: s.row | 0, col: s.col | 0, opening: s.opening || 'default' }));
      return okRes(state);
    }
    case 'setUnitTactics': {
      const u = findUnit(state, cmd.unitId);
      if (!u) {
        return fail('선수를 찾을 수 없다', state);
      }
      if (!cmd.tactics || typeof cmd.tactics !== 'object' || Array.isArray(cmd.tactics)) {
        return fail('전술 형식 오류', state);
      }
      const t = cmd.tactics;
      const nt = { ...u.tactics };
      let customChanged = false;
      if (t.aggression !== undefined) {
        if (typeof t.aggression !== 'number' || !Number.isFinite(t.aggression)) {
          return fail('공격성 형식 오류', state);
        }
        nt.aggression = Math.max(0, Math.min(4, t.aggression | 0));
        if (nt.aggression !== u.tactics.aggression) customChanged = true;
      }
      if (t.teamwork !== undefined) {
        if (typeof t.teamwork !== 'number' || !Number.isFinite(t.teamwork)) {
          return fail('팀워크 형식 오류', state);
        }
        nt.teamwork = Math.max(0, Math.min(4, t.teamwork | 0));
        if (nt.teamwork !== u.tactics.teamwork) customChanged = true;
      }
      if (t.targetPriority !== undefined) {
        if (typeof t.targetPriority !== 'string' || !TARGET_PRIORITIES.includes(t.targetPriority)) {
          return fail('알 수 없는 표적 우선순위', state);
        }
        nt.targetPriority = t.targetPriority;
        if (nt.targetPriority !== u.tactics.targetPriority) customChanged = true;
      }
      if (t.engageRange !== undefined) {
        if (typeof t.engageRange !== 'string' || !ENGAGE_RANGES.includes(t.engageRange)) {
          return fail('알 수 없는 교전 거리', state);
        }
        nt.engageRange = t.engageRange;
        if (nt.engageRange !== u.tactics.engageRange) customChanged = true;
      }
      if (t.comboRole !== undefined) {
        if (typeof t.comboRole !== 'string' || !COMBO_ROLES.includes(t.comboRole)) {
          return fail('알 수 없는 콤보 역할', state);
        }
        nt.comboRole = t.comboRole;
        if (nt.comboRole !== u.tactics.comboRole) customChanged = true;
      }
      if (t.protectBackline !== undefined) {
        if (typeof t.protectBackline !== 'boolean') {
          return fail('후방 보호 형식 오류', state);
        }
        nt.protectBackline = t.protectBackline;
        if (nt.protectBackline !== u.tactics.protectBackline) customChanged = true;
      }
      if (t.skillTimings !== undefined) {
        if (!t.skillTimings || typeof t.skillTimings !== 'object' || Array.isArray(t.skillTimings)) {
          return fail('스킬 타이밍 형식 오류', state);
        }
        nt.skillTimings = { ...nt.skillTimings };
        for (const [k, v] of Object.entries(t.skillTimings)) {
          if (['open', 'default', 'save', 'emergency'].includes(v)) {
            nt.skillTimings[k] = v;
          }
        }
      }
      // 대표 행동·매크로·전술 ID(Y-464)
      if (t.behavior !== undefined) {
        if (t.behavior !== null && (typeof t.behavior !== 'string' || !TACTIC_BEHAVIORS.includes(t.behavior))) {
          return fail('알 수 없는 대표 행동', state);
        }
        nt.behavior = t.behavior;
        if (nt.behavior !== u.tactics.behavior) customChanged = true;
      }
      if (t.rules !== undefined) {
        const rules = validRules(t.rules);
        if (!rules) {
          return fail(`매크로는 최대 ${MACRO_MAX_RULES}줄, 유효한 조건·행동만 쓸 수 있다`, state);
        }
        nt.rules = rules;
        customChanged = true;
      }
      if (t.presetId !== undefined) {
        if (t.presetId !== null && (typeof t.presetId !== 'string' || !findTacticPreset(state, t.presetId))) {
          return fail('알 수 없는 전술', state);
        }
        nt.presetId = (customChanged && t.presetId === u.tactics.presetId) ? null : t.presetId;
      } else if (customChanged) {
        nt.presetId = null;
      }
      u.tactics = nt;
      return okRes(state);
    }
    case 'saveCustomTactic':
      return saveCustomTactic(state, cmd);
    case 'deleteCustomTactic':
      return deleteCustomTactic(state, cmd);
    case 'applyTacticPreset':
      return applyTacticPreset(state, cmd);
    case 'toggleAutoGrow': {
      const u = findUnit(state, cmd.unitId);
      if (!u) {
        return fail('선수를 찾을 수 없다', state);
      }
      u.autoGrow = cmd.enabled == null ? !u.autoGrow : !!cmd.enabled;
      const events = [];
      if (u.autoGrow) {
        for (const g of state.pendingGrowth.filter((x) => x.unitId === u.id)) {
          resolveGrowthAuto(state, g, events);
        }
      }
      return okRes(state, events);
    }
    case 'equipRelic':
      return equipRelic(state, cmd);
    case 'autoOptimizeRelics':
      return autoOptimizeRelics(state);
    case 'assignTraining': {
      const u = findUnit(state, cmd.unitId);
      if (!u) {
        return fail('선수를 찾을 수 없다', state);
      }
      if (cmd.active && !u.training && state.roster.filter((x) => x.training).length >= trainingSlots(state)) {
        return fail(`훈련 슬롯 ${trainingSlots(state)}칸이 가득 찼다`, state);
      }
      u.training = !!cmd.active;
      return okRes(state);
    }
    case 'healUnit': {
      const u = findUnit(state, cmd.unitId);
      if (!u) {
        return fail('선수를 찾을 수 없다', state);
      }
      const disc = 1 - 0.15 * (facLevel(state, 'infirmary') - 1);
      if (u.injuryWeeks > 0) {
        const cost = Math.round(300 * disc);
        if (!canSpend(state, cost)) {
          return fail(`치료비 ${cost}G 부족`, state);
        }
        c.gold -= cost;
        u.injuryWeeks = 0;
        log(state, `${u.name} 치료 완료 (-${cost}G)`);
        return okRes(state);
      }
      if (u.form >= 100) {
        return fail('치료할 것이 없다', state);
      }
      const cost = Math.round(150 * disc);
      if (!canSpend(state, cost)) {
        return fail(`회복비 ${cost}G 부족`, state);
      }
      c.gold -= cost;
      u.form = 100;
      return okRes(state);
    }
    case 'chooseStatRoll':
    case 'chooseSkillCard':
    case 'chooseSpecialization': {
      const g = state.pendingGrowth.find((x) => x.id === cmd.choiceId);
      if (!g) {
        return fail('대기 중인 성장 선택이 없다', state);
      }
      const want = { chooseStatRoll: 'statRoll', chooseSkillCard: 'skillCard', chooseSpecialization: 'specCard' }[cmd.type];
      if (g.kind !== want) {
        return fail('성장 선택 종류가 다르다', state);
      }
      if (want === 'statRoll' && !g.cards.find((x) => x.stat === cmd.stat)) {
        return fail('없는 능력치 카드', state);
      }
      if (want === 'skillCard' && !g.cards.find((x) => x.skillId === cmd.skillId)) {
        return fail('없는 스킬 카드', state);
      }
      const events = [];
      applyGrowth(state, g, { stat: cmd.stat, skillId: cmd.skillId, branch: cmd.branch }, events);
      return okRes(state, events);
    }
    case 'rerollChoice': {
      const g = state.pendingGrowth.find((x) => x.id === cmd.choiceId);
      if (!g) {
        return fail('대기 중인 성장 선택이 없다', state);
      }
      if (g.kind === 'specCard') {
        return fail('전문화는 리롤할 수 없다', state);
      }
      if (g.rerolled) {
        return fail('이미 리롤했다', state);
      }
      const u = findUnit(state, g.unitId);
      if (!u) {
        return fail('선수를 찾을 수 없다', state);
      }
      g.cards = g.kind === 'statRoll' ? makeStatCards(state, u) : makeSkillCards(state, u);
      g.rerolled = true;
      return okRes(state);
    }
    case 'useTome': {
      const u = findUnit(state, cmd.unitId);
      if (!u) {
        return fail('선수를 찾을 수 없다', state);
      }
      if (c.tomes <= 0) {
        return fail('육성서가 없다', state);
      }
      c.tomes -= 1;
      const events = [];
      gainXp(state, u, 80 + u.level * 10, events);
      refreshValue(u);
      return okRes(state, events);
    }
    case 'autoResolveGrowth': {
      const events = [];
      const list = state.pendingGrowth.filter((g) => !cmd.unitId || g.unitId === cmd.unitId);
      for (const g of list) {
        resolveGrowthAuto(state, g, events);
      }
      return okRes(state, events);
    }
    case 'reclassUnit':
      return reclassUnit(state, cmd);
    case 'promoteFinalClass':
      return promoteFinalClass(state, cmd);
    case 'scoutCandidate': {
      const cand = state.market.candidates.find((x) => x.id === cmd.candidateId);
      if (!cand) {
        return fail('후보를 찾을 수 없다', state);
      }
      if (cand.scouted) {
        return fail('이미 감정했다', state);
      }
      const cost = scoutCost(state);
      if (!canSpend(state, cost)) {
        return fail(`스카우트 감정 ${cost}G 부족`, state);
      }
      c.gold -= cost;
      cand.scouted = true;
      return okRes(state, [{ type: 'scouted', candidateId: cand.id }]);
    }
    case 'buyCandidate': {
      const cand = state.market.candidates.find((x) => x.id === cmd.candidateId);
      if (!cand) {
        return fail('후보를 찾을 수 없다', state);
      }
      if (!canSpend(state, cand.price)) {
        return fail(c.gold < 0 ? '적자 중에는 영입할 수 없다' : '골드 부족', state);
      }
      if (state.roster.length >= rosterCap(state)) {
        return fail('로스터 정원이 가득 찼다(본부 업그레이드 필요)', state);
      }
      c.gold -= cand.price;
      addToRoster(state, cand.unit);
      state.market.candidates = state.market.candidates.filter((x) => x.id !== cand.id);
      log(state, `${cand.unit.name} 영입 (-${cand.price}G)`);
      return okRes(state, [{ type: 'unitJoined', unitId: cand.unit.id }]);
    }
    case 'sellUnit': {
      const u = findUnit(state, cmd.unitId);
      if (!u) {
        return fail('선수를 찾을 수 없다', state);
      }
      if (u.isBel) {
        return fail('마왕 벨은 판매할 수 없다', state);
      }
      if (u.loanedWeeks > 0) {
        return fail('임대 선수는 판매할 수 없다', state);
      }
      refreshValue(u);
      const price = u.marketValue;
      c.gold += price;
      c.weekFinance.sales += price;
      state.roster = state.roster.filter((x) => x.id !== u.id);
      for (const key of Object.keys(state.lineups)) {
        state.lineups[key] = state.lineups[key].filter((s) => s.unitId !== u.id);
      }
      log(state, `${u.name} 판매 (+${price}G)`);
      return okRes(state, [{ type: 'unitSold', unitId: u.id, price }]);
    }
    case 'toggleWatchlist': {
      const cand = state.market.candidates.find((x) => x.id === cmd.candidateId);
      if (!cand) {
        return fail('후보를 찾을 수 없다', state);
      }
      cand.watched = !cand.watched;
      return okRes(state);
    }
    case 'tradeUnit': {
      const give = findUnit(state, cmd.giveUnitId);
      const cand = state.market.candidates.find((x) => x.id === cmd.takeCandidateId);
      if (!give || !cand) {
        return fail('맞교환 대상을 찾을 수 없다', state);
      }
      if (give.isBel) {
        return fail('마왕 벨은 맞교환할 수 없다', state);
      }
      if (give.loanedWeeks > 0) {
        return fail('임대 선수는 맞교환할 수 없다', state);
      }
      const goldDelta = cmd.goldDelta | 0;
      if (goldDelta > 0 && !canSpend(state, goldDelta)) {
        return fail('골드 부족', state);
      }
      refreshValue(give);
      if (give.marketValue + goldDelta < cand.price * 0.9) {
        return fail('상대 구단이 거절했다(가치 부족)', state);
      }
      c.gold -= goldDelta;
      state.roster = state.roster.filter((x) => x.id !== give.id);
      for (const key of Object.keys(state.lineups)) {
        state.lineups[key] = state.lineups[key].filter((s) => s.unitId !== give.id);
      }
      state.roster.push(cand.unit);
      state.market.candidates = state.market.candidates.filter((x) => x.id !== cand.id);
      log(state, `${give.name} ↔ ${cand.unit.name} 맞교환`);
      return okRes(state, [{ type: 'unitJoined', unitId: cand.unit.id }]);
    }
    case 'loanCandidate': {
      const cand = state.market.candidates.find((x) => x.id === cmd.candidateId);
      if (!cand) {
        return fail('후보를 찾을 수 없다', state);
      }
      if (cmd.weeks !== undefined && (!Number.isInteger(cmd.weeks) || cmd.weeks < 1 || cmd.weeks > 8)) {
        return fail('임대 기간은 1~8주여야 한다', state);
      }
      const weeks = cmd.weeks === undefined ? 2 : cmd.weeks;
      const fee = cand.loanFee * weeks;
      if (!canSpend(state, fee)) {
        return fail('임대료 부족', state);
      }
      if (state.roster.length >= rosterCap(state)) {
        return fail('로스터 정원이 가득 찼다', state);
      }
      c.gold -= fee;
      cand.unit.loanedWeeks = weeks;
      addToRoster(state, cand.unit);
      state.market.candidates = state.market.candidates.filter((x) => x.id !== cand.id);
      log(state, `${cand.unit.name} ${weeks}주 임대 (-${fee}G)`);
      return okRes(state, [{ type: 'unitJoined', unitId: cand.unit.id, loan: weeks }]);
    }
    case 'buyRelic': {
      const item = state.market.relics.find((x) => x.id === cmd.relicId) || state.market.relics.find((x) => x.relicId === cmd.relicId);
      if (!item) {
        return fail('상점에 없는 유물', state);
      }
      if (!canSpend(state, item.price)) {
        return fail(c.gold < 0 ? '적자 중에는 구매할 수 없다' : '골드 부족', state);
      }
      if (c.relicBag.length >= vaultCap(state)) {
        return fail('보물 금고가 가득 찼다', state);
      }
      c.gold -= item.price;
      c.relicBag.push({ uid: newId(state, 'r'), relicId: item.relicId });
      state.market.relics = state.market.relics.filter((x) => x.id !== item.id);
      log(state, `유물 「${item.name}」 구매`);
      return okRes(state);
    }
    case 'hireStaff': {
      const item = state.market.staff.find((x) => x.id === cmd.staffId);
      if (!item) {
        return fail('후보 스태프가 없다', state);
      }
      if (c.staff.length >= MAX_STAFF) {
        return fail(`스태프 슬롯 ${MAX_STAFF}칸이 가득 찼다`, state);
      }
      if (!canSpend(state, item.price)) {
        return fail('골드 부족', state);
      }
      c.gold -= item.price;
      c.staff.push({ id: item.id, type: item.type, name: item.name, rarity: item.rarity, bonusPct: item.bonusPct, desc: item.desc, wage: item.wage });
      state.market.staff = state.market.staff.filter((x) => x.id !== item.id);
      log(state, `스태프 ${item.name} 고용 (일회 ${item.price}G)`);
      return okRes(state);
    }
    case 'upgradeFacility': {
      const f = FACILITIES[cmd.facilityId];
      if (!f) {
        return fail('알 수 없는 시설', state);
      }
      const lv = c.facilities[f.id];
      if (lv >= f.maxLevel) {
        return fail('최대 레벨', state);
      }
      const cost = f.costs[lv - 1];
      if (!canSpend(state, cost)) {
        return fail(c.gold < 0 ? '적자 중에는 업그레이드할 수 없다' : `골드 부족(${cost}G)`, state);
      }
      c.gold -= cost;
      c.facilities[f.id] = lv + 1;
      log(state, `${f.name} Lv ${lv + 1} (-${cost}G)`);
      return okRes(state, [{ type: 'facilityUpgraded', facilityId: f.id, level: lv + 1 }]);
    }
    case 'enterSpecial': {
      const sc = state.schedule;
      if (!sc.specialDue) {
        return fail('이번 주는 특별 대회 신청 주가 아니다', state);
      }
      if (!sc.specialOptions.find((t) => t.id === cmd.tournamentId)) {
        return fail('신청할 수 없는 대회', state);
      }
      sc.specialEntered = cmd.tournamentId;
      return okRes(state);
    }
    case 'enterDraft':
      return enterDraft(state, cmd);
    case 'draftPick':
      return draftPick(state, cmd);
    case 'startDraftBattle':
      return startDraftBattle(state);
    case 'claimDraftWinner':
      return claimDraftWinner(state, cmd);
    case 'dismissSeasonSummary':
      state.schedule.seasonSummary = null;
      return okRes(state);
    default:
      return fail(`알 수 없는 명령 ${cmd.type}`, state);
  }
}

// ─────────────────────────────────────────────────────────────
// step · 뷰 · 직렬화
// ─────────────────────────────────────────────────────────────
export function stepGame(state, dtSec) {
  const events = [];
  if (state.battle && !state.battle.finished && !state.battle.done) {
    stepBattle(state.battle, dtSec, events);
    state.tick = state.battle.tickCount;
  }
  return { events, state };
}

function unitView(u) {
  return {
    id: u.id,
    name: u.name,
    isBel: u.isBel,
    raceId: u.raceId,
    classId: u.classId,
    finalClassId: u.finalClassId,
    level: u.level,
    xp: u.xp,
    xpNext: xpNext(u.level),
    stats: { ...u.stats },
    potentials: { ...u.potentials },
    personalityId: u.personalityId,
    form: u.form,
    injuryWeeks: u.injuryWeeks,
    academyRestWeeks: u.academyRestWeeks,
    reclassWeeks: u.reclassWeeks,
    training: u.training,
    autoGrow: u.autoGrow,
    skills: u.skills.map((s) => ({ skillId: s.skillId, level: s.level, spec: s.spec, resourceOverride: s.resourceOverride || null })),
    inheritedSkillId: u.inheritedSkillId,
    relics: [u.relics[0] || null, u.relics[1] || null],
    tactics: clone(u.tactics),
    career: { ...u.career },
    marketValue: u.marketValue,
    wage: u.wage,
    loanedWeeks: u.loanedWeeks,
    injuryRisk: u.injuryRisk,
    power: unitPower(u),
  };
}

// 정규전 선발 5명(부족 시 자동 보충·임시 용병 기준) 전투력 합계·평균 레벨(Y-464)
function homeStarterSummary(state) {
  const slots = buildHomeLineup(state, 'league', true);
  let power = 0;
  let lv = 0;
  for (const sl of slots) {
    power += specPower(sl.spec);
    lv += sl.spec.level;
  }
  return { power, avgLevel: slots.length ? Math.round((lv / slots.length) * 10) / 10 : 0 };
}

function catalogView() {
  return {
    tacticPresets: clone(TACTIC_PRESETS),
    classPresetIds: clone(CLASS_PRESET_IDS),
    macroConds: clone(MACRO_CONDS),
    macroActions: clone(MACRO_ACTIONS),
    arenaMaps: clone(ARENA_MAPS),
  };
}

export function exportView(state) {
  const c = state.club;
  const sc = state.schedule;
  const home = homeStarterSummary(state);
  const homePowers = homePowerBySize(state);
  return {
    seed: state.seed,
    tick: state.tick,
    club: {
      name: c.name,
      season: c.season,
      week: c.week,
      division: c.division,
      gold: c.gold,
      renown: c.renown,
      tomes: c.tomes,
      introSeen: c.introSeen,
      seasonModifier: c.seasonModifier ? { ...c.seasonModifier } : null,
      featureUp: { ...c.featureUp },
      facilities: { ...c.facilities },
      staff: c.staff.map((s) => ({ id: s.id, type: s.type, name: s.name, rarity: s.rarity, bonusPct: s.bonusPct, desc: s.desc })),
      relicBag: c.relicBag.map((r) => ({ uid: r.uid, relicId: r.relicId })),
      rakazuelBrief: c.rakazuelBrief,
      storyMilestone: { ...c.storyMilestone },
      lastFinance: { ...c.lastFinance },
      recentLogs: c.recentLogs.slice(),
      trophies: c.trophies.slice(),
      rosterCap: rosterCap(state),
      trainingSlots: trainingSlots(state),
      vaultCap: vaultCap(state),
      matchCount: c.matchCount || 0,
      promoProgress: c.promoProgress || 0,
      promoTarget: PROMO_TARGET,
      freeBoard: !!c.freeBoard,
    },
    schedule: {
      week: sc.week,
      nextOpponent: sc.nextOpponent ? clone(sc.nextOpponent) : null,
      homePower: home.power,
      homeAvgLevel: home.avgLevel,
      nextMap: mapInfo(mapIdForMatch(state, 'league')),
      leagueDone: sc.leagueDone,
      league8Due: sc.league8Due,
      league8Done: sc.league8Done,
      academyDone: sc.academyDone,
      cupDue: sc.cupDue,
      cupDone: sc.cupDone,
      cupStage: sc.cupStage,
      specialDue: sc.specialDue,
      specialOptions: clone(sc.specialOptions || []),
      specialEntered: sc.specialEntered,
      draftCooldown: sc.draftCooldown,
      seasonSummary: sc.seasonSummary ? clone(sc.seasonSummary) : null,
      matchBoard: (sc.matchBoard || []).map((card) => boardCardView(card, homePowers)),
      boardRefreshCost: BOARD_REFRESH_COST,
      bossChallenge: bossChallengeView(state),
      homePowerBySize: homePowers,
    },
    standings: {
      divisionClubs: sortStandings(state.standings.divisionClubs).map((x) => ({ clubId: x.clubId, name: x.name, isPlayer: x.isPlayer, style: STYLES[x.style] ? STYLES[x.style].name : x.style, w: x.w, d: x.d, l: x.l, pts: x.pts, power: x.power || 0 })),
      league8Clubs: sortStandings(state.standings.league8Clubs).map((x) => ({ clubId: x.clubId, name: x.name, isPlayer: x.isPlayer, w: x.w, d: x.d, l: x.l, pts: x.pts })),
    },
    roster: state.roster.map(unitView),
    customTactics: clone(c.customTactics || []),
    catalog: catalogView(),
    lineups: clone(state.lineups),
    pendingGrowth: clone(state.pendingGrowth),
    market: {
      candidates: state.market.candidates.map((cand) => ({
        id: cand.id,
        name: cand.unit.name,
        raceId: cand.unit.raceId,
        classId: cand.unit.classId,
        isChampion: cand.unit.isChampion,
        level: cand.unit.level,
        stats: { ...cand.unit.stats },
        personalityId: cand.unit.personalityId,
        skills: cand.unit.skills.map((s) => ({ skillId: s.skillId, level: s.level })),
        scouted: cand.scouted,
        potentials: cand.scouted ? { ...cand.unit.potentials } : null,
        injuryRisk: cand.scouted ? cand.unit.injuryRisk : null,
        price: cand.price,
        marketValue: cand.unit.marketValue,
        scoutCost: scoutCost(state),
        watched: cand.watched,
        sellerClubName: cand.sellerClubName,
        loanFee: cand.loanFee,
      })),
      relics: state.market.relics.map((r) => ({ ...r })),
      staff: state.market.staff.map((s) => ({ id: s.id, type: s.type, name: s.name, rarity: s.rarity, price: s.price, bonusPct: s.bonusPct, desc: s.desc })),
    },
    draft: state.draft ? {
      active: state.draft.active,
      size: state.draft.size,
      phase: state.draft.phase,
      pool: state.draft.pool.map(draftItemView),
      playerPicks: state.draft.playerPicks.map(draftItemView),
      aiPicks: state.draft.aiPicks.map(draftItemView),
      round: state.draft.round,
      won: state.draft.won,
    } : null,
    battle: state.battle ? (() => {
      const bv = battleView(state.battle);
      if (bv.done && !bv.rewards) {
        bv.rewards = previewBattleRewards(state, state.battle);
      }
      return bv;
    })() : null,
  };
}

function draftItemView(p) {
  return { id: p.id, name: p.unit.name, raceId: p.unit.raceId, classId: p.unit.classId, level: p.unit.level, stats: { ...p.unit.stats }, power: p.power, skills: p.unit.skills.map((s) => s.skillId) };
}

export function serializeState(state) {
  return JSON.stringify(state);
}

export function deserializeState(json) {
  const s = typeof json === 'string' ? JSON.parse(json) : clone(json);
  if (!s || s.version !== STATE_VERSION) {
    throw new Error(`arena: 지원하지 않는 저장 버전 ${s && s.version}`);
  }
  if (
    !s.club || typeof s.club.gold !== 'number' || typeof s.club.week !== 'number' || typeof s.club.division !== 'number'
    || !Array.isArray(s.roster) || s.roster.length === 0
    || !s.lineups || !Array.isArray(s.lineups.league5) || !Array.isArray(s.lineups.league8) || !Array.isArray(s.lineups.academy3)
    || !s.schedule || !s.standings || !Array.isArray(s.standings.divisionClubs) || !Array.isArray(s.standings.league8Clubs)
    || !Array.isArray(s.pendingGrowth)
    || !s.market || !Array.isArray(s.market.candidates)
  ) {
    throw new Error('arena: 손상된 저장 데이터(필수 필드 누락)');
  }
  // featureUp: 구 저장(키 없음)은 기본값, 비객체·비불리언 값은 손상으로 거부
  if (s.club.featureUp === undefined) {
    s.club.featureUp = { weeklyWages: false, autoOrder: false };
  } else if (!s.club.featureUp || typeof s.club.featureUp !== 'object' || Array.isArray(s.club.featureUp)) {
    throw new Error('arena: 손상된 저장 데이터(featureUp)');
  }
  if (s.club.featureUp.weeklyWages !== undefined && typeof s.club.featureUp.weeklyWages !== 'boolean') {
    throw new Error('arena: 손상된 저장 데이터(featureUp.weeklyWages)');
  }
  if (s.club.featureUp.autoOrder !== undefined && typeof s.club.featureUp.autoOrder !== 'boolean') {
    throw new Error('arena: 손상된 저장 데이터(featureUp.autoOrder)');
  }
  s.club.featureUp.weeklyWages = !!s.club.featureUp.weeklyWages;
  s.club.featureUp.autoOrder = !!s.club.featureUp.autoOrder;
  // 맞춤 전술(Y-464): 구 저장은 빈 목록, 비배열·원소 손상은 거부
  if (s.club.customTactics === undefined) {
    s.club.customTactics = [];
  } else if (!Array.isArray(s.club.customTactics) || s.club.customTactics.length > MAX_CUSTOM_TACTICS) {
    throw new Error('arena: 손상된 저장 데이터(customTactics)');
  }
  const seenIds = new Set();
  for (const t of s.club.customTactics) {
    if (
      !t || typeof t !== 'object' || Array.isArray(t)
      || typeof t.id !== 'string' || !t.id || seenIds.has(t.id) || Object.prototype.hasOwnProperty.call(TACTIC_PRESET_BY_ID, t.id)
      || typeof t.name !== 'string' || !t.name.trim()
    ) {
      throw new Error('arena: 손상된 저장 데이터(customTactics 원소)');
    }
    seenIds.add(t.id);
    const r = normalizeCustomTactic({ ...t, rules: t.rules === undefined ? [] : t.rules }, null);
    if (r.error) {
      throw new Error(`arena: 손상된 저장 데이터(customTactics 원소: ${r.error})`);
    }
    Object.assign(t, r.tactic, { id: t.id });
  }
  // 선수 전술: behavior/rules/presetId 누락은 직업 기본 대표 전술로 안전 보정, 형식 손상은 거부
  for (const u of s.roster) {
    if (!u || typeof u !== 'object' || typeof u.level !== 'number' || !Number.isFinite(u.level)) {
      throw new Error('arena: 손상된 저장 데이터(roster)');
    }
    if (!u.tactics || typeof u.tactics !== 'object' || Array.isArray(u.tactics)) {
      throw new Error('arena: 손상된 저장 데이터(tactics)');
    }
    if (u.tactics.protectBackline !== undefined && typeof u.tactics.protectBackline !== 'boolean') {
      throw new Error('arena: 손상된 저장 데이터(tactics.protectBackline)');
    }
    u.tactics.protectBackline = !!u.tactics.protectBackline;
    const t = u.tactics;
    const preset = classDefaultPreset(u.classId);
    if (t.behavior === undefined && t.rules === undefined && t.presetId === undefined && preset) {
      t.presetId = preset.id;
      t.behavior = preset.behavior;
      t.rules = preset.rules.map((r) => ({ cond: r.cond, action: r.action }));
    }
    if (t.behavior === undefined) {
      t.behavior = null;
    } else if (t.behavior !== null && !TACTIC_BEHAVIORS.includes(t.behavior)) {
      throw new Error('arena: 손상된 저장 데이터(tactics.behavior)');
    }
    if (t.rules === undefined) {
      t.rules = [];
    } else {
      const rules = validRules(t.rules);
      if (!rules) {
        throw new Error('arena: 손상된 저장 데이터(tactics.rules)');
      }
      t.rules = rules;
    }
    if (t.presetId === undefined) {
      t.presetId = null;
    } else if (t.presetId !== null && typeof t.presetId !== 'string') {
      throw new Error('arena: 손상된 저장 데이터(tactics.presetId)');
    } else if (t.presetId !== null && !Object.prototype.hasOwnProperty.call(TACTIC_PRESET_BY_ID, t.presetId) && !seenIds.has(t.presetId)) {
      t.presetId = null;
    }
  }
  if (s.schedule && s.standings && Array.isArray(s.standings.divisionClubs) && s.standings.divisionClubs.length > 1) {
    const nxt = s.schedule.nextOpponent;
    if (!nxt || !nxt.threatSummary || !nxt.roleCounts) {
      const opp = currentLeagueOpponent(s);
      if (opp) {
        s.schedule.nextOpponent = previewOf(s, opp, 5, 'league');
      }
    }
  }
  normalizeBoardSave(s);
  if (s.battle) {
    const nonNegInt = (v) => typeof v === 'number' && Number.isInteger(v) && v >= 0;
    if (s.battle.board !== undefined && s.battle.board !== null) {
      const bd = s.battle.board;
      if (
        !bd || typeof bd !== 'object' || Array.isArray(bd)
        || typeof bd.id !== 'string' || !BOARD_IDS.includes(bd.id)
        || !['standard', 'academy', 'league8', 'bounty'].includes(bd.kind)
        || !nonNegInt(bd.rewardGold) || !nonNegInt(bd.rewardRenown)
        || !nonNegInt(bd.promoPoints) || !nonNegInt(bd.tomesReward)
      ) {
        throw new Error('arena: 손상된 저장 데이터(battle.board)');
      }
    }
    if (s.battle.mode === 'boss' && (!s.battle.boss || typeof s.battle.boss !== 'object' || Array.isArray(s.battle.boss))) {
      throw new Error('arena: 손상된 저장 데이터(battle.boss 누락)');
    }
    if (s.battle.boss !== undefined && s.battle.boss !== null) {
      const bs = s.battle.boss;
      if (
        !bs || typeof bs !== 'object' || Array.isArray(bs)
        || !DIVISION_BOSSES[bs.division]
        || !nonNegInt(bs.rewardGold) || !nonNegInt(bs.rewardRenown)
        || !DIVISION_BOSSES[bs.nextDivision]
      ) {
        throw new Error('arena: 손상된 저장 데이터(battle.boss)');
      }
    }
    normalizeBattle(s.battle, s.club.featureUp.autoOrder);
  }
  return s;
}

// 자유 매치 보드 저장 호환(Y-465): 구 세이브는 0/빈 값으로 보정 후 보드 생성, 형식 손상은 거부
function normalizeBoardSave(s) {
  const c = s.club;
  const sc = s.schedule;
  const nonNegInt = (v) => typeof v === 'number' && Number.isInteger(v) && v >= 0;
  for (const key of ['matchCount', 'promoProgress']) {
    if (c[key] === undefined) {
      c[key] = 0;
    } else if (!nonNegInt(c[key])) {
      throw new Error(`arena: 손상된 저장 데이터(club.${key})`);
    }
  }
  c.promoProgress = Math.min(PROMO_TARGET, c.promoProgress);
  if (c.freeBoard === undefined) {
    c.freeBoard = false;
  } else if (typeof c.freeBoard !== 'boolean') {
    throw new Error('arena: 손상된 저장 데이터(club.freeBoard)');
  }
  if (!DIVISION_BOSSES[c.division]) {
    throw new Error('arena: 손상된 저장 데이터(club.division)');
  }
  if (sc.boardNonce === undefined) {
    sc.boardNonce = 0;
  } else if (!nonNegInt(sc.boardNonce)) {
    throw new Error('arena: 손상된 저장 데이터(schedule.boardNonce)');
  }
  if (sc.lastBoardUnitIds === undefined) {
    sc.lastBoardUnitIds = [];
  } else if (!Array.isArray(sc.lastBoardUnitIds) || sc.lastBoardUnitIds.some((x) => typeof x !== 'string')) {
    throw new Error('arena: 손상된 저장 데이터(schedule.lastBoardUnitIds)');
  }
  if (sc.matchBoard === undefined || (Array.isArray(sc.matchBoard) && sc.matchBoard.length === 0)) {
    buildMatchBoard(s);
    return;
  }
  if (!Array.isArray(sc.matchBoard) || sc.matchBoard.length !== BOARD_IDS.length) {
    throw new Error('arena: 손상된 저장 데이터(schedule.matchBoard)');
  }
  sc.matchBoard.forEach((card, i) => {
    const src = card && card.src;
    const club = src && src.club;
    if (
      !card || typeof card !== 'object' || Array.isArray(card)
      || card.id !== BOARD_IDS[i]
      || !['standard', 'academy', 'league8', 'bounty'].includes(card.kind)
      || ![3, 5, 8].includes(card.size) || card.mode !== BOARD_SIZE_MODE[card.size]
      || typeof card.mapId !== 'string' || !Object.prototype.hasOwnProperty.call(ARENA_MAP_BY_ID, card.mapId)
      || typeof card.label !== 'string' || typeof card.opponentName !== 'string'
      || !nonNegInt(card.rewardGold) || !nonNegInt(card.rewardRenown) || !nonNegInt(card.promoPoints) || !nonNegInt(card.tomesReward)
      || typeof card.noFormCost !== 'boolean' || typeof card.power !== 'number'
      || !Array.isArray(card.previewUnits) || !card.roleCounts || typeof card.roleCounts !== 'object'
      || !src || typeof src !== 'object' || typeof src.tag !== 'string' || typeof src.levelBonus !== 'number'
      || !club || typeof club !== 'object' || Array.isArray(club) || typeof club.clubId !== 'string'
      || typeof club.name !== 'string' || !Object.prototype.hasOwnProperty.call(STYLES, club.style)
      || !RACE_BY_ID[club.race] || typeof club.levelOffset !== 'number'
    ) {
      throw new Error(`arena: 손상된 저장 데이터(schedule.matchBoard[${i}])`);
    }
  });
}
