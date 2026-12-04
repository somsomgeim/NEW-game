// 마계 투기장 구단 경영 — 정적 데이터 카탈로그 + 결정성 난수 도구 (Track A, Y-461)
// 규칙: 순수 ESM · 외부 의존성 0 · Math.random / Date.now / window / document 사용 금지.

// ─────────────────────────────────────────────────────────────
// 결정성 난수 (mulberry32) — 상태 객체의 `rng` 필드(uint32)를 직접 갱신한다.
// ─────────────────────────────────────────────────────────────
export function rand(holder) {
  holder.rng = (holder.rng + 0x6d2b79f5) >>> 0;
  let t = holder.rng;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

export function randInt(holder, min, max) {
  return min + Math.floor(rand(holder) * (max - min + 1));
}

export function pick(holder, arr) {
  return arr[Math.floor(rand(holder) * arr.length)];
}

export function weightedPick(holder, entries, weightKey = 'weight') {
  let total = 0;
  for (const e of entries) {
    total += e[weightKey];
  }
  let r = rand(holder) * total;
  for (const e of entries) {
    r -= e[weightKey];
    if (r < 0) {
      return e;
    }
  }
  return entries[entries.length - 1];
}

export function shuffle(holder, arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand(holder) * (i + 1));
    const tmp = a[i];
    a[i] = a[j];
    a[j] = tmp;
  }
  return a;
}

// 문자열/숫자를 섞어 32비트 시드를 만든다(FNV-1a 변형).
export function hashSeed(...parts) {
  let h = 0x811c9dc5;
  const s = parts.join('|');
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h >>> 0;
}

// ─────────────────────────────────────────────────────────────
// 종족 10종 — 각자 실전 패시브 보유(battle.mjs가 `passive.id`로 처리)
// mods: 능력치 배율, 그 외 키는 전투 패시브 수치
// ─────────────────────────────────────────────────────────────
export const RACES = [
  { id: 'demon', name: '마족', passive: { id: 'demonBlood', name: '마혈', desc: '전투력 +10%, 입힌 피해의 5% 흡혈' }, mods: { pwr: 1.1 }, lifesteal: 0.05 },
  { id: 'goblin', name: '고블린', passive: { id: 'nimble', name: '잔발놀림', desc: '속도 +15%, 회피 +10%' }, mods: { spd: 1.15 }, dodge: 0.1 },
  { id: 'orc', name: '오크', passive: { id: 'warBlood', name: '투혼', desc: '생명력 +15%, HP 30% 이하에서 피해 +20%' }, mods: { hp: 1.15 } },
  { id: 'slime', name: '슬라임', passive: { id: 'ooze', name: '재생 점액', desc: '초당 최대 HP의 1% 재생' }, mods: { hp: 1.05 }, hpRegenPct: 0.01 },
  { id: 'undead', name: '언데드', passive: { id: 'deathless', name: '불사', desc: '경기당 1회 치명타격을 HP 1로 버팀' }, mods: { def: 1.05 } },
  { id: 'imp', name: '임프', passive: { id: 'manaFlow', name: '마력 샘', desc: 'MP·SP 재생 +30%' }, mods: { spd: 1.05 }, regenMult: 1.3 },
  { id: 'human', name: '인간', passive: { id: 'adaptable', name: '적응력', desc: '경험치 +15%, 스킬 쿨타임 -5%' }, mods: {}, xpMult: 1.15, cdr: 0.05 },
  { id: 'elf', name: '엘프', passive: { id: 'keenEye', name: '매의 눈', desc: '원거리 치명 +10%, 회피 +5%' }, mods: { spd: 1.05 }, rangedCrit: 0.1, dodge: 0.05 },
  { id: 'dwarf', name: '드워프', passive: { id: 'stoneSkin', name: '바위 피부', desc: '방어 +15%, 상태이상 시간 -30%' }, mods: { def: 1.15 }, ccResist: 0.3 },
  { id: 'beastfolk', name: '수인', passive: { id: 'feral', name: '야성', desc: '공격 속도 +15%, 첫 3초 이동 속도 +30%' }, mods: {}, atkSpd: 0.15, openingSpeed: 0.3 },
];

// ─────────────────────────────────────────────────────────────
// 중립 코어 직업군 14종
// base: Lv1 능력치 / growth: 레벨당 성장(포텐셜 배율 적용)
// attack: 'melee' | 'straight' | 'homing'
// ─────────────────────────────────────────────────────────────
function cls(id, name, group, role, resource, attack, range, color, base, growth, skills) {
  return { id, name, group, role, resource, attack, range, color, base, growth, skills };
}

export const CLASSES = [
  cls('guardian', '수호기사', 'front', 'tank', 'sp', 'melee', 24, '#8fa3b8',
    { hp: 260, pwr: 13, def: 30, spd: 20, mp: 40, sp: 100, mpRegen: 2, spRegen: 6 },
    { hp: 26, pwr: 1.3, def: 2.6, spd: 0.8 },
    ['g_shieldBash', 'g_bulwark', 'g_earthQuake', 'g_tauntRoar']),
  cls('crusher', '파쇄자', 'front', 'tank', 'sp', 'melee', 24, '#a08c6c',
    { hp: 240, pwr: 17, def: 24, spd: 22, mp: 40, sp: 100, mpRegen: 2, spRegen: 6 },
    { hp: 24, pwr: 1.7, def: 2.1, spd: 0.9 },
    ['c_hammerFall', 'c_armorBreak', 'c_shockwave']),
  cls('berserker', '광전사', 'front', 'melee', 'sp', 'melee', 24, '#c0504d',
    { hp: 225, pwr: 21, def: 16, spd: 30, mp: 30, sp: 100, mpRegen: 2, spRegen: 7 },
    { hp: 22, pwr: 2.1, def: 1.4, spd: 1.1 },
    ['b_whirlwind', 'b_bloodRage', 'b_leap']),
  cls('assassin', '암살자', 'melee', 'melee', 'sp', 'melee', 22, '#6b5b95',
    { hp: 150, pwr: 24, def: 10, spd: 46, mp: 30, sp: 90, mpRegen: 2, spRegen: 8 },
    { hp: 14, pwr: 2.4, def: 0.9, spd: 1.6 },
    ['a_shadowStep', 'a_poisonBlade', 'a_smokeBomb']),
  cls('lancer', '창병', 'melee', 'melee', 'sp', 'melee', 40, '#b08d57',
    { hp: 190, pwr: 20, def: 16, spd: 32, mp: 30, sp: 100, mpRegen: 2, spRegen: 7 },
    { hp: 18, pwr: 2.0, def: 1.4, spd: 1.2 },
    ['l_pierce', 'l_charge', 'l_spinSweep']),
  cls('spellblade', '마검사', 'melee', 'melee', 'mp', 'melee', 28, '#7a4fbf',
    { hp: 180, pwr: 21, def: 14, spd: 32, mp: 100, sp: 50, mpRegen: 6, spRegen: 3 },
    { hp: 17, pwr: 2.1, def: 1.3, spd: 1.2 },
    ['s_runeSlash', 's_arcaneBurst', 's_blink']),
  cls('butcher', '도살자', 'melee', 'melee', 'sp', 'melee', 26, '#8b3a3a',
    { hp: 210, pwr: 23, def: 14, spd: 26, mp: 30, sp: 100, mpRegen: 2, spRegen: 7 },
    { hp: 20, pwr: 2.2, def: 1.3, spd: 1.0 },
    ['bu_cleave', 'bu_hook', 'bu_feast']),
  cls('archer', '궁수', 'ranged', 'ranged', 'sp', 'straight', 150, '#5f9e5f',
    { hp: 140, pwr: 20, def: 8, spd: 32, mp: 30, sp: 100, mpRegen: 2, spRegen: 8 },
    { hp: 13, pwr: 2.1, def: 0.7, spd: 1.2 },
    ['ar_powerShot', 'ar_volley', 'ar_trapShot']),
  cls('pyromancer', '화염술사', 'ranged', 'ranged', 'mp', 'homing', 140, '#e0662f',
    { hp: 130, pwr: 22, def: 7, spd: 26, mp: 120, sp: 40, mpRegen: 7, spRegen: 2 },
    { hp: 12, pwr: 2.3, def: 0.6, spd: 1.0 },
    ['p_fireball', 'p_meteor', 'p_ignite']),
  cls('cryomancer', '빙결·시공술사', 'ranged', 'ranged', 'mp', 'homing', 140, '#5fb4d9',
    { hp: 135, pwr: 18, def: 9, spd: 26, mp: 120, sp: 40, mpRegen: 7, spRegen: 2 },
    { hp: 13, pwr: 1.9, def: 0.8, spd: 1.0 },
    ['cr_iceLance', 'cr_frostNova', 'cr_timeStop', 'cr_haste']),
  cls('stormcaller', '뇌전술사', 'ranged', 'ranged', 'mp', 'straight', 150, '#e3c94b',
    { hp: 130, pwr: 21, def: 7, spd: 30, mp: 120, sp: 40, mpRegen: 7, spRegen: 2 },
    { hp: 12, pwr: 2.2, def: 0.6, spd: 1.1 },
    ['st_chainLightning', 'st_thunderClap', 'st_spark']),
  cls('cleric', '성직자', 'support', 'support', 'mp', 'homing', 120, '#f2e6a6',
    { hp: 150, pwr: 15, def: 10, spd: 26, mp: 130, sp: 40, mpRegen: 8, spRegen: 2 },
    { hp: 14, pwr: 1.6, def: 0.9, spd: 1.0 },
    ['cl_heal', 'cl_sanctuary', 'cl_holyShield', 'cl_smite']),
  cls('shaman', '주술사', 'support', 'support', 'mp', 'homing', 120, '#4f9a8a',
    { hp: 155, pwr: 16, def: 10, spd: 26, mp: 120, sp: 50, mpRegen: 7, spRegen: 3 },
    { hp: 14, pwr: 1.7, def: 0.9, spd: 1.0 },
    ['sh_totemHeal', 'sh_hex', 'sh_warDrum']),
  cls('summoner', '소환술사', 'support', 'support', 'mp', 'homing', 130, '#9a6fb0',
    { hp: 140, pwr: 15, def: 8, spd: 24, mp: 130, sp: 40, mpRegen: 8, spRegen: 2 },
    { hp: 13, pwr: 1.7, def: 0.7, spd: 0.9 },
    ['su_summonImp', 'su_summonGolem', 'su_soulBolt']),
];

