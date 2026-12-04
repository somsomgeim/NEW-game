// 마계 투기장 — 연속 2D 세로 투기장 전투 시뮬레이션 (Track A, Y-461)
// 고정 틱(FIXED_DT = 1/30) 누적 실행 → ×1/×2/×3 배속과 무관하게 동일 결과.
// 규칙: 순수 ESM · Math.random / Date.now / window / document 사용 금지.

import {
  rand, hashSeed,
  CLASS_BY_ID, RACE_BY_ID, FINAL_BY_ID, SKILLS, RELIC_BY_ID, PERSONALITY_BY_ID,
  SUMMON_KINDS, ORDERS, ORDER_MAX_USES, ORDER_HEAT_MAX,
  ARENA_MAP_BY_ID, MACRO_COND_BY_ID, MACRO_ACTION_BY_ID, MACRO_MAX_RULES, TACTIC_BEHAVIORS,
} from './data.mjs';

export const ARENA_W = 540;
export const ARENA_H = 780;
export const FIXED_DT = 1 / 30;

const OPENING_TIME = 2.5;
const REGULAR_TIME = 50;
const SUDDEN_DEATH_TIME = 15;
const SUMMON_CAP = 3;
// 경기 길이 조절 손잡이: 45초 안에서 관중 열기 100%가 한 번 차는 템포(Y-463)
const HP_SCALE = 2.4;
const BURST_TIME = 0.5;
const AOE_WINDUP = 0.5;
const COLS_X = [66, 168, 270, 372, 474];
// 540×780 전장(Y-465 ARENA-F6): 양 팀 전열 간격 560-220 = 340px
const HOME_ROWS_Y = [560, 635, 710];
// 전장 확대에 맞춘 이동속도 배율(Y-465)
const MOVE_SCALE = 1.35;

const SIDE_COLOR = { home: '#4f8fe0', away: '#e05f4f' };

// 관중 열기 충전(Y-463 — 초반 5초 날먹 방지, 중반 한타 10~14초경 100% 도달 목표)
const HEAT_PASSIVE_PER_SEC = 0.7;
const HEAT_CAST_SELF = 3.5;
const HEAT_CAST_OTHER = 1.0;
const HEAT_HIT_CAP = 6;
const HEAT_HIT_SCALE = 16;
const HEAT_KILL_KILLER = 20;
const HEAT_KILL_VICTIM = 14;
const HEAT_SUMMON_KILL_KILLER = 3;
const HEAT_SUMMON_KILL_VICTIM = 2;
const AWAY_TELEGRAPH_TIME = 1.0;

// 대표 전술·매크로 AI 수치(Y-464)
const TAUNT_RANGE = 115;
const TAUNT_RANGE_DIVER = 75;
const TAUNT_BONUS = 150;
const CLUSTER_RADIUS = 105;
const CLUSTER_RELEVANT_RANGE = 260;
const DIVE_ADJ_BONUS = 25;
const DIVE_BACKLINE_BONUS = 260;
const AOE_SKILL_BONUS = 180;
const TRIAGE_SKIP_RATIO = 0.7;
const TRIAGE_HEAL_RATIO = 0.6;
// 지형(Y-464): 장애물 회피 여유
const OBSTACLE_MARGIN = 18;

// 12방향 Context Steering 단위벡터(30도 간격, Y-462)
const DIR12 = [];
for (let i = 0; i < 12; i++) {
  const a = (i * Math.PI) / 6;
  DIR12.push([Math.cos(a), Math.sin(a)]);
}
// 근접 포위 슬롯 8방향(45도 간격)
const SLOT8 = [];
for (let i = 0; i < 8; i++) {
  const a = (i * Math.PI) / 4;
  SLOT8.push([Math.cos(a), Math.sin(a)]);
}

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function dist(a, b) {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  return Math.sqrt(dx * dx + dy * dy);
}

function round1(v) {
  return Math.round(v * 10) / 10;
}

// ─────────────────────────────────────────────────────────────
// 전투 생성
// spec: { unitId, name, isBel, raceId, classId, finalClassId, level, stats, form, personalityId,
//         skills:[{skillId, level, spec, resourceOverride}], relics:[relicId|null], tactics, isMerc }
// lineup entry: { spec, row, col, opening }
// ─────────────────────────────────────────────────────────────
export function createBattle(opts) {
  const b = {
    rng: hashSeed('battle', opts.seed >>> 0) || 1,
    mode: opts.mode,
    title: opts.title || '',
    opponentName: opts.opponentName || '',
    time: 0,
    maxTime: REGULAR_TIME,
    suddenDeath: false,
    suddenDeathAllowed: opts.mode === 'cup' || opts.mode === 'draft' || opts.mode === 'boss',
    paused: false,
    speed: 1,
    acc: 0,
    tickCount: 0,
    queuedOrder: null,
    ordersUsed: 0,
    awayOrdersUsed: 0,
    maxOrders: ORDER_MAX_USES,
    orderCooldown: 0,
    activeOrderBuff: null,
    activeAwayOrderBuff: null,
    awayOrderTelegraph: null,
    homeHeat: 0,
    awayHeat: 0,
    heatMax: ORDER_HEAT_MAX,
    autoOrder: !!opts.autoOrder,
    units: [],
    projectiles: [],
    zones: [],
    nextId: 1,
    chainKills: { side: 'home', count: 0, timer: 0 },
    done: false,
    finished: false,
    winner: null,
    mvpUnitId: null,
    highlight: null,
    highlightText: '',
    rewards: null,
    mods: opts.seasonMods || {},
    summonCap: SUMMON_CAP + ((opts.seasonMods && opts.seasonMods.summonCap) || 0),
    mapId: 'open',
    obstacles: [],
  };
  const map = ARENA_MAP_BY_ID[opts.mapId] || ARENA_MAP_BY_ID.open;
  b.mapId = map.id;
  b.obstacles = map.obstacles.map((o) => ({ ...o }));
  if (b.mods.maxTime) {
    b.maxTime = b.mods.maxTime;
  }
  b.regularTime = b.maxTime;
  for (const entry of opts.home) {
    b.units.push(makeCombatant(b, entry, 'home'));
  }
  for (const entry of opts.away) {
    b.units.push(makeCombatant(b, entry, 'away'));
  }
  // 경기 시작 효과(유물·시즌 규칙)
  for (const u of b.units) {
    if (u.relics.includes('quickStart')) {
      for (const s of u.skills) {
        s.cdLeft = 0;
      }
    }
    let startShield = 0;
    if (u.relics.includes('guardianOath')) {
      startShield += 0.25;
    }
    if (b.mods.startShield) {
      startShield += b.mods.startShield;
    }
    if (startShield > 0) {
      u.shield = Math.round(u.maxHp * startShield);
      u.shieldTimer = 999;
    }
  }
  return b;
}

function nid(b, prefix) {
  const id = `${prefix}${b.nextId}`;
  b.nextId += 1;
  return id;
}

export function slotPosition(side, row, col) {
  const x = COLS_X[clamp(col | 0, 0, 4)];
  const yHome = HOME_ROWS_Y[clamp(row | 0, 0, 2)];
  return { x, y: side === 'home' ? yHome : ARENA_H - yHome };
}

function makeCombatant(b, entry, side) {
  const spec = entry.spec;
  const cls = CLASS_BY_ID[spec.classId] || CLASS_BY_ID.guardian;
  const race = RACE_BY_ID[spec.raceId] || RACE_BY_ID.human;
  const fin = spec.finalClassId ? FINAL_BY_ID[spec.finalClassId] : null;
  const pers = PERSONALITY_BY_ID[spec.personalityId] || PERSONALITY_BY_ID.calm;
  const pm = pers.mods || {};
  const formMult = 0.9 + 0.2 * clamp((spec.form == null ? 80 : spec.form) / 100, 0, 1);
  const rm = race.mods || {};
  const fm = fin ? fin.mult : { hp: 1, pwr: 1, def: 1, spd: 1 };
  const mods = b.mods;
  const st = spec.stats;
  const maxHp = Math.round(st.hp * HP_SCALE * (rm.hp || 1) * fm.hp * formMult * (1 + (mods.hp || 0)));
  const pwr = st.pwr * (rm.pwr || 1) * fm.pwr * formMult;
  const def = st.def * (rm.def || 1) * fm.def * (1 + (mods.def || 0));
  const spd = st.spd * (rm.spd || 1) * fm.spd;
  const relics = (spec.relics || []).filter((r) => r && RELIC_BY_ID[r]);
  const pos = slotPosition(side, entry.row, entry.col);
  const regenMult = (race.regenMult || 1) * (1 + (pm.regen || 0)) * (1 + (mods.regen || 0)) * (relics.includes('manaSpring') ? 1.5 : 1);
  const cdr = Math.min(0.4, spd / 400) + (race.cdr || 0) + (pm.cdr || 0);
  const skills = [];
  for (const s of spec.skills || []) {
    const def0 = SKILLS[s.skillId];
    if (!def0) {
      continue;
    }
    const branch = s.spec ? def0.branches[s.spec] : null;
    const bm = branch ? branch.mods : {};
    const resource = s.resourceOverride || def0.resource;
    const cdMult = (bm.cd || 1) * (1 - Math.min(0.5, cdr));
    skills.push({
      skillId: def0.id,
      name: def0.name,
      level: s.level || 1,
      spec: s.spec || null,
      resource,
      cost: Math.round(def0.cost * (bm.cost || 1)),
      cd: round1(def0.cd * cdMult),
      cdLeft: round1(def0.cd * cdMult * 0.35),
      eff: (bm.eff || 1) * (1 + 0.1 * ((s.level || 1) - 1)),
      radius: def0.radius * (bm.radius || 1),
      summonBonus: bm.summonCount || 0,
      summonHp: bm.summonHp || 1,
      timing: (spec.tactics && spec.tactics.skillTimings && spec.tactics.skillTimings[def0.id]) || 'default',
    });
  }
  const tactics = {
    aggression: 2,
    teamwork: 2,
    targetPriority: 'nearest',
    engageRange: 'default',
    comboRole: 'adaptive',
    protectBackline: false,
    behavior: null,
    presetId: null,
    rules: [],
    ...(pers.tactics || {}),
    ...(spec.tactics || {}),
  };
  tactics.behavior = TACTIC_BEHAVIORS.includes(tactics.behavior) ? tactics.behavior : null;
  tactics.presetId = typeof tactics.presetId === 'string' ? tactics.presetId : null;
  tactics.rules = sanitizeRules(tactics.rules);
  if (tactics.skillTimings) {
    tactics.skillTimings = { ...tactics.skillTimings };
  }
  const u = {
    uid: nid(b, side === 'home' ? 'h' : 'a'),
    unitId: spec.unitId || null,
    name: spec.name,
    side,
    isBel: !!spec.isBel,
    isSummon: false,
    isMerc: !!spec.isMerc,
    ownerUid: null,
    raceId: race.id,
    classId: cls.id,
    finalClassId: fin ? fin.id : null,
    role: cls.role,
    attackKind: cls.attack,
    color: cls.color,
    level: spec.level || 1,
    x: pos.x,
    y: pos.y,
    vx: 0,
    vy: 0,
    homeX: pos.x,
    homeY: pos.y,
    radius: cls.role === 'tank' ? 12 : 10,
    hp: maxHp,
    maxHp,
    shield: 0,
    shieldTimer: 0,
    mp: st.mp,
    maxMp: st.mp,
    sp: st.sp,
    maxSp: st.sp,
    mpRegen: st.mpRegen * regenMult,
    spRegen: st.spRegen * regenMult,
    pwr,
    def,
    moveSpd: (38 + spd * 1.1) * MOVE_SCALE * (relics.includes('swiftBoots') ? 1.2 : 1) * (1 + (mods.move || 0)),
    atkInterval: 1.25 * 100 / (100 + spd) / (1 + (race.atkSpd || 0)),
    atkRange: cls.range,
    atkTimer: 0.4,
    crit: 0.08 + (pm.crit || 0) + (relics.includes('critLens') ? 0.15 : 0) + (cls.attack !== 'melee' ? (race.rangedCrit || 0) : 0) + (mods.crit || 0),
    dodge: (race.dodge || 0) + (pm.dodge || 0),
    lifesteal: race.lifesteal || 0,
    ccResist: Math.min(0.7, (race.ccResist || 0) + (pm.ccResist || 0)),
    hpRegenPct: race.hpRegenPct || 0,
    passive: race.passive.id,
    persMods: pm,
    skills,
    relics,
    tactics,
    opening: entry.opening || 'default',
    openingBroken: false,
    prevDirX: 0,
    prevDirY: 0,
    macro: null,
    alive: true,
    hitstop: 0,
    flash: 0,
    shake: 0,
    casting: null,
    targetUid: null,
    retarget: 0,
    skillCheck: 0,
    buffs: [],
    stun: 0,
    slow: 0,
    slowAmt: 0,
    root: 0,
    sidestep: null,
    knock: null,
    dots: [],
    basicCount: 0,
    flags: { undeadUsed: false, lastStandUsed: false, phoenixUsed: false },
    invuln: 0,
    killRush: 0,
    dmgDealt: 0,
    healDone: 0,
    dmgTaken: 0,
    ccCount: 0,
    kills: 0,
  };
  return u;
}

// ─────────────────────────────────────────────────────────────
// 외부 진입점
// ─────────────────────────────────────────────────────────────
export function stepBattle(b, dtSec, events) {
  if (!b || b.done || b.paused) {
    return;
  }
  b.acc += Math.max(0, dtSec) * b.speed / FIXED_DT;
  let guard = 0;
  while (b.acc >= 1 - 1e-9 && !b.done && guard < 2000) {
    b.acc -= 1;
    tick(b, events);
    guard += 1;
  }
  if (b.done) {
    b.acc = 0;
  }
}

export function runToEnd(b, events) {
  const sink = events || [];
  let guard = 0;
  b.paused = false;
  while (!b.done && guard < 30 * 120) {
    tick(b, sink);
    guard += 1;
  }
  if (!b.done) {
    endBattle(b, decideByHp(b), sink);
  }
}

export function setPaused(b, paused, events) {
  b.paused = !!paused;
  if (!b.paused && b.queuedOrder) {
    const id = b.queuedOrder;
    b.queuedOrder = null;
    activateOrder(b, id, events, 'home');
  }
}

export function setSpeed(b, speed) {
  const s = speed | 0;
  b.speed = s >= 3 ? 3 : s <= 1 ? 1 : 2;
}

export function issueOrder(b, orderId, events) {
  if (!ORDERS[orderId]) {
    return { ok: false, reason: '알 수 없는 작전' };
  }
  if (b.done) {
    return { ok: false, reason: '경기가 끝났다' };
  }
  if (b.ordersUsed >= b.maxOrders) {
    return { ok: false, reason: '작전 횟수를 모두 썼다' };
  }
  if (b.queuedOrder) {
    return { ok: false, reason: '이미 예약된 작전이 있다' };
  }
  if (b.homeHeat < ORDER_HEAT_MAX) {
    return { ok: false, reason: `열기 100% 도달 시 개방 (${Math.floor(b.homeHeat)}%)` };
  }
  if (b.paused) {
    b.queuedOrder = orderId;
    return { ok: true, queued: true };
  }
  activateOrder(b, orderId, events, 'home');
  return { ok: true, queued: false };
}

