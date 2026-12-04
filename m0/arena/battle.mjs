// 마계 투기장 — 연속 2D 세로 투기장 전투 시뮬레이션 (Track A, Y-461)
// 고정 틱(FIXED_DT = 1/30) 누적 실행 → ×1/×2/×3 배속과 무관하게 동일 결과.
// 규칙: 순수 ESM · Math.random / Date.now / window / document 사용 금지.

import {
  rand, hashSeed,
  CLASS_BY_ID, RACE_BY_ID, FINAL_BY_ID, SKILLS, RELIC_BY_ID, PERSONALITY_BY_ID,
  SUMMON_KINDS, ORDERS, ORDER_MAX_USES, ORDER_HEAT_MAX,
} from './data.mjs';

export const ARENA_W = 360;
export const ARENA_H = 440;
export const FIXED_DT = 1 / 30;

const OPENING_TIME = 2.5;
const REGULAR_TIME = 45;
const SUDDEN_DEATH_TIME = 15;
const SUMMON_CAP = 3;
// 경기 길이 조절 손잡이: 45초 안에서 관중 열기 100%가 한 번 차는 템포(Y-463)
const HP_SCALE = 2.4;
const BURST_TIME = 0.5;
const AOE_WINDUP = 0.5;
const COLS_X = [40, 110, 180, 250, 320];
const HOME_ROWS_Y = [272, 322, 372];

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
    suddenDeathAllowed: opts.mode === 'cup' || opts.mode === 'draft',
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
  };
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
    ...(pers.tactics || {}),
    ...(spec.tactics || {}),
  };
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
    moveSpd: (38 + spd * 1.1) * (relics.includes('swiftBoots') ? 1.2 : 1) * (1 + (mods.move || 0)),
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
  if (Array.isArray(b.units)) {
    for (const u of b.units) {
      if (typeof u.openingBroken !== 'boolean') {
        u.openingBroken = false;
      }
      u.prevDirX = num(u.prevDirX, 0);
      u.prevDirY = num(u.prevDirY, 0);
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
  const allies = alliesOf(b, u);
  // 후방 보호: 아군 원거리/지원에 붙은 적 우선
  if (t.protectBackline && (u.role === 'tank' || u.role === 'melee')) {
    let best = null;
    let bestD = 1e9;
    for (const a of allies) {
      if (a.role !== 'ranged' && a.role !== 'support') {
        continue;
      }
      for (const e of enemies) {
        const d = dist(a, e);
        if (d < 70 && d < bestD) {
          bestD = d;
          best = e;
        }
      }
    }
    if (best) {
      return best;
    }
  }
  const isMeleeRole = u.role === 'tank' || u.role === 'melee';
  // 근접 교전 중(바로 옆에 적)이면 멀리 있는 집중 대상을 쫓아 지나치지 않는다(Y-462)
  let adjacentEnemy = false;
  if (isMeleeRole && u.classId !== 'assassin') {
    for (const e of enemies) {
      if (dist(u, e) <= u.atkRange + u.radius + e.radius + 36) {
        adjacentEnemy = true;
        break;
      }
    }
  }
  // 팀워크: 아군 집중 대상 추종
  if (t.teamwork >= 3 && !adjacentEnemy) {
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
      const f = byUid(b, focusUid);
      if (f && dist(u, f) < 220) {
        return f;
      }
    }
  }
  let best = null;
  let bestScore = -1e9;
  for (const e of enemies) {
    const d = dist(u, e);
    let score = -d;
    if (t.targetPriority === 'lowHp') {
      score = -(e.hp / e.maxHp) * 200 - d * 0.4;
    } else if (t.targetPriority === 'threat') {
      score = e.pwr * 3 + e.dmgDealt * 0.02 - d * 0.6;
    } else if (t.targetPriority === 'support') {
      score = (e.role === 'support' ? 160 : e.role === 'ranged' ? 90 : 0) - d * 0.6;
    }
    if (e.isSummon) {
      score -= 60;
    }
    // 근접 교전 보너스: 사거리+36px 안의 적을 우선한다
    if (isMeleeRole && d <= u.atkRange + u.radius + e.radius + 36) {
      score += u.classId === 'assassin' ? 40 : 120;
    }
    // 히스테리시스: 현재 대상 유지 보너스
    if (u.targetUid === e.uid) {
      score += 35;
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
        ? u.atkRange + u.radius + e.radius + 28
        : u.atkRange * 0.85 + u.radius + e.radius;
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
  // 이동 의도
  let mx = 0;
  let my = 0;
  let speedMul = 1;
  let steerTarget = target;
  const fwd = u.side === 'home' ? -1 : 1;
  const dodgeZone = threatZone(b, u);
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
      const tx = u.opening === 'flankLeft' ? 24 : ARENA_W - 24;
      const dx = tx - u.x;
      mx = Math.abs(dx) > 6 ? Math.sign(dx) : 0;
      my = fwd * 0.7;
    } else if (u.opening === 'retreat') {
      my = -fwd;
    }
  } else if (hasBuff(u, 'regroup')) {
    steerTarget = null;
    const backs = alliesOf(b, u).filter((a) => a.role === 'ranged' || a.role === 'support');
    if (backs.length) {
      let cx = 0;
      let cy = 0;
      for (const a of backs) {
        cx += a.x;
        cy += a.y;
      }
      cx /= backs.length;
      cy = cy / backs.length + fwd * 30;
      const dx = cx - u.x;
      const dy = cy - u.y;
      const l = Math.sqrt(dx * dx + dy * dy);
      if (l > 8) {
        mx = dx / l;
        my = dy / l;
      }
    }
  } else {
    const aggroRadius = 100 + u.tactics.aggression * 70;
    const rangeFactor = u.tactics.engageRange === 'close' ? 0.6 : u.tactics.engageRange === 'far' ? 1.0 : 0.85;
    const desired = Math.max(u.radius + target.radius + 2, u.atkRange * rangeFactor + u.radius + target.radius);
    const nearest = nearestOf(u, enemies);
    const nearD = nearest ? dist(u, nearest) : 1e9;
    if (u.tactics.aggression <= 1 && nearD > aggroRadius) {
      // 소극적: 진형 자리를 지킨다
      steerTarget = null;
      const dx = u.homeX - u.x;
      const dy = u.homeY - u.y;
      const l = Math.sqrt(dx * dx + dy * dy);
      if (l > 6) {
        mx = dx / l;
        my = dy / l;
        speedMul = 0.6;
      }
    } else if (d > desired) {
      if (isMeleeRole) {
        // 근접 포위 슬롯: 타겟 주변 8방향 중 가깝고 덜 붐비는 자리로 간다
        const slot = pickSlot(b, u, target);
        const dx = slot.x - u.x;
        const dy = slot.y - u.y;
        const l = Math.sqrt(dx * dx + dy * dy);
        if (l > 1.5) {
          mx = dx / l;
          my = dy / l;
        }
      } else {
        mx = (target.x - u.x) / d;
        my = (target.y - u.y) / d;
      }
    } else if ((u.role === 'ranged' || u.role === 'support') && u.tactics.engageRange !== 'close' && nearD < u.atkRange * 0.45) {
      // 원거리 카이팅
      const dx = u.x - nearest.x;
      const dy = u.y - nearest.y;
      const l = Math.sqrt(dx * dx + dy * dy) || 1;
      mx = dx / l;
      my = dy / l;
      speedMul = 0.85;
    }
  }
  let ml = Math.sqrt(mx * mx + my * my);
  if (ml > 0.01) {
    // 12방향 Context Steering 우회(Y-462)
    const mag = Math.min(1, ml);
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
      speed: u.attackKind === 'straight' ? 280 : 190,
      color: u.color,
      radius: 3,
      range: u.atkRange * 1.5,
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
  const selfLow = u.hp / u.maxHp < 0.4;
  const allyLow = allies.some((a) => a.hp / a.maxHp < 0.4);
  const ordered = u.tactics.comboRole === 'opener'
    ? u.skills.slice().sort((a, c) => (SKILLS[c.skillId].cc ? 1 : 0) - (SKILLS[a.skillId].cc ? 1 : 0))
    : u.skills;
  for (const s of ordered) {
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
    const plan = planSkill(b, u, s, def, kind, target, enemies, allies);
    if (!plan) {
      continue;
    }
    if (timing === 'save' && !plan.strong) {
      continue;
    }
    if (u.tactics.comboRole === 'finisher' && kind === 'damage' && !def.cc && timing !== 'open' && plan.target && plan.target.hp / plan.target.maxHp > 0.6 && !plan.strong) {
      continue;
    }
    beginCast(b, u, s, def, plan, events);
    return true;
  }
  return false;
}

function planSkill(b, u, s, def, kind, target, enemies, allies) {
  const range = def.range + u.radius;
  if (kind === 'heal') {
    if (def.selfOnly) {
      return u.hp / u.maxHp < 0.55 ? { x: u.x, y: u.y, target: u, strong: u.hp / u.maxHp < 0.35 } : null;
    }
    let best = null;
    let bestR = 0.72;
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
    let bestR = 0.85;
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
  if (def.preferLowHp) {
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
    moveSpd: 38 + sk.spd * 1.1,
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
    tactics: { aggression: 4, teamwork: 2, targetPriority: 'nearest', engageRange: 'close', comboRole: 'adaptive', protectBackline: false },
    opening: 'default',
    openingBroken: false,
    prevDirX: 0,
    prevDirY: 0,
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
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.traveled += p.speed * dt;
    p.life -= dt;
    p.trail.push({ x: round1(p.x), y: round1(p.y) });
    if (p.trail.length > 6) {
      p.trail.shift();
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