export const CLASS_BY_ID = Object.fromEntries(CLASSES.map((c) => [c.id, c]));
export const RACE_BY_ID = Object.fromEntries(RACES.map((r) => [r.id, r]));

// ─────────────────────────────────────────────────────────────
// 최종 전직 5종 (신화 티어)
// ─────────────────────────────────────────────────────────────
export const FINAL_CLASSES = [
  { id: 'demonLord', name: '마왕', reqLevel: 15, belOnly: true, from: 'any', mult: { hp: 1.25, pwr: 1.3, def: 1.15, spd: 1.1 }, skillId: 'f_abyssCrown', desc: '벨 전용. 심연의 왕관으로 전장을 내리누른다.' },
  { id: 'hero', name: '용사', reqLevel: 18, belOnly: false, from: 'any', mult: { hp: 1.2, pwr: 1.2, def: 1.2, spd: 1.1 }, skillId: 'f_heroJudgment', desc: '1부 라이벌의 상징. 어떤 직업이든 조건을 채우면 각성.' },
  { id: 'swordmaster', name: '검성', reqLevel: 18, belOnly: false, from: ['berserker', 'assassin', 'lancer', 'spellblade', 'butcher', 'crusher', 'guardian'], mult: { hp: 1.1, pwr: 1.35, def: 1.05, spd: 1.2 }, skillId: 'f_thousandBlades', desc: '근접 직업의 정점. 천 개의 칼날.' },
  { id: 'archmage', name: '대현자', reqLevel: 18, belOnly: false, from: ['pyromancer', 'cryomancer', 'stormcaller', 'spellblade', 'summoner'], mult: { hp: 1.1, pwr: 1.4, def: 1.05, spd: 1.1 }, skillId: 'f_starfall', desc: '마법 직업의 정점. 별을 떨어뜨린다.' },
  { id: 'saint', name: '성녀', reqLevel: 18, belOnly: false, from: ['cleric', 'shaman', 'summoner', 'guardian'], mult: { hp: 1.2, pwr: 1.2, def: 1.15, spd: 1.05 }, skillId: 'f_miracle', desc: '지원 직업의 정점. 기적의 빛.' },
];
export const FINAL_BY_ID = Object.fromEntries(FINAL_CLASSES.map((f) => [f.id, f]));

// ─────────────────────────────────────────────────────────────
// 스킬 카탈로그
// 필드: id, name, owner(classId|'common'|'final'), rarity(T1~T4), tag, resource, cost, cd, windup,
//       range, radius, projKind, dmgMult, healMult, shieldMult, cc, summonCount, branches{A,B}
// 추가 필드(선택): dash, selfCenter, buff, chain, splash, lifestealPct, summonKind, debuff
// ─────────────────────────────────────────────────────────────
const BRANCH_TEMPLATES = {
  aoe: {
    A: { name: '광역화', pro: '범위 +40%', con: '소모 +30%', mods: { radius: 1.4, cost: 1.3 } },
    B: { name: '집중', pro: '피해 +50%', con: '범위 -30%', mods: { eff: 1.5, radius: 0.7 } },
  },
  heal: {
    A: { name: '대치유', pro: '회복량 +40%', con: '쿨타임 +25%', mods: { eff: 1.4, cd: 1.25 } },
    B: { name: '속치유', pro: '쿨타임 -35%', con: '회복량 -20%', mods: { eff: 0.8, cd: 0.65 } },
  },
  summon: {
    A: { name: '군단', pro: '소환 수 +1', con: '소환수 체력 -20%', mods: { summonCount: 1, summonHp: 0.8 } },
    B: { name: '정예', pro: '소환수 능력 +40%', con: '쿨타임 +20%', mods: { summonHp: 1.4, cd: 1.2 } },
  },
  default: {
    A: { name: '강화', pro: '피해/효과 +35%', con: '쿨타임 +25%', mods: { eff: 1.35, cd: 1.25 } },
    B: { name: '가속', pro: '쿨타임 -35%', con: '피해/효과 -20%', mods: { eff: 0.8, cd: 0.65 } },
  },
};

function sk(id, name, owner, rarity, tag, resource, cost, cd, windup, range, radius, projKind, dmgMult, healMult, shieldMult, cc, summonCount, extra = {}) {
  const branches = BRANCH_TEMPLATES[tag] || BRANCH_TEMPLATES.default;
  const s = {
    id, name, owner, rarity, tag, resource, cost, cd, windup, range, radius, projKind,
    dmgMult, healMult, shieldMult, cc, summonCount, branches,
    ...extra,
  };
  if (!s.desc) {
    s.desc = describeSkill(s);
  }
  return s;
}

function describeSkill(s) {
  const parts = [];
  if (s.dmgMult > 0) {
    parts.push(`${s.radius > 0 ? '범위 ' : ''}피해 ${Math.round(s.dmgMult * 100)}%`);
  }
  if (s.healMult > 0) {
    parts.push(`${s.radius > 0 ? '범위 ' : ''}회복 ${Math.round(s.healMult * 100)}%`);
  }
  if (s.shieldMult > 0) {
    parts.push(`보호막 ${Math.round(s.shieldMult * 100)}%`);
  }
  if (s.cc) {
    const ccName = { stun: '기절', slow: '둔화', root: '속박', knockback: '넉백', pull: '끌어오기' }[s.cc.type] || s.cc.type;
    parts.push(`${ccName} ${s.cc.dur}초`);
  }
  if (s.summonCount > 0) {
    parts.push(`소환 ${s.summonCount}체`);
  }
  if (s.buff) {
    parts.push(s.buff.label || '강화 효과');
  }
  if (s.projKind !== 'none') {
    parts.push(s.projKind === 'straight' ? '직진 투사체' : '유도 투사체');
  }
  return parts.join(' · ');
}