// 구 저장 데이터의 진행 중 전투를 새 필드로 보정한다(Y-462·Y-463)
export function normalizeBattle(b, clubAutoOrder) {
  if (!b || typeof b !== 'object') {
    return b;
  }
  const num = (v, d) => (typeof v === 'number' && Number.isFinite(v) ? v : d);
  const checkTimedOrder = (val, label) => {
    if (val === undefined || val === null) {
      return null;
    }
    if (
      typeof val !== 'object' || Array.isArray(val)
      || typeof val.id !== 'string' || !Object.prototype.hasOwnProperty.call(ORDERS, val.id)
      || (val.name !== undefined && typeof val.name !== 'string')
      || typeof val.remaining !== 'number' || !Number.isFinite(val.remaining) || val.remaining < 0
    ) {
      throw new Error(`arena: 손상된 저장 데이터(${label})`);
    }
    return val;
  };
  b.ordersUsed = Math.max(0, num(b.ordersUsed, 0));
  b.awayOrdersUsed = Math.max(0, num(b.awayOrdersUsed, 0));
  b.maxOrders = ORDER_MAX_USES;
  b.orderCooldown = 0;
  b.homeHeat = b.ordersUsed >= b.maxOrders ? 0 : clamp(num(b.homeHeat, 0), 0, ORDER_HEAT_MAX);
  b.awayHeat = b.awayOrdersUsed >= b.maxOrders ? 0 : clamp(num(b.awayHeat, 0), 0, ORDER_HEAT_MAX);
  b.heatMax = ORDER_HEAT_MAX;
  if (b.queuedOrder !== undefined && b.queuedOrder !== null) {
    if (typeof b.queuedOrder !== 'string' || !Object.prototype.hasOwnProperty.call(ORDERS, b.queuedOrder)) {
      throw new Error('arena: 손상된 저장 데이터(queuedOrder)');
    }
  } else {
    b.queuedOrder = null;
  }
  if (b.ordersUsed >= b.maxOrders) {
    b.queuedOrder = null;
  }
  if (b.autoOrder !== undefined && typeof b.autoOrder !== 'boolean') {
    throw new Error('arena: 손상된 저장 데이터(battle.autoOrder)');
  }
  b.autoOrder = clubAutoOrder !== undefined ? !!clubAutoOrder : !!b.autoOrder;
  b.activeOrderBuff = checkTimedOrder(b.activeOrderBuff, 'activeOrderBuff');
  b.activeAwayOrderBuff = checkTimedOrder(b.activeAwayOrderBuff, 'activeAwayOrderBuff');
  b.awayOrderTelegraph = checkTimedOrder(b.awayOrderTelegraph, 'awayOrderTelegraph');
  if (b.awayOrdersUsed >= b.maxOrders) {
    b.awayOrderTelegraph = null;
  }
  // 지형(Y-464): 구 저장은 개활지, 알 수 없는 지형은 손상으로 거부, 장애물은 정본 데이터에서 재구성
  if (b.mapId === undefined || b.mapId === null) {
    b.mapId = 'open';
  }
  if (typeof b.mapId !== 'string' || !Object.prototype.hasOwnProperty.call(ARENA_MAP_BY_ID, b.mapId)) {
    throw new Error('arena: 손상된 저장 데이터(battle.mapId)');
  }
  b.obstacles = ARENA_MAP_BY_ID[b.mapId].obstacles.map((o) => ({ ...o }));
  if (Array.isArray(b.units)) {
    for (const u of b.units) {
      if (typeof u.openingBroken !== 'boolean') {
        u.openingBroken = false;
      }
      u.prevDirX = num(u.prevDirX, 0);
      u.prevDirY = num(u.prevDirY, 0);
      if (u.tactics === undefined) {
        u.tactics = { aggression: 2, teamwork: 2, targetPriority: 'nearest', engageRange: 'default', comboRole: 'adaptive', protectBackline: false };
      } else if (!u.tactics || typeof u.tactics !== 'object' || Array.isArray(u.tactics)) {
        throw new Error('arena: 손상된 저장 데이터(battle.unit.tactics)');
      }
      if (u.tactics.protectBackline !== undefined && typeof u.tactics.protectBackline !== 'boolean') {
        throw new Error('arena: 손상된 저장 데이터(battle.unit.tactics.protectBackline)');
      }
      u.tactics.protectBackline = !!u.tactics.protectBackline;
      if (u.tactics.behavior !== undefined && u.tactics.behavior !== null && (typeof u.tactics.behavior !== 'string' || !TACTIC_BEHAVIORS.includes(u.tactics.behavior))) {
        throw new Error('arena: 손상된 저장 데이터(battle.unit.tactics.behavior)');
      }
      u.tactics.behavior = u.tactics.behavior || null;
      if (u.tactics.presetId !== undefined && u.tactics.presetId !== null && typeof u.tactics.presetId !== 'string') {
        throw new Error('arena: 손상된 저장 데이터(battle.unit.tactics.presetId)');
      }
      u.tactics.presetId = u.tactics.presetId || null;
      if (u.tactics.rules !== undefined) {
        if (!Array.isArray(u.tactics.rules) || u.tactics.rules.length > MACRO_MAX_RULES) {
          throw new Error('arena: 손상된 저장 데이터(battle.unit.tactics.rules)');
        }
        for (const r of u.tactics.rules) {
          if (
            !r || typeof r !== 'object' || Array.isArray(r)
            || typeof r.cond !== 'string' || !Object.prototype.hasOwnProperty.call(MACRO_COND_BY_ID, r.cond)
            || typeof r.action !== 'string' || !Object.prototype.hasOwnProperty.call(MACRO_ACTION_BY_ID, r.action)
          ) {
            throw new Error('arena: 손상된 저장 데이터(battle.unit.tactics.rules 원소)');
          }
        }
        u.tactics.rules = u.tactics.rules.map((r) => ({ cond: r.cond, action: r.action }));
      } else {
        u.tactics.rules = [];
      }
      u.macro = typeof u.macro === 'string' && Object.prototype.hasOwnProperty.call(MACRO_ACTION_BY_ID, u.macro) ? u.macro : null;
      // 구 전장(360×440) 저장 복원 시 새 장애물(540×780) 안에 끼지 않도록 밖으로 밀어냄
      if (u.alive && typeof u.x === 'number' && typeof u.y === 'number') {
        const r = typeof u.radius === 'number' && Number.isFinite(u.radius) ? u.radius : 10;
        u.x = clamp(u.x, r, ARENA_W - r);
        u.y = clamp(u.y, r, ARENA_H - r);
        pushOutOfObstacles(u, b.obstacles);
      }
    }
  }
  return b;
}

function orderDisplayName(side, orderId) {
  if (side === 'away' && orderId === 'belRoar') {
    return '적의 호령';
  }
  return ORDERS[orderId].name;
}

function activateOrder(b, orderId, events, side = 'home') {
  const o = ORDERS[orderId];
  if (!o || b.done) {
    return;
  }
  if (side === 'home' && b.ordersUsed >= b.maxOrders) {
    return;
  }
  if (side === 'away' && b.awayOrdersUsed >= b.maxOrders) {
    return;
  }
  const name = orderDisplayName(side, orderId);
  if (side === 'home') {
    b.ordersUsed += 1;
    b.homeHeat = 0;
    b.activeOrderBuff = { id: o.id, name, remaining: o.dur };
  } else {
    b.awayOrdersUsed += 1;
    b.awayHeat = 0;
    b.activeAwayOrderBuff = { id: o.id, name, remaining: o.dur };
  }
  b.orderCooldown = 0;
  events.push({ type: 'order', side, orderId: o.id, name });
  const team = b.units.filter((u) => u.alive && u.side === side);
  if (orderId === 'charge') {
    for (const u of team) {
      addBuff(u, { kind: 'charge', value: 0.22, crit: 0.12, taken: 0.3, dur: o.dur });
    }
  } else if (orderId === 'protect') {
    for (const u of team) {
      const amt = Math.round(u.maxHp * 0.12);
      u.shield += amt;
      u.shieldTimer = Math.max(u.shieldTimer, o.dur);
      events.push({ type: 'shield', uid: u.uid, x: round1(u.x), y: round1(u.y), amount: amt });
      if (u.role === 'tank' || u.role === 'melee') {
        addBuff(u, { kind: 'regroup', value: 0, dur: o.dur });
      }
      addBuff(u, { kind: 'protectSlow', value: 0.2, dur: o.dur });
    }
  } else if (orderId === 'belRoar') {
    for (const u of team) {
      for (const sk of u.skills) {
        sk.cdLeft *= 0.85;
      }
      u.mp = Math.min(u.maxMp, u.mp + u.maxMp * 0.12);
      u.sp = Math.min(u.maxSp, u.sp + u.maxSp * 0.12);
      addBuff(u, { kind: 'roarSlow', value: 0.15, dur: o.dur });
    }
  }
  if (side === 'home') {
    noteHighlight(b, 25, `감독 작전 「${name}」 발동!`);
  } else {
    noteHighlight(b, 25, `${b.opponentName || '상대'} 감독 작전 「${name}」 발동!`);
  }
}

// ─────────────────────────────────────────────────────────────
// 관중 열기(Y-463)
// ─────────────────────────────────────────────────────────────
function addHeat(b, side, amount) {
  if (!(amount > 0) || b.done) {
    return;
  }
  if (side === 'home') {
    if (b.ordersUsed >= b.maxOrders) {
      return;
    }
    b.homeHeat = clamp(b.homeHeat + amount, 0, ORDER_HEAT_MAX);
  } else if (side === 'away') {
    if (b.awayOrdersUsed >= b.maxOrders) {
      return;
    }
    b.awayHeat = clamp(b.awayHeat + amount, 0, ORDER_HEAT_MAX);
  }
}

function otherSide(side) {
  return side === 'home' ? 'away' : 'home';
}

function sideAvgHpRatio(b, side) {
  let sum = 0;
  let n = 0;
  for (const u of b.units) {
    if (!u.alive || u.isSummon || u.side !== side) {
      continue;
    }
    sum += u.hp / Math.max(1, u.maxHp);
    n += 1;
  }
  return n > 0 ? sum / n : 0;
}

function pickAutoOrder(b, side) {
  const avg = sideAvgHpRatio(b, side);
  if (side === 'away') {
    const homeCharge = !!(b.activeOrderBuff && b.activeOrderBuff.id === 'charge');
    if (homeCharge || avg < 0.55) {
      return 'protect';
    }
    if (avg >= 0.65 && sideAlive(b, 'away') >= sideAlive(b, 'home')) {
      return 'charge';
    }
    return 'belRoar';
  }
  const awayCharge = !!((b.awayOrderTelegraph && b.awayOrderTelegraph.id === 'charge')
    || (b.activeAwayOrderBuff && b.activeAwayOrderBuff.id === 'charge'));
  if (awayCharge || avg < 0.55) {
    return 'protect';
  }
  if (avg >= 0.65) {
    return 'charge';
  }
  return 'belRoar';
}

function updateOrders(b, dt, events) {
  if (b.activeOrderBuff) {
    b.activeOrderBuff.remaining -= dt;
    if (b.activeOrderBuff.remaining <= 0) {
      b.activeOrderBuff = null;
    }
  }
  if (b.activeAwayOrderBuff) {
    b.activeAwayOrderBuff.remaining -= dt;
    if (b.activeAwayOrderBuff.remaining <= 0) {
      b.activeAwayOrderBuff = null;
    }
  }
  if (b.done) {
    return;
  }
  addHeat(b, 'home', HEAT_PASSIVE_PER_SEC * dt);
  addHeat(b, 'away', HEAT_PASSIVE_PER_SEC * dt);
  // 상대 감독 예고 → 발동
  if (b.awayOrderTelegraph) {
    b.awayOrderTelegraph.remaining -= dt;
    if (b.awayOrderTelegraph.remaining <= 1e-9) {
      const id = b.awayOrderTelegraph.id;
      b.awayOrderTelegraph = null;
      activateOrder(b, id, events, 'away');
    }
  } else if (b.awayOrdersUsed < b.maxOrders && b.awayHeat >= ORDER_HEAT_MAX) {
    const ordId = pickAutoOrder(b, 'away');
    b.awayOrderTelegraph = { id: ordId, name: orderDisplayName('away', ordId), remaining: AWAY_TELEGRAPH_TIME };
    events.push({ type: 'orderTelegraph', side: 'away', orderId: ordId, name: b.awayOrderTelegraph.name, duration: AWAY_TELEGRAPH_TIME });
  }
  // 우리 팀 열기 100% 자동 작전(featureUp.autoOrder)
  if (b.autoOrder && b.ordersUsed < b.maxOrders && !b.queuedOrder && b.homeHeat >= ORDER_HEAT_MAX) {
    activateOrder(b, pickAutoOrder(b, 'home'), events, 'home');
  }
}

function addBuff(u, buff) {
  const existing = u.buffs.find((x) => x.kind === buff.kind);
  if (existing) {
    existing.dur = Math.max(existing.dur, buff.dur);
    existing.value = Math.max(existing.value, buff.value);
    return;
  }
  u.buffs.push({ ...buff });
}

function buffVal(u, kind) {
  let v = 0;
  for (const bf of u.buffs) {
    if (bf.kind === kind) {
      v += bf.value;
    }
  }
  return v;
}

function buffField(u, kind, field) {
  let v = 0;
  for (const bf of u.buffs) {
    if (bf.kind === kind && typeof bf[field] === 'number') {
      v += bf[field];
    }
  }
  return v;
}

function hasBuff(u, kind) {
  return u.buffs.some((bf) => bf.kind === kind);
}

// ─────────────────────────────────────────────────────────────
// 한 틱
// ─────────────────────────────────────────────────────────────
function tick(b, events) {
  const dt = FIXED_DT;
  b.time = Math.round((b.time + dt) * 1e6) / 1e6;
  b.tickCount += 1;
  updateOrders(b, dt, events);
  if (b.chainKills.timer > 0) {
    b.chainKills.timer -= dt;
    if (b.chainKills.timer <= 0) {
      b.chainKills.count = 0;
    }
  }
  // 처리 순서 편향 방지: 틱마다 정방향/역방향을 번갈아 돈다(결정성 유지)
  const n = b.units.length;
  const reverse = b.tickCount % 2 === 0;
  for (let k = 0; k < n; k++) {
    const u = b.units[reverse ? n - 1 - k : k];
    if (!u.alive) {
      continue;
    }
    updateTimers(b, u, dt, events);
    if (!u.alive) {
      continue;
    }
    if (u.hitstop > 0) {
      u.hitstop = Math.max(0, u.hitstop - dt);
      u.vx = 0;
      u.vy = 0;
      continue;
    }
    if (u.knock) {
      u.x = clamp(u.x + u.knock.vx * dt, u.radius, ARENA_W - u.radius);
      u.y = clamp(u.y + u.knock.vy * dt, u.radius, ARENA_H - u.radius);
      pushOutOfObstacles(u, b.obstacles);
      u.knock.t -= dt;
      if (u.knock.t <= 0) {
        u.knock = null;
      }
      continue;
    }
    if (u.stun > 0) {
      u.vx = 0;
      u.vy = 0;
      continue;
    }
    if (u.casting) {
      u.vx = 0;
      u.vy = 0;
      u.casting.progress += dt;
      if (u.casting.progress >= u.casting.duration) {
        const cast = u.casting;
        u.casting = null;
        resolveSkill(b, u, cast, events);
      }
      continue;
    }
    think(b, u, dt, events);
  }
  updateProjectiles(b, dt, events);
  updateZones(b, dt, events);
  checkEnd(b, events);
}

function updateTimers(b, u, dt, events) {
  u.flash = Math.max(0, u.flash - dt);
  u.shake = Math.max(0, u.shake - dt);
  if (u.invuln > 0) {
    u.invuln = Math.max(0, u.invuln - dt);
  }
  if (u.killRush > 0) {
    u.killRush = Math.max(0, u.killRush - dt);
  }
  if (u.stun > 0) {
    u.stun = Math.max(0, u.stun - dt);
  }
  if (u.root > 0) {
    u.root = Math.max(0, u.root - dt);
  }
  if (u.slow > 0) {
    u.slow = Math.max(0, u.slow - dt);
    if (u.slow <= 0) {
      u.slowAmt = 0;
    }
  }
  if (u.shieldTimer > 0) {
    u.shieldTimer -= dt;
    if (u.shieldTimer <= 0) {
      u.shield = 0;
      u.shieldTimer = 0;
    }
  }
  for (let i = u.buffs.length - 1; i >= 0; i--) {
    u.buffs[i].dur -= dt;
    if (u.buffs[i].dur <= 0) {
      u.buffs.splice(i, 1);
    }
  }
  const regenBoost = 1;
  u.mp = Math.min(u.maxMp, u.mp + u.mpRegen * regenBoost * dt);
  u.sp = Math.min(u.maxSp, u.sp + u.spRegen * regenBoost * dt);
  if (u.hpRegenPct > 0 && u.hp < u.maxHp) {
    u.hp = Math.min(u.maxHp, u.hp + u.maxHp * u.hpRegenPct * dt * healMult(b));
  }
  for (const s of u.skills) {
    if (s.cdLeft > 0) {
      s.cdLeft = Math.max(0, s.cdLeft - dt);
    }
  }
  if (u.atkTimer > 0) {
    const atkRate = Math.max(0.3, (1 + buffVal(u, 'rage') + buffVal(u, 'haste') + buffVal(u, 'charge')) * (1 - buffVal(u, 'protectSlow')));
    u.atkTimer -= dt * atkRate;
  }
  for (let i = u.dots.length - 1; i >= 0; i--) {
    const d = u.dots[i];
    d.t -= dt;
    d.acc += d.dps * dt;
    if (d.acc >= 1) {
      const amt = Math.floor(d.acc);
      d.acc -= amt;
      const src = b.units.find((x) => x.uid === d.srcUid) || null;
      dealDamage(b, src, u, amt, { isSkill: true, canCrit: false, kind: 'dot', raw: true, quiet: true }, events);
      if (!u.alive) {
        return;
      }
    }
    if (d.t <= 0) {
      u.dots.splice(i, 1);
    }
  }
}

function healMult(b) {
  return (b.suddenDeath ? 0.5 : 1) * (1 + (b.mods.heal || 0));
}


// ─────────────────────────────────────────────────────────────
// 투기장 지형 기하(Y-464 · ARENA-F5)
// ─────────────────────────────────────────────────────────────
function obstacleClosest(o, x, y) {
  if (o.shape === 'circle') {
    const dx = x - o.x;
    const dy = y - o.y;
    const d = Math.sqrt(dx * dx + dy * dy);
    if (d < 1e-6) {
      return { cx: o.x + o.r, cy: o.y, inside: true };
    }
    return { cx: o.x + (dx / d) * o.r, cy: o.y + (dy / d) * o.r, inside: d < o.r };
  }
  const cx = clamp(x, o.x, o.x + o.w);
  const cy = clamp(y, o.y, o.y + o.h);
  const inside = x > o.x && x < o.x + o.w && y > o.y && y < o.y + o.h;
  return { cx, cy, inside };
}

function pointInObstacle(o, x, y, pad) {
  if (o.shape === 'circle') {
    return Math.hypot(x - o.x, y - o.y) < o.r + pad;
  }
  return x > o.x - pad && x < o.x + o.w + pad && y > o.y - pad && y < o.y + o.h + pad;
}

// 선분이 (pad만큼 부풀린) 장애물과 겹치는가
function segHitsObstacle(o, x1, y1, x2, y2, pad) {
  if (o.shape === 'circle') {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const l2 = dx * dx + dy * dy;
    let t = l2 > 1e-9 ? ((o.x - x1) * dx + (o.y - y1) * dy) / l2 : 0;
    t = clamp(t, 0, 1);
    return Math.hypot(x1 + dx * t - o.x, y1 + dy * t - o.y) < o.r + pad;
  }
  const rx = o.x - pad;
  const ry = o.y - pad;
  const rw = o.w + pad * 2;
  const rh = o.h + pad * 2;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const pp = [-dx, dx, -dy, dy];
  const qq = [x1 - rx, rx + rw - x1, y1 - ry, ry + rh - y1];
  let t0 = 0;
  let t1 = 1;
  for (let i = 0; i < 4; i++) {
    if (Math.abs(pp[i]) < 1e-12) {
      if (qq[i] <= 0) {
        return false;
      }
      continue;
    }
    const r = qq[i] / pp[i];
    if (pp[i] < 0) {
      if (r > t1) {
        return false;
      }
      if (r > t0) {
        t0 = r;
      }
    } else {
      if (r < t0) {
        return false;
      }
      if (r < t1) {
        t1 = r;
      }
    }
  }
  return t1 - t0 > 1e-9;
}

// 직선 시야(직진 투사체 기준): pillar/wall만 가린다(lava는 통과)
function losBlocked(b, a, e) {
  for (const o of b.obstacles) {
    if (o.kind !== 'lava' && segHitsObstacle(o, a.x, a.y, e.x, e.y, 1)) {
      return true;
    }
  }
  return false;
}

// 유닛이 장애물을 침범하지 않도록 바깥 경계로 밀어낸다
export function pushOutOfObstacles(u, obstacles) {
  if (!obstacles || !obstacles.length) {
    return;
  }
  for (const o of obstacles) {
    if (o.shape === 'circle') {
      let dx = u.x - o.x;
      let dy = u.y - o.y;
      let d = Math.sqrt(dx * dx + dy * dy);
      const min = o.r + u.radius;
      if (d >= min) {
        continue;
      }
      if (d < 1e-6) {
        dx = 0;
        dy = u.side === 'away' ? -1 : 1;
        d = 1;
      }
      u.x = o.x + (dx / d) * min;
      u.y = o.y + (dy / d) * min;
    } else {
      const c = obstacleClosest(o, u.x, u.y);
      if (c.inside) {
        // 가장 가까운 변으로(투기장 밖으로 나가는 변은 제외)
        const cands = [
          { d: u.x - o.x, x: o.x - u.radius, y: u.y },
          { d: o.x + o.w - u.x, x: o.x + o.w + u.radius, y: u.y },
          { d: u.y - o.y, x: u.x, y: o.y - u.radius },
          { d: o.y + o.h - u.y, x: u.x, y: o.y + o.h + u.radius },
        ].filter((k) => k.x >= u.radius && k.x <= ARENA_W - u.radius && k.y >= u.radius && k.y <= ARENA_H - u.radius);
        let best = null;
        for (const k of cands) {
          if (!best || k.d < best.d - 1e-9) {
            best = k;
          }
        }
        if (best) {
          u.x = best.x;
          u.y = best.y;
        }
        continue;
      }
      const dx = u.x - c.cx;
      const dy = u.y - c.cy;
      const d = Math.sqrt(dx * dx + dy * dy);
      if (d >= u.radius) {
        continue;
      }
      if (d < 1e-6) {
        continue;
      }
      u.x = c.cx + (dx / d) * u.radius;
      u.y = c.cy + (dy / d) * u.radius;
    }
  }
  u.x = clamp(u.x, u.radius, ARENA_W - u.radius);
  u.y = clamp(u.y, u.radius, ARENA_H - u.radius);
}

// 목표점까지 직선 경로가 장애물에 막히면 우회 경유점(모서리/접선점)을 돌려준다
function detourPoint(b, u, px, py) {
  if (!b.obstacles.length) {
    return null;
  }
  const pad = u.radius + 3;
  let block = null;
  let blockD = 1e9;
  for (const o of b.obstacles) {
    if (!segHitsObstacle(o, u.x, u.y, px, py, pad - 1)) {
      continue;
    }
    const c = obstacleClosest(o, u.x, u.y);
    const d = Math.hypot(c.cx - u.x, c.cy - u.y);
    if (d < blockD) {
      blockD = d;
      block = o;
    }
  }
  if (!block) {
    return null;
  }
  const inArena = (x, y) => x >= u.radius && x <= ARENA_W - u.radius && y >= u.radius && y <= ARENA_H - u.radius;
  const cands = [];
  if (block.shape === 'circle') {
    const ox = block.x - u.x;
    const oy = block.y - u.y;
    const l = Math.sqrt(ox * ox + oy * oy) || 1;
    const R = block.r + pad + 4;
    cands.push({ x: block.x - (oy / l) * R, y: block.y + (ox / l) * R });
    cands.push({ x: block.x + (oy / l) * R, y: block.y - (ox / l) * R });
  } else {
    const m = pad + 4;
    cands.push({ x: block.x - m, y: block.y - m });
    cands.push({ x: block.x + block.w + m, y: block.y - m });
    cands.push({ x: block.x - m, y: block.y + block.h + m });
    cands.push({ x: block.x + block.w + m, y: block.y + block.h + m });
  }
  let best = null;
  let bestCost = 1e9;
  for (const c of cands) {
    if (!inArena(c.x, c.y)) {
      continue;
    }
    const toC = Math.hypot(c.x - u.x, c.y - u.y);
    if (toC < 8) {
      continue;
    }
    let cost = toC + Math.hypot(px - c.x, py - c.y);
    if (block.shape !== 'circle' && segHitsObstacle(block, u.x, u.y, c.x, c.y, pad - 1)) {
      cost += 1000;
    }
    if (cost < bestCost - 1e-9) {
      bestCost = cost;
      best = c;
    }
  }
  return best;
}

// ─────────────────────────────────────────────────────────────
// 대표 전술·조건→행동 매크로(Y-464 · ARENA-F4)
// ─────────────────────────────────────────────────────────────
export function sanitizeRules(rules) {
  if (!Array.isArray(rules)) {
    return [];
  }
  const out = [];
  for (const r of rules) {
    if (out.length >= MACRO_MAX_RULES) {
      break;
    }
    if (
      r && typeof r === 'object' && !Array.isArray(r)
      && typeof r.cond === 'string' && Object.prototype.hasOwnProperty.call(MACRO_COND_BY_ID, r.cond)
      && typeof r.action === 'string' && Object.prototype.hasOwnProperty.call(MACRO_ACTION_BY_ID, r.action)
    ) {
      out.push({ cond: r.cond, action: r.action });
    }
  }
  return out;
}

function clusterSize(center, enemies) {
  let n = 0;
  for (const e of enemies) {
    if (Math.hypot(e.x - center.x, e.y - center.y) <= CLUSTER_RADIUS) {
      n += 1;
    }
  }
  return n;
}

function maxClusterNear(u, enemies, range) {
  let best = 0;
  for (const c of enemies) {
    if (dist(u, c) > range) {
      continue;
    }
    const n = clusterSize(c, enemies);
    if (n > best) {
      best = n;
    }
  }
  return best;
}

function condHolds(cond, u, enemies, allies) {
  switch (cond) {
    case 'always':
      return true;
    case 'enemyCluster2':
      return maxClusterNear(u, enemies, CLUSTER_RELEVANT_RANGE) >= 2;
    case 'enemyCluster3':
      return maxClusterNear(u, enemies, CLUSTER_RELEVANT_RANGE) >= 3;
    case 'allyLow50':
      return allies.some((a) => !a.isSummon && a.hp / a.maxHp <= 0.5);
    case 'selfLow40':
      return u.hp / u.maxHp <= 0.4;
    case 'enemyBackline':
      return enemies.some((e) => !e.isSummon && (e.role === 'ranged' || e.role === 'support'));
    case 'enemyLow35':
      return enemies.some((e) => !e.isSummon && e.hp / e.maxHp <= 0.35);
    default:
      return false;
  }
}

// 매크로(최대 3줄)를 위에서부터 평가해 첫 번째로 참인 조건의 행동 힌트를 돌려준다
export function evalMacros(b, u, enemies, allies) {
  const rules = u.tactics && u.tactics.rules;
  if (!rules || !rules.length) {
    return null;
  }
  for (const r of rules) {
    if (condHolds(r.cond, u, enemies, allies)) {
      return r.action;
    }
  }
  return null;
}

function tacticFlags(u) {
  const bh = u.tactics.behavior;
  const m = u.macro;
  return {
    taunt: bh === 'tauntWall' || m === 'tauntHold',
    aoe: bh === 'aoeDive' || bh === 'aoeBombard' || m === 'castAoe',
    dive: bh === 'assassinFlank' || m === 'diveBackline',
    kite: bh === 'kiteSafe' || m === 'kiteRetreat',
    heal: bh === 'triageHeal' || m === 'castHeal',
    triage: bh === 'triageHeal',
    cc: bh === 'ccControl' || bh === 'disruptor' || bh === 'vanguardDive' || m === 'castCc',
    buff: bh === 'warSupport' || m === 'castBuff',
    focusLow: bh === 'executeLow' || m === 'focusLow',
  };
}

function isTaunter(e) {
  return !e.isSummon && (e.tactics.behavior === 'tauntWall' || e.macro === 'tauntHold');
}

function isBackline(e) {
  return e.role === 'ranged' || e.role === 'support';
}

function isAoeDamage(def) {
  return skillKind(def) === 'damage' && (def.radius > 0 || def.selfCenter);
}

// ─────────────────────────────────────────────────────────────
// AI
// ─────────────────────────────────────────────────────────────
function enemiesOf(b, u) {
  return b.units.filter((x) => x.alive && x.side !== u.side);
}

function alliesOf(b, u) {
  return b.units.filter((x) => x.alive && x.side === u.side);
}

function byUid(b, uid) {
  if (!uid) {
    return null;
  }
  for (const x of b.units) {
    if (x.uid === uid) {
      return x;
    }
  }
  return null;
}