const N = 'none';
const ST = 'straight';
const HO = 'homing';

const SKILL_LIST = [
  // 수호기사
  sk('g_shieldBash', '방패 강타', 'guardian', 'T1', 'strike', 'sp', 25, 7, 0.25, 30, 0, N, 1.2, 0, 0, { type: 'stun', dur: 0.8 }, 0),
  sk('g_bulwark', '철벽 선언', 'guardian', 'T2', 'shield', 'sp', 30, 12, 0.3, 0, 80, N, 0, 0, 1.6, null, 0, { selfCenter: true }),
  sk('g_earthQuake', '대지 진동', 'guardian', 'T2', 'aoe', 'sp', 40, 14, 0.5, 40, 55, N, 1.3, 0, 0, { type: 'stun', dur: 0.6 }, 0, { selfCenter: true }),
  sk('g_tauntRoar', '도발의 함성', 'guardian', 'T3', 'buff', 'sp', 30, 15, 0.3, 0, 90, N, 0, 0, 1.0, { type: 'slow', dur: 2.0, amt: 0.35 }, 0, { selfCenter: true, buff: { kind: 'defUp', value: 0.3, dur: 4, label: '방어 +30% 4초' } }),
  // 파쇄자
  sk('c_hammerFall', '망치 낙하', 'crusher', 'T1', 'aoe', 'sp', 30, 9, 0.5, 40, 50, N, 1.7, 0, 0, { type: 'stun', dur: 0.7 }, 0),
  sk('c_armorBreak', '갑옷 부수기', 'crusher', 'T2', 'strike', 'sp', 25, 8, 0.25, 30, 0, N, 1.4, 0, 0, null, 0, { debuff: { kind: 'defDown', value: 0.3, dur: 4 } }),
  sk('c_shockwave', '충격파', 'crusher', 'T3', 'aoe', 'sp', 40, 13, 0.5, 30, 70, N, 1.2, 0, 0, { type: 'knockback', dur: 0.3 }, 0, { selfCenter: true }),
  // 광전사
  sk('b_whirlwind', '회전 베기', 'berserker', 'T1', 'aoe', 'sp', 30, 8, 0.5, 20, 55, N, 1.5, 0, 0, null, 0, { selfCenter: true }),
  sk('b_bloodRage', '피의 분노', 'berserker', 'T2', 'buff', 'sp', 25, 14, 0.2, 0, 0, N, 0, 0, 0, null, 0, { buff: { kind: 'rage', value: 0.4, dur: 4, lifesteal: 0.15, label: '공속 +40% · 흡혈 15% 4초' } }),
  sk('b_leap', '도약 강타', 'berserker', 'T2', 'dash', 'sp', 30, 10, 0.2, 110, 0, N, 1.6, 0, 0, { type: 'stun', dur: 0.4 }, 0, { dash: true }),
  // 암살자
  sk('a_shadowStep', '그림자 걸음', 'assassin', 'T1', 'dash', 'sp', 30, 8, 0.15, 160, 0, N, 2.2, 0, 0, null, 0, { dash: true, behind: true, preferLowHp: true }),
  sk('a_poisonBlade', '독칼', 'assassin', 'T2', 'strike', 'sp', 20, 6, 0.15, 28, 0, N, 1.2, 0, 0, null, 0, { dot: { pct: 0.35, dur: 3 } }),
  sk('a_smokeBomb', '연막탄', 'assassin', 'T3', 'aoe', 'sp', 35, 14, 0.5, 30, 55, N, 0.4, 0, 0, { type: 'slow', dur: 2.0, amt: 0.4 }, 0, { selfCenter: true, buff: { kind: 'evasion', value: 0.35, dur: 3, label: '회피 +35% 3초' } }),
  // 창병
  sk('l_pierce', '관통 찌르기', 'lancer', 'T1', 'strike', 'sp', 25, 7, 0.25, 60, 0, N, 1.7, 0, 0, null, 0),
  sk('l_charge', '돌격', 'lancer', 'T2', 'dash', 'sp', 30, 11, 0.2, 130, 0, N, 1.5, 0, 0, { type: 'knockback', dur: 0.3 }, 0, { dash: true }),
  sk('l_spinSweep', '창 휘두르기', 'lancer', 'T2', 'aoe', 'sp', 35, 11, 0.5, 30, 60, N, 1.3, 0, 0, { type: 'slow', dur: 1.5, amt: 0.3 }, 0, { selfCenter: true }),
  // 마검사
  sk('s_runeSlash', '룬 베기', 'spellblade', 'T1', 'strike', 'mp', 25, 6, 0.25, 32, 0, N, 1.9, 0, 0, null, 0),
  sk('s_arcaneBurst', '비전 폭발', 'spellblade', 'T2', 'aoe', 'mp', 40, 11, 0.5, 60, 50, N, 1.5, 0, 0, null, 0),
  sk('s_blink', '점멸 참격', 'spellblade', 'T2', 'dash', 'mp', 30, 10, 0.15, 140, 0, N, 1.4, 0, 0, null, 0, { dash: true }),
  // 도살자
  sk('bu_cleave', '도륙', 'butcher', 'T1', 'aoe', 'sp', 30, 8, 0.5, 30, 50, N, 1.7, 0, 0, null, 0),
  sk('bu_hook', '갈고리 던지기', 'butcher', 'T2', 'projectile', 'sp', 30, 12, 0.25, 150, 0, ST, 1.2, 0, 0, { type: 'pull', dur: 0.5 }, 0),
  sk('bu_feast', '포식', 'butcher', 'T3', 'strike', 'sp', 30, 12, 0.25, 30, 0, N, 1.6, 0, 0, null, 0, { lifestealPct: 0.5 }),
  // 궁수
  sk('ar_powerShot', '강사', 'archer', 'T1', 'projectile', 'sp', 25, 7, 0.3, 190, 0, ST, 2.2, 0, 0, null, 0),
  sk('ar_volley', '화살비', 'archer', 'T2', 'aoe', 'sp', 35, 11, 0.5, 170, 60, N, 1.3, 0, 0, null, 0),
  sk('ar_trapShot', '올가미 화살', 'archer', 'T2', 'projectile', 'sp', 25, 10, 0.25, 180, 0, ST, 1.0, 0, 0, { type: 'root', dur: 1.2 }, 0),
  // 화염술사
  sk('p_fireball', '화염구', 'pyromancer', 'T1', 'projectile', 'mp', 30, 6, 0.3, 170, 0, HO, 1.8, 0, 0, null, 0, { splash: 35 }),
  sk('p_meteor', '운석 낙하', 'pyromancer', 'T3', 'aoe', 'mp', 60, 15, 0.5, 170, 65, N, 2.4, 0, 0, { type: 'stun', dur: 0.5 }, 0),
  sk('p_ignite', '점화', 'pyromancer', 'T2', 'projectile', 'mp', 25, 8, 0.25, 160, 0, HO, 0.8, 0, 0, null, 0, { dot: { pct: 0.6, dur: 4 } }),
  // 빙결·시공술사
  sk('cr_iceLance', '얼음창', 'cryomancer', 'T1', 'projectile', 'mp', 25, 6, 0.3, 180, 0, ST, 1.8, 0, 0, { type: 'slow', dur: 1.5, amt: 0.4 }, 0),
  sk('cr_frostNova', '서리 고리', 'cryomancer', 'T2', 'aoe', 'mp', 40, 12, 0.5, 150, 60, N, 1.1, 0, 0, { type: 'slow', dur: 2.0, amt: 0.5 }, 0),
  sk('cr_timeStop', '시간 정지', 'cryomancer', 'T3', 'aoe', 'mp', 55, 16, 0.5, 150, 55, N, 0.6, 0, 0, { type: 'stun', dur: 1.2 }, 0),
  sk('cr_haste', '시간 가속', 'cryomancer', 'T2', 'buff', 'mp', 35, 14, 0.3, 0, 110, N, 0, 0, 0, null, 0, { selfCenter: true, allyBuff: true, buff: { kind: 'haste', value: 0.25, dur: 4, label: '아군 공속·이속 +25% 4초' } }),
  // 뇌전술사
  sk('st_chainLightning', '연쇄 번개', 'stormcaller', 'T2', 'projectile', 'mp', 35, 8, 0.3, 170, 0, HO, 1.5, 0, 0, null, 0, { chain: 2 }),
  sk('st_thunderClap', '천둥 벼락', 'stormcaller', 'T2', 'aoe', 'mp', 45, 12, 0.5, 160, 60, N, 1.6, 0, 0, { type: 'stun', dur: 0.4 }, 0),
  sk('st_spark', '전격탄', 'stormcaller', 'T1', 'projectile', 'mp', 18, 4, 0.2, 180, 0, ST, 1.3, 0, 0, null, 0),
  // 성직자
  sk('cl_heal', '치유의 빛', 'cleric', 'T1', 'heal', 'mp', 30, 5, 0.3, 150, 0, N, 0, 2.4, 0, null, 0),
  sk('cl_sanctuary', '성역', 'cleric', 'T3', 'heal', 'mp', 55, 14, 0.4, 150, 70, N, 0, 1.3, 0, null, 0),
  sk('cl_holyShield', '성스러운 방패', 'cleric', 'T2', 'shield', 'mp', 35, 9, 0.25, 150, 0, N, 0, 0, 2.0, null, 0),
  sk('cl_smite', '징벌', 'cleric', 'T1', 'projectile', 'mp', 20, 6, 0.25, 160, 0, HO, 1.4, 0, 0, null, 0),
  // 주술사
  sk('sh_totemHeal', '치유 토템', 'shaman', 'T1', 'heal', 'mp', 30, 6, 0.3, 150, 0, N, 0, 1.7, 0, null, 0),
  sk('sh_hex', '저주 인형', 'shaman', 'T2', 'projectile', 'mp', 35, 11, 0.3, 160, 0, HO, 0.8, 0, 0, { type: 'stun', dur: 1.0 }, 0),
  sk('sh_warDrum', '전쟁 북', 'shaman', 'T2', 'buff', 'mp', 40, 15, 0.3, 0, 110, N, 0, 0, 0, null, 0, { selfCenter: true, allyBuff: true, buff: { kind: 'dmgUp', value: 0.2, dur: 5, label: '아군 피해 +20% 5초' } }),
  // 소환술사
  sk('su_summonImp', '임프 소환', 'summoner', 'T1', 'summon', 'mp', 40, 10, 0.4, 0, 0, N, 0, 0, 0, null, 2, { summonKind: 'imp' }),
  sk('su_summonGolem', '골렘 소환', 'summoner', 'T3', 'summon', 'mp', 60, 18, 0.5, 0, 0, N, 0, 0, 0, null, 1, { summonKind: 'golem' }),
  sk('su_soulBolt', '영혼 화살', 'summoner', 'T1', 'projectile', 'mp', 20, 5, 0.25, 160, 0, HO, 1.5, 0, 0, null, 0),
  // 공용/고급
  sk('co_quickStrike', '속공', 'common', 'T1', 'strike', 'sp', 15, 5, 0.15, 40, 0, N, 1.3, 0, 0, null, 0),
  sk('co_secondWind', '재정비', 'common', 'T1', 'heal', 'sp', 25, 14, 0.3, 0, 0, N, 0, 1.8, 0, null, 0, { selfOnly: true }),
  sk('co_battleCry', '전투 함성', 'common', 'T2', 'buff', 'sp', 30, 16, 0.3, 0, 100, N, 0, 0, 0, null, 0, { selfCenter: true, allyBuff: true, buff: { kind: 'dmgUp', value: 0.15, dur: 5, label: '아군 피해 +15% 5초' } }),
  sk('co_ironSkin', '강철 피부', 'common', 'T2', 'shield', 'sp', 25, 13, 0.2, 0, 0, N, 0, 0, 2.2, null, 0, { selfOnly: true }),
  sk('co_lifeDrain', '생명 흡수', 'common', 'T3', 'projectile', 'mp', 35, 9, 0.3, 160, 0, HO, 1.6, 0, 0, null, 0, { lifestealPct: 0.6 }),
  sk('co_frenzy', '광란', 'common', 'T3', 'buff', 'sp', 30, 16, 0.2, 0, 0, N, 0, 0, 0, null, 0, { buff: { kind: 'rage', value: 0.5, dur: 5, lifesteal: 0.05, label: '공속 +50% 5초' } }),
  sk('co_warpStrike', '공간 도약', 'common', 'T3', 'dash', 'mp', 35, 12, 0.15, 170, 0, N, 2.0, 0, 0, { type: 'stun', dur: 0.5 }, 0, { dash: true, behind: true }),
  sk('co_meteorRain', '유성우', 'common', 'T4', 'aoe', 'mp', 70, 20, 0.5, 170, 85, N, 2.6, 0, 0, { type: 'stun', dur: 0.6 }, 0),
  sk('co_guardianAngel', '수호천사', 'common', 'T4', 'heal', 'mp', 60, 22, 0.4, 150, 100, N, 0, 1.8, 1.2, null, 0),
  // 최종 전직 전용
  sk('f_abyssCrown', '심연의 왕관', 'final', 'T4', 'aoe', 'mp', 70, 16, 0.5, 120, 90, N, 3.0, 0, 0, { type: 'stun', dur: 1.0 }, 0),
  sk('f_heroJudgment', '용사의 심판', 'final', 'T4', 'aoe', 'sp', 60, 15, 0.5, 60, 70, N, 2.8, 0, 0, null, 0, { allyShieldPct: 0.15 }),
  sk('f_thousandBlades', '천검', 'final', 'T4', 'dash', 'sp', 50, 12, 0.15, 170, 0, N, 3.2, 0, 0, null, 0, { dash: true, behind: true }),
  sk('f_starfall', '별의 낙하', 'final', 'T4', 'aoe', 'mp', 80, 16, 0.5, 180, 85, N, 2.9, 0, 0, { type: 'stun', dur: 0.6 }, 0),
  sk('f_miracle', '기적', 'final', 'T4', 'heal', 'mp', 80, 20, 0.4, 200, 140, N, 0, 3.0, 1.0, null, 0),
];