function chooseTarget(b, u, enemies) {
  const t = u.tactics;
  const f = tacticFlags(u);
  const allies = alliesOf(b, u);
  const isMeleeRole = u.role === 'tank' || u.role === 'melee';
  const diver = f.dive || u.classId === 'assassin';
  // 후방 보호: 아군 원거리/지원에 붙은 적 우선(경호 전술은 반경 확대)
  if (t.protectBackline && isMeleeRole) {
    const guardR = t.behavior === 'bodyguard' ? 140 : 105;
    let best = null;
    let bestD = 1e9;
    for (const a of allies) {
      if (!isBackline(a)) {
        continue;
      }
      for (const e of enemies) {
        const d = dist(a, e);
        if (d < guardR && d < bestD) {
          bestD = d;
          best = e;
        }
      }
    }
    if (best) {
      return best;
    }
  }
  // 도발: 반경 안 도발 탱커가 있으면 팀 집중 추종을 끊고 어그로 보너스(Y-464)
  const tauntR = diver ? TAUNT_RANGE_DIVER : TAUNT_RANGE;
  let taunted = false;
  for (const e of enemies) {
    if (isTaunter(e) && dist(u, e) <= tauntR) {
      taunted = true;
      break;
    }
  }
  // 근접 교전 중(바로 옆에 적)이면 멀리 있는 집중 대상을 쫓아 지나치지 않는다(Y-462)
  let adjacentEnemy = false;
  if (isMeleeRole && !diver) {
    for (const e of enemies) {
      if (dist(u, e) <= u.atkRange + u.radius + e.radius + 48) {
        adjacentEnemy = true;
        break;
      }
    }
  }
  // 팀워크: 아군 집중 대상 추종
  if (t.teamwork >= 3 && !adjacentEnemy && !taunted && !f.dive) {
    const counts = {};
    for (const a of allies) {
      if (a !== u && a.targetUid) {
        counts[a.targetUid] = (counts[a.targetUid] || 0) + 1;
      }
    }
    let focusUid = null;
    let focusN = 0;
    for (const e of enemies) {
      const c = counts[e.uid] || 0;
      if (c > focusN) {
        focusN = c;
        focusUid = e.uid;
      }
    }
    if (focusUid && focusN >= (t.teamwork >= 4 ? 1 : 2)) {
      const fu = byUid(b, focusUid);
      if (fu && dist(u, fu) < 320) {
        return fu;
      }
    }
  }
  const priority = f.focusLow ? 'lowHp' : t.targetPriority;
  let best = null;
  let bestScore = -1e9;
  for (const e of enemies) {
    const d = dist(u, e);
    let score = -d;
    if (priority === 'lowHp') {
      score = -(e.hp / e.maxHp) * 200 - d * 0.4;
    } else if (priority === 'threat') {
      score = e.pwr * 3 + e.dmgDealt * 0.02 - d * 0.6;
    } else if (priority === 'support') {
      score = (e.role === 'support' ? 160 : e.role === 'ranged' ? 90 : 0) - d * 0.6;
    }
    if (e.isSummon) {
      score -= 60;
    }
    // 후열 암살 침투: 원거리·지원가 강한 우선
    if (f.dive && isBackline(e) && !e.isSummon) {
      score += DIVE_BACKLINE_BONUS;
    }
    // 빈사 처형
    if (f.focusLow && !e.isSummon && e.hp / e.maxHp <= 0.35) {
      score += 120;
    }
    // 광역 난사: 주변 75px에 적이 많이 모인 적(클러스터 중심)
    if (f.aoe) {
      const n = clusterSize(e, enemies);
      if (n >= 2) {
        score += 45 * (n - 1);
      }
    }
    // 선봉 돌파: 적 전열 정면
    if (t.behavior === 'vanguardDive' && (e.role === 'tank' || e.role === 'melee') && !e.isSummon) {
      score += 40;
    }
    // 근접 교전 보너스: 사거리+48px 안의 적을 우선한다
    if (isMeleeRole && d <= u.atkRange + u.radius + e.radius + 48) {
      score += f.dive ? DIVE_ADJ_BONUS : u.classId === 'assassin' ? 40 : 120;
    }
    // 도발 탱커 어그로
    if (isTaunter(e) && d <= tauntR) {
      score += TAUNT_BONUS;
    }
    // 직진 사격수: 기둥·장벽에 가린 적은 후순위
    if (u.attackKind === 'straight' && !u.isSummon && b.obstacles.length && losBlocked(b, u, e)) {
      score -= 80;
    }
    // 히스테리시스: 현재 대상 유지 보너스(결투가는 더 집요)
    if (u.targetUid === e.uid) {
      score += t.behavior === 'duelist' ? 70 : 35;
    }
    if (score > bestScore) {
      bestScore = score;
      best = e;
    }
  }
  return best;
}

function think(b, u, dt, events) {
  const enemies = enemiesOf(b, u);
  if (enemies.length === 0) {
    u.vx = 0;
    u.vy = 0;
    return;
  }
  // 조건→행동 매크로 평가(Y-464)
  u.macro = evalMacros(b, u, enemies, alliesOf(b, u));
  const f = tacticFlags(u);
  let target = byUid(b, u.targetUid);
  u.retarget -= dt;
  if (!target || !target.alive || u.retarget <= 0) {
    target = chooseTarget(b, u, enemies);
    u.targetUid = target ? target.uid : null;
    u.retarget = 0.4;
  }
  if (!target) {
    return;
  }
  const isMeleeRole = u.role === 'tank' || u.role === 'melee';
  let opening = !u.isSummon && b.time < OPENING_TIME && u.opening !== 'default' && !u.openingBroken;
  if (opening) {
    // 오프닝 조기 해제: 적 중 한 명이라도 각자 교전 반경 안에 들어오면 즉시 정상 교전(Y-462)
    const hitEngage = enemies.some((e) => {
      const engage = isMeleeRole
        ? u.atkRange + u.radius + e.radius + 40
        : u.atkRange * 0.9 + u.radius + e.radius;
      return dist(u, e) <= engage;
    });
    if (hitEngage) {
      u.openingBroken = true;
      opening = false;
    }
  }
  // 스킬 판단(0.2초 간격)
  u.skillCheck -= dt;
  if (u.skillCheck <= 0) {
    u.skillCheck = 0.2;
    if (!opening || b.time > 0.5) {
      if (tryCastSkill(b, u, target, enemies, opening, events)) {
        return;
      }
    }
  }
  const d = dist(u, target);
  const reach = u.atkRange + u.radius + target.radius;
  // 이동 의도(goal: 목표 지점이 있으면 지형 우회 계산에 쓴다)
  let mx = 0;
  let my = 0;
  let goal = null;
  let speedMul = 1;
  let steerTarget = target;
  const fwd = u.side === 'home' ? -1 : 1;
  const dodgeZone = threatZone(b, u);
  const moveTo = (x, y, minLen) => {
    const dx = x - u.x;
    const dy = y - u.y;
    const l = Math.sqrt(dx * dx + dy * dy);
    if (l > minLen) {
      mx = dx / l;
      my = dy / l;
      goal = { x, y };
    }
  };
  if (dodgeZone) {
    const dx = u.x - dodgeZone.x;
    const dy = u.y - dodgeZone.y;
    const l = Math.sqrt(dx * dx + dy * dy) || 1;
    mx = dx / l;
    my = dy / l;
    speedMul = 1.1;
  } else if (u.sidestep) {
    mx = u.sidestep.dx;
    my = u.sidestep.dy;
    speedMul = 1.3;
    u.sidestep.t -= dt;
    if (u.sidestep.t <= 0) {
      u.sidestep = null;
    }
  } else if (opening) {
    steerTarget = null;
    if (u.opening === 'advance') {
      my = fwd;
    } else if (u.opening === 'hold') {
      mx = 0;
      my = 0;
    } else if (u.opening === 'flankLeft' || u.opening === 'flankRight') {
      const tx = u.opening === 'flankLeft' ? 36 : ARENA_W - 36;
      const dx = tx - u.x;
      mx = Math.abs(dx) > 6 ? Math.sign(dx) : 0;
      my = fwd * 0.7;
    } else if (u.opening === 'retreat') {
      my = -fwd;
    }
  } else if (hasBuff(u, 'regroup')) {
    steerTarget = null;
    const backs = alliesOf(b, u).filter(isBackline);
    if (backs.length) {
      let cx = 0;
      let cy = 0;
      for (const a of backs) {
        cx += a.x;
        cy += a.y;
      }
      cx /= backs.length;
      cy = cy / backs.length + fwd * 30;
      moveTo(cx, cy, 8);
    }
  } else {
    const aggroRadius = 100 + u.tactics.aggression * 70;
    const rangeFactor = u.tactics.engageRange === 'close' ? 0.6 : u.tactics.engageRange === 'far' ? 1.0 : 0.85;
    const desired = Math.max(u.radius + target.radius + 2, u.atkRange * rangeFactor + u.radius + target.radius);
    const nearest = nearestOf(u, enemies);
    const nearD = nearest ? dist(u, nearest) : 1e9;
    const isBack = u.role === 'ranged' || u.role === 'support';
    const kiteLimit = u.atkRange * (f.kite ? 0.65 : 0.45);
    // 직진 사격수가 장애물에 가려 있으면 사거리 안이어도 시야를 찾아 움직인다
    const blocked = !isMeleeRole && u.attackKind === 'straight' && b.obstacles.length > 0 && losBlocked(b, u, target);
    // 경호: 위협이 없으면 아군 후열 앞에 붙어 선다
    let guardPoint = null;
    if (u.tactics.behavior === 'bodyguard' && isMeleeRole) {
      const backs = alliesOf(b, u).filter((a) => a !== u && isBackline(a) && !a.isSummon);
      if (backs.length) {
        let cx = 0;
        let cy = 0;
        for (const a of backs) {
          cx += a.x;
          cy += a.y;
        }
        guardPoint = { x: cx / backs.length, y: cy / backs.length + fwd * 34 };
      }
    }
    if (u.tactics.aggression <= 1 && nearD > aggroRadius) {
      // 소극적: 진형 자리를 지킨다
      steerTarget = null;
      moveTo(u.homeX, u.homeY, 6);
      speedMul = 0.6;
    } else if (isBack && u.tactics.engageRange !== 'close' && nearD < kiteLimit && !blocked && (f.kite || d <= desired)) {
      // 원거리 카이팅(최대 사거리 카이팅 전술은 더 일찍·더 빠르게 빠진다)
      const dx = u.x - nearest.x;
      const dy = u.y - nearest.y;
      const l = Math.sqrt(dx * dx + dy * dy) || 1;
      mx = dx / l;
      my = dy / l;
      speedMul = f.kite ? 1.0 : 0.85;
    } else if (guardPoint && d > 120 && Math.hypot(guardPoint.x - u.x, guardPoint.y - u.y) > 26) {
      steerTarget = null;
      moveTo(guardPoint.x, guardPoint.y, 4);
    } else if (d > desired || blocked) {
      if (isMeleeRole) {
        // 근접 포위 슬롯: 타겟 주변 8방향 중 가깝고 덜 붐비는 자리로 간다
        const slot = pickSlot(b, u, target);
        moveTo(slot.x, slot.y, 1.5);
        // 후열 침투: 전열이 가로막으면 외곽 측면으로 우회
        if (f.dive && isBackline(target) && (mx !== 0 || my !== 0) && frontBlocker(u, target, enemies)) {
          // 넓은 전장(Y-465): 외곽 x=36 / ARENA_W-36 차선까지 빠져서 돌아 들어간다
          const laneX = u.x < ARENA_W / 2 ? 36 : ARENA_W - 36;
          const toLane = laneX - u.x;
          const sideX = Math.abs(toLane) > 14 ? Math.sign(toLane) : 0;
          let fx = mx * 0.55 + sideX * 0.85;
          let fy = my * (sideX === 0 ? 1 : 0.55);
          const fl = Math.sqrt(fx * fx + fy * fy) || 1;
          fx /= fl;
          fy /= fl;
          mx = fx;
          my = fy;
          goal = { x: sideX === 0 ? laneX : u.x + fx * 60, y: u.y + fy * 60 };
          speedMul = 1.1;
        }
      } else {
        moveTo(target.x, target.y, 0.01);
      }
    }
  }
  let ml = Math.sqrt(mx * mx + my * my);
  if (ml > 0.01 && b.obstacles.length) {
    // 지형 우회: 목표까지 직선이 장애물에 막히면 모서리·접선 경유점으로 향한다(Y-464)
    const gx = goal ? goal.x : u.x + (mx / ml) * 60;
    const gy = goal ? goal.y : u.y + (my / ml) * 60;
    const det = detourPoint(b, u, gx, gy);
    if (det) {
      const dx = det.x - u.x;
      const dy = det.y - u.y;
      const l = Math.sqrt(dx * dx + dy * dy) || 1;
      const mag = Math.min(1, ml);
      mx = (dx / l) * mag;
      my = (dy / l) * mag;
      steerTarget = null;
    }
  }
  if (ml > 0.01) {
    // 12방향 Context Steering 우회(Y-462)
    const mag = Math.min(1, ml);
    ml = Math.sqrt(mx * mx + my * my);
    const st = steer(b, u, mx / ml, my / ml, steerTarget);
    mx = st.x * mag;
    my = st.y * mag;
    speedMul *= st.mul;
    ml = Math.sqrt(mx * mx + my * my);
    if (ml > 0.01) {
      u.prevDirX = mx / ml;
      u.prevDirY = my / ml;
    }
  }
  let spd = u.moveSpd * speedMul * Math.max(0.3, (1 + buffVal(u, 'haste') + buffVal(u, 'charge')) * (1 - buffVal(u, 'roarSlow')));
  if (u.slow > 0) {
    spd *= 1 - u.slowAmt;
  }
  if (u.passive === 'feral' && b.time < 3) {
    spd *= 1.3;
  }
  if (u.root > 0) {
    spd = 0;
  }
  if (ml > 0.01) {
    const nx = ml > 1 ? mx / ml : mx;
    const ny = ml > 1 ? my / ml : my;
    u.vx = nx * spd;
    u.vy = ny * spd;
  } else {
    u.vx = 0;
    u.vy = 0;
  }
  u.x = clamp(u.x + u.vx * dt, u.radius, ARENA_W - u.radius);
  u.y = clamp(u.y + u.vy * dt, u.radius, ARENA_H - u.radius);
  resolveOverlap(b, u);
  pushOutOfObstacles(u, b.obstacles);
  // 평타(지정 대상 우선, 사거리 밖이면 사거리 안 가장 가까운 적에게 기회 평타)
  if (u.atkTimer <= 0 && !(opening && u.opening === 'retreat')) {
    if (dist(u, target) <= reach) {
      basicAttack(b, u, target, events);
    } else {
      let opp = null;
      let oppD = 1e9;
      for (const e of enemies) {
        if (!e.alive) {
          continue;
        }
        const de = dist(u, e);
        if (de <= u.atkRange + u.radius + e.radius && de < oppD) {
          oppD = de;
          opp = e;
        }
      }
      if (opp) {
        basicAttack(b, u, opp, events);
      }
    }
  }
}

// 후열 침투 경로를 막는 적 전열(대상까지 선분 근처의 탱커·근접)
function frontBlocker(u, target, enemies) {
  const dx = target.x - u.x;
  const dy = target.y - u.y;
  const l2 = dx * dx + dy * dy;
  if (l2 < 1) {
    return false;
  }
  for (const e of enemies) {
    if (e === target || e.isSummon || (e.role !== 'tank' && e.role !== 'melee')) {
      continue;
    }
    const t = ((e.x - u.x) * dx + (e.y - u.y) * dy) / l2;
    if (t <= 0.05 || t >= 0.95) {
      continue;
    }
    const px = u.x + dx * t;
    const py = u.y + dy * t;
    if (Math.hypot(e.x - px, e.y - py) < e.radius + u.radius + 18) {
      return true;
    }
  }
  return false;
}

// 근접 포위 슬롯 선택(8방향, 반경 r1+r2+3, 경계 클램프)
function pickSlot(b, u, target) {
  const r = u.radius + target.radius + 3;
  let best = null;
  let bestCost = 1e9;
  for (let k = 0; k < SLOT8.length; k++) {
    const sx = clamp(target.x + SLOT8[k][0] * r, u.radius, ARENA_W - u.radius);
    const sy = clamp(target.y + SLOT8[k][1] * r, u.radius, ARENA_H - u.radius);
    let crowd = 0;
    for (const a of b.units) {
      if (a === u || !a.alive || a.side !== u.side || (a.role !== 'tank' && a.role !== 'melee')) {
        continue;
      }
      const ad = Math.hypot(a.x - sx, a.y - sy);
      const lim = u.radius + a.radius;
      if (ad < lim) {
        crowd += (lim - ad) / lim;
      }
    }
    const cost = Math.hypot(u.x - sx, u.y - sy) + crowd * 60;
    if (cost < bestCost - 1e-9) {
      bestCost = cost;
      best = { x: sx, y: sy };
    }
  }
  return best || { x: target.x, y: target.y };
}

// 12방향 Context Steering: interest(목표 일치+직전 방향 연속성) - danger(길막·벽·적 모으기 장판)
function steer(b, u, gx, gy, target) {
  const interest = new Array(12).fill(0);
  const danger = new Array(12).fill(0);
  for (let i = 0; i < 12; i++) {
    const dx = DIR12[i][0];
    const dy = DIR12[i][1];
    interest[i] = Math.max(0, dx * gx + dy * gy) + 0.12 * Math.max(0, dx * u.prevDirX + dy * u.prevDirY);
  }
  // 다른 유닛 길막(아군·적 모두, 타겟 제외)
  for (const a of b.units) {
    if (a === u || !a.alive || a === target) {
      continue;
    }
    const ox = a.x - u.x;
    const oy = a.y - u.y;
    const dd = Math.sqrt(ox * ox + oy * oy);
    const lim = u.radius + a.radius + 26;
    if (dd >= lim || dd < 1e-4) {
      continue;
    }
    const w = clamp((lim - dd) / 26, 0, 1);
    for (let i = 0; i < 12; i++) {
      const dot = (DIR12[i][0] * ox + DIR12[i][1] * oy) / dd;
      if (dot > 0) {
        danger[i] = Math.max(danger[i], w * dot);
      }
    }
  }
  // 투기장 벽
  const edge = u.radius + 14;
  const walls = [
    [u.x, -1, 0],
    [ARENA_W - u.x, 1, 0],
    [u.y, 0, -1],
    [ARENA_H - u.y, 0, 1],
  ];
  for (const [gap, wx, wy] of walls) {
    if (gap >= edge) {
      continue;
    }
    const w = clamp((edge - gap) / 14, 0, 1);
    for (let i = 0; i < 12; i++) {
      const dot = DIR12[i][0] * wx + DIR12[i][1] * wy;
      if (dot > 0) {
        danger[i] = Math.max(danger[i], w * dot);
      }
    }
  }
  // 투기장 장애물(Y-464): 경계+여유 18px 안이면 그 방향 위험도 크게 가산
  for (const o of b.obstacles) {
    const c = obstacleClosest(o, u.x, u.y);
    const ox = c.cx - u.x;
    const oy = c.cy - u.y;
    const dd = Math.sqrt(ox * ox + oy * oy);
    const gap = dd - u.radius;
    if (gap >= OBSTACLE_MARGIN || dd < 1e-4) {
      continue;
    }
    const w = clamp((OBSTACLE_MARGIN - gap) / OBSTACLE_MARGIN, 0, 1) * 1.5;
    for (let i = 0; i < 12; i++) {
      const dot = (DIR12[i][0] * ox + DIR12[i][1] * oy) / dd;
      if (dot > 0) {
        danger[i] = Math.max(danger[i], w * dot);
      }
    }
  }
  // 적 모으기(windup) 위험 장판
  for (const z of b.zones) {
    if (z.kind !== 'windup' || z.side === u.side) {
      continue;
    }
    const ox = z.x - u.x;
    const oy = z.y - u.y;
    const dd = Math.sqrt(ox * ox + oy * oy);
    const lim = z.radius + u.radius + 24;
    if (dd >= lim || dd < 1e-3) {
      continue;
    }
    const w = clamp((lim - dd) / 24, 0, 1);
    for (let i = 0; i < 12; i++) {
      const dot = (DIR12[i][0] * ox + DIR12[i][1] * oy) / dd;
      if (dot > 0) {
        danger[i] = Math.max(danger[i], w * dot);
      }
    }
  }
  let bestI = -1;
  let bestS = -1e9;
  const score = new Array(12);
  for (let i = 0; i < 12; i++) {
    score[i] = interest[i] - danger[i] * 1.35;
    if (score[i] > bestS + 1e-9) {
      bestS = score[i];
      bestI = i;
    }
  }
  if (bestS <= 0) {
    // 전부 막힘: 가장 덜 위험한 방향(동률이면 목표 쪽)으로 천천히
    let li = 0;
    let lv = 1e9;
    for (let i = 0; i < 12; i++) {
      const v = danger[i] - interest[i] * 0.01;
      if (v < lv - 1e-9) {
        lv = v;
        li = i;
      }
    }
    return { x: DIR12[li][0], y: DIR12[li][1], mul: 0.6 };
  }
  // 최고 방향 + 인접 상위 방향 가중 합성
  let sx = 0;
  let sy = 0;
  for (const j of [(bestI + 11) % 12, bestI, (bestI + 1) % 12]) {
    if (score[j] > 0) {
      sx += DIR12[j][0] * score[j];
      sy += DIR12[j][1] * score[j];
    }
  }
  const l = Math.sqrt(sx * sx + sy * sy) || 1;
  return { x: sx / l, y: sy / l, mul: 1 };
}

// 실제로 겹친 경우에만 소폭 위치 보정
function resolveOverlap(b, u) {
  for (const a of b.units) {
    if (a === u || !a.alive) {
      continue;
    }
    const dx = u.x - a.x;
    const dy = u.y - a.y;
    const min = u.radius + a.radius;
    const dd = dx * dx + dy * dy;
    if (dd >= min * min) {
      continue;
    }
    const l = Math.sqrt(dd);
    let nx;
    let ny;
    if (l > 1e-4) {
      nx = dx / l;
      ny = dy / l;
    } else {
      nx = u.uid < a.uid ? -1 : 1;
      ny = 0;
    }
    const push = Math.min(2, (min - l) * 0.5);
    u.x = clamp(u.x + nx * push, u.radius, ARENA_W - u.radius);
    u.y = clamp(u.y + ny * push, u.radius, ARENA_H - u.radius);
  }
}

function nearestOf(u, list) {
  let best = null;
  let bd = 1e9;
  for (const e of list) {
    const d = dist(u, e);
    if (d < bd) {
      bd = d;
      best = e;
    }
  }
  return best;
}

function threatZone(b, u) {
  for (const z of b.zones) {
    if (z.kind !== 'windup' || z.side === u.side || !z.dodgers) {
      continue;
    }
    if (!z.dodgers.includes(u.uid)) {
      continue;
    }
    if (Math.hypot(u.x - z.x, u.y - z.y) < z.radius + u.radius + 4) {
      return z;
    }
  }
  return null;
}

function basicAttack(b, u, target, events) {
  u.atkTimer = u.atkInterval;
  u.basicCount += 1;
  if (u.classId && CLASS_BY_ID[u.classId] && CLASS_BY_ID[u.classId].resource === 'sp') {
    u.sp = Math.min(u.maxSp, u.sp + 3);
  } else {
    u.mp = Math.min(u.maxMp, u.mp + 3);
  }
  if (u.attackKind === 'melee' || u.isSummon) {
    dealDamage(b, u, target, u.pwr, { isSkill: false, canCrit: true, kind: 'melee' }, events);
  } else {
    spawnProjectile(b, u, target, {
      kind: u.attackKind,
      dmg: u.pwr,
      isSkill: false,
      speed: u.attackKind === 'straight' ? 340 : 230,
      color: u.color,
      radius: 3,
      range: u.atkRange * 1.7,
    }, events);
  }
  if (u.relics.includes('thunderTriad') && u.basicCount % 3 === 0 && target.alive) {
    dealDamage(b, u, target, u.pwr * 0.6, { isSkill: true, canCrit: false, kind: 'aoe', skillName: '삼연뇌' }, events);
    events.push({ type: 'skillBurst', uid: u.uid, x: round1(target.x), y: round1(target.y), radius: 14, name: '삼연뇌', color: '#ffe066' });
  }
}

// ─────────────────────────────────────────────────────────────
// 스킬 AI
// ─────────────────────────────────────────────────────────────
function skillKind(def) {
  if (def.summonCount > 0) {
    return 'summon';
  }
  if (def.healMult > 0 && def.dmgMult === 0) {
    return 'heal';
  }
  if (def.shieldMult > 0 && def.dmgMult === 0 && !def.buff) {
    return 'shield';
  }
  if (def.buff && def.dmgMult === 0) {
    return 'buff';
  }
  return 'damage';
}

function resourceOf(u, s) {
  return s.resource === 'mp' ? u.mp : u.sp;
}

function tryCastSkill(b, u, target, enemies, opening, events) {
  if (!u.skills.length) {
    return false;
  }
  const allies = alliesOf(b, u);
  const f = tacticFlags(u);
  const selfLow = u.hp / u.maxHp < 0.4;
  const allyLow = allies.some((a) => a.hp / a.maxHp < 0.4);
  const ordered = u.tactics.comboRole === 'opener'
    ? u.skills.slice().sort((a, c) => (SKILLS[c.skillId].cc ? 1 : 0) - (SKILLS[a.skillId].cc ? 1 : 0))
    : u.skills;
  // 후보 스킬마다 점수를 매겨 최고점을 시전한다(기본: 목록 순서 우선 = 예전 동작과 동일)
  let best = null;
  let bestScore = -1e9;
  for (let idx = 0; idx < ordered.length; idx++) {
    const s = ordered[idx];
    if (s.cdLeft > 0 || resourceOf(u, s) < s.cost) {
      continue;
    }
    const def = SKILLS[s.skillId];
    const timing = s.timing;
    if (opening && timing !== 'open') {
      continue;
    }
    if (timing === 'emergency' && !selfLow && !allyLow) {
      continue;
    }
    const kind = skillKind(def);
    const plan = planSkill(b, u, s, def, kind, target, enemies, allies, f);
    if (!plan) {
      continue;
    }
    const aoeSkill = isAoeDamage(def);
    if (f.aoe && aoeSkill && (plan.count || 0) >= 2) {
      plan.strong = true;
    }
    if (timing === 'save' && !plan.strong) {
      continue;
    }
    if (u.tactics.comboRole === 'finisher' && kind === 'damage' && !def.cc && timing !== 'open' && plan.target && plan.target.hp / plan.target.maxHp > 0.6 && !plan.strong) {
      continue;
    }
    let score = 100 - idx * 10;
    if (f.aoe && aoeSkill) {
      score += AOE_SKILL_BONUS + ((plan.count || 0) >= 2 ? 60 : -60);
    }
    if (f.cc && def.cc) {
      score += 180 + (def.cc.type === 'stun' ? 30 : 0);
    }
    if (f.heal && (kind === 'heal' || kind === 'shield')) {
      score += 180;
    }
    if (f.buff && (kind === 'buff' || kind === 'summon')) {
      score += 180;
    }
    if (f.focusLow && kind === 'damage' && plan.target && plan.target.hp / plan.target.maxHp <= 0.35) {
      score += 150;
    }
    if (f.dive && def.dash && plan.target && isBackline(plan.target)) {
      score += 150;
    }
    if (u.tactics.behavior === 'fortress' && (kind === 'shield' || kind === 'heal') && plan.target === u) {
      score += 120;
    }
    if (score > bestScore) {
      bestScore = score;
      best = { s, def, plan };
    }
  }
  if (!best) {
    return false;
  }
  beginCast(b, u, best.s, best.def, best.plan, events);
  return true;
}