export const SKILLS = Object.fromEntries(SKILL_LIST.map((s) => [s.id, s]));
export const COMMON_SKILL_IDS = SKILL_LIST.filter((s) => s.owner === 'common').map((s) => s.id);

export const SUMMON_KINDS = {
  imp: { name: '임프', hpPct: 0.25, pwrPct: 0.45, def: 4, spd: 40, radius: 7, range: 20, role: 'melee' },
  golem: { name: '골렘', hpPct: 0.7, pwrPct: 0.6, def: 20, spd: 18, radius: 11, range: 24, role: 'tank' },
};

// ─────────────────────────────────────────────────────────────
// 유물 12종+ — 눈에 보이는 전투 특수 효과 (Y-459)
// ─────────────────────────────────────────────────────────────
export const RELICS = [
  { id: 'thunderTriad', name: '삼연뇌 팔찌', rarity: 'T2', price: 900, desc: '평타 3회마다 번개가 떨어져 전투력 60% 추가 피해' },
  { id: 'quickStart', name: '선수의 모래시계', rarity: 'T1', price: 600, desc: '경기 시작 시 모든 스킬 쿨타임 0' },
  { id: 'lastStand', name: '빈사의 각인', rarity: 'T3', price: 1600, desc: 'HP 20% 아래로 처음 떨어지면 2초 무적' },
  { id: 'bloodFeast', name: '피의 만찬 잔', rarity: 'T2', price: 900, desc: '처치 시 최대 HP의 20% 회복' },
  { id: 'mirrorShield', name: '거울 방패', rarity: 'T3', price: 1500, desc: '직진 투사체를 30% 확률로 반사' },
  { id: 'vampFang', name: '흡혈 송곳니', rarity: 'T2', price: 1000, desc: '치명타 피해의 30% 흡혈' },
  { id: 'emberCloak', name: '잉걸불 망토', rarity: 'T1', price: 500, desc: '근접 피격 시 공격자에게 전투력 15% 화상' },
  { id: 'swiftBoots', name: '질풍 장화', rarity: 'T1', price: 500, desc: '이동 속도 +20%' },
  { id: 'manaSpring', name: '마나 샘물병', rarity: 'T1', price: 600, desc: 'MP·SP 재생 +50%' },
  { id: 'critLens', name: '약점 렌즈', rarity: 'T2', price: 800, desc: '치명 확률 +15%' },
  { id: 'thornMail', name: '가시 갑옷', rarity: 'T2', price: 800, desc: '받은 근접 피해의 15% 반사' },
  { id: 'phoenixFeather', name: '불사조 깃털', rarity: 'T4', price: 3000, desc: '경기당 1회 HP 30%로 부활' },
  { id: 'guardianOath', name: '수호의 서약', rarity: 'T2', price: 900, desc: '경기 시작 시 최대 HP 25% 보호막' },
  { id: 'echoRune', name: '메아리 룬', rarity: 'T3', price: 1400, desc: '스킬 사용 시 25% 확률로 쿨타임 절반 환급' },
];
export const RELIC_BY_ID = Object.fromEntries(RELICS.map((r) => [r.id, r]));