function planSkill(b, u, s, def, kind, target, enemies, allies, f) {
  const range = def.range + u.radius;
  // 위급 집중 케어: 아군 최저 HP 70% 이상이면 치유·보호막 낭비 차단(Y-464)
  if (f && f.triage && (kind === 'heal' || kind === 'shield') && !def.selfOnly && !def.selfCenter) {
    let minR = 1;
    for (const a of allies) {
      if (!a.isSummon) {
        minR = Math.min(minR, a.hp / a.maxHp);
      }
    }
    if (minR >= TRIAGE_SKIP_RATIO) {
      return null;
    }
  }
  if (kind === 'heal') {
    if (def.selfOnly) {
      return u.hp / u.maxHp < 0.55 ? { x: u.x, y: u.y, target: u, strong: u.hp / u.maxHp < 0.35 } : null;
    }
    let best = null;
    let bestR = f && f.triage ? TRIAGE_HEAL_RATIO + 1e-9 : 0.72;
    for (const a of allies) {
      const r = a.hp / a.maxHp;
      if (r < bestR && dist(u, a) <= range + 40) {
        bestR = r;
        best = a;
      }
    }
    if (!best) {
      return null;
    }
    return { x: best.x, y: best.y, target: best, strong: bestR < 0.4 };
  }
  if (kind === 'shield') {
    if (def.selfOnly) {
      return u.hp / u.maxHp < 0.75 ? { x: u.x, y: u.y, target: u, strong: u.hp / u.maxHp < 0.45 } : null;
    }
    if (def.selfCenter) {
      const near = enemies.some((e) => dist(u, e) < 120);
      return near ? { x: u.x, y: u.y, target: u, strong: true } : null;
    }
    let best = null;
    let bestR = f && f.triage ? TRIAGE_HEAL_RATIO + 1e-9 : 0.85;
    for (const a of allies) {
      const r = a.hp / a.maxHp;
      const threatened = enemies.some((e) => e.targetUid === a.uid);
      if (threatened && r < bestR && dist(u, a) <= range + 40) {
        bestR = r;
        best = a;
      }
    }
    return best ? { x: best.x, y: best.y, target: best, strong: bestR < 0.5 } : null;
  }
  if (kind === 'summon') {
    const mine = b.units.filter((x) => x.alive && x.ownerUid === u.uid).length;
    if (mine >= b.summonCap) {
      return null;
    }
    const near = enemies.some((e) => dist(u, e) < 260);
    return near ? { x: u.x, y: u.y, target: null, strong: true } : null;
  }
  if (kind === 'buff') {
    const near = enemies.some((e) => dist(u, e) < 150);
    return near ? { x: u.x, y: u.y, target: u, strong: true } : null;
  }
  // damage
  if (def.radius > 0 && def.projKind === 'none') {
    const rad = s.radius;
    if (def.selfCenter) {
      let cnt = 0;
      for (const e of enemies) {
        if (dist(u, e) <= rad + e.radius) {
          cnt += 1;
        }
      }
      if (cnt === 0) {
        return null;
      }
      return { x: u.x, y: u.y, target, strong: cnt >= 2 || target.hp / target.maxHp < 0.5, count: cnt };
    }
    let best = null;
    let bestCnt = 0;
    for (const c of enemies) {
      if (dist(u, c) > range + rad * 0.5) {
        continue;
      }
      let cnt = 0;
      for (const e of enemies) {
        if (Math.hypot(e.x - c.x, e.y - c.y) <= rad) {
          cnt += 1;
        }
      }
      if (cnt > bestCnt) {
        bestCnt = cnt;
        best = c;
      }
    }
    if (!best) {
      return null;
    }
    return { x: best.x, y: best.y, target: best, strong: bestCnt >= 2 || best.hp / best.maxHp < 0.5, count: bestCnt };
  }
  let tgt = target;
  // 후열 침투 돌진기: 사거리 안 적 원거리·지원가 우선 / 빈사 처형: 사거리 안 최저 HP
  if (f && f.dive && def.dash) {
    let bd = 1e9;
    for (const e of enemies) {
      const de = dist(u, e);
      if (isBackline(e) && !e.isSummon && de <= range + e.radius && de < bd) {
        bd = de;
        tgt = e;
      }
    }
  } else if (f && f.focusLow) {
    let bestR = 2;
    for (const e of enemies) {
      const r = e.hp / e.maxHp;
      if (!e.isSummon && r < bestR && dist(u, e) <= range + e.radius) {
        bestR = r;
        tgt = e;
      }
    }
  }
  if (def.preferLowHp && !(f && f.dive)) {
    let bestR = 2;
    for (const e of enemies) {
      const r = e.hp / e.maxHp;
      if (r < bestR && dist(u, e) <= range + e.radius) {
        bestR = r;
        tgt = e;
      }
    }
  }
  if (!tgt || dist(u, tgt) > range + tgt.radius) {
    const alt = nearestOf(u, enemies);
    if (!alt || dist(u, alt) > range + alt.radius) {
      return null;
    }
    tgt = alt;
  }
  return { x: tgt.x, y: tgt.y, target: tgt, strong: tgt.hp / tgt.maxHp < 0.5 || !!def.cc };
}

function beginCast(b, u, s, def, plan, events) {
  if (s.resource === 'mp') {
    u.mp -= s.cost;
  } else {
    u.sp -= s.cost;
  }
  s.cdLeft = s.cd;
  if (u.relics.includes('echoRune') && rand(b) < 0.25) {
    s.cdLeft = s.cd * 0.5;
  }
  const isAoe = def.radius > 0 && def.projKind === 'none' && skillKind(def) === 'damage';
  const duration = isAoe ? AOE_WINDUP : def.windup;
  u.casting = {
    skillId: def.id,
    name: def.name,
    progress: 0,
    duration,
    radius: s.radius,
    targetX: round1(plan.x),
    targetY: round1(plan.y),
    targetUid: plan.target ? plan.target.uid : null,
    level: s.level,
    eff: s.eff,
    summonBonus: s.summonBonus,
    summonHp: s.summonHp,
    resource: s.resource,
  };
  events.push({ type: 'skillWindup', uid: u.uid, x: round1(plan.x), y: round1(plan.y), radius: round1(s.radius), name: def.name });
  if (isAoe) {
    const z = {
      id: nid(b, 'z'),
      side: u.side,
      kind: 'windup',
      x: plan.x,
      y: plan.y,
      radius: s.radius,
      t: 0,
      dur: AOE_WINDUP,
      progress: 0,
      color: def.owner === 'final' ? '#ffd24a' : u.side === 'home' ? '#6fb3ff' : '#ff7a6b',
      urgent: false,
      casterUid: u.uid,
      skillId: def.id,
      eff: s.eff,
      follow: !!def.selfCenter,
      dodgers: [],
    };
    // 모으기 단계: 범위 안 적이 발놀림으로 피하려 할지 결정(결정성 난수)
    for (const e of b.units) {
      if (!e.alive || e.side === u.side) {
        continue;
      }
      if (Math.hypot(e.x - z.x, e.y - z.y) <= z.radius + e.radius + 4) {
        const chance = 0.25 + e.dodge + Math.min(0.3, e.moveSpd / 400);
        if (rand(b) < chance) {
          z.dodgers.push(e.uid);
        }
      }
    }
    b.zones.push(z);
  }
}

function resolveSkill(b, u, cast, events) {
  const def = SKILLS[cast.skillId];
  if (!def || !u.alive) {
    return;
  }
  addHeat(b, u.side, HEAT_CAST_SELF);
  addHeat(b, otherSide(u.side), HEAT_CAST_OTHER);
  const kind = skillKind(def);
  const eff = cast.eff || 1;
  const target = byUid(b, cast.targetUid);
  if (kind === 'damage' && def.radius > 0 && def.projKind === 'none') {
    return; // 범위 스킬은 존(zone)이 폭발 단계에서 처리
  }
  if (kind === 'heal') {
    const amt = u.pwr * def.healMult * eff * (1 + (u.persMods.support || 0));
    if (def.radius > 0) {
      const cx = target ? target.x : cast.targetX;
      const cy = target ? target.y : cast.targetY;
      b.zones.push({ id: nid(b, 'z'), side: u.side, kind: 'burst', x: cx, y: cy, radius: def.radius, t: 0, dur: BURST_TIME, progress: 0, color: '#7dff9a', urgent: false, casterUid: u.uid, skillId: def.id, resolved: true });
      events.push({ type: 'skillBurst', uid: u.uid, x: round1(cx), y: round1(cy), radius: def.radius, name: def.name, color: '#7dff9a' });
      for (const a of alliesOf(b, u)) {
        if (Math.hypot(a.x - cx, a.y - cy) <= def.radius + a.radius) {
          doHeal(b, u, a, amt, events);
          if (def.shieldMult > 0) {
            doShield(b, u, a, u.pwr * def.shieldMult * eff, 4, events);
          }
        }
      }
    } else {
      const t = def.selfOnly ? u : target;
      if (t && t.alive) {
        doHeal(b, u, t, amt, events);
      }
    }
    return;
  }
  if (kind === 'shield') {
    const amt = u.pwr * def.shieldMult * eff * (1 + (u.persMods.support || 0));
    if (def.radius > 0) {
      for (const a of alliesOf(b, u)) {
        if (dist(u, a) <= def.radius + a.radius) {
          doShield(b, u, a, amt, 5, events);
        }
      }
    } else {
      const t = def.selfOnly ? u : target;
      if (t && t.alive) {
        doShield(b, u, t, amt, 5, events);
      }
    }
    return;
  }
  if (kind === 'buff') {
    const bf = def.buff;
    const list = def.allyBuff ? alliesOf(b, u).filter((a) => dist(u, a) <= def.radius + a.radius) : [u];
    for (const a of list) {
      addBuff(a, { kind: bf.kind, value: bf.value * eff, dur: bf.dur, lifesteal: bf.lifesteal || 0 });
    }
    if (def.shieldMult > 0) {
      doShield(b, u, u, u.pwr * def.shieldMult * eff, 4, events);
    }
    if (def.cc && def.radius > 0) {
      for (const e of enemiesOf(b, u)) {
        if (dist(u, e) <= def.radius + e.radius) {
          applyCC(b, u, e, def.cc);
        }
      }
    }
    events.push({ type: 'skillBurst', uid: u.uid, x: round1(u.x), y: round1(u.y), radius: def.radius || 18, name: def.name, color: '#ffd27d' });
    return;
  }
  if (kind === 'summon') {
    const sk = SUMMON_KINDS[def.summonKind] || SUMMON_KINDS.imp;
    const count = def.summonCount + (cast.summonBonus || 0);
    for (let i = 0; i < count; i++) {
      const mine = b.units.filter((x) => x.alive && x.ownerUid === u.uid).length;
      if (mine >= b.summonCap) {
        break;
      }
      spawnSummon(b, u, sk, i, cast.summonHp || 1);
    }
    events.push({ type: 'skillBurst', uid: u.uid, x: round1(u.x), y: round1(u.y), radius: 22, name: def.name, color: '#c48bff' });
    return;
  }
  // 단일 대상 피해 스킬
  if (!target || !target.alive) {
    return;
  }
  const dmg = u.pwr * def.dmgMult * eff;
  if (def.projKind !== 'none') {
    spawnProjectile(b, u, target, {
      kind: def.projKind,
      dmg,
      isSkill: true,
      skillName: def.name,
      skillId: def.id,
      cc: def.cc,
      splash: def.splash || 0,
      chain: def.chain || 0,
      dot: def.dot || null,
      lifestealPct: def.lifestealPct || 0,
      speed: def.projKind === 'straight' ? 300 : 200,
      color: u.color,
      radius: 5,
      range: def.range * 1.4,
    }, events);
    return;
  }
  if (def.dash) {
    // 돌진: 목표 앞/뒤로 순간 이동
    const dx = target.x - u.x;
    const dy = target.y - u.y;
    const l = Math.sqrt(dx * dx + dy * dy) || 1;
    const off = def.behind ? -(target.radius + u.radius + 2) : (target.radius + u.radius + 2);
    u.x = clamp(target.x - (dx / l) * off, u.radius, ARENA_W - u.radius);
    u.y = clamp(target.y - (dy / l) * off, u.radius, ARENA_H - u.radius);
    pushOutOfObstacles(u, b.obstacles);
    events.push({ type: 'skillBurst', uid: u.uid, x: round1(u.x), y: round1(u.y), radius: 16, name: def.name, color: '#ffffff' });
  }
  const dealt = dealDamage(b, u, target, dmg, { isSkill: true, canCrit: true, kind: 'melee', skillName: def.name }, events);
  if (def.lifestealPct && dealt > 0) {
    doHeal(b, u, u, dealt * def.lifestealPct, events);
  }
  if (target.alive) {
    if (def.cc) {
      applyCC(b, u, target, def.cc);
    }
    if (def.debuff) {
      addBuff(target, { kind: def.debuff.kind, value: def.debuff.value, dur: def.debuff.dur });
    }
    if (def.dot) {
      target.dots.push({ srcUid: u.uid, dps: (u.pwr * def.dot.pct * eff) / def.dot.dur, t: def.dot.dur, acc: 0 });
    }
  }
}

function spawnSummon(b, owner, sk, i, hpMult) {
  const power = 1 + (b.mods.summonPower || 0);
  const angle = (i + 1) * 1.7;
  const hp = Math.round(owner.maxHp * sk.hpPct * hpMult * power);
  const s = {
    uid: nid(b, owner.side === 'home' ? 'hs' : 'as'),
    unitId: null,
    name: `${owner.name}의 ${sk.name}`,
    side: owner.side,
    isBel: false,
    isSummon: true,
    isMerc: false,
    ownerUid: owner.uid,
    raceId: owner.raceId,
    classId: owner.classId,
    finalClassId: null,
    role: sk.role,
    attackKind: 'melee',
    color: '#c48bff',
    level: owner.level,
    x: clamp(owner.x + Math.cos(angle) * 20, 8, ARENA_W - 8),
    y: clamp(owner.y + Math.sin(angle) * 20, 8, ARENA_H - 8),
    vx: 0,
    vy: 0,
    homeX: owner.x,
    homeY: owner.y,
    radius: sk.radius,
    hp,
    maxHp: hp,
    shield: 0,
    shieldTimer: 0,
    mp: 0,
    maxMp: 0,
    sp: 0,
    maxSp: 0,
    mpRegen: 0,
    spRegen: 0,
    pwr: owner.pwr * sk.pwrPct * power,
    def: sk.def,
    moveSpd: (38 + sk.spd * 1.1) * MOVE_SCALE,
    atkInterval: 1.0,
    atkRange: sk.range,
    atkTimer: 0.3,
    crit: 0.05,
    dodge: 0,
    lifesteal: 0,
    ccResist: 0,
    hpRegenPct: 0,
    passive: 'none',
    persMods: {},
    skills: [],
    relics: [],
    tactics: { aggression: 4, teamwork: 2, targetPriority: 'nearest', engageRange: 'close', comboRole: 'adaptive', protectBackline: false, behavior: null, presetId: null, rules: [] },
    opening: 'default',
    openingBroken: false,
    prevDirX: 0,
    prevDirY: 0,
    macro: null,
    alive: true,
    hitstop: 0,
    flash: 0,
    shake: 0,
    casting: null,
    targetUid: null,
    retarget: 0,
    skillCheck: 0,
    buffs: [],
    stun: 0,
    slow: 0,
    slowAmt: 0,
    root: 0,
    sidestep: null,
    knock: null,
    dots: [],
    basicCount: 0,
    flags: { undeadUsed: true, lastStandUsed: true, phoenixUsed: true },
    invuln: 0,
    killRush: 0,
    dmgDealt: 0,
    healDone: 0,
    dmgTaken: 0,
    ccCount: 0,
    kills: 0,
  };
  pushOutOfObstacles(s, b.obstacles);
  b.units.push(s);
}

// ─────────────────────────────────────────────────────────────
// 피해·회복·상태이상
// ─────────────────────────────────────────────────────────────
function ownerOf(b, u) {
  if (u && u.isSummon && u.ownerUid) {
    return byUid(b, u.ownerUid);
  }
  return null;
}