// ─────────────────────────────────────────────────────────────
// 시설 6종 — 업그레이드 비용 2,000 / 10,000 / 20,000G (Lv1 → Lv4)
// ─────────────────────────────────────────────────────────────
const FAC_COSTS = [2000, 10000, 20000];
export const FACILITIES = {
  hq: { id: 'hq', name: '본부', costs: FAC_COSTS, maxLevel: 4, desc: '로스터 정원 +2/레벨 (기본 10)' },
  training: { id: 'training', name: '훈련장', costs: FAC_COSTS, maxLevel: 4, desc: '경기·훈련 경험치 +15%/레벨, 훈련 슬롯 +1/레벨' },
  infirmary: { id: 'infirmary', name: '의무실', costs: FAC_COSTS, maxLevel: 4, desc: '부상 확률 -10%/레벨, 주간 폼 회복 +2/레벨, 치료비 할인' },
  academy: { id: 'academy', name: '시간의 방', costs: FAC_COSTS, maxLevel: 4, desc: '아카데미 경험치 +20%/레벨, 레벨 3부터 육성서 +1' },
  scout: { id: 'scout', name: '스카우트 사무소', costs: FAC_COSTS, maxLevel: 4, desc: '이적시장 후보 +1/레벨, 스카우트 비용 -10%/레벨' },
  vault: { id: 'vault', name: '보물 금고', costs: FAC_COSTS, maxLevel: 4, desc: '유물 보관 +4/레벨 (기본 8), 상자 확률 +5%/레벨' },
};

// ─────────────────────────────────────────────────────────────
// 스태프 4계열 — 일회 고용료(주급 0, weeklyWages 켜면 주급 발생)
// ─────────────────────────────────────────────────────────────
export const STAFF_TYPES = {
  medical: { id: 'medical', name: '의료', desc: '부상 확률·회복 기간 감소, 폼 회복 증가' },
  scout: { id: 'scout', name: '스카우트', desc: '스카우트 비용 할인, 후보 품질 상승' },
  training: { id: 'training', name: '훈련', desc: '경험치 획득 증가' },
  treasure: { id: 'treasure', name: '보물', desc: '유물 상점 할인, 상자 확률 상승' },
};
export const STAFF_NAMES = {
  medical: ['붕대 고블린 투투', '해골 약사 본즈', '슬라임 간호사 말랑', '역병 의사 크로우'],
  scout: ['외눈 정찰병 기그', '박쥐 정보원 플릭', '떠돌이 엘프 리엔', '그림자 브로커 녹스'],
  training: ['퇴역 오크 교관 그롬', '검귀 사범 하쿠', '드워프 대장 브론', '광전사 교관 레이저'],
  treasure: ['보석 임프 징글', '도굴꾼 레녹', '드래곤 회계사 골디', '골동품상 모로'],
};

// ─────────────────────────────────────────────────────────────
// 감독 작전 3버튼 (Y-463: 경기당 1회 · 관중 열기 100% 개방 · 명확한 트레이드오프)
// ─────────────────────────────────────────────────────────────
export const ORDERS = {
  charge: { id: 'charge', name: '전원 돌격', dur: 3, desc: '3초간 공속·이속 +22%, 치명 +12% / 받는 피해 +30%' },
  protect: { id: 'protect', name: '후열 사수', dur: 3, desc: '전열 집결 + 3초간 HP 12% 보호막 / 공속 -20%' },
  belRoar: { id: 'belRoar', name: '벨의 호령', dur: 1.5, desc: '스킬 쿨 15% 단축 + MP/SP 12% 회복 / 1.5초 이속 -15%' },
};
export const ORDER_MAX_USES = 1;
// 기존 호환용(쿨타임 폐지, Y-463)
export const ORDER_COOLDOWN = 0;
export const ORDER_HEAT_MAX = 100;

// ─────────────────────────────────────────────────────────────
// 성격 11종 — 전투 패시브 + AI 기본값
// ─────────────────────────────────────────────────────────────
export const PERSONALITIES = [
  { id: 'brave', name: '용맹', desc: '피해 +5%, 공격성 높음', mods: { dmg: 0.05 }, tactics: { aggression: 3, teamwork: 2, targetPriority: 'nearest', engageRange: 'close' } },
  { id: 'calm', name: '침착', desc: '스킬 쿨타임 -5%', mods: { cdr: 0.05 }, tactics: { aggression: 2, teamwork: 3, targetPriority: 'threat', engageRange: 'default' } },
  { id: 'reckless', name: '무모', desc: '피해 +10%, 받는 피해 +5%', mods: { dmg: 0.1, taken: 0.05 }, tactics: { aggression: 4, teamwork: 1, targetPriority: 'nearest', engageRange: 'close' } },
  { id: 'loyal', name: '충성', desc: '아군 회복·보호막 +10%', mods: { support: 0.1 }, tactics: { aggression: 2, teamwork: 4, targetPriority: 'threat', engageRange: 'default', protectBackline: true } },
  { id: 'cunning', name: '교활', desc: '치명 +6%, 약한 적 노림', mods: { crit: 0.06 }, tactics: { aggression: 2, teamwork: 2, targetPriority: 'lowHp', engageRange: 'default' } },
  { id: 'stubborn', name: '고집', desc: '상태이상 시간 -20%', mods: { ccResist: 0.2 }, tactics: { aggression: 2, teamwork: 1, targetPriority: 'nearest', engageRange: 'default' } },
  { id: 'cheerful', name: '명랑', desc: 'MP·SP 재생 +10%', mods: { regen: 0.1 }, tactics: { aggression: 2, teamwork: 3, targetPriority: 'nearest', engageRange: 'default' } },
  { id: 'cold', name: '냉혈', desc: '처치 후 3초간 피해 +15%', mods: { killRush: 0.15 }, tactics: { aggression: 3, teamwork: 2, targetPriority: 'lowHp', engageRange: 'default' } },
  { id: 'greedy', name: '탐욕', desc: '경기 보상 골드 +5%(구단), 피해 +3%', mods: { dmg: 0.03, gold: 0.05 }, tactics: { aggression: 3, teamwork: 1, targetPriority: 'support', engageRange: 'default' } },
  { id: 'timid', name: '소심', desc: '회피 +8%, 피해 -3%', mods: { dodge: 0.08, dmg: -0.03 }, tactics: { aggression: 1, teamwork: 3, targetPriority: 'nearest', engageRange: 'far' } },
  { id: 'proud', name: '오만', desc: 'HP 70% 이상일 때 피해 +10%', mods: { proud: 0.1 }, tactics: { aggression: 3, teamwork: 2, targetPriority: 'threat', engageRange: 'default' } },
];
export const PERSONALITY_BY_ID = Object.fromEntries(PERSONALITIES.map((p) => [p.id, p]));

// ─────────────────────────────────────────────────────────────
// 시즌 2+ 변형 규칙 10종 (W1 발동, W15 교체)
// battle: 전투 배율 / club: 구단 배율
// ─────────────────────────────────────────────────────────────
export const SEASON_MODIFIERS = [
  { id: 'glassCannon', name: '유리 대포', desc: '모든 피해 +25%, 최대 HP -15%', battle: { dmg: 0.25, hp: -0.15 } },
  { id: 'manaTide', name: '마력 해일', desc: 'MP·SP 재생 +50%', battle: { regen: 0.5 } },
  { id: 'swiftArena', name: '질풍 투기장', desc: '이동 속도 +20%', battle: { move: 0.2 } },
  { id: 'scarceHeal', name: '메마른 축복', desc: '회복량 -40%', battle: { heal: -0.4 } },
  { id: 'shieldWall', name: '방패의 시대', desc: '경기 시작 시 최대 HP 15% 보호막', battle: { startShield: 0.15 } },
  { id: 'critFest', name: '급소 축제', desc: '치명 확률 +15%', battle: { crit: 0.15 } },
  { id: 'shortClock', name: '짧은 모래시계', desc: '경기 시간 35초', battle: { maxTime: 35 } },
  { id: 'summonSurge', name: '소환 폭주', desc: '소환수 상한 +1, 소환수 능력 +25%', battle: { summonCap: 1, summonPower: 0.25 } },
  { id: 'ironSkin', name: '강철 피부', desc: '방어 +25%', battle: { def: 0.25 } },
  { id: 'goldRush', name: '황금 러시', desc: '경기 상금 +25%', club: { prize: 0.25 } },
];

// ─────────────────────────────────────────────────────────────
// 독자 포텐 굴림 등급표 C/B/A/S/S+ (statRoll 카드)
// ─────────────────────────────────────────────────────────────
export const ROLL_TIERS = [
  { tier: 'C', weight: 40, min: 1, max: 2, color: '#9aa0a6' },
  { tier: 'B', weight: 30, min: 2, max: 3, color: '#5f9e5f' },
  { tier: 'A', weight: 18, min: 3, max: 5, color: '#4f7fd6' },
  { tier: 'S', weight: 9, min: 5, max: 7, color: '#b05fd6' },
  { tier: 'S+', weight: 3, min: 8, max: 10, color: '#f2b233' },
];
// 스탯별 굴림 1점당 실제 증가량
export const ROLL_STAT_SCALE = { hp: 12, pwr: 1, def: 1, spd: 1 };

export const POTENTIAL_GRADES = ['D', 'C', 'B', 'A', 'S'];
// 원작: Good ×1.3 / Excellent ×1.6
export const POTENTIAL_MULT = { D: 0.7, C: 0.85, B: 1.0, A: 1.3, S: 1.6 };

export const SKILL_RARITY_WEIGHTS = [
  { rarity: 'T1', weight: 55 },
  { rarity: 'T2', weight: 30 },
  { rarity: 'T3', weight: 13.5 },
  { rarity: 'T4', weight: 1.5 },
];
export const SKILL_PITY = 40;

// ─────────────────────────────────────────────────────────────
// 라이벌 구단 — 4부 지하 · 3부 특색 전술 · 2부 옛 사천왕 · 1부 용사 파티 올스타
// style → 직업 풀(STYLES)
// ─────────────────────────────────────────────────────────────
export const STYLES = {
  balanced: { name: '균형', pool: ['guardian', 'berserker', 'archer', 'pyromancer', 'cleric', 'lancer'] },
  brawl: { name: '난전', pool: ['berserker', 'butcher', 'crusher', 'lancer', 'shaman'] },
  turtle: { name: '거북이 수비', pool: ['guardian', 'guardian', 'crusher', 'cleric', 'shaman', 'archer'] },
  blitz: { name: '기습 암살', pool: ['assassin', 'assassin', 'spellblade', 'lancer', 'archer'] },
  arcane: { name: '마법 포격', pool: ['pyromancer', 'cryomancer', 'stormcaller', 'guardian', 'cleric'] },
  swarm: { name: '소환 물량', pool: ['summoner', 'summoner', 'guardian', 'shaman', 'archer'] },
  ranged: { name: '원거리 사격', pool: ['archer', 'archer', 'stormcaller', 'guardian', 'cleric'] },
  fourKings: { name: '옛 사천왕', pool: ['spellblade', 'crusher', 'cryomancer', 'summoner', 'berserker', 'cleric'] },
  heroParty: { name: '용사 파티', pool: ['guardian', 'spellblade', 'archer', 'cleric', 'pyromancer', 'lancer'] },
  // 승급 보스전 전용 스타일(Y-465 ARENA-F7)
  flank: { name: '측면 기동', pool: ['lancer', 'assassin', 'berserker', 'archer', 'shaman'] },
  magic: { name: '타락 마도', pool: ['cryomancer', 'pyromancer', 'spellblade', 'summoner', 'cleric'] },
};
// 일반 구단·아카데미가 고르는 스타일(보스 전용 스타일 제외)
export const COMMON_STYLE_IDS = ['balanced', 'brawl', 'turtle', 'blitz', 'arcane', 'swarm', 'ranged'];

export const RIVAL_CLUBS = {
  4: [
    { name: '하수구 쥐떼단', style: 'brawl', race: 'goblin' },
    { name: '녹슨 쇠사슬', style: 'balanced', race: 'human' },
    { name: '지하 슬라임 조합', style: 'turtle', race: 'slime' },
    { name: '뼈다귀 노름꾼', style: 'blitz', race: 'undead' },
    { name: '잿빛 임프 패거리', style: 'arcane', race: 'imp' },
    { name: '굶주린 오크 무리', style: 'brawl', race: 'orc' },
    { name: '땅굴 사냥꾼', style: 'ranged', race: 'beastfolk' },
  ],
  3: [
    { name: '변경 용병단 철모', style: 'turtle', race: 'dwarf' },
    { name: '흑사막 저격대', style: 'ranged', race: 'elf' },
    { name: '안개숲 소환결사', style: 'swarm', race: 'imp' },
    { name: '붉은 늑대 기습대', style: 'blitz', race: 'beastfolk' },
    { name: '마탑 낙제생 연합', style: 'arcane', race: 'human' },
    { name: '강철 수염 형제단', style: 'balanced', race: 'dwarf' },
    { name: '피의 투견장', style: 'brawl', race: 'orc' },
  ],
  2: [
    { name: '옛 사천왕 — 빙결공 군단', style: 'fourKings', race: 'undead' },
    { name: '옛 사천왕 — 폭염공 친위대', style: 'arcane', race: 'demon' },
    { name: '옛 사천왕 — 대지공 방진', style: 'turtle', race: 'orc' },
    { name: '옛 사천왕 — 그림자공 암살단', style: 'blitz', race: 'demon' },
    { name: '흑장미 귀족회', style: 'fourKings', race: 'elf' },
    { name: '왕도 근위 기사단', style: 'balanced', race: 'human' },
    { name: '심연 소환 교단', style: 'swarm', race: 'imp' },
  ],
  1: [
    { name: '용사 파티 올스타', style: 'heroParty', race: 'human', boss: true },
    { name: '성검 기사단', style: 'heroParty', race: 'human' },
    { name: '대현자의 탑', style: 'arcane', race: 'elf' },
    { name: '성녀 순례단', style: 'turtle', race: 'human' },
    { name: '검성 도장', style: 'blitz', race: 'human' },
    { name: '왕국 연합 정예', style: 'balanced', race: 'dwarf' },
    { name: '엘프 숲 수호대', style: 'ranged', race: 'elf' },
  ],
};