function dealDamage(b, src, tgt, base, opts, events) {
  if (!tgt || !tgt.alive) {
    return 0;
  }
  if (tgt.invuln > 0) {
    return 0;
  }
  let amount = base;
  let crit = false;
  if (!opts.raw) {
    let mult = 1;
    if (src) {
      mult += buffVal(src, 'dmgUp') + (src.persMods.dmg || 0);
      if (src.passive === 'warBlood' && src.hp / src.maxHp < 0.3) {
        mult += 0.2;
      }
      if (src.persMods.proud && src.hp / src.maxHp >= 0.7) {
        mult += src.persMods.proud;
      }
      if (src.killRush > 0) {
        mult += src.persMods.killRush || 0;
      }
    }
    mult += (b.mods.dmg || 0);
    if (opts.canCrit && src) {
      const critChance = src.crit + buffField(src, 'charge', 'crit');
      if (rand(b) < critChance) {
        crit = true;
        mult *= 1.6;
      }
    }
    const defEff = tgt.def * (1 - buffVal(tgt, 'defDown')) * (1 + buffVal(tgt, 'defUp'));
    amount = amount * mult * (1 - defEff / (defEff + 80));
    amount *= 1 + (tgt.persMods.taken || 0);
    if (b.suddenDeath) {
      amount *= 1.5;
    }
    // 회피 버프(연막)
    if (!opts.isSkill && opts.kind === 'melee' && buffVal(tgt, 'evasion') > 0 && rand(b) < buffVal(tgt, 'evasion')) {
      events.push({ type: 'dodge', uid: tgt.uid, x: round1(tgt.x), y: round1(tgt.y) });
      return 0;
    }
  }
  const chargeTaken = buffField(tgt, 'charge', 'taken');
  if (chargeTaken > 0) {
    amount *= 1 + chargeTaken;
  }
  amount = Math.max(1, Math.round(amount));
  const hpBefore = tgt.hp;
  let rest = amount;
  if (tgt.shield > 0) {
    const absorbed = Math.min(tgt.shield, rest);
    tgt.shield -= absorbed;
    rest -= absorbed;
  }
  tgt.hp -= rest;
  if (amount > 0) {
    // 유효 피격: 오프닝 조기 해제 + 피격 팀 관중 열기
    tgt.openingBroken = true;
    addHeat(b, tgt.side, Math.min(HEAT_HIT_CAP, (amount / Math.max(1, tgt.maxHp)) * HEAT_HIT_SCALE) * (tgt.isSummon ? 0.25 : 1));
  }
  // 빈사 무적(유물)
  if (tgt.hp > 0 && tgt.hp / tgt.maxHp < 0.2 && tgt.relics.includes('lastStand') && !tgt.flags.lastStandUsed) {
    tgt.flags.lastStandUsed = true;
    tgt.invuln = 2;
    noteHighlight(b, 70, `${tgt.name}이(가) 빈사의 각인으로 2초 무적을 버텨냈다`);
  }
  if (tgt.hp <= 0) {
    if (tgt.relics.includes('lastStand') && !tgt.flags.lastStandUsed) {
      tgt.flags.lastStandUsed = true;
      tgt.hp = 1;
      tgt.invuln = 2;
      noteHighlight(b, 75, `${tgt.name}이(가) 쓰러지기 직전 빈사의 각인으로 버텼다`);
    } else if (tgt.passive === 'deathless' && !tgt.flags.undeadUsed) {
      tgt.flags.undeadUsed = true;
      tgt.hp = 1;
      noteHighlight(b, 45, `언데드 ${tgt.name}이(가) 불사의 힘으로 HP 1에서 버텼다`);
    }
  }
  const dealt = Math.min(amount, Math.max(0, hpBefore) + (amount - rest));
  tgt.dmgTaken += amount;
  if (src) {
    src.dmgDealt += amount;
    const own = ownerOf(b, src);
    if (own) {
      own.dmgDealt += amount;
    }
  }
  tgt.flash = 0.15;
  if (crit || opts.isSkill) {
    tgt.shake = 0.12;
    tgt.hitstop = Math.max(tgt.hitstop, 0.066);
    if (src) {
      src.hitstop = Math.max(src.hitstop, 0.033);
    }
  }
  if (!opts.quiet || amount >= 1) {
    events.push({ type: 'hit', side: tgt.side, targetUid: tgt.uid, x: round1(tgt.x), y: round1(tgt.y), amount, crit, isSkill: !!opts.isSkill });
  }
  if (crit && src && amount > src.pwr * 2.5) {
    noteHighlight(b, Math.min(60, 20 + amount / 6), `${src.name}의 치명타 ${amount}! ${tgt.name}이(가) 휘청였다`);
  }
  // 흡혈
  if (src && src.alive && opts.kind !== 'dot') {
    let ls = src.lifesteal + rageLifesteal(src);
    if (b.mods.lifesteal) {
      ls += b.mods.lifesteal;
    }
    let heal = amount * ls;
    if (crit && src.relics.includes('vampFang')) {
      heal += amount * 0.3;
    }
    if (heal >= 1) {
      doHeal(b, src, src, heal, events, true);
    }
  }
  // 반사(근접)
  if (src && src.alive && opts.kind === 'melee' && !opts.reflected) {
    if (tgt.relics.includes('thornMail')) {
      dealDamage(b, tgt, src, amount * 0.15, { isSkill: false, canCrit: false, kind: 'reflect', raw: true, reflected: true }, events);
    }
    if (tgt.relics.includes('emberCloak') && src.alive) {
      dealDamage(b, tgt, src, tgt.pwr * 0.15, { isSkill: false, canCrit: false, kind: 'reflect', reflected: true }, events);
    }
  }
  if (tgt.hp <= 0 && tgt.alive) {
    if (tgt.relics.includes('phoenixFeather') && !tgt.flags.phoenixUsed) {
      tgt.flags.phoenixUsed = true;
      tgt.hp = Math.round(tgt.maxHp * 0.3);
      events.push({ type: 'heal', uid: tgt.uid, x: round1(tgt.x), y: round1(tgt.y), amount: tgt.hp });
      noteHighlight(b, 80, `${tgt.name}이(가) 불사조 깃털로 되살아났다!`);
    } else {
      kill(b, tgt, src, events);
    }
  }
  return dealt;
}

function rageLifesteal(u) {
  let v = 0;
  for (const bf of u.buffs) {
    if (bf.lifesteal) {
      v += bf.lifesteal;
    }
  }
  return v;
}

function doHeal(b, src, tgt, amount, events, quiet) {
  if (!tgt || !tgt.alive) {
    return 0;
  }
  const before = tgt.hp;
  const amt = Math.round(amount * healMult(b));
  if (amt <= 0) {
    return 0;
  }
  tgt.hp = Math.min(tgt.maxHp, tgt.hp + amt);
  const done = tgt.hp - before;
  if (done <= 0) {
    return 0;
  }
  if (src) {
    src.healDone += done;
  }
  if (!quiet || done >= 3) {
    events.push({ type: 'heal', uid: tgt.uid, x: round1(tgt.x), y: round1(tgt.y), amount: done });
  }
  if (!quiet && src && src !== tgt && before / tgt.maxHp < 0.25) {
    noteHighlight(b, 55, `${src.name}이(가) 쓰러지기 직전의 ${tgt.name}을(를) 살려냈다`);
  }
  return done;
}

function doShield(b, src, tgt, amount, dur, events) {
  const amt = Math.round(amount * (b.suddenDeath ? 0.5 : 1));
  if (amt <= 0) {
    return;
  }
  tgt.shield += amt;
  tgt.shieldTimer = Math.max(tgt.shieldTimer, dur);
  if (src) {
    src.healDone += Math.round(amt * 0.5);
  }
  events.push({ type: 'shield', uid: tgt.uid, x: round1(tgt.x), y: round1(tgt.y), amount: amt });
}

function applyCC(b, src, tgt, cc) {
  if (!tgt.alive || !cc) {
    return;
  }
  const resist = Math.min(0.5, tgt.def / 400) + tgt.ccResist;
  const dur = cc.dur * Math.max(0.2, 1 - resist);
  if (cc.type === 'stun') {
    tgt.stun = Math.max(tgt.stun, dur);
    tgt.casting = null;
  } else if (cc.type === 'slow') {
    tgt.slow = Math.max(tgt.slow, dur);
    tgt.slowAmt = Math.max(tgt.slowAmt, cc.amt || 0.35);
  } else if (cc.type === 'root') {
    tgt.root = Math.max(tgt.root, dur);
  } else if (cc.type === 'knockback' || cc.type === 'pull') {
    const dx = tgt.x - src.x;
    const dy = tgt.y - src.y;
    const l = Math.sqrt(dx * dx + dy * dy) || 1;
    const sign = cc.type === 'pull' ? -1 : 1;
    const power = cc.type === 'pull' ? Math.max(0, l - src.radius - tgt.radius - 4) / 0.25 : 160;
    tgt.knock = { vx: (dx / l) * power * sign, vy: (dy / l) * power * sign, t: 0.25 };
    tgt.casting = null;
  }
  src.ccCount += 1;
  const own = ownerOf(b, src);
  if (own) {
    own.ccCount += 1;
  }
}

function kill(b, tgt, src, events) {
  tgt.alive = false;
  tgt.hp = 0;
  tgt.shield = 0;
  tgt.casting = null;
  tgt.vx = 0;
  tgt.vy = 0;
  const killer = src ? (ownerOf(b, src) || src) : null;
  if (killer && !tgt.isSummon) {
    killer.kills += 1;
    if (killer.persMods && killer.persMods.killRush) {
      killer.killRush = 3;
    }
  }
  if (src && src.alive && src.relics.includes('bloodFeast')) {
    doHeal(b, src, src, src.maxHp * 0.2, events);
  }
  // 관중 열기: 처치 팀 / 쓰러진 팀
  addHeat(b, otherSide(tgt.side), tgt.isSummon ? HEAT_SUMMON_KILL_KILLER : HEAT_KILL_KILLER);
  addHeat(b, tgt.side, tgt.isSummon ? HEAT_SUMMON_KILL_VICTIM : HEAT_KILL_VICTIM);
  // 연속 처치
  if (!tgt.isSummon) {
    const killerSide = tgt.side === 'home' ? 'away' : 'home';
    if (b.chainKills.side === killerSide && b.chainKills.timer > 0) {
      b.chainKills.count += 1;
    } else {
      b.chainKills.side = killerSide;
      b.chainKills.count = 1;
    }
    b.chainKills.timer = 3;
  }
  events.push({ type: 'ko', uid: tgt.uid, side: tgt.side, name: tgt.name, x: round1(tgt.x), y: round1(tgt.y), chainCount: tgt.isSummon ? 0 : b.chainKills.count });
  if (!tgt.isSummon && b.chainKills.count >= 2) {
    const sideName = b.chainKills.side === 'home' ? '우리 구단' : b.opponentName || '상대';
    noteHighlight(b, 40 + 35 * b.chainKills.count, `${sideName} ${b.chainKills.count}연속 처치! ${killer ? killer.name : ''}이(가) 흐름을 뒤집었다`);
  }
  if (tgt.isBel && killer) {
    noteHighlight(b, 50, `${killer.name}이(가) 마왕 벨을 쓰러뜨렸다`);
  }
  if (killer && killer.isBel && !tgt.isSummon) {
    noteHighlight(b, 45, `마왕 벨이 ${tgt.name}을(를) 직접 처단했다`);
  }
  // 시전자 사망 시 모으기 중 존 취소
  b.zones = b.zones.filter((z) => !(z.kind === 'windup' && z.casterUid === tgt.uid));
}

// ─────────────────────────────────────────────────────────────
// 투사체
// ─────────────────────────────────────────────────────────────
function spawnProjectile(b, u, target, p, events) {
  const speed = p.speed;
  let tx = target.x;
  let ty = target.y;
  if (p.kind === 'straight') {
    // 선도 조준(2회 반복)
    for (let k = 0; k < 2; k++) {
      const t = Math.hypot(tx - u.x, ty - u.y) / speed;
      tx = target.x + target.vx * t;
      ty = target.y + target.vy * t;
    }
  }
  const dx = tx - u.x;
  const dy = ty - u.y;
  const l = Math.sqrt(dx * dx + dy * dy) || 1;
  const proj = {
    id: nid(b, 'p'),
    side: u.side,
    kind: p.kind,
    x: u.x,
    y: u.y,
    vx: (dx / l) * speed,
    vy: (dy / l) * speed,
    tx,
    ty,
    targetUid: target.uid,
    speed,
    dmg: p.dmg,
    isSkill: p.isSkill,
    skillName: p.skillName || null,
    cc: p.cc || null,
    splash: p.splash || 0,
    chain: p.chain || 0,
    dot: p.dot || null,
    lifestealPct: p.lifestealPct || 0,
    color: p.color,
    radius: p.radius,
    trail: [],
    ownerUid: u.uid,
    ignoreUid: null,
    dodgeEmitted: false,
    traveled: 0,
    maxDist: Math.max(120, p.range || 200),
    life: 3,
    reflected: false,
  };
  // 직진형: 이동 중인 표적은 AI 발놀림으로 피할 수 있다
  if (p.kind === 'straight') {
    const moving = Math.hypot(target.vx, target.vy) > 10;
    if (moving && !target.isSummon) {
      const chance = 0.12 + target.dodge + Math.min(0.2, target.moveSpd / 500) + (p.isSkill ? 0.05 : 0);
      if (rand(b) < chance) {
        proj.ignoreUid = target.uid;
        const px = -proj.vy / speed;
        const py = proj.vx / speed;
        const sgn = rand(b) < 0.5 ? -1 : 1;
        target.sidestep = { dx: px * sgn, dy: py * sgn, t: 0.25 };
      }
    }
  }
  b.projectiles.push(proj);
  events.push({ type: 'projectile', side: u.side, x: round1(u.x), y: round1(u.y), kind: p.kind });
}

function updateProjectiles(b, dt, events) {
  const keep = [];
  for (const p of b.projectiles) {
    let alive = true;
    if (p.kind === 'homing') {
      let tgt = byUid(b, p.targetUid);
      if (!tgt || !tgt.alive) {
        tgt = null;
        let bd = 160;
        for (const e of b.units) {
          if (e.alive && e.side !== p.side) {
            const d = Math.hypot(e.x - p.x, e.y - p.y);
            if (d < bd) {
              bd = d;
              tgt = e;
            }
          }
        }
        p.targetUid = tgt ? tgt.uid : null;
      }
      if (tgt) {
        const dx = tgt.x - p.x;
        const dy = tgt.y - p.y;
        const desired = Math.atan2(dy, dx);
        const cur = Math.atan2(p.vy, p.vx);
        let diff = desired - cur;
        while (diff > Math.PI) {
          diff -= Math.PI * 2;
        }
        while (diff < -Math.PI) {
          diff += Math.PI * 2;
        }
        const maxTurn = 7 * dt;
        const na = cur + clamp(diff, -maxTurn, maxTurn);
        p.vx = Math.cos(na) * p.speed;
        p.vy = Math.sin(na) * p.speed;
        p.tx = tgt.x;
        p.ty = tgt.y;
      }
    }
    const ox = p.x;
    const oy = p.y;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.traveled += p.speed * dt;
    p.life -= dt;
    p.trail.push({ x: round1(p.x), y: round1(p.y) });
    if (p.trail.length > 6) {
      p.trail.shift();
    }
    // 지형 차단(Y-464): 직진 투사체는 이동 선분이 기둥·장벽에 닿으면 소멸(용암은 통과)
    if (p.kind === 'straight' && b.obstacles.length) {
      let wall = false;
      for (const o of b.obstacles) {
        if (o.kind !== 'lava' && segHitsObstacle(o, ox, oy, p.x, p.y, 0)) {
          wall = true;
          break;
        }
      }
      if (wall) {
        events.push({ type: 'wallHit', x: round1(p.x), y: round1(p.y) });
        if (p.ignoreUid && !p.dodgeEmitted) {
          p.dodgeEmitted = true;
        }
        continue;
      }
    }
    // 충돌
    for (const e of b.units) {
      if (!e.alive || e.side === p.side) {
        continue;
      }
      if (p.kind === 'homing' && e.uid !== p.targetUid) {
        continue;
      }
      const d = Math.hypot(e.x - p.x, e.y - p.y);
      if (e.uid === p.ignoreUid) {
        if (!p.dodgeEmitted && d < e.radius + 14) {
          p.dodgeEmitted = true;
          events.push({ type: 'dodge', uid: e.uid, x: round1(e.x), y: round1(e.y) });
          if (p.isSkill) {
            noteHighlight(b, 40, `${e.name}이(가) ${p.skillName}을(를) 발놀림으로 피했다`);
          }
        }
        continue;
      }
      if (d <= e.radius + p.radius) {
        // 거울 방패: 직진 투사체 반사
        if (p.kind === 'straight' && !p.reflected && e.relics.includes('mirrorShield') && rand(b) < 0.3) {
          p.reflected = true;
          p.side = e.side;
          p.vx = -p.vx;
          p.vy = -p.vy;
          p.ownerUid = e.uid;
          p.ignoreUid = null;
          p.traveled = 0;
          events.push({ type: 'dodge', uid: e.uid, x: round1(e.x), y: round1(e.y), reflected: true });
          noteHighlight(b, 50, `${e.name}의 거울 방패가 투사체를 되돌려 보냈다`);
          break;
        }
        projectileHit(b, p, e, events);
        alive = false;
        break;
      }
    }
    if (alive && (p.traveled > p.maxDist || p.life <= 0 || p.x < -20 || p.x > ARENA_W + 20 || p.y < -20 || p.y > ARENA_H + 20)) {
      if (p.ignoreUid && !p.dodgeEmitted) {
        const e = byUid(b, p.ignoreUid);
        if (e && e.alive) {
          events.push({ type: 'dodge', uid: e.uid, x: round1(e.x), y: round1(e.y) });
        }
      }
      alive = false;
    }
    if (alive) {
      keep.push(p);
    }
  }
  b.projectiles = keep;
}

function projectileHit(b, p, e, events) {
  const src = byUid(b, p.ownerUid);
  const dealt = dealDamage(b, src, e, p.dmg, { isSkill: p.isSkill, canCrit: true, kind: 'proj', skillName: p.skillName }, events);
  if (p.lifestealPct && src && src.alive && dealt > 0) {
    doHeal(b, src, src, dealt * p.lifestealPct, events);
  }
  if (e.alive && p.cc && src) {
    applyCC(b, src, e, p.cc);
  }
  if (e.alive && p.dot && src) {
    e.dots.push({ srcUid: src.uid, dps: (src.pwr * p.dot.pct) / p.dot.dur, t: p.dot.dur, acc: 0 });
  }
  if (p.splash > 0) {
    events.push({ type: 'skillBurst', uid: p.ownerUid, x: round1(e.x), y: round1(e.y), radius: p.splash, name: p.skillName || '폭발', color: '#ff9a3c' });
    for (const o of b.units) {
      if (o === e || !o.alive || o.side === p.side) {
        continue;
      }
      if (Math.hypot(o.x - e.x, o.y - e.y) <= p.splash + o.radius) {
        dealDamage(b, src, o, p.dmg * 0.5, { isSkill: true, canCrit: false, kind: 'aoe', skillName: p.skillName }, events);
      }
    }
  }
  if (p.chain > 0) {
    let from = e;
    const hitSet = [e.uid];
    for (let c = 0; c < p.chain; c++) {
      let next = null;
      let bd = 100;
      for (const o of b.units) {
        if (!o.alive || o.side === p.side || hitSet.includes(o.uid)) {
          continue;
        }
        const d = Math.hypot(o.x - from.x, o.y - from.y);
        if (d < bd) {
          bd = d;
          next = o;
        }
      }
      if (!next) {
        break;
      }
      hitSet.push(next.uid);
      events.push({ type: 'skillBurst', uid: p.ownerUid, x: round1(next.x), y: round1(next.y), radius: 12, name: p.skillName || '연쇄', color: '#ffe066' });
      dealDamage(b, src, next, p.dmg * 0.7, { isSkill: true, canCrit: false, kind: 'aoe', skillName: p.skillName }, events);
      from = next;
    }
  }
}

// ─────────────────────────────────────────────────────────────
// 범위 존: 0.5초 모으기 → 0.5초 폭발
// ─────────────────────────────────────────────────────────────
function updateZones(b, dt, events) {
  const keep = [];
  for (const z of b.zones) {
    z.t += dt;
    z.progress = Math.min(1, z.t / z.dur);
    if (z.follow && z.kind === 'windup') {
      const c = byUid(b, z.casterUid);
      if (c && c.alive) {
        z.x = c.x;
        z.y = c.y;
      }
    }
    if (z.kind === 'windup' && z.t >= z.dur - 1e-9) {
      burstZone(b, z, events);
      z.kind = 'burst';
      z.t = 0;
      z.dur = BURST_TIME;
      z.progress = 0;
      z.urgent = false;
    } else if (z.kind !== 'windup' && z.t >= z.dur) {
      continue;
    }
    keep.push(z);
  }
  // 가장 임박한 위협 강조: 진영별 가장 진행된 모으기 존
  for (const side of ['home', 'away']) {
    let best = null;
    for (const z of keep) {
      z.urgent = false;
    }
    for (const z of keep) {
      if (z.kind === 'windup' && z.side === side && (!best || z.progress > best.progress)) {
        best = z;
      }
    }
    if (best) {
      best.urgent = true;
    }
  }
  b.zones = keep;
}

function burstZone(b, z, events) {
  const caster = byUid(b, z.casterUid);
  const def = SKILLS[z.skillId];
  if (!def) {
    return;
  }
  events.push({ type: 'skillBurst', uid: z.casterUid, x: round1(z.x), y: round1(z.y), radius: round1(z.radius), name: def.name, color: z.color });
  if (!caster) {
    return;
  }
  let hitCount = 0;
  let killCount = 0;
  for (const e of b.units) {
    if (!e.alive || e.side === z.side) {
      continue;
    }
    if (Math.hypot(e.x - z.x, e.y - z.y) > z.radius + e.radius) {
      continue;
    }
    hitCount += 1;
    if (def.dmgMult > 0) {
      dealDamage(b, caster, e, caster.pwr * def.dmgMult * (z.eff || 1), { isSkill: true, canCrit: true, kind: 'aoe', skillName: def.name }, events);
    }
    if (!e.alive) {
      killCount += 1;
    } else if (def.cc) {
      applyCC(b, caster, e, def.cc);
    }
  }
  if (def.allyShieldPct && caster.alive) {
    for (const a of alliesOf(b, caster)) {
      doShield(b, caster, a, a.maxHp * def.allyShieldPct, 4, events);
    }
  }
  if (def.buff && caster.alive) {
    addBuff(caster, { kind: def.buff.kind, value: def.buff.value, dur: def.buff.dur });
  }
  if (hitCount >= 2) {
    const tail = killCount > 0 ? `, ${killCount}명 KO` : '';
    noteHighlight(b, 40 + 25 * hitCount + 60 * killCount, `${caster.name}의 ${def.name}이(가) ${hitCount}명을 휩쓸었다${tail}`);
  }
}

// ─────────────────────────────────────────────────────────────
// 종료 판정·하이라이트·MVP
// ─────────────────────────────────────────────────────────────
function noteHighlight(b, score, text) {
  if (!b.highlight || score > b.highlight.score) {
    b.highlight = { score, text, time: round1(b.time) };
  }
}

function sideAlive(b, side) {
  let n = 0;
  for (const u of b.units) {
    if (u.alive && !u.isSummon && u.side === side) {
      n += 1;
    }
  }
  return n;
}

function sideHpRatio(b, side) {
  let hp = 0;
  let max = 0;
  for (const u of b.units) {
    if (u.isSummon || u.side !== side) {
      continue;
    }
    max += u.maxHp;
    hp += u.alive ? u.hp : 0;
  }
  return max > 0 ? hp / max : 0;
}

function decideByHp(b) {
  const h = sideHpRatio(b, 'home');
  const a = sideHpRatio(b, 'away');
  return h >= a ? 'home' : 'away';
}

function checkEnd(b, events) {
  if (b.done) {
    return;
  }
  const h = sideAlive(b, 'home');
  const a = sideAlive(b, 'away');
  if (h === 0 || a === 0) {
    const winner = h === 0 && a === 0 ? 'draw' : h === 0 ? 'away' : 'home';
    endBattle(b, winner, events);
    return;
  }
  if (b.time >= b.maxTime - 1e-9) {
    if (!b.suddenDeath && b.suddenDeathAllowed) {
      b.suddenDeath = true;
      b.maxTime = b.regularTime + SUDDEN_DEATH_TIME;
      noteHighlight(b, 20, '연장 서든데스 돌입! 치유 -50%, 피해 +50%');
      return;
    }
    if (b.suddenDeathAllowed) {
      endBattle(b, decideByHp(b), events);
    } else {
      endBattle(b, 'draw', events);
    }
  }
}

function endBattle(b, winner, events) {
  b.done = true;
  b.winner = winner;
  // 결승 처치 하이라이트 보강
  let best = null;
  let bestScore = -1;
  const mvpSide = winner === 'away' ? 'away' : 'home';
  for (const u of b.units) {
    if (u.isSummon || u.side !== mvpSide) {
      continue;
    }
    const score = u.dmgDealt + u.healDone * 1.2 + u.kills * 80 + u.ccCount * 30 + (u.alive ? 40 : 0);
    if (score > bestScore) {
      bestScore = score;
      best = u;
    }
  }
  b.mvpUid = best ? best.uid : null;
  b.mvpUnitId = best ? (best.unitId || best.uid) : null;
  const mvpName = best ? best.name : '';
  if (!b.highlight) {
    if (best) {
      b.highlight = { score: 1, text: `${best.name}이(가) 피해 ${Math.round(best.dmgDealt)}로 경기를 지배했다`, time: round1(b.time) };
    } else {
      b.highlight = { score: 1, text: '치열한 공방 끝에 승부가 갈렸다', time: round1(b.time) };
    }
  }
  b.highlightText = b.highlight.text;
  events.push({ type: 'battleEnd', winner, mvpName, highlightText: b.highlightText });
}

// ─────────────────────────────────────────────────────────────
// 계약서 §3 battle 뷰
// ─────────────────────────────────────────────────────────────
export function battleView(b) {
  if (!b) {
    return null;
  }
  return {
    mode: b.mode,
    // 자유 매치 보드 카드 종류('standard'|'academy'|'league8'|'bounty') · 승급 보스전 'boss' · 그 외 null (Y-465)
    matchKind: b.boss ? 'boss' : b.board ? b.board.kind : null,
    boardId: b.board ? b.board.id : null,
    title: b.title,
    opponentName: b.opponentName,
    time: round1(b.time),
    maxTime: b.maxTime,
    suddenDeath: b.suddenDeath,
    paused: b.paused,
    speed: b.speed,
    queuedOrder: b.queuedOrder,
    ordersUsed: b.ordersUsed,
    maxOrders: b.maxOrders,
    orderCooldown: round1(b.orderCooldown),
    activeOrderBuff: b.activeOrderBuff ? { id: b.activeOrderBuff.id, name: b.activeOrderBuff.name, remaining: round1(b.activeOrderBuff.remaining) } : null,
    homeHeat: Math.floor(b.homeHeat * 10) / 10,
    awayHeat: Math.floor(b.awayHeat * 10) / 10,
    heatMax: b.heatMax,
    autoOrder: !!b.autoOrder,
    awayOrdersUsed: b.awayOrdersUsed,
    activeAwayOrderBuff: b.activeAwayOrderBuff ? { id: b.activeAwayOrderBuff.id, name: b.activeAwayOrderBuff.name, remaining: round1(b.activeAwayOrderBuff.remaining) } : null,
    awayOrderTelegraph: b.awayOrderTelegraph ? { id: b.awayOrderTelegraph.id, name: b.awayOrderTelegraph.name, remaining: round1(b.awayOrderTelegraph.remaining) } : null,
    arena: { w: ARENA_W, h: ARENA_H },
    mapId: b.mapId || 'open',
    mapName: (ARENA_MAP_BY_ID[b.mapId] || ARENA_MAP_BY_ID.open).name,
    mapHint: (ARENA_MAP_BY_ID[b.mapId] || ARENA_MAP_BY_ID.open).hint,
    obstacles: (b.obstacles || []).map((o) => ({ ...o })),
    units: b.units.map((u) => {
      const prim = u.skills[0] || null;
      const primDef = prim ? SKILLS[prim.skillId] : null;
      return {
        uid: u.uid,
        unitId: u.unitId,
        name: u.name,
        side: u.side,
        isBel: u.isBel,
        isSummon: u.isSummon,
        raceId: u.raceId,
        classId: u.classId,
        finalClassId: u.finalClassId,
        role: u.role,
        presetId: u.tactics.presetId || null,
        behavior: u.tactics.behavior || null,
        macro: u.macro || null,
        x: round1(u.x),
        y: round1(u.y),
        vx: round1(u.vx),
        vy: round1(u.vy),
        radius: u.radius,
        hp: Math.max(0, Math.round(u.hp)),
        maxHp: u.maxHp,
        shield: Math.round(u.shield),
        mp: Math.round(u.mp),
        maxMp: u.maxMp,
        sp: Math.round(u.sp),
        maxSp: u.maxSp,
        alive: u.alive,
        hitstop: round1(u.hitstop * 100) / 100,
        flash: Math.round(u.flash * 100) / 100,
        shake: Math.round(u.shake * 100) / 100,
        casting: u.casting ? {
          skillId: u.casting.skillId,
          name: u.casting.name,
          progress: Math.round(u.casting.progress * 100) / 100,
          duration: u.casting.duration,
          radius: round1(u.casting.radius),
          targetX: u.casting.targetX,
          targetY: u.casting.targetY,
        } : null,
        primarySkillReady: prim ? prim.cdLeft <= 0 && resourceOf(u, prim) >= prim.cost : false,
        primarySkillName: primDef ? primDef.name : '',
        primarySkillCd: prim ? round1(prim.cdLeft) : 0,
        primarySkillMaxCd: prim ? prim.cd : 0,
        targetUid: u.targetUid,
        dmgDealt: Math.round(u.dmgDealt),
        healDone: Math.round(u.healDone),
        dmgTaken: Math.round(u.dmgTaken),
        ccCount: u.ccCount,
        kills: u.kills,
      };
    }),
    projectiles: b.projectiles.map((p) => ({
      id: p.id,
      side: p.side,
      kind: p.kind,
      x: round1(p.x),
      y: round1(p.y),
      vx: round1(p.vx),
      vy: round1(p.vy),
      tx: round1(p.tx),
      ty: round1(p.ty),
      targetUid: p.targetUid,
      color: p.color,
      radius: p.radius,
      trail: p.trail.slice(),
    })),
    zones: b.zones.map((z) => ({
      id: z.id,
      side: z.side,
      kind: z.kind,
      x: round1(z.x),
      y: round1(z.y),
      radius: round1(z.radius),
      progress: Math.round(z.progress * 100) / 100,
      color: z.color,
      urgent: !!z.urgent,
    })),
    chainKills: { side: b.chainKills.side, count: b.chainKills.count, timer: round1(Math.max(0, b.chainKills.timer)) },
    done: b.done,
    finished: !!b.finished,
    winner: b.winner,
    mvpUnitId: b.mvpUnitId,
    highlightText: b.highlightText,
    rewards: b.rewards,
  };
}

export { SIDE_COLOR };