// 디비전별 AI 기본 레벨
export const DIVISION_LEVEL = { 4: 1, 3: 6, 2: 11, 1: 16 };
// 원작 경제 비율: 승리 상금 Division IV → I
export const WIN_PRIZE = { 4: 750, 3: 1000, 2: 1250, 1: 1500 };
export const DRAW_PRIZE = 500;
export const LOSS_PRIZE = 300;

// ─────────────────────────────────────────────────────────────
// A안 자유 매치 보드 + 승급 보스전(Y-465 ARENA-F7)
// ─────────────────────────────────────────────────────────────
export const PROMO_TARGET = 4;
export const BOARD_REFRESH_COST = 100;
export const DIVISION_BOSSES = {
  4: { division: 4, name: '지하 투기장 군주 그로크', style: 'brawl', race: 'orc', mapId: 'bridge', size: 5, bonusLv: 2, rewardGold: 3000, rewardRenown: 40, nextDivision: 3, desc: '4부 승급 보스전 · 좁은 용암 다리에서 그로크 군단을 격파하면 3부 승격!' },
  3: { division: 3, name: '변경 용병왕 발더', style: 'flank', race: 'human', mapId: 'split', size: 5, bonusLv: 2, rewardGold: 5000, rewardRenown: 60, nextDivision: 2, desc: '3부 승급 보스전 · 쌍갈래 회랑에서 발더 용병단을 꺾으면 2부 승격!' },
  2: { division: 2, name: '타락한 사천왕 가렌', style: 'magic', race: 'demon', mapId: 'pillars', size: 5, bonusLv: 2, rewardGold: 8000, rewardRenown: 80, nextDivision: 1, desc: '2부 승급 보스전 · 쌍둥이 석주에서 옛 사천왕을 꺾고 1부로!' },
  1: { division: 1, name: '용사 파티 올스타 아르토', style: 'balanced', race: 'human', mapId: 'open', size: 5, bonusLv: 3, rewardGold: 15000, rewardRenown: 120, nextDivision: 1, desc: '1부 최종 결전 · 아르토 용사 파티를 꺾고 마왕성을 탈환하라!' },
};
export const CHAMPION_TROPHY = '마왕성 탈환 챔피언';

export const LEAGUE8_WEEKS = [8, 12, 16, 20, 23];
export const LEAGUE8_FINAL_WEEK = 25;
export const SPECIAL_WEEKS = [5, 13, 21];
export const CUP_WEEKS = { 26: 'QF', 28: 'SF', 30: 'F' };
export const SEASON_WEEKS = 30;

export const SPECIAL_TOURNAMENTS = [
  { id: 'rookie3', name: '신인 3v3', desc: 'Lv 5 이하 3인', reward: { gold: 800, tomes: 2 } },
  { id: 'champions', name: '챔피언전', desc: '최고 레벨 1인 대표전', reward: { gold: 1200, renown: 15 } },
  { id: 'openDuel', name: '오픈 듀얼', desc: '1v1 토너먼트', reward: { gold: 1000, relic: true } },
  { id: 'classWar', name: '클래스전', desc: '동일 직업 2v2', reward: { gold: 900, tomes: 3 } },
  { id: 'openTeamCup', name: '오픈 팀컵', desc: '5v5 단판 토너먼트', reward: { gold: 1500, renown: 10 } },
];

// 이름 조각(결정성 생성)
export const NAME_HEAD = ['그', '루', '바', '카', '도', '미', '자', '파', '토', '하', '노', '쿠', '레', '시', '모', '베', '타', '고', '나', '리'];
export const NAME_TAIL = ['락', '닉', '르', '즈', '반', '토', '엘', '크', '몬', '곤', '린', '드', '쿠', '렘', '스', '탄', '우', '핀', '로', '쥬'];
export const NAME_TITLE = ['', '', '', '외눈 ', '털복숭이 ', '느림보 ', '꼬마 ', '애꾸 ', '수다쟁이 ', '고집쟁이 '];

export const STORY_STAGES = {
  4: { stage: 1, title: '지하 투기장의 망한 마왕', goal: '4부 리그 4위 이내로 시즌을 마쳐 승격' },
  3: { stage: 2, title: '변경 용병들의 시험', goal: '3부 리그 4위 이내로 승격' },
  2: { stage: 3, title: '옛 사천왕과의 재회', goal: '2부 리그 4위 이내로 승격' },
  1: { stage: 4, title: '용사 파티 올스타를 꺾고 마왕성 탈환', goal: '1부 리그 우승' },
};

// ─────────────────────────────────────────────────────────────
// 직업별 대표 전술 15종 + 조건→행동 매크로 (Y-464 · ARENA-F4)
// behavior: battle.mjs 전투 AI가 해석하는 대표 행동 키
// rules: 위에서부터 평가하는 매크로(최대 3줄) — { cond: MACRO_CONDS id, action: MACRO_ACTIONS id }
// ─────────────────────────────────────────────────────────────
export const MACRO_CONDS = [
  { id: 'enemyCluster2', name: '적 2명+ 밀집', desc: '반경 75px 안에 적 2명 이상이 모여 있을 때' },
  { id: 'enemyCluster3', name: '적 3명+ 밀집', desc: '반경 75px 안에 적 3명 이상이 모여 있을 때' },
  { id: 'allyLow50', name: '아군 HP 50%↓', desc: '아군 중 한 명이라도 HP 50% 이하일 때' },
  { id: 'selfLow40', name: '내 HP 40%↓', desc: '내 HP가 40% 이하일 때' },
  { id: 'enemyBackline', name: '적 후열 생존', desc: '적 원거리·지원가가 살아 있을 때' },
  { id: 'enemyLow35', name: '적 HP 35%↓', desc: '적 중 HP 35% 이하가 있을 때' },
  { id: 'always', name: '항상', desc: '조건 없이 항상' },
];
export const MACRO_COND_BY_ID = Object.fromEntries(MACRO_CONDS.map((c) => [c.id, c]));

export const MACRO_ACTIONS = [
  { id: 'castAoe', name: '광역기 우선', desc: '밀집 지점을 노려 범위 스킬을 먼저 쓴다' },
  { id: 'castCc', name: 'CC기 우선', desc: '기절·빙결·감속 스킬을 먼저 쓴다' },
  { id: 'castHeal', name: '치유·보호막 우선', desc: '치유·보호막 스킬을 먼저 쓴다' },
  { id: 'castBuff', name: '버프·소환 우선', desc: '버프·소환 스킬을 먼저 쓴다' },
  { id: 'diveBackline', name: '후열 침투', desc: '전열을 우회해 적 원거리·지원가를 노린다' },
  { id: 'tauntHold', name: '전방 도발 사수', desc: '전방을 지키며 주변 적의 어그로를 끈다' },
  { id: 'kiteRetreat', name: '거리 벌리기', desc: '다가오는 적에게서 물러나며 싸운다' },
  { id: 'focusLow', name: '빈사 적 점사', desc: 'HP가 낮은 적을 끝까지 쫓아 처치한다' },
];
export const MACRO_ACTION_BY_ID = Object.fromEntries(MACRO_ACTIONS.map((a) => [a.id, a]));

export const MACRO_MAX_RULES = 3;

function tp(id, name, icon, role, summary, behavior, aggression, teamwork, targetPriority, engageRange, comboRole, protectBackline, rules) {
  return { id, name, icon, role, summary, behavior, aggression, teamwork, targetPriority, engageRange, comboRole, protectBackline, rules };
}

export const TACTIC_PRESETS = [
  // 전열/탱커
  tp('iron_taunt', '도발 철벽 수호', '🛡', 'tank', '전방을 지키며 주변 적의 어그로를 끌고 보호막을 우선한다', 'tauntWall',
    2, 3, 'nearest', 'close', 'opener', false,
    [{ cond: 'selfLow40', action: 'castHeal' }, { cond: 'always', action: 'tauntHold' }]),
  tp('vanguard_breaker', '선봉 돌파', '⚡', 'tank', '적 전열에 정면으로 부딪혀 군중제어로 한타를 연다', 'vanguardDive',
    4, 2, 'nearest', 'close', 'opener', false,
    [{ cond: 'enemyCluster2', action: 'castCc' }]),
  tp('backline_bodyguard', '후열 밀착 경호', '⚔', 'tank', '아군 후열 곁에 붙어 다가오는 적을 즉시 막아선다', 'bodyguard',
    2, 4, 'threat', 'default', 'adaptive', true,
    [{ cond: 'allyLow50', action: 'castHeal' }]),
  tp('counter_fortress', '반격 버티기', '🏰', 'tank', '자리를 지키며 생존기를 아끼지 않고 반격으로 버틴다', 'fortress',
    1, 2, 'nearest', 'close', 'adaptive', false,
    [{ cond: 'selfLow40', action: 'castHeal' }]),
  // 근접/전사/암살
  tp('whirlwind_dive', '적진 광역 난사', '🌪', 'melee', '적이 2명 이상 모인 곳으로 파고들어 광역기를 최우선으로 난사한다', 'aoeDive',
    4, 2, 'nearest', 'close', 'adaptive', false,
    [{ cond: 'enemyCluster2', action: 'castAoe' }]),
  tp('backline_assassin', '후열 암살 침투', '🗡', 'melee', '전열을 무시하고 측면으로 우회해 적 지원가·원딜을 암살한다', 'assassinFlank',
    4, 1, 'support', 'close', 'finisher', false,
    [{ cond: 'enemyBackline', action: 'diveBackline' }]),
  tp('finisher_hunter', '빈사 처형 사냥', '💀', 'melee', '체력이 낮은 적을 집요하게 추격해 처형한다', 'executeLow',
    3, 2, 'lowHp', 'close', 'finisher', false,
    [{ cond: 'enemyLow35', action: 'focusLow' }]),
  tp('skirmish_duelist', '각개 격파 결투', '🔥', 'melee', '가장 위협적인 적 한 명을 골라 콤보로 점사한다', 'duelist',
    3, 1, 'threat', 'default', 'opener', false,
    []),
  // 원거리/마법
  tp('kite_sniper', '최대 사거리 카이팅', '🏹', 'ranged', '다가오는 적을 피해 최대 사거리에서 안전하게 사격한다', 'kiteSafe',
    2, 2, 'nearest', 'far', 'adaptive', false,
    [{ cond: 'selfLow40', action: 'kiteRetreat' }]),
  tp('aoe_bombard', '밀집 폭격 포화', '☄', 'ranged', '적이 모인 지점을 먼저 겨냥해 광역 마법을 퍼붓는다', 'aoeBombard',
    2, 3, 'nearest', 'far', 'adaptive', false,
    [{ cond: 'enemyCluster2', action: 'castAoe' }]),
  tp('priority_snipe', '후열 저격수', '🎯', 'ranged', '적 힐러·원딜을 먼저 저격한다', 'snipeBack',
    2, 2, 'support', 'far', 'finisher', false,
    []),
  tp('control_weaver', '군중제어 방해', '❄', 'ranged', '기절·빙결·감속 같은 군중제어 스킬을 최우선으로 쓴다', 'ccControl',
    2, 3, 'threat', 'far', 'opener', false,
    [{ cond: 'enemyCluster2', action: 'castCc' }]),
  // 지원/소환
  tp('triage_healer', '위급 집중 케어', '💚', 'support', '풀피 치유 낭비를 막고 HP 60% 이하 아군을 최우선으로 회복한다', 'triageHeal',
    1, 4, 'nearest', 'far', 'adaptive', false,
    [{ cond: 'allyLow50', action: 'castHeal' }]),
  tp('war_support', '전투 버프·소환 지원', '✨', 'support', '버프와 소환을 끊기지 않게 유지한다', 'warSupport',
    2, 3, 'nearest', 'default', 'adaptive', false,
    [{ cond: 'always', action: 'castBuff' }]),
  tp('curse_disruptor', '약화·저주 교란', '🌀', 'support', '위협적인 적을 약화·군중제어로 방해한다', 'disruptor',
    2, 3, 'threat', 'default', 'opener', false,
    [{ cond: 'enemyCluster2', action: 'castCc' }]),
];
export const TACTIC_PRESET_BY_ID = Object.fromEntries(TACTIC_PRESETS.map((p) => [p.id, p]));
export const TACTIC_BEHAVIORS = TACTIC_PRESETS.map((p) => p.behavior);

// 14개 중립 직업별 추천 대표 전술(첫 번째가 기본 대표 전술)
export const CLASS_PRESET_IDS = {
  guardian: ['iron_taunt', 'backline_bodyguard', 'vanguard_breaker', 'counter_fortress'],
  crusher: ['vanguard_breaker', 'iron_taunt', 'counter_fortress', 'whirlwind_dive'],
  berserker: ['whirlwind_dive', 'finisher_hunter', 'skirmish_duelist', 'vanguard_breaker'],
  assassin: ['backline_assassin', 'finisher_hunter', 'skirmish_duelist'],
  lancer: ['skirmish_duelist', 'vanguard_breaker', 'backline_assassin', 'finisher_hunter'],
  spellblade: ['skirmish_duelist', 'whirlwind_dive', 'backline_assassin', 'finisher_hunter'],
  butcher: ['finisher_hunter', 'whirlwind_dive', 'skirmish_duelist'],
  archer: ['kite_sniper', 'priority_snipe', 'aoe_bombard'],
  pyromancer: ['aoe_bombard', 'kite_sniper', 'priority_snipe'],
  cryomancer: ['control_weaver', 'aoe_bombard', 'kite_sniper', 'war_support'],
  stormcaller: ['aoe_bombard', 'priority_snipe', 'kite_sniper', 'control_weaver'],
  cleric: ['triage_healer', 'war_support', 'curse_disruptor'],
  shaman: ['curse_disruptor', 'triage_healer', 'war_support'],
  summoner: ['war_support', 'curse_disruptor', 'triage_healer'],
};

// ─────────────────────────────────────────────────────────────
// 투기장 지형 4종 (Y-464 · ARENA-F5)
// 좌표계 ARENA_W=360 × ARENA_H=440. 시작 진형(홈 y 272/322/372, 원정 68/118/168)을 가리지 않도록
// 장애물은 중앙 구간(y 175~265)에만 둔다. kind: pillar/wall = 이동+직진 투사체 차단, lava = 이동만 차단.
// ─────────────────────────────────────────────────────────────
// 540×780 전장(Y-465 ARENA-F6): 장애물은 중앙 대치 구간 y 310~470에만 둔다(시작 진형 y<=220 / y>=560 미침범).
export const ARENA_MAPS = [
  { id: 'open', name: '표준 개활지', hint: '장애물 없음 — 측면 우회·기동전 유리', favoredTag: '기동·측면', obstacles: [] },
  {
    id: 'pillars', name: '쌍둥이 석주', hint: '기둥 2개가 직선 투사체 차단 — 원거리 견제·근접 우회 유리', favoredTag: '엄폐·우회',
    obstacles: [
      { shape: 'circle', x: 165, y: 390, r: 34, kind: 'pillar' },
      { shape: 'circle', x: 375, y: 390, r: 34, kind: 'pillar' },
    ],
  },
  {
    id: 'bridge', name: '좁은 용암 다리', hint: '중앙 좁은 통로 격돌 — 도발 탱커·광역 휠윈드 유리', favoredTag: '도발·광역',
    obstacles: [
      { shape: 'rect', x: 0, y: 325, w: 138, h: 130, kind: 'lava' },
      { shape: 'rect', x: 402, y: 325, w: 138, h: 130, kind: 'lava' },
    ],
  },
  {
    id: 'split', name: '쌍갈래 분단 회랑', hint: '중앙 장벽으로 좌·우 분할전 — 암살 돌파·각개격파 유리', favoredTag: '분할·암살',
    obstacles: [
      { shape: 'rect', x: 195, y: 345, w: 150, h: 90, kind: 'wall' },
    ],
  },
];
export const ARENA_MAP_BY_ID = Object.fromEntries(ARENA_MAPS.map((m) => [m.id, m]));
