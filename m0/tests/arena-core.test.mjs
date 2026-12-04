import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { test } from 'node:test';
import { apply, ARENA_W, ARENA_H, createGame, deserialize, exportStateView, FIXED_DT, serialize, step } from '../arena/index.mjs';
import { createBattle, stepBattle, setSpeed, battleView } from '../arena/battle.mjs';
import {
  ORDERS, ORDER_MAX_USES, ORDER_HEAT_MAX,
  TACTIC_PRESETS, TACTIC_PRESET_BY_ID, CLASS_PRESET_IDS, CLASSES, MACRO_CONDS, MACRO_ACTIONS, ARENA_MAPS, ARENA_MAP_BY_ID,
} from '../arena/data.mjs';

const seed = 7;
const orderIds = ['charge', 'protect', 'belRoar'];
const stats = ['hp', 'pwr', 'def', 'spd'];

function game(options = {}) {
  let state = createGame({ seed, ...options });
  return {
    get state() { return state; },
    get view() { return exportStateView(state); },
    command(type, args = {}) {
      const result = apply(state, { type, ...args });
      assert.equal(result.ok, true, `${type}: ${result.reason ?? '거절됨'}`);
      state = result.state;
      return result.events;
    },
    reject(cmd) {
      const before = serialize(state);
      const result = apply(state, cmd);
      assert.equal(result.ok, false, JSON.stringify(cmd));
      assert.equal(serialize(result.state), before, '거절된 명령이 상태를 바꿈');
      assert.equal(serialize(state), before, '거절된 명령이 입력 상태를 바꿈');
    },
    tick(dt = FIXED_DT) {
      const result = step(state, dt);
      state = result.state;
      return result.events;
    },
  };
}

function league(gameInstance) {
  gameInstance.command('startMatch', { mode: 'league', autoFill: true });
  return completeBattle(gameInstance);
}

function completeBattle(gameInstance, ticksPerFrame = 3) {
  const events = [];
  let battle = gameInstance.view.battle;
  const dt = FIXED_DT * ticksPerFrame;
  const maxFrames = Math.ceil((battle.maxTime + 15) / dt) + 2;
  for (let frame = 0; frame < maxFrames && !battle.done; frame++) {
    events.push(...gameInstance.tick(dt));
    battle = gameInstance.view.battle;
  }
  assert.equal(battle.done, true, `${battle.mode} 전투 미완료`);
  return { battle, events };
}

// 우리 팀(또는 상대) 관중 열기가 100%가 될 때까지 한 틱씩 진행한다
function tickUntilHeat(gameInstance, side = 'home', maxTicks = 30 * 70) {
  const events = [];
  for (let i = 0; i < maxTicks; i++) {
    const b = gameInstance.state.battle;
    if (!b || b.done) {
      return { ok: false, events };
    }
    if ((side === 'home' ? b.homeHeat : b.awayHeat) >= ORDER_HEAT_MAX) {
      return { ok: true, events };
    }
    events.push(...gameInstance.tick());
  }
  return { ok: false, events };
}

function finish(gameInstance) {
  gameInstance.command('finishMatch', { autoAdvance: false });
}

function nextWeek(gameInstance) {
  gameInstance.command('advanceWeek');
}

function sha(gameInstance) {
  return createHash('sha256').update(serialize(gameInstance.state)).digest('hex');
}

function player(view) {
  return view.roster.find(({ isBel }) => isBel);
}

function member(view, id) {
  const unit = view.roster.find((candidate) => candidate.id === id);
  assert.ok(unit, `선수 ${id} 누락`);
  return unit;
}

function signing(view) {
  const candidate = view.market.candidates.find(({ price }) => price <= view.club.gold);
  assert.ok(candidate, '영입 가능한 매물 누락');
  return candidate;
}

function debutChoice(gameInstance) {
  league(gameInstance);
  finish(gameInstance);
  const choice = gameInstance.view.pendingGrowth.find(({ kind }) => kind === 'statRoll');
  assert.ok(choice, '데뷔전 능력치 선택 누락');
  return choice;
}

function slots(units) {
  return units.map(({ id }, index) => ({ unitId: id, row: 0, col: index, opening: 'default' }));
}

function academyWin() {
  for (let trialSeed = 1; trialSeed <= 16; trialSeed++) {
    const simulation = game({ seed: trialSeed });
    const before = structuredClone(simulation.view);
    simulation.command('startMatch', { mode: 'academy' });
    const { battle } = completeBattle(simulation);
    if (battle.winner === 'home') {
      finish(simulation);
      return { simulation, before, battle };
    }
  }
  assert.fail('고정 시드 1~16에서 아카데미 승리가 나오지 않음');
}

test('초기 구단은 1500G·명성 100·4부·시즌 1 W1·벨 포함 6명으로 시작한다', () => {
  const { view } = game();
  assert.equal(view.seed, seed);
  assert.equal(view.club.gold, 1500);
  assert.equal(view.club.renown, 100);
  assert.equal(view.club.division, 4);
  assert.equal(view.club.season, 1);
  assert.equal(view.club.week, 1);
  assert.equal(view.roster.length, 6);
  assert.equal(view.roster.filter(({ isBel }) => isBel).length, 1);
  assert.equal(view.lineups.league5.length, 5);
  assert.equal(view.club.featureUp.weeklyWages, false);
  assert.equal(view.club.featureUp.autoOrder, false);
  assert.equal(view.club.seasonModifier, null);
});

test('동일 시드와 명령·전투 기록의 직렬화 SHA-256이 같다', () => {
  function replay() {
    const simulation = game();
    simulation.command('dismissIntro');
    simulation.command('startMatch', { mode: 'league' });
    assert.ok(tickUntilHeat(simulation).ok, '열기 100% 미도달');
    simulation.command('issueOrder', { orderId: 'charge' });
    completeBattle(simulation);
    finish(simulation);
    simulation.command('autoResolveGrowth');
    nextWeek(simulation);
    return sha(simulation);
  }
  assert.equal(replay(), replay());
});

test('×1과 ×3의 고정 틱 분할은 같은 전투 이벤트와 직렬화 결과를 만든다', () => {
  function replay(speed) {
    const simulation = game();
    simulation.command('startMatch', { mode: 'league' });
    simulation.command('setBattleSpeed', { speed });
    const { events } = completeBattle(simulation, speed);
    simulation.command('setBattleSpeed', { speed: 1 });
    finish(simulation);
    return { events, hash: sha(simulation) };
  }
  assert.deepEqual(replay(3), replay(1));
});

test('5v5 데뷔전은 50초 이내 완주하고 타격·스킬·종료 이벤트와 MVP를 남긴다', () => {
  const simulation = game();
  const { battle, events } = league(simulation);
  assert.equal(battle.mode, 'league');
  assert.equal(battle.maxTime, 50);
  assert.ok(battle.time > 0 && battle.time <= 50 + FIXED_DT);
  assert.ok(battle.mvpUnitId);
  assert.ok(battle.highlightText.trim());
  for (const type of ['hit', 'skillWindup', 'skillBurst']) {
    assert.ok(events.some((event) => event.type === type), `${type} 누락`);
  }
  const resultEvents = events.filter(({ type }) => type === 'battleEnd');
  assert.equal(resultEvents.length, 1);
  assert.equal(resultEvents[0].winner, battle.winner);
  assert.ok(resultEvents[0].mvpName.trim());
  assert.equal(resultEvents[0].highlightText, battle.highlightText);
});

test('W1 데뷔전은 능력치 4택1을 지급하고 자동 주차 진행을 끌 수 있다', () => {
  const simulation = game();
  const choice = debutChoice(simulation);
  assert.equal(simulation.view.club.week, 1);
  assert.equal(simulation.view.schedule.leagueDone, true);
  assert.deepEqual(choice.cards.map(({ stat }) => stat).sort(), [...stats].sort());
});

test('작전 수치는 경기당 1회·쿨타임 없음·열기 100%로 정해져 있다 (Y-463)', () => {
  assert.equal(ORDER_MAX_USES, 1);
  assert.equal(ORDER_HEAT_MAX, 100);
  assert.equal(ORDERS.charge.dur, 3);
  assert.equal(ORDERS.protect.dur, 3);
  assert.equal(ORDERS.belRoar.dur, 1.5);
  const simulation = game();
  simulation.command('startMatch', { mode: 'league' });
  const view = simulation.view.battle;
  assert.equal(view.maxOrders, 1);
  assert.equal(view.heatMax, 100);
  assert.equal(view.homeHeat, 0);
  assert.equal(view.awayHeat, 0);
  assert.equal(view.awayOrdersUsed, 0);
  assert.equal(view.autoOrder, false);
  assert.equal(view.activeAwayOrderBuff, null);
  assert.equal(view.awayOrderTelegraph, null);
});

for (const orderId of orderIds) {
  test(`${orderId}: 열기 0%는 거절, 열기 100%에서 일시정지 예약 → 재개 시 1회 발동, 2회차 거절 (Y-463)`, () => {
    const simulation = game();
    simulation.command('startMatch', { mode: 'league' });
    simulation.reject({ type: 'issueOrder', orderId });
    const res = apply(simulation.state, { type: 'issueOrder', orderId });
    assert.match(res.reason, /열기 100% 도달 시 개방 \(0%\)/);
    assert.ok(tickUntilHeat(simulation).ok, '교전으로 열기 100% 미도달');
    simulation.command('setBattlePause', { paused: true });
    const time = simulation.view.battle.time;
    simulation.command('issueOrder', { orderId });
    assert.equal(simulation.view.battle.queuedOrder, orderId);
    assert.equal(simulation.view.battle.ordersUsed, 0);
    assert.deepEqual(simulation.tick(3 * FIXED_DT), []);
    assert.equal(simulation.view.battle.time, time);
    const events = [...simulation.command('setBattlePause', { paused: false }), ...simulation.tick()];
    const battle = simulation.view.battle;
    assert.equal(battle.queuedOrder, null);
    assert.equal(battle.ordersUsed, 1);
    assert.equal(battle.activeOrderBuff.id, orderId);
    assert.equal(battle.homeHeat, 0, '발동 후 열기 초기화');
    const fired = events.filter((event) => event.type === 'order' && event.orderId === orderId);
    assert.equal(fired.length, 1);
    assert.equal(fired[0].side, 'home');
    // 사용 완료 후엔 열기가 더 오르지 않고 2회차는 거절
    for (let i = 0; i < 60 && !simulation.state.battle.done; i++) simulation.tick();
    assert.equal(simulation.state.battle.homeHeat, 0);
    if (!simulation.state.battle.done) {
      const again = apply(simulation.state, { type: 'issueOrder', orderId: 'charge' });
      assert.equal(again.ok, false);
      assert.equal(again.reason, '작전 횟수를 모두 썼다');
    }
  });
}

test('작전 효과: 돌격 +22%/치명 +12%/받는 피해 +30%, 사수 보호막 12%+공속 -20%, 호령 쿨 15%·자원 12%+이속 -15% (Y-463)', () => {
  for (const orderId of orderIds) {
    const simulation = game();
    simulation.command('startMatch', { mode: 'league' });
    assert.ok(tickUntilHeat(simulation).ok);
    const before = structuredClone(simulation.state.battle.units.filter((u) => u.alive && u.side === 'home'));
    simulation.command('issueOrder', { orderId });
    const after = simulation.state.battle.units;
    for (const prev of before) {
      const u = after.find((x) => x.uid === prev.uid);
      if (orderId === 'charge') {
        const bf = u.buffs.find((x) => x.kind === 'charge');
        assert.deepEqual([bf.value, bf.crit, bf.taken, bf.dur], [0.22, 0.12, 0.3, 3]);
      } else if (orderId === 'protect') {
        assert.equal(u.shield - prev.shield, Math.round(u.maxHp * 0.12));
        const bf = u.buffs.find((x) => x.kind === 'protectSlow');
        assert.deepEqual([bf.value, bf.dur], [0.2, 3]);
      } else {
        const bf = u.buffs.find((x) => x.kind === 'roarSlow');
        assert.deepEqual([bf.value, bf.dur], [0.15, 1.5]);
        prev.skills.forEach((sk, i) => assert.ok(Math.abs(u.skills[i].cdLeft - sk.cdLeft * 0.85) < 1e-9));
      }
    }
  }
});

test('상대 AI 감독은 열기 100%에서 1.0초 예고 후 자동 발동한다 (Y-463)', () => {
  let checked = false;
  for (let trialSeed = 1; trialSeed <= 12 && !checked; trialSeed++) {
    const simulation = game({ seed: trialSeed });
    simulation.command('startMatch', { mode: 'league' });
    const pre = tickUntilHeat(simulation, 'away');
    if (!pre.ok) continue;
    // 자연 열기로 같은 틱에 예고가 이미 시작되었거나, 다음 틱에 시작된다
    let tel = pre.events.find((event) => event.type === 'orderTelegraph');
    if (!tel) {
      const events = simulation.tick();
      tel = events.find((event) => event.type === 'orderTelegraph');
    }
    const b = simulation.state.battle;
    if (b.done || !b.awayOrderTelegraph) continue;
    assert.ok(tel, 'orderTelegraph 이벤트 누락');
    assert.equal(tel.side, 'away');
    assert.equal(tel.duration, 1.0);
    assert.ok(orderIds.includes(tel.orderId));
    assert.equal(tel.name, tel.orderId === 'belRoar' ? '적의 호령' : ORDERS[tel.orderId].name);
    const view = simulation.view.battle;
    assert.deepEqual(view.awayOrderTelegraph, { id: tel.orderId, name: tel.name, remaining: 1 });
    assert.equal(view.awayOrdersUsed, 0);
    const startTime = b.time;
    let fired = null;
    for (let i = 0; i < 40 && !fired && !simulation.state.battle.done; i++) {
      const ev = simulation.tick();
      fired = ev.find((event) => event.type === 'order' && event.side === 'away') || null;
      if (!fired) {
        assert.equal(simulation.state.battle.awayOrdersUsed, 0, '예고 중 조기 발동');
      }
    }
    if (!fired) continue;
    const elapsed = simulation.state.battle.time - startTime;
    assert.ok(Math.abs(elapsed - 1.0) < FIXED_DT + 1e-6, `예고~발동 ${elapsed}s`);
    const after = simulation.view.battle;
    assert.equal(after.awayOrderTelegraph, null);
    assert.equal(after.awayOrdersUsed, 1);
    assert.equal(after.activeAwayOrderBuff.id, tel.orderId);
    assert.equal(after.awayHeat, 0);
    assert.equal(fired.orderId, tel.orderId);
    checked = true;
  }
  assert.ok(checked, '고정 시드 1~12에서 상대 작전 예고·발동을 확인하지 못함');
});

test('setFeatureUp autoOrder: 진행 중 전투 동기화 + 열기 100% 즉시 자동 발동 + 직렬화 보존 (Y-463)', () => {
  const simulation = game();
  assert.equal(simulation.view.club.featureUp.autoOrder, false);
  simulation.command('startMatch', { mode: 'league' });
  assert.equal(simulation.state.battle.autoOrder, false);
  simulation.command('setFeatureUp', { key: 'autoOrder', value: true });
  assert.equal(simulation.view.club.featureUp.autoOrder, true);
  assert.equal(simulation.view.battle.autoOrder, true);
  // 직렬화 라운드트립 보존
  const restored = deserialize(serialize(simulation.state));
  assert.equal(restored.club.featureUp.autoOrder, true);
  assert.equal(restored.battle.autoOrder, true);
  let fired = null;
  for (let i = 0; i < 30 * 70 && !fired && !simulation.state.battle.done; i++) {
    const heatBefore = simulation.state.battle.homeHeat;
    const ev = simulation.tick();
    fired = ev.find((event) => event.type === 'order' && event.side === 'home') || null;
    if (fired) {
      assert.ok(heatBefore < ORDER_HEAT_MAX || simulation.state.battle.ordersUsed === 1);
    }
  }
  assert.ok(fired, '자동 작전 미발동');
  assert.ok(orderIds.includes(fired.orderId));
  assert.equal(simulation.state.battle.ordersUsed, 1);
  assert.equal(simulation.state.battle.homeHeat, 0);
  // 다음 경기도 autoOrder 전달
  completeBattle(simulation);
  finish(simulation);
  simulation.command('startMatch', { mode: 'mirror' });
  assert.equal(simulation.state.battle.autoOrder, true);
  simulation.command('setFeatureUp', { key: 'autoOrder', value: false });
  assert.equal(simulation.state.battle.autoOrder, false);
  // 구 세이브(autoOrder 키 없음)는 false, 비객체 featureUp은 거부
  const old = JSON.parse(serialize(game().state));
  delete old.club.featureUp.autoOrder;
  assert.equal(deserialize(JSON.stringify(old)).club.featureUp.autoOrder, false);
  const broken = JSON.parse(serialize(game().state));
  broken.club.featureUp = 'yes';
  assert.throws(() => deserialize(JSON.stringify(broken)));
});

function meleeSpec(name, classId = 'berserker') {
  return {
    unitId: null,
    name,
    raceId: 'human',
    classId,
    level: 1,
    stats: { hp: 225, pwr: 21, def: 16, spd: 30, mp: 30, sp: 100, mpRegen: 2, spRegen: 7 },
    form: 80,
    personalityId: 'stubborn',
    skills: [],
    relics: [],
  };
}

function directBattle(home, away, seedValue = 11) {
  return createBattle({ mode: 'mock', title: 'AI', opponentName: 'AI', home, away, seed: seedValue });
}

function runDirect(b, speed, seconds) {
  setSpeed(b, speed);
  const events = [];
  const frames = Math.round(seconds / (FIXED_DT * speed));
  for (let i = 0; i < frames && !b.done; i++) {
    stepBattle(b, FIXED_DT, events);
  }
  return events;
}

test('AI: advance 오프닝은 근접 조우 시 2.5초 전에 조기 해제되어 교전한다 (Y-462)', () => {
  const b = directBattle(
    [{ spec: meleeSpec('전열'), row: 0, col: 2, opening: 'advance' }],
    [{ spec: meleeSpec('상대'), row: 0, col: 2, opening: 'advance' }],
  );
  const events = [];
  let brokenAt = null;
  let firstHit = null;
  while (b.time < 2.5 && !b.done) {
    stepBattle(b, FIXED_DT, events);
    if (brokenAt === null && b.units.every((u) => u.openingBroken)) brokenAt = b.time;
    if (firstHit === null && events.some((e) => e.type === 'hit')) firstHit = b.time;
  }
  assert.ok(brokenAt !== null && brokenAt < 2.5, `오프닝 조기 해제 실패(${brokenAt})`);
  assert.ok(firstHit !== null && firstHit < 2.5, '2.5초 전 평타 교전 없음');
  // 피격만으로도 해제: 기절로 판단(근접 판정)을 막은 retreat 유닛이 맞으면 openingBroken
  const b2 = directBattle(
    [{ spec: meleeSpec('후퇴'), row: 0, col: 2, opening: 'retreat' }],
    [{ spec: meleeSpec('상대'), row: 0, col: 2, opening: 'default' }],
  );
  const [victim, attacker] = b2.units;
  victim.stun = 3;
  attacker.x = victim.x;
  attacker.y = victim.y - (victim.radius + attacker.radius + 4);
  const ev2 = [];
  while (b2.time < 2.5 && !b2.done && !victim.openingBroken) stepBattle(b2, FIXED_DT, ev2);
  assert.ok(ev2.some((e) => e.type === 'hit' && e.targetUid === victim.uid), '피격 없음');
  assert.equal(victim.openingBroken, true, '피격 시 오프닝 조기 해제 실패');
  assert.ok(b2.time < 2.5);
});

test('AI: 근접 밀집 5v5에서 교착 없이 모든 근접 유닛이 이동·평타하고, ×1/×3 SHA-256이 같다 (Y-462)', () => {
  function lineup(prefix) {
    return [0, 1, 2, 3, 4].map((col) => ({ spec: meleeSpec(`${prefix}${col}`, col % 2 ? 'crusher' : 'berserker'), row: col % 2, col: 2, opening: 'default' }));
  }
  function run(speed) {
    const b = directBattle(lineup('H'), lineup('A'), 23);
    const start = b.units.map((u) => ({ x: u.x, y: u.y }));
    const events = runDirect(b, speed, 12);
    return { b, start, events };
  }
  const one = run(1);
  const three = run(3);
  one.b.units.forEach((u, i) => {
    if (u.isSummon) return;
    const moved = Math.hypot(u.x - one.start[i].x, u.y - one.start[i].y);
    assert.ok(moved > 10 || !u.alive, `${u.name} 이동 없음`);
    assert.ok(u.dmgDealt > 0, `${u.name} 평타 0 (교착)`);
  });
  for (const u of one.b.units) {
    assert.ok(Number.isFinite(u.x) && Number.isFinite(u.y) && Number.isFinite(u.prevDirX));
  }
  const h = (x) => createHash('sha256').update(JSON.stringify(x)).digest('hex');
  assert.equal(h(one.events), h(three.events));
  // 배속 표시값(speed)만 다르고 나머지 전투 상태는 완전히 같아야 한다
  assert.equal(three.b.speed, 3);
  setSpeed(three.b, 1);
  assert.equal(h(battleView(one.b)), h(battleView(three.b)));
  assert.equal(h(one.b), h(three.b));
});

test('3v3 아카데미는 3인으로 완료하며 폼 소모 없이 육성서 2개와 1군 휴식을 준다', () => {
  const { simulation, before, battle } = academyWin();
  const participants = battle.units.filter(({ side, isSummon }) => side === 'home' && !isSummon);
  assert.equal(participants.length, 3);
  assert.equal(simulation.view.club.week, before.club.week);
  assert.equal(simulation.view.schedule.academyDone, true);
  assert.equal(simulation.view.club.tomes, before.club.tomes + 2);
  for (const { unitId } of participants) {
    const previous = member(before, unitId);
    const current = member(simulation.view, unitId);
    assert.equal(previous.injuryWeeks, 0);
    assert.ok(current.form >= previous.form, '아카데미 출전으로 폼이 감소함');
    assert.equal(current.academyRestWeeks, 1);
  }
  simulation.reject({ type: 'startMatch', mode: 'academy' });
  simulation.command('startMatch', { mode: 'league', autoFill: true });
  const starters = new Set(simulation.view.battle.units.filter(({ side }) => side === 'home').map(({ unitId }) => unitId));
  for (const { unitId } of participants) assert.equal(starters.has(unitId), false);
});

test('W4에는 8v8 일정이 없고 W8에는 자동 보충으로 8v8이 열린다', () => {
  const simulation = game();
  for (let week = 1; week <= 8; week++) {
    assert.equal(simulation.view.club.week, week);
    assert.equal(simulation.view.schedule.league8Due, week === 8);
    if (week === 4) simulation.reject({ type: 'startMatch', mode: 'league8', autoFill: true });
    if (week < 8) {
      league(simulation);
      finish(simulation);
      nextWeek(simulation);
    }
  }
  simulation.command('startMatch', { mode: 'league8', autoFill: true });
  const { battle } = completeBattle(simulation);
  for (const side of ['home', 'away']) {
    assert.equal(battle.units.filter((unit) => unit.side === side && !unit.isSummon).length, 8);
  }
  finish(simulation);
  assert.equal(simulation.view.schedule.league8Done, true);
  assert.equal(simulation.view.club.week, 8);
});

test('mirror 모의전은 양 팀 편성을 복제하고 리그 전적과 골드를 건드리지 않는다', () => {
  const simulation = game();
  const { club, standings } = structuredClone(simulation.view);
  simulation.command('startMatch', { mode: 'mirror' });
  const { units } = simulation.view.battle;
  const classes = (side) => units.filter((unit) => unit.side === side).map(({ classId }) => classId).sort();
  assert.ok(classes('home').length > 0);
  assert.deepEqual(classes('home'), classes('away'));
  completeBattle(simulation);
  finish(simulation);
  assert.deepEqual(simulation.view.standings, standings);
  assert.equal(simulation.view.club.gold, club.gold);
  assert.equal(simulation.view.schedule.leagueDone, false);
});

test('250G 스카우트는 잠재력 4종과 부상 위험도를 공개한다', () => {
  const simulation = game();
  const { club, market } = structuredClone(simulation.view);
  const candidate = market.candidates.find(({ scouted }) => !scouted);
  assert.ok(candidate);
  assert.equal(candidate.potentials, null);
  assert.equal(candidate.scoutCost, 250);
  simulation.command('scoutCandidate', { candidateId: candidate.id });
  const scouted = simulation.view.market.candidates.find(({ id }) => id === candidate.id);
  assert.equal(simulation.view.club.gold, club.gold - 250);
  assert.equal(scouted.scouted, true);
  assert.deepEqual(Object.keys(scouted.potentials).sort(), [...stats].sort());
  for (const grade of Object.values(scouted.potentials)) assert.ok(['D', 'C', 'B', 'A', 'S'].includes(grade));
  assert.ok(['low', 'mid', 'high'].includes(scouted.injuryRisk));
});

test('영입으로 선수가 추가되고 판매로 로스터에서 빠지며 골드를 돌려받는다', () => {
  const simulation = game();
  const { club, roster } = structuredClone(simulation.view);
  const candidate = signing(simulation.view);
  const originalIds = new Set(roster.map(({ id }) => id));
  simulation.command('buyCandidate', { candidateId: candidate.id });
  assert.equal(simulation.view.club.gold, club.gold - candidate.price);
  assert.equal(simulation.view.roster.length, roster.length + 1);
  const recruit = simulation.view.roster.find(({ id }) => !originalIds.has(id));
  assert.equal(recruit.classId, candidate.classId);
  simulation.command('sellUnit', { unitId: recruit.id });
  assert.equal(simulation.view.roster.some(({ id }) => id === recruit.id), false);
  assert.ok(simulation.view.club.gold > club.gold - candidate.price);
});

test('구단주 벨을 판매할 수 없다', () => {
  const simulation = game();
  simulation.reject({ type: 'sellUnit', unitId: player(simulation.view).id });
});

test('맞교환은 지정한 동료를 시장 선수로 교체하고 차액을 반영한다', () => {
  const simulation = game();
  const { club, roster, market } = structuredClone(simulation.view);
  const candidate = market.candidates.find(({ sellerClubName, price }) => sellerClubName && price <= club.gold);
  const outgoing = roster.find(({ isBel }) => !isBel);
  assert.ok(candidate, '교환 가능한 타 구단 매물 누락');
  const goldDelta = candidate.price - outgoing.marketValue;
  simulation.command('tradeUnit', { giveUnitId: outgoing.id, takeCandidateId: candidate.id, goldDelta });
  assert.equal(simulation.view.roster.length, roster.length);
  assert.equal(simulation.view.roster.some(({ id }) => id === outgoing.id), false);
  const newMember = simulation.view.roster.find(({ id }) => roster.every((unit) => unit.id !== id));
  assert.equal(newMember.name, candidate.name);
  assert.equal(simulation.view.club.gold, club.gold - goldDelta);
});

test('임대 선수에게 기간이 부여되며 종료 후 자동으로 복귀한다', () => {
  const simulation = game();
  const { club, market } = simulation.view;
  const candidate = market.candidates.find(({ sellerClubName, loanFee }) => sellerClubName && loanFee > 0 && loanFee <= club.gold);
  assert.ok(candidate, '임대 가능한 타 구단 매물 누락');
  simulation.command('loanCandidate', { candidateId: candidate.id, weeks: 2 });
  const loanee = simulation.view.roster.find(({ loanedWeeks }) => loanedWeeks > 0);
  assert.ok(loanee);
  assert.equal(loanee.loanedWeeks, 2);
  assert.ok(simulation.view.club.gold < club.gold);
  for (let remaining = 1; remaining >= 0; remaining--) {
    league(simulation);
    finish(simulation);
    nextWeek(simulation);
    const current = simulation.view.roster.find(({ id }) => id === loanee.id);
    if (remaining > 0) assert.equal(current.loanedWeeks, remaining);
    else assert.equal(current, undefined);
  }
});

test('벨은 중립 직업을 무료로 바꾸며 훈련 대기 시간이 없다', () => {
  const simulation = game();
  const { club, roster } = structuredClone(simulation.view);
  const bel = player(simulation.view);
  const targetClassId = roster.find(({ classId }) => classId !== bel.classId).classId;
  simulation.command('reclassUnit', { unitId: bel.id, targetClassId });
  assert.equal(simulation.view.club.gold, club.gold);
  assert.equal(player(simulation.view).classId, targetClassId);
  assert.equal(player(simulation.view).reclassWeeks, 0);
});

test('동료 전직은 800G·훈련 1주를 쓰고 선택한 핵심 스킬을 계승한다', () => {
  const simulation = game();
  const { club, roster } = structuredClone(simulation.view);
  const unit = roster.find(({ isBel, skills }) => !isBel && skills.length);
  assert.ok(unit);
  const targetClassId = roster.find(({ classId }) => classId !== unit.classId).classId;
  const { skillId: inheritSkillId } = unit.skills[0];
  simulation.command('reclassUnit', { unitId: unit.id, targetClassId, inheritSkillId });
  assert.equal(simulation.view.club.gold, club.gold - 800);
  const changed = member(simulation.view, unit.id);
  assert.equal(changed.classId, targetClassId);
  assert.equal(changed.reclassWeeks, 1);
  assert.equal(changed.inheritedSkillId, inheritSkillId);
  assert.ok(changed.skills.some(({ skillId }) => skillId === inheritSkillId));
});

test('chooseStatRoll은 선택 스탯을 올리고 사용한 성장 항목을 제거한다', () => {
  const simulation = game();
  const choice = debutChoice(simulation);
  const { stat, delta } = choice.cards[0];
  const previous = member(simulation.view, choice.unitId).stats[stat];
  simulation.command('chooseStatRoll', { choiceId: choice.id, stat });
  assert.equal(member(simulation.view, choice.unitId).stats[stat], previous + delta);
  assert.equal(simulation.view.pendingGrowth.some(({ id }) => id === choice.id), false);
});

test('성장 리롤은 항목마다 한 번만 적용된다', () => {
  const simulation = game();
  const choice = debutChoice(simulation);
  simulation.command('rerollChoice', { choiceId: choice.id });
  const updated = simulation.view.pendingGrowth.find(({ id }) => id === choice.id);
  assert.equal(updated.rerolled, true);
  assert.equal(updated.cards.length, 4);
  simulation.reject({ type: 'rerollChoice', choiceId: choice.id });
});

test('chooseSkillCard는 고른 스킬을 배우고 3택1 성장 항목을 닫는다', () => {
  const simulation = game();
  let choice;
  for (let week = 1; week <= 8 && !choice; week++) {
    league(simulation);
    finish(simulation);
    choice = simulation.view.pendingGrowth.find(({ kind }) => kind === 'skillCard');
    if (!choice) nextWeek(simulation);
  }
  assert.ok(choice, '레벨업 스킬 선택 누락');
  assert.equal(choice.cards.length, 3);
  const { skillId } = choice.cards[0];
  simulation.command('chooseSkillCard', { choiceId: choice.id, skillId });
  assert.ok(member(simulation.view, choice.unitId).skills.some((skill) => skill.skillId === skillId));
  assert.equal(simulation.view.pendingGrowth.some(({ id }) => id === choice.id), false);
});

test('autoResolveGrowth는 지정 선수와 전체 성장 대기함을 처리한다', () => {
  const simulation = game();
  const choice = debutChoice(simulation);
  simulation.command('autoResolveGrowth', { unitId: choice.unitId });
  assert.equal(simulation.view.pendingGrowth.some(({ unitId }) => unitId === choice.unitId), false);
  simulation.command('autoResolveGrowth');
  assert.equal(simulation.view.pendingGrowth.length, 0);
});

test('useTome은 육성서 하나를 소모하고 대상의 XP 또는 레벨을 올린다', () => {
  const { simulation } = academyWin();
  const { club, roster } = structuredClone(simulation.view);
  const unit = roster.reduce((lowest, current) => current.level < lowest.level ? current : lowest);
  simulation.command('useTome', { unitId: unit.id });
  const grown = member(simulation.view, unit.id);
  assert.equal(simulation.view.club.tomes, club.tomes - 1);
  assert.ok(grown.level > unit.level || grown.xp > unit.xp);
});

function draftScore(candidate) {
  const { hp = 0, pwr = 0, def = 0, spd = 0 } = candidate.stats ?? {};
  return 10 * (candidate.level ?? 0) + hp / 10 + pwr + def + spd;
}

function pickDraft(simulation) {
  simulation.command('enterDraft', { size: 3 });
  assert.equal(simulation.view.draft.phase, 'picking');
  for (let pick = 0; pick < 3; pick++) {
    const { pool, playerPicks, aiPicks } = simulation.view.draft;
    const used = new Set([...playerPicks, ...aiPicks].map(({ id }) => id));
    const candidate = pool.filter(({ id }) => !used.has(id)).sort((a, b) => draftScore(b) - draftScore(a))[0];
    assert.ok(candidate?.id, '드래프트 선수 ID 누락');
    simulation.command('draftPick', { candidateId: candidate.id });
    assert.equal(simulation.view.draft.playerPicks.length, pick + 1);
    assert.equal(simulation.view.draft.aiPicks.length, pick + 1);
  }
  assert.equal(simulation.view.draft.phase, 'ready');
}

test('드래프트는 플레이어와 AI가 번갈아 뽑고 8팀 결선의 첫 경기를 연다', () => {
  const simulation = game();
  pickDraft(simulation);
  simulation.command('startDraftBattle');
  assert.equal(simulation.view.draft.round, 1);
  assert.equal(simulation.view.battle.mode, 'draft');
  const { battle } = completeBattle(simulation);
  assert.ok(['home', 'away'].includes(battle.winner));
  finish(simulation);
});

test('드래프트 컵 우승자는 뽑은 선수 1명을 영입한다', () => {
  for (let trialSeed = 1; trialSeed <= 32; trialSeed++) {
    const simulation = game({ seed: trialSeed });
    pickDraft(simulation);
    const { roster } = structuredClone(simulation.view);
    for (let round = 1; round <= 3; round++) {
      simulation.command('startDraftBattle');
      assert.equal(simulation.view.draft.round, round);
      simulation.command('setFeatureUp', { key: 'autoOrder', value: true });
      const { battle } = completeBattle(simulation);
      finish(simulation);
      if (battle.winner !== 'home') break;
    }
    const draft = simulation.view.draft;
    if (draft?.phase !== 'claim') continue;
    assert.equal(draft.won, true);
    const pick = draft.playerPicks[0];
    simulation.command('claimDraftWinner', { unitId: pick.id });
    assert.equal(simulation.view.roster.length, roster.length + 1);
    const added = simulation.view.roster.find(({ id }) => roster.every((unit) => unit.id !== id));
    assert.equal(added.name, pick.name);
    simulation.reject({ type: 'claimDraftWinner', unitId: pick.id });
    return;
  }
  assert.fail('고정 시드 1~32에서 드래프트 컵 우승이 나오지 않음');
});

test('시설 업그레이드는 2k·10k·20k를 지불하고 Lv.4에서 멈춘다', () => {
  const simulation = game();
  // 달력과 무관하게 시설 단계를 검증하도록 이 테스트의 잔액만 초기화한다.
  simulation.state.club.gold = 67000;
  for (const [index, cost] of [2000, 10000, 20000].entries()) {
    const gold = simulation.view.club.gold;
    simulation.command('upgradeFacility', { facilityId: 'training' });
    assert.equal(simulation.view.club.facilities.training, index + 2);
    assert.equal(simulation.view.club.gold, gold - cost);
  }
  assert.equal(simulation.view.club.gold, 35000);
  simulation.reject({ type: 'upgradeFacility', facilityId: 'training' });
});

test('스태프는 일회 고용료를 받으며 기본 모드 주급은 0이다', () => {
  const simulation = game();
  const { club, market } = structuredClone(simulation.view);
  const staff = market.staff.find(({ price }) => price <= club.gold);
  assert.ok(staff, '고용 가능한 스태프 누락');
  simulation.command('hireStaff', { staffId: staff.id });
  assert.equal(simulation.view.club.gold, club.gold - staff.price);
  assert.ok(simulation.view.club.staff.some(({ type, name }) => type === staff.type && name === staff.name));
  league(simulation);
  finish(simulation);
  nextWeek(simulation);
  assert.equal(simulation.view.club.lastFinance.wages, 0);
});

test('주급 토글은 같은 경기 주차의 잔액에서 선수 주급을 차감한다', () => {
  const baseline = game();
  const wages = game();
  wages.command('setFeatureUp', { key: 'weeklyWages', value: true });
  assert.equal(wages.view.club.featureUp.weeklyWages, true);
  for (const simulation of [baseline, wages]) {
    league(simulation);
    finish(simulation);
    nextWeek(simulation);
  }
  assert.equal(baseline.view.club.lastFinance.wages, 0);
  const deduction = Math.abs(wages.view.club.lastFinance.wages);
  assert.ok(deduction > 0);
  assert.equal(wages.view.club.gold, baseline.view.club.gold - deduction);
});

test('적자 구단도 리그를 플레이하고 방출 수입으로 회복할 수 있다', () => {
  const simulation = game({ featureUp: { weeklyWages: true } });
  simulation.state.club.gold = -1;
  simulation.reject({ type: 'buyCandidate', candidateId: simulation.view.market.candidates[0].id });
  league(simulation);
  finish(simulation);
  // 적자 장부의 방출 복구 경로를 경기 보상과 독립적으로 검증한다.
  simulation.state.club.gold = -1;
  const outgoing = simulation.view.roster.find(({ isBel, marketValue }) => !isBel && marketValue > 1);
  assert.ok(outgoing);
  simulation.command('sellUnit', { unitId: outgoing.id });
  assert.ok(simulation.view.club.gold >= 0);
  nextWeek(simulation);
  assert.equal(simulation.view.club.week, 2);
});

test('30주 완료 후 승강 결산·폼 회복과 시즌 2 변형 규칙이 적용된다', () => {
  const simulation = game();
  const dueWeeks = [];
  for (let week = 1; week <= 30; week++) {
    assert.equal(simulation.view.club.season, 1);
    assert.equal(simulation.view.club.week, week);
    assert.equal(simulation.view.club.seasonModifier, null);
    if (simulation.view.schedule.league8Due) dueWeeks.push(week);
    league(simulation);
    finish(simulation);
    if (week < 30) nextWeek(simulation);
  }
  assert.deepEqual(dueWeeks, [8, 12, 16, 20, 23, 25]);

  const before = structuredClone(simulation.view);
  const playerRow = before.standings.divisionClubs.find(({ isPlayer }) => isPlayer);
  assert.equal(playerRow.w + playerRow.d + playerRow.l, 30);
  const clubsAhead = before.standings.divisionClubs.filter(({ pts }) => pts > playerRow.pts).length;
  const clubsTied = before.standings.divisionClubs.filter(({ pts }) => pts === playerRow.pts).length;
  const bel = player(before);
  nextWeek(simulation);
  const next = simulation.view;
  assert.equal(next.club.week, 1);
  assert.equal(next.club.season, 2);
  assert.ok(next.schedule.seasonSummary || before.schedule.seasonSummary);
  if (clubsAhead + clubsTied <= 4) assert.equal(next.club.division, 3);
  else if (clubsAhead >= 4) assert.equal(next.club.division, 4);
  else assert.ok([3, 4].includes(next.club.division));
  assert.ok(next.club.seasonModifier?.id);
  assert.ok(player(next).form > bel.form || player(next).form === 100);
  assert.equal(player(next).id, bel.id);

  for (let week = 1; week < 15; week++) {
    assert.equal(simulation.view.club.week, week);
    assert.equal(simulation.view.club.seasonModifier.id, next.club.seasonModifier.id);
    league(simulation);
    finish(simulation);
    nextWeek(simulation);
  }
  assert.equal(simulation.view.club.week, 15);
  assert.ok(simulation.view.club.seasonModifier?.id);
  assert.notEqual(simulation.view.club.seasonModifier.id, next.club.seasonModifier.id);
});

test('serialize/deserialize 라운드트립은 진행 중 전투와 이후 진행을 보존한다', () => {
  const simulation = game();
  simulation.command('startMatch', { mode: 'league' });
  assert.ok(tickUntilHeat(simulation).ok);
  simulation.command('setBattlePause', { paused: true });
  simulation.command('issueOrder', { orderId: 'belRoar' });
  const json = serialize(simulation.state);
  const restored = deserialize(json);
  assert.equal(serialize(restored), json);
  assert.deepEqual(exportStateView(restored), simulation.view);
  const resume = { type: 'setBattlePause', paused: false };
  const left = step(apply(simulation.state, resume).state, FIXED_DT);
  const right = step(apply(restored, resume).state, FIXED_DT);
  assert.deepEqual(left.events, right.events);
  assert.equal(serialize(left.state), serialize(right.state));
});

test('ID가 없거나 명령이 잘못됐거나 잔액이 부족하면 예외 없이 거절한다', () => {
  const simulation = game();
  const listing = signing(simulation.view);
  const bel = player(simulation.view);
  const cases = [
    null,
    {},
    { type: 'unknown' },
    { type: 'startMatch', mode: 'unknown' },
    { type: 'buyCandidate', candidateId: 'missing' },
    { type: 'scoutCandidate', candidateId: 'missing' },
    { type: 'sellUnit', unitId: 'missing' },
    { type: 'reclassUnit', unitId: bel.id, targetClassId: 'missing' },
    { type: 'loanCandidate', candidateId: listing.id, weeks: -1 },
    { type: 'enterDraft', size: -3 },
    { type: 'chooseStatRoll', choiceId: 'missing', stat: 'hp' },
    { type: 'setLineup', mode: 'league5', slots: slots([{ id: 'missing' }]) },
    { type: 'upgradeFacility', facilityId: 'training' },
  ];
  for (const cmd of cases) simulation.reject(cmd);
});

test('Astra 회귀 1: 시즌 결산 닫기는 새 시즌 W1·미진행·결산 해제를 유지한다', () => {
  const simulation = game(7);
  for (let w = 1; w <= 30; w++) {
    league(simulation);
    finish(simulation);
    nextWeek(simulation);
  }
  assert.equal(simulation.view.club.season, 2);
  assert.equal(simulation.view.club.week, 1);
  assert.ok(simulation.view.schedule.seasonSummary);
  assert.ok(simulation.view.schedule.seasonSummary.record);
  simulation.command('dismissSeasonSummary');
  assert.equal(simulation.view.club.season, 2);
  assert.equal(simulation.view.club.week, 1);
  assert.equal(simulation.view.schedule.leagueDone, false);
  assert.equal(simulation.view.schedule.seasonSummary, null);
});

test('Astra 회귀 2: W5 특별대회 신청·임대 선수 맞교환 거절·정규전 후 아카데미 다음 주 휴식', () => {
  const simulation = game(7);
  const cand = simulation.view.market.candidates[0];
  simulation.command('loanCandidate', { candidateId: cand.id, weeks: 2 });
  const loaned = simulation.view.roster.find((u) => u.loanedWeeks > 0);
  const otherCand = simulation.view.market.candidates[0];
  simulation.reject({ type: 'tradeUnit', giveUnitId: loaned.id, takeCandidateId: otherCand.id, goldDelta: 500 });

  league(simulation);
  finish(simulation);
  simulation.command('startMatch', { mode: 'academy', autoFill: true });
  const acadBattle = completeBattle(simulation).battle;
  const acadIds = acadBattle.units.filter((u) => u.side === 'home' && !u.isSummon).map((u) => u.unitId);
  finish(simulation);
  nextWeek(simulation);
  for (const id of acadIds) {
    assert.equal(member(simulation.view, id).academyRestWeeks, 1);
  }

  for (let w = 2; w < 5; w++) {
    league(simulation);
    finish(simulation);
    nextWeek(simulation);
  }
  assert.equal(simulation.view.club.week, 5);
  assert.equal(simulation.view.schedule.specialDue, true);
  assert.ok(simulation.view.schedule.specialOptions.length >= 2);
  simulation.command('enterSpecial', { tournamentId: simulation.view.schedule.specialOptions[0].id });
  assert.equal(simulation.view.schedule.specialEntered, simulation.view.schedule.specialOptions[0].id);
});

test('Astra 회귀 3: 손상된 세이브는 deserialize에서 예외로 거부된다', () => {
  assert.throws(() => deserialize(JSON.stringify({ version: 1 })));
  assert.throws(() => deserialize(JSON.stringify({ version: 1, club: {}, roster: [] })));
  const valid = JSON.parse(serialize(game(7).state));
  delete valid.lineups.academy3;
  assert.throws(() => deserialize(JSON.stringify(valid)));
});

test('Astra 회귀 4: 전투 종료 직후 rewards 미리보기가 8v8·정규전 실제 지급액과 일치한다', () => {
  const simulation = game(7);
  for (let w = 1; w <= 8; w++) {
    if (w < 8) {
      league(simulation);
      finish(simulation);
      nextWeek(simulation);
    }
  }
  simulation.command('startMatch', { mode: 'league8', autoFill: true });
  const battle = completeBattle(simulation).battle;
  const preview = battle.rewards;
  assert.ok(preview && preview.gold > 0);
  const beforeGold = simulation.view.club.gold;
  finish(simulation);
  assert.equal(simulation.view.club.gold - beforeGold, preview.gold);
});

test('Astra 회귀 5: 구 세이브 1회 제한·오프닝 다중 적 반경·손상 저장 거부·곱연산 작전 비용', () => {
  // 1) 구 세이브(maxOrders=2, ordersUsed=1, queuedOrder/awayOrderTelegraph 잔존) 복원 시 1회 제한 고정·대기 정리·재발동 불가
  const g1 = game(7);
  g1.command('startMatch', { mode: 'league' });
  const oldSave = JSON.parse(serialize(g1.state));
  oldSave.battle.maxOrders = 2;
  oldSave.battle.ordersUsed = 1;
  oldSave.battle.awayOrdersUsed = 1;
  oldSave.battle.paused = true;
  oldSave.battle.queuedOrder = 'charge';
  oldSave.battle.awayOrderTelegraph = { id: 'charge', name: '전원 돌격', remaining: 0.02 };
  oldSave.battle.homeHeat = 100;
  oldSave.battle.awayHeat = 100;
  const restored = deserialize(JSON.stringify(oldSave));
  assert.equal(restored.battle.maxOrders, 1);
  assert.equal(restored.battle.homeHeat, 0);
  assert.equal(restored.battle.awayHeat, 0);
  assert.equal(restored.battle.queuedOrder, null);
  assert.equal(restored.battle.awayOrderTelegraph, null);
  const unpaused = apply(restored, { type: 'setBattlePause', paused: false });
  assert.equal(unpaused.state.battle.ordersUsed, 1);
  assert.equal(unpaused.events.some((e) => e.type === 'order'), false);
  const afterStep = step(unpaused.state, 0.1);
  assert.equal(afterStep.state.battle.awayOrdersUsed, 1);
  const rej = apply(afterStep.state, { type: 'issueOrder', orderId: 'charge' });
  assert.equal(rej.ok, false);

  // 2) 손상 저장(featureUp 문자열 / awayOrderTelegraph 불완전·배열id·객체name) 예외 거부
  const badFeat = JSON.parse(serialize(g1.state));
  badFeat.club.featureUp.autoOrder = 'false';
  assert.throws(() => deserialize(JSON.stringify(badFeat)));
  const badTel = JSON.parse(serialize(g1.state));
  badTel.battle.awayOrderTelegraph = { id: 'charge' };
  assert.throws(() => deserialize(JSON.stringify(badTel)));
  const badArrId = JSON.parse(serialize(g1.state));
  badArrId.battle.awayOrderTelegraph = { id: ['charge'], name: '전원 돌격', remaining: 0.5 };
  assert.throws(() => deserialize(JSON.stringify(badArrId)));
  const badObjName = JSON.parse(serialize(g1.state));
  badObjName.battle.awayOrderTelegraph = { id: 'charge', name: {}, remaining: 0.5 };
  assert.throws(() => deserialize(JSON.stringify(badObjName)));

  // 3) 오프닝 다중 적 반경: 중심 거리 더 먼 탱커(반경 큰 적)가 교전 반경 안이면 즉시 해제
  const g2 = game(11);
  g2.command('startMatch', { mode: 'league' });
  const b2 = g2.state.battle;
  const me = b2.units.find((u) => u.side === 'home');
  me.role = 'melee';
  me.atkRange = 28;
  me.radius = 10;
  me.x = 180;
  me.y = 300;
  me.opening = 'hold';
  me.openingBroken = false;
  const foes = b2.units.filter((u) => u.side === 'away');
  for (let i = 0; i < foes.length; i++) {
    foes[i].x = 180;
    foes[i].y = 10;
  }
  // 일반 적(r=10): engage = 28+10+10+28 = 76, 거리 76.5 -> 밖
  foes[0].radius = 10;
  foes[0].x = 180;
  foes[0].y = 300 - 76.5;
  // 탱커 적(r=12): engage = 28+10+12+28 = 78, 거리 77 -> 안
  foes[1].radius = 12;
  foes[1].x = 180;
  foes[1].y = 300 - 77;
  g2.tick();
  assert.equal(me.openingBroken, true);

  // 4) 곱연산 작전 비용: rage(0.4) + protectSlow(0.2) = 1.4 * 0.8 = 1.12배 공속
  const g3 = game(13);
  g3.command('startMatch', { mode: 'league' });
  const u3 = g3.state.battle.units.find((u) => u.side === 'home');
  u3.buffs = [
    { kind: 'rage', value: 0.4, dur: 5 },
    { kind: 'protectSlow', value: 0.2, dur: 5 },
  ];
  u3.atkTimer = 1.0;
  u3.stun = 1.0; // 공격 미실행 상태에서 타이머 감소만 검증
  const dt = 1 / 30;
  g3.tick();
  assert.ok(Math.abs((1.0 - u3.atkTimer) - dt * 1.12) < 1e-6);
});


// ─────────────────────────────────────────────────────────────
// Y-464 · ARENA-F4 · ARENA-F5: 대표 전술·매크로·맞춤 전술·투기장 지형
// ─────────────────────────────────────────────────────────────
function presetTactics(id, extra = {}) {
  const p = TACTIC_PRESET_BY_ID[id];
  return {
    presetId: p.id, behavior: p.behavior, rules: p.rules.map((r) => ({ ...r })),
    aggression: p.aggression, teamwork: p.teamwork, targetPriority: p.targetPriority,
    engageRange: p.engageRange, comboRole: p.comboRole, protectBackline: p.protectBackline,
    ...extra,
  };
}

function classSpec(name, classId, tactics, skills = []) {
  const cls = CLASSES.find((c) => c.id === classId);
  return {
    unitId: null, name, raceId: 'human', classId, level: 5,
    stats: { ...cls.base }, form: 80, personalityId: 'stubborn',
    skills: skills.map((skillId) => ({ skillId, level: 1, spec: null })), relics: [],
    tactics: tactics || {},
  };
}

function place(b, name, x, y) {
  const u = b.units.find((v) => v.name === name);
  assert.ok(u, `유닛 ${name} 누락`);
  u.x = x;
  u.y = y;
  u.homeX = x;
  u.homeY = y;
  return u;
}

function oneTick(b) {
  const events = [];
  stepBattle(b, FIXED_DT, events);
  return events;
}

test('Y-464 데이터: 대표 전술 15종·14직업 3~4개 추천·매크로 7조건/8행동·지형 4종이 정본 형식이다', () => {
  assert.equal(TACTIC_PRESETS.length, 15);
  const roles = { tank: 0, melee: 0, ranged: 0, support: 0 };
  for (const p of TACTIC_PRESETS) {
    for (const k of ['id', 'name', 'icon', 'role', 'summary', 'behavior', 'aggression', 'teamwork', 'targetPriority', 'engageRange', 'comboRole', 'protectBackline', 'rules']) {
      assert.ok(p[k] !== undefined, `${p.id}.${k} 누락`);
    }
    roles[p.role] += 1;
    assert.ok(p.rules.length <= 3);
    for (const r of p.rules) {
      assert.ok(MACRO_CONDS.some((c) => c.id === r.cond), `${p.id} 조건 ${r.cond}`);
      assert.ok(MACRO_ACTIONS.some((a) => a.id === r.action), `${p.id} 행동 ${r.action}`);
    }
  }
  assert.deepEqual(roles, { tank: 4, melee: 4, ranged: 4, support: 3 });
  assert.equal(MACRO_CONDS.length, 7);
  assert.equal(MACRO_ACTIONS.length, 8);
  assert.equal(Object.keys(CLASS_PRESET_IDS).length, 14);
  for (const cls of CLASSES) {
    const ids = CLASS_PRESET_IDS[cls.id];
    assert.ok(ids && ids.length >= 3 && ids.length <= 4, `${cls.id} 추천 개수`);
    for (const id of ids) assert.ok(TACTIC_PRESET_BY_ID[id], `${cls.id} → ${id}`);
  }
  assert.deepEqual(ARENA_MAPS.map((m) => m.id), ['open', 'pillars', 'bridge', 'split']);
  // 장애물은 시작 진형(홈 y≥560, 원정 y≤220)을 가리지 않는 중앙 대치 구간(y 310~470)에만 (Y-465)
  for (const m of ARENA_MAPS) {
    for (const o of m.obstacles) {
      const top = o.shape === 'circle' ? o.y - o.r : o.y;
      const bottom = o.shape === 'circle' ? o.y + o.r : o.y + o.h;
      assert.ok(top >= 310 && bottom <= 470, `${m.id} 장애물 y ${top}~${bottom}`);
    }
  }
});

test('Y-464 구단: 기본 대표 전술·applyTacticPreset·맞춤 전술 CRUD·직렬화 라운드트립·손상 거부', () => {
  const g = game();
  // 기본: 직업 첫 번째 대표 전술(벨=마검사 → skirmish_duelist)
  for (const u of g.view.roster) {
    assert.equal(u.tactics.presetId, CLASS_PRESET_IDS[u.classId][0], `${u.name} 기본 전술`);
    assert.equal(u.tactics.behavior, TACTIC_PRESET_BY_ID[u.tactics.presetId].behavior);
    assert.ok(Array.isArray(u.tactics.rules));
  }
  const bel = player(g.view);
  const timingsBefore = { ...bel.tactics.skillTimings };
  g.command('setUnitTactics', { unitId: bel.id, tactics: { skillTimings: { s_runeSlash: 'save' } } });
  g.command('applyTacticPreset', { unitId: bel.id, presetId: 'whirlwind_dive' });
  let t = member(g.view, bel.id).tactics;
  assert.equal(t.presetId, 'whirlwind_dive');
  assert.equal(t.behavior, 'aoeDive');
  assert.equal(t.aggression, 4);
  assert.deepEqual(t.rules, [{ cond: 'enemyCluster2', action: 'castAoe' }]);
  assert.equal(t.skillTimings.s_runeSlash, 'save', 'skillTimings 보존');
  assert.equal(Object.keys(t.skillTimings).length, Object.keys(timingsBefore).length);
  g.reject({ type: 'applyTacticPreset', unitId: bel.id, presetId: 'nope' });
  g.reject({ type: 'applyTacticPreset', unitId: 'ghost', presetId: 'iron_taunt' });

  // 맞춤 전술 생성 2개
  const ev1 = g.command('saveCustomTactic', { tactic: { name: '  벨 돌격대  ', behavior: 'assassinFlank', aggression: 9, rules: [{ cond: 'enemyBackline', action: 'diveBackline' }, { cond: 'selfLow40', action: 'kiteRetreat' }] } });
  const id1 = ev1.find((e) => e.type === 'customTacticSaved').tacticId;
  const ev2 = g.command('saveCustomTactic', { tactic: { name: '거북이', icon: '🐢', behavior: 'fortress', targetPriority: 'threat' } });
  const id2 = ev2.find((e) => e.type === 'customTacticSaved').tacticId;
  assert.deepEqual([id1, id2], ['ct_1', 'ct_2']);
  let list = g.view.customTactics;
  assert.equal(list.length, 2);
  assert.equal(list[0].name, '벨 돌격대');
  assert.equal(list[0].aggression, 4, '공격성 0~4로 보정');
  assert.equal(list[1].icon, '🐢');
  // 수정
  g.command('saveCustomTactic', { tactic: { id: id2, name: '거북이 2', rules: [{ cond: 'always', action: 'tauntHold' }] } });
  list = g.view.customTactics;
  assert.equal(list.length, 2);
  assert.equal(list[1].name, '거북이 2');
  assert.equal(list[1].behavior, 'fortress', '수정 시 기존 필드 유지');
  assert.deepEqual(list[1].rules, [{ cond: 'always', action: 'tauntHold' }]);
  // 거절: 빈 이름·규칙 4줄·잘못된 조건·잘못된 행동
  g.reject({ type: 'saveCustomTactic', tactic: { name: '   ' } });
  g.reject({ type: 'saveCustomTactic', tactic: { name: 'x', rules: [1, 2, 3, 4].map(() => ({ cond: 'always', action: 'castAoe' })) } });
  g.reject({ type: 'saveCustomTactic', tactic: { name: 'x', rules: [{ cond: 'bogus', action: 'castAoe' }] } });
  g.reject({ type: 'saveCustomTactic', tactic: { name: 'x', behavior: 'teleport' } });
  g.reject({ type: 'setUnitTactics', unitId: bel.id, tactics: { rules: [{ cond: 'always', action: 'fly' }] } });
  // 적용
  const other = g.view.roster.find((u) => !u.isBel);
  g.command('applyTacticPreset', { unitId: bel.id, presetId: id1 });
  g.command('applyTacticPreset', { unitId: other.id, presetId: id1 });
  t = member(g.view, bel.id).tactics;
  assert.equal(t.presetId, id1);
  assert.equal(t.behavior, 'assassinFlank');
  assert.equal(t.rules.length, 2);
  assert.equal(t.skillTimings.s_runeSlash, 'save');
  // setUnitTactics 확장 필드
  g.command('setUnitTactics', { unitId: other.id, tactics: { behavior: 'kiteSafe', rules: [{ cond: 'enemyLow35', action: 'focusLow' }], presetId: null } });
  assert.equal(member(g.view, other.id).tactics.behavior, 'kiteSafe');
  assert.equal(member(g.view, other.id).tactics.presetId, null);
  g.command('applyTacticPreset', { unitId: other.id, presetId: id1 });
  // 20개 상한
  for (let i = 3; i <= 20; i++) g.command('saveCustomTactic', { tactic: { name: `전술 ${i}` } });
  assert.equal(g.view.customTactics.length, 20);
  g.reject({ type: 'saveCustomTactic', tactic: { name: '21번째' } });
  // 직렬화 라운드트립(맞춤 전술·유닛 전술 보존)
  const restored = deserialize(serialize(g.state));
  assert.equal(serialize(restored), serialize(g.state));
  assert.deepEqual(exportStateView(restored).customTactics, g.view.customTactics);
  // 삭제: 해당 전술을 쓰던 선수는 presetId만 null
  const evDel = g.command('deleteCustomTactic', { tacticId: id1 });
  assert.equal(evDel.find((e) => e.type === 'customTacticDeleted').clearedUnits, 2);
  assert.equal(g.view.customTactics.length, 19);
  assert.equal(member(g.view, bel.id).tactics.presetId, null);
  assert.equal(member(g.view, bel.id).tactics.behavior, 'assassinFlank', '행동은 유지');
  g.reject({ type: 'deleteCustomTactic', tacticId: id1 });
  // 삭제 후 새 ID는 재사용하지 않고 최대값+1
  const ev3 = g.command('saveCustomTactic', { tactic: { name: '새 전술' } });
  assert.equal(ev3.find((e) => e.type === 'customTacticSaved').tacticId, 'ct_21');
  // 카탈로그 노출
  const cat = g.view.catalog;
  assert.equal(cat.tacticPresets.length, 15);
  assert.equal(Object.keys(cat.classPresetIds).length, 14);
  assert.equal(cat.macroConds.length, 7);
  assert.equal(cat.macroActions.length, 8);
  assert.equal(cat.arenaMaps.length, 4);

  // 구 세이브: customTactics·behavior·rules·presetId 없음 → 보정
  const old = JSON.parse(serialize(game().state));
  delete old.club.customTactics;
  for (const u of old.roster) {
    delete u.tactics.behavior;
    delete u.tactics.rules;
    delete u.tactics.presetId;
  }
  const fixed = deserialize(JSON.stringify(old));
  assert.deepEqual(fixed.club.customTactics, []);
  for (const u of fixed.roster) {
    assert.equal(u.tactics.presetId, CLASS_PRESET_IDS[u.classId][0]);
    assert.ok(typeof u.tactics.behavior === 'string' && Array.isArray(u.tactics.rules));
  }
  // 손상: 비배열 / 원소 형식 / 잘못된 규칙 / 중복 ID / 유닛 rules 손상
  const bad = (mutate) => {
    const s = JSON.parse(serialize(g.state));
    mutate(s);
    assert.throws(() => deserialize(JSON.stringify(s)));
  };
  bad((s) => { s.club.customTactics = 'list'; });
  bad((s) => { s.club.customTactics = [{ id: 7, name: 'x' }]; });
  bad((s) => { s.club.customTactics = [{ id: 'ct_1', name: '' }]; });
  bad((s) => { s.club.customTactics[0].rules = [{ cond: 'always', action: 'nope' }]; });
  bad((s) => { s.club.customTactics[1].id = s.club.customTactics[0].id; });
  bad((s) => { s.club.customTactics[0].behavior = 'teleport'; });
  bad((s) => { s.roster[0].tactics.rules = 'x'; });
  bad((s) => { s.roster[0].tactics.behavior = 42; });
});

test('Y-464 AI: iron_taunt 도발 탱커가 85px 안 적의 어그로를 끈다(비교: counter_fortress)', () => {
  function run(tankPreset) {
    const b = directBattle(
      [
        { spec: classSpec('탱커', 'guardian', presetTactics(tankPreset)), row: 0, col: 2, opening: 'default' },
        { spec: classSpec('사제', 'cleric', presetTactics('triage_healer')), row: 2, col: 2, opening: 'default' },
      ],
      [{ spec: classSpec('화염', 'pyromancer', { targetPriority: 'support', behavior: null, rules: [], teamwork: 1 }), row: 0, col: 2, opening: 'default' }],
    );
    place(b, '탱커', 180, 250);
    place(b, '사제', 180, 300);
    const pyro = place(b, '화염', 180, 180);
    oneTick(b);
    return b.units.find((u) => u.uid === pyro.targetUid).name;
  }
  assert.equal(run('counter_fortress'), '사제', '도발 없으면 후열 지원가를 노림');
  assert.equal(run('iron_taunt'), '탱커', '도발 탱커가 어그로를 끔');
  // 매크로 tauntHold(항상)만 켜도 같은 도발
  const b = directBattle(
    [
      { spec: classSpec('탱커', 'guardian', presetTactics('counter_fortress', { rules: [{ cond: 'always', action: 'tauntHold' }] })), row: 0, col: 2, opening: 'default' },
      { spec: classSpec('사제', 'cleric', presetTactics('triage_healer')), row: 2, col: 2, opening: 'default' },
    ],
    [{ spec: classSpec('화염', 'pyromancer', { targetPriority: 'support', behavior: null, rules: [], teamwork: 1 }), row: 0, col: 2, opening: 'default' }],
  );
  const tank = place(b, '탱커', 180, 250);
  place(b, '사제', 180, 300);
  const pyro = place(b, '화염', 180, 180);
  oneTick(b);
  assert.equal(tank.macro, 'tauntHold');
  assert.equal(pyro.targetUid, tank.uid);
  assert.equal(battleView(b).units.find((u) => u.uid === tank.uid).macro, 'tauntHold');
});

test('Y-464 AI: backline_assassin은 전열을 두고 후열 궁수를 노리고 측면 우회로 실제 타격한다', () => {
  function run(preset) {
    const b = directBattle(
      [{ spec: classSpec('암살', 'assassin', presetTactics(preset)), row: 0, col: 2, opening: 'default' }],
      [
        { spec: classSpec('방패', 'guardian', presetTactics('counter_fortress', { aggression: 0 })), row: 0, col: 2, opening: 'default' },
        { spec: classSpec('궁수', 'archer', presetTactics('kite_sniper', { aggression: 0 })), row: 2, col: 2, opening: 'default' },
      ],
    );
    const sin = place(b, '암살', 180, 300);
    const guard = place(b, '방패', 180, 240);
    const archer = place(b, '궁수', 180, 150);
    oneTick(b);
    const first = b.units.find((u) => u.uid === sin.targetUid).name;
    const events = runDirect(b, 1, 6);
    const archerHitBySin = archer.dmgTaken > 0;
    return { first, archerHitBySin, guard, events, b };
  }
  const control = run('finisher_hunter');
  assert.equal(control.first, '방패', '대조군은 가까운 전열을 노림');
  const dive = run('backline_assassin');
  assert.equal(dive.first, '궁수', '후열 암살 침투는 궁수를 노림');
  assert.ok(dive.archerHitBySin, '6초 안에 후열 궁수를 실제로 타격');
});

test('Y-464 AI: whirlwind_dive는 적 2명 밀집 시 광역기를 우선 시전한다(비교: skirmish_duelist는 돌진기)', () => {
  function run(preset) {
    const b = directBattle(
      [{ spec: classSpec('광전', 'berserker', presetTactics(preset), ['b_leap', 'b_whirlwind']), row: 0, col: 2, opening: 'default' }],
      [
        { spec: classSpec('적1', 'guardian', presetTactics('counter_fortress')), row: 0, col: 1, opening: 'default' },
        { spec: classSpec('적2', 'guardian', presetTactics('counter_fortress')), row: 0, col: 3, opening: 'default' },
      ],
    );
    const me = place(b, '광전', 180, 240);
    place(b, '적1', 165, 210);
    place(b, '적2', 195, 210);
    for (const s of me.skills) s.cdLeft = 0;
    for (const u of b.units) if (u.side === 'away') u.stun = 5;
    oneTick(b);
    return me.casting ? me.casting.skillId : null;
  }
  assert.equal(run('skirmish_duelist'), 'b_leap');
  assert.equal(run('whirlwind_dive'), 'b_whirlwind');
});

test('Y-464 AI: whirlwind_dive는 혼자 있는 가까운 적보다 2명이 뭉친 쪽을 표적으로 삼는다', () => {
  function run(preset) {
    const b = directBattle(
      [{ spec: classSpec('광전', 'berserker', presetTactics(preset)), row: 0, col: 2, opening: 'default' }],
      [
        { spec: classSpec('외톨이', 'archer', {}), row: 0, col: 0, opening: 'default' },
        { spec: classSpec('뭉치1', 'archer', {}), row: 0, col: 3, opening: 'default' },
        { spec: classSpec('뭉치2', 'archer', {}), row: 0, col: 4, opening: 'default' },
      ],
    );
    const me = place(b, '광전', 180, 330);
    place(b, '외톨이', 100, 250);
    place(b, '뭉치1', 250, 230);
    place(b, '뭉치2', 280, 230);
    for (const u of b.units) if (u.side === 'away') u.stun = 5;
    oneTick(b);
    return b.units.find((u) => u.uid === me.targetUid).name;
  }
  assert.equal(run('finisher_hunter'), '외톨이');
  assert.ok(run('whirlwind_dive').startsWith('뭉치'));
});

test('Y-464 AI: triage_healer는 HP 65% 아군에게 치유를 낭비하지 않고, 50% 아군은 즉시 치유한다', () => {
  function run(preset, hpRatio) {
    const b = directBattle(
      [
        { spec: classSpec('사제', 'cleric', presetTactics(preset, { aggression: 0 }), ['cl_heal']), row: 2, col: 2, opening: 'default' },
        { spec: classSpec('방패', 'guardian', presetTactics('counter_fortress', { aggression: 0 })), row: 0, col: 2, opening: 'default' },
      ],
      [{ spec: classSpec('먼적', 'archer', {}), row: 2, col: 2, opening: 'default' }],
    );
    const healer = place(b, '사제', 180, 380);
    const tank = place(b, '방패', 180, 330);
    const foe = place(b, '먼적', 180, 20);
    foe.stun = 10;
    tank.hp = Math.round(tank.maxHp * hpRatio);
    for (const s of healer.skills) s.cdLeft = 0;
    runDirect(b, 1, 1);
    return { cast: healer.healDone > 0 || b.units.some((u) => u.casting && u.casting.skillId === 'cl_heal'), healed: tank.hp > Math.round(tank.maxHp * hpRatio) };
  }
  assert.equal(run('war_support', 0.65).cast, true, '대조군은 65%에도 치유');
  assert.equal(run('triage_healer', 0.65).cast, false, '위급 집중 케어는 65% 치유 낭비 차단');
  const urgent = run('triage_healer', 0.5);
  assert.equal(urgent.cast, true);
  assert.equal(urgent.healed, true);
});

function mixedLineup(prefix) {
  const classes = ['guardian', 'berserker', 'assassin', 'archer', 'stormcaller', 'cleric'];
  return classes.map((classId, i) => {
    const preset = CLASS_PRESET_IDS[classId][0];
    const row = ['guardian', 'berserker', 'assassin'].includes(classId) ? 0 : classId === 'cleric' ? 2 : 1;
    return { spec: classSpec(`${prefix}${i}`, classId, presetTactics(preset), CLASSES.find((c) => c.id === classId).skills.slice(0, 2)), row, col: [0, 2, 4, 1, 3, 2][i], opening: 'default' };
  });
}

function obstaclePenetration(b) {
  let worst = 0;
  for (const u of b.units) {
    if (!u.alive) continue;
    for (const o of b.obstacles) {
      let depth;
      if (o.shape === 'circle') {
        depth = o.r + u.radius - Math.hypot(u.x - o.x, u.y - o.y);
      } else {
        const cx = Math.min(Math.max(u.x, o.x), o.x + o.w);
        const cy = Math.min(Math.max(u.y, o.y), o.y + o.h);
        const inside = u.x > o.x && u.x < o.x + o.w && u.y > o.y && u.y < o.y + o.h;
        depth = inside ? u.radius + 50 : u.radius - Math.hypot(u.x - cx, u.y - cy);
      }
      worst = Math.max(worst, depth);
    }
  }
  return worst;
}

test('Y-464 지형: 쌍둥이 석주는 직진 투사체를 막아 wallHit를 낸다(용암은 통과)', () => {
  function shoot(mapId) {
    const b = createBattle({
      mode: 'mock', title: '지형', opponentName: 'AI', seed: 5, mapId,
      home: [{ spec: classSpec('궁수', 'archer', presetTactics('kite_sniper')), row: 1, col: 1, opening: 'default' }],
      away: [{ spec: classSpec('표적', 'guardian', presetTactics('counter_fortress')), row: 1, col: 1, opening: 'default' }],
    });
    const archer = place(b, '궁수', mapId === 'bridge' ? 60 : 165, 470);
    const target = place(b, '표적', mapId === 'bridge' ? 60 : 165, 310);
    archer.root = 5;
    archer.skills = [];
    target.stun = 5;
    const events = runDirect(b, 1, 2);
    return { b, events, target };
  }
  const pillars = shoot('pillars');
  assert.equal(pillars.b.mapId, 'pillars');
  assert.equal(pillars.b.obstacles.length, 2);
  const walls = pillars.events.filter((e) => e.type === 'wallHit');
  assert.ok(walls.length >= 1, 'wallHit 없음');
  assert.equal(pillars.target.dmgTaken, 0, '기둥 뒤 표적이 맞음');
  for (const w of walls) assert.ok(Math.hypot(w.x - 165, w.y - 390) <= 34.5);
  const view = battleView(pillars.b);
  assert.equal(view.mapId, 'pillars');
  assert.equal(view.mapName, ARENA_MAP_BY_ID.pillars.name);
  assert.equal(view.obstacles.length, 2);
  assert.ok(view.units.every((u) => 'presetId' in u && 'behavior' in u));
  // 용암 다리: 이동만 막고 투사체는 통과 → 표적 피격
  const bridge = shoot('bridge');
  assert.equal(bridge.events.filter((e) => e.type === 'wallHit').length, 0);
  assert.ok(bridge.target.dmgTaken > 0, '용암 너머 사격이 맞지 않음');
  // 지정 없으면 개활지
  const open = createBattle({ mode: 'mock', title: 'x', opponentName: 'x', seed: 1, home: [], away: [] });
  assert.equal(open.mapId, 'open');
  assert.deepEqual(open.obstacles, []);
});

for (const mapId of ['pillars', 'bridge', 'split']) {
  test(`Y-464 지형 ${mapId}: 6v6 혼합 전투에서 장애물 침범 0 · 교전 완주 · ×1/×3 SHA-256 일치`, () => {
    function run(speed, checkEveryFrame) {
      const b = createBattle({ mode: 'mock', title: mapId, opponentName: 'AI', seed: 31, mapId, home: mixedLineup('H'), away: mixedLineup('A') });
      setSpeed(b, speed);
      const events = [];
      let worst = obstaclePenetration(b);
      const frames = Math.round(50 / (FIXED_DT * speed));
      for (let i = 0; i < frames && !b.done; i++) {
        stepBattle(b, FIXED_DT, events);
        if (checkEveryFrame) worst = Math.max(worst, obstaclePenetration(b));
      }
      return { b, events, worst };
    }
    const one = run(1, true);
    const three = run(3, false);
    assert.ok(one.worst <= 0.01, `장애물 침범 깊이 ${one.worst.toFixed(3)}px`);
    assert.ok(one.events.some((e) => e.type === 'hit'), '교전 없음');
    assert.ok(one.b.done, '전투 미완료');
    for (const u of one.b.units) assert.ok(Number.isFinite(u.x) && Number.isFinite(u.y));
    const h = (x) => createHash('sha256').update(JSON.stringify(x)).digest('hex');
    assert.equal(h(one.events), h(three.events));
    setSpeed(three.b, 1);
    assert.equal(h(one.b), h(three.b));
  });
}

test('Y-464 구단: schedule.homePower·homeAvgLevel·nextMap·nextOpponent 위협 요약과 지형 로테이션', () => {
  const g = game();
  const sc = g.view.schedule;
  assert.ok(Number.isInteger(sc.homePower) && sc.homePower > 0);
  // 선발 5명(라인업+자동 보충+임시 용병) 전투력 합계 = roster power 합(5명 미만이면 용병 포함)
  const roster = g.view.roster.filter((u) => u.injuryWeeks === 0 && u.reclassWeeks === 0 && u.academyRestWeeks === 0);
  if (roster.length >= 5) {
    const ids = new Set();
    for (const s of g.view.lineups.league5) ids.add(s.unitId);
    const starters = roster.filter((u) => ids.has(u.id));
    const rest = roster.filter((u) => !ids.has(u.id)).sort((a, b) => b.power - a.power);
    const five = starters.concat(rest).slice(0, 5);
    assert.equal(sc.homePower, five.reduce((a, u) => a + u.power, 0));
    assert.equal(sc.homeAvgLevel, Math.round((five.reduce((a, u) => a + u.level, 0) / 5) * 10) / 10);
  }
  assert.deepEqual(sc.nextMap, { id: 'open', name: ARENA_MAP_BY_ID.open.name, hint: ARENA_MAP_BY_ID.open.hint, favoredTag: ARENA_MAP_BY_ID.open.favoredTag });
  const opp = sc.nextOpponent;
  assert.ok(opp.power > 0 && Number.isInteger(opp.power));
  assert.equal(Object.values(opp.roleCounts).reduce((a, n) => a + n, 0), opp.previewUnits.length);
  assert.ok(typeof opp.threatSummary === 'string' && opp.threatSummary.includes('추천'), opp.threatSummary);
  // W1 정규전은 개활지
  g.command('startMatch', { mode: 'league', autoFill: true });
  assert.equal(g.state.battle.mapId, 'open');
  assert.equal(g.view.battle.mapId, 'open');
  completeBattle(g);
  finish(g);
  nextWeek(g);
  // W2 이후: 결정적 순환(4종 중 하나, 같은 시드는 같은 결과) + 경기와 미리보기가 일치
  const seen = new Set();
  for (let w = 2; w <= 9; w++) {
    const next = g.view.schedule.nextMap;
    assert.ok(ARENA_MAP_BY_ID[next.id]);
    seen.add(next.id);
    g.command('startMatch', { mode: 'league', autoFill: true });
    assert.equal(g.state.battle.mapId, next.id, `W${w} 미리보기와 실제 지형 불일치`);
    assert.equal(g.view.battle.obstacles.length, ARENA_MAP_BY_ID[next.id].obstacles.length);
    completeBattle(g);
    finish(g);
    nextWeek(g);
  }
  assert.equal(seen.size, 4, `8주 동안 지형 4종이 모두 나와야 함(${[...seen]})`);
});

test('Astra 회귀 6: 구 세이브 상대 전력 갱신·손상 전술 거부·맞춤 전술 다중 동기화·선분 기둥 차단·iron_taunt 순서', () => {
  // 1) 구 세이브 nextOpponent(power=65, threatSummary 누락) 복원 시 5명 합산 전력+위협 요약으로 자동 갱신
  const g1 = game(7);
  const expectedPower = g1.view.schedule.nextOpponent.power;
  const oldSave = JSON.parse(serialize(g1.state));
  oldSave.schedule.nextOpponent.power = 65;
  delete oldSave.schedule.nextOpponent.threatSummary;
  delete oldSave.schedule.nextOpponent.roleCounts;
  const restored = deserialize(JSON.stringify(oldSave));
  const v1 = exportStateView(restored);
  assert.equal(v1.schedule.nextOpponent.power, expectedPower);
  assert.ok(typeof v1.schedule.nextOpponent.threatSummary === 'string' && v1.schedule.nextOpponent.threatSummary.length > 0);
  assert.ok(v1.schedule.nextOpponent.roleCounts);

  // 2) 손상 전술(배열 cond/action, 배열 protectBackline, 배열 tactics, 전투 유닛 tactics:[]) 거절·예외
  const badRule = apply(g1.state, {
    type: 'saveCustomTactic',
    tactic: { name: '손상', rules: [{ cond: ['always'], action: ['castHeal'] }] },
  });
  assert.equal(badRule.ok, false);
  const badBool = apply(g1.state, {
    type: 'saveCustomTactic',
    tactic: { name: '손상2', protectBackline: [] },
  });
  assert.equal(badBool.ok, false);
  const u0 = g1.view.roster[0].id;
  const badUnitTac = apply(g1.state, { type: 'setUnitTactics', unitId: u0, tactics: [] });
  assert.equal(badUnitTac.ok, false);
  g1.command('startMatch', { mode: 'league' });
  const badBattleSave = JSON.parse(serialize(g1.state));
  badBattleSave.battle.units[0].tactics = [];
  assert.throws(() => deserialize(JSON.stringify(badBattleSave)));
  const badRosterPb = JSON.parse(serialize(g1.state));
  badRosterPb.roster[0].tactics.protectBackline = [];
  assert.throws(() => deserialize(JSON.stringify(badRosterPb)));
  const badBattlePb = JSON.parse(serialize(g1.state));
  badBattlePb.battle.units[0].tactics.protectBackline = [];
  assert.throws(() => deserialize(JSON.stringify(badBattlePb)));
  const badLevel = JSON.parse(serialize(g1.state));
  badLevel.roster[0].level = '<img src=x>';
  assert.throws(() => deserialize(JSON.stringify(badLevel)));

  // 3) 맞춤 전술 수정 시 동일 presetId 사용 중인 두 선수 모두 동기화 + 기존 presetId 포함 수치 수정 시에도 presetId 해제
  const g2 = game(9);
  const [a, b] = g2.view.roster.slice(0, 2);
  g2.command('saveCustomTactic', {
    tactic: { name: '공용 맞춤', behavior: 'aoeDive', aggression: 4, rules: [{ cond: 'enemyCluster2', action: 'castAoe' }] },
  });
  const tid = g2.view.customTactics[0].id;
  g2.command('applyTacticPreset', { unitId: a.id, presetId: tid });
  g2.command('applyTacticPreset', { unitId: b.id, presetId: tid });
  g2.command('saveCustomTactic', {
    tactic: { id: tid, name: '공용 맞춤 수정', behavior: 'assassinFlank', aggression: 3, rules: [] },
  });
  const afterA = g2.view.roster.find((x) => x.id === a.id);
  const afterB = g2.view.roster.find((x) => x.id === b.id);
  assert.equal(afterA.tactics.behavior, 'assassinFlank');
  assert.equal(afterB.tactics.behavior, 'assassinFlank');
  assert.deepEqual(afterB.tactics.rules, []);
  g2.command('setUnitTactics', { unitId: a.id, tactics: { ...afterA.tactics, aggression: 1 } });
  const modA = g2.view.roster.find((x) => x.id === a.id);
  assert.equal(modA.tactics.presetId, null);

  // 4) 직진 투사체 선분이 석주 가장자리를 스칠 때도 차단(wallHit)
  const bt = createBattle({ mode: 'mock', title: 'pillars', opponentName: 'AI', seed: 1, mapId: 'pillars', home: mixedLineup('H'), away: mixedLineup('A') });
  bt.projectiles.push({
    id: 'p_edge',
    side: 'home',
    srcUid: bt.units[0].uid,
    kind: 'straight',
    x: 160,
    y: 356.2,
    vx: 300,
    vy: 0,
    tx: 260,
    ty: 356.2,
    targetUid: null,
    dmg: 20,
    isSkill: false,
    speed: 300,
    color: '#fff',
    radius: 3,
    range: 200,
    traveled: 0,
    life: 2,
    trail: [],
  });
  const evs = [];
  stepBattle(bt, FIXED_DT, evs);
  assert.ok(evs.some((e) => e.type === 'wallHit'), '선분 교차 석주 wallHit 누락');
  assert.equal(bt.projectiles.some((p) => p.id === 'p_edge'), false);

  // 5) iron_taunt 첫 매크로가 selfLow40(생존 우선) -> 두 번째가 always(도발 사수)
  const iron = TACTIC_PRESET_BY_ID.iron_taunt;
  assert.equal(iron.rules[0].cond, 'selfLow40');
  assert.equal(iron.rules[1].cond, 'always');
});

// ─────────────────────────────────────────────────────────────
// Y-465 ARENA-F6 전장 3배 확대 · ARENA-F7 A안 자유 매치 보드 & 승급 보스전
// ─────────────────────────────────────────────────────────────
function boardGame(seedValue = 7) {
  const g = game({ seed: seedValue });
  g.command('dismissIntro');
  return g;
}

function forceBattleResult(gameInstance, winnerSide) {
  const loser = winnerSide === 'home' ? 'away' : 'home';
  for (const u of gameInstance.state.battle.units) {
    if (u.side === loser) {
      u.hp = 0;
      u.alive = false;
    }
  }
}

test('Y-465 F6: 540×780 전장 · 진영 간격 340px · 초반 0.5초 사격 없음 · 측면 우회 공간', () => {
  assert.equal(ARENA_W, 540);
  assert.equal(ARENA_H, 780);
  const home = mixedLineup('H');
  home[1].opening = 'flankLeft';
  const b = createBattle({ mode: 'mock', title: '전장', opponentName: 'AI', seed: 3, mapId: 'open', home, away: mixedLineup('A') });
  assert.equal(b.maxTime, 50);
  const homeFront = b.units.filter((u) => u.side === 'home' && u.homeY === 560);
  const awayFront = b.units.filter((u) => u.side === 'away' && u.homeY === 220);
  assert.equal(homeFront.length, 3);
  assert.equal(awayFront.length, 3);
  assert.equal(560 - 220, 340);
  for (const u of b.units) {
    assert.ok(u.homeX >= 66 && u.homeX <= 474, `열 좌표 ${u.homeX}`);
  }
  const flanker = b.units.find((u) => u.name === 'H1');
  const startX = flanker.x;
  const early = runDirect(b, 1, 0.5);
  assert.equal(early.filter((e) => e.type === 'hit').length, 0, '0.5초 안에 피격 발생');
  assert.equal(b.projectiles.length, 0, '0.5초 안에 투사체 발사');
  assert.equal(flanker.openingBroken, false, '0.5초에 측면 우회 오프닝이 이미 해제됨');
  runDirect(b, 1, 0.5);
  assert.ok(flanker.x <= startX - 40, `측면 우회 이동 부족 x ${startX} → ${flanker.x}`);
  const rest = runDirect(b, 1, 60);
  assert.ok(b.done, '50초(+연장) 안에 교전 미완주');
  assert.ok(rest.some((e) => e.type === 'hit'), '교전 피격 없음');
});

test('Y-465 F7: 매치 보드 3장 실행 시 지형·규모·상대·보상이 카드와 1:1 일치하고 경기 완료가 1턴을 진행한다', () => {
  const base = boardGame();
  const v0 = base.view;
  assert.equal(v0.club.matchCount, 0);
  assert.equal(v0.club.promoProgress, 0);
  assert.equal(v0.club.promoTarget, 4);
  assert.equal(v0.schedule.boardRefreshCost, 100);
  const board = v0.schedule.matchBoard;
  assert.deepEqual(board.map((c) => c.id), ['m0', 'm1', 'm2']);
  assert.deepEqual(board.map((c) => c.kind), ['standard', 'academy', 'bounty']);
  assert.deepEqual(board.map((c) => c.size), [5, 3, 5]);
  assert.equal(board[0].mapId, 'open');
  assert.notEqual(board[2].mapId, 'open');
  assert.equal(new Set(board.map((c) => c.mapId)).size, 3, '지형 중복');
  assert.equal(new Set(board.map((c) => c.styleId)).size, 3, '상대 스타일 중복');
  assert.equal(board[0].rewardGold, 750);
  assert.equal(board[0].promoPoints, 1);
  assert.equal(board[0].rewardRenown, 8);
  assert.equal(board[1].noFormCost, true);
  assert.equal(board[1].tomesReward, 2);
  assert.equal(board[2].rewardGold, 1125);
  assert.equal(board[2].promoPoints, 2);
  for (const card of board) {
    for (const k of ['id', 'kind', 'label', 'size', 'mapId', 'mapName', 'mapHint', 'mapFavoredTag', 'opponentName', 'style', 'power', 'avgLevel', 'roleCounts', 'threatSummary', 'previewUnits', 'rewardGold', 'rewardRenown', 'promoPoints', 'tomesReward', 'noFormCost', 'diffTag']) {
      assert.ok(card[k] !== undefined, `${card.id}.${k} 누락`);
    }
    assert.equal(card.previewUnits.length, card.size);
    assert.equal('src' in card, false, '내부 필드 노출');
  }
  assert.deepEqual(Object.keys(v0.schedule.homePowerBySize).sort(), ['3', '5', '8']);
  const bc = v0.schedule.bossChallenge;
  assert.equal(bc.unlocked, false);
  assert.equal(bc.division, 4);
  assert.equal(bc.name, '지하 투기장 군주 그로크');
  assert.equal(bc.mapId, 'bridge');
  assert.equal(bc.progress, 0);
  assert.equal(bc.target, 4);
  assert.equal(bc.previewUnits.length, 5);

  for (const card of board) {
    const g = game();
    g.command('dismissIntro');
    const beforeGold = g.view.club.gold;
    const beforeWeek = g.view.club.week;
    g.command('startBoardMatch', { boardId: card.id, autoFill: true });
    const bv = g.view.battle;
    assert.equal(bv.mapId, card.mapId);
    assert.equal(bv.matchKind, card.kind);
    assert.equal(bv.boardId, card.id);
    assert.equal(bv.title, card.label);
    assert.equal(bv.opponentName, card.opponentName);
    const away = bv.units.filter((u) => u.side === 'away');
    const homeUnits = bv.units.filter((u) => u.side === 'home');
    assert.equal(away.length, card.size);
    assert.equal(homeUnits.length, card.size);
    assert.deepEqual(away.map((u) => u.name).sort(), card.previewUnits.map((u) => u.name).sort());
    const awayLv = g.state.battle.units.filter((u) => u.side === 'away').map((u) => u.level).sort();
    assert.deepEqual(awayLv, card.previewUnits.map((u) => u.level).sort());
    assert.deepEqual(away.map((u) => u.classId).sort(), card.previewUnits.map((u) => u.classId).sort());
    const { battle } = completeBattle(g);
    const result = battle.winner === 'home' ? 'win' : battle.winner === 'away' ? 'loss' : 'draw';
    if (result === 'win') {
      assert.equal(battle.rewards.gold, card.rewardGold);
      assert.equal(battle.rewards.renown, card.rewardRenown);
    }
    assert.equal(battle.rewards.tomes, card.tomesReward);
    const evs = g.command('finishMatch', { autoAdvance: true });
    assert.ok(evs.some((e) => e.type === 'weekAdvanced'), '자동 1턴 진행 누락');
    const v = g.view;
    assert.equal(v.club.week, beforeWeek + 1);
    assert.equal(v.club.matchCount, 1);
    assert.equal(v.club.freeBoard, true);
    assert.equal(v.club.promoProgress, result === 'win' ? card.promoPoints : 0);
    assert.ok(v.club.gold >= beforeGold, '보상·스폰서 정산 후 골드 감소');
    // 자유 보드에서는 정규 리그 대리 경기를 돌리지 않는다
    const me = v.standings.divisionClubs.find((x) => x.isPlayer);
    assert.equal(me.w + me.d + me.l, 0);
    // 홀수 경기 수 → m1은 8v8 대항전(상금 ×1.4 · 명성 15 · 게이지 2)
    assert.equal(v.schedule.matchBoard[1].kind, 'league8');
    assert.equal(v.schedule.matchBoard[1].size, 8);
    assert.equal(v.schedule.matchBoard[1].rewardGold, Math.round(750 * 1.4));
    assert.equal(v.schedule.matchBoard[1].promoPoints, 2);
    assert.equal(v.battle, null);
  }

  // autoAdvance 생략도 자동 진행, false는 멈춤
  const g2 = boardGame();
  g2.command('startBoardMatch', { boardId: 'm0', autoFill: true });
  completeBattle(g2);
  g2.command('finishMatch');
  assert.equal(g2.view.club.week, 2);
  const g3 = boardGame();
  g3.command('startBoardMatch', { boardId: 'm0', autoFill: true });
  completeBattle(g3);
  g3.command('finishMatch', { autoAdvance: false });
  assert.equal(g3.view.club.week, 1);
  assert.equal(g3.view.club.matchCount, 1);

  // 새로고침: 100G 차감 · 보드 변경 · 골드 부족 거절 · 없는 카드 거절
  const g4 = boardGame();
  const gold = g4.view.club.gold;
  const prev = JSON.stringify(g4.view.schedule.matchBoard);
  const evs = g4.command('refreshMatchBoard');
  assert.ok(evs.some((e) => e.type === 'matchBoardRefreshed'));
  assert.equal(g4.view.club.gold, gold - 100);
  assert.notEqual(JSON.stringify(g4.view.schedule.matchBoard), prev, '새로고침 후 보드 동일');
  g4.reject({ type: 'startBoardMatch', boardId: 'm9' });
  g4.state.club.gold = 99;
  g4.reject({ type: 'refreshMatchBoard' });
  g4.reject({ type: 'startBossMatch' });
  g4.reject({ type: 'startMatch', mode: 'boss' });

  // 모의전 지형 지정
  const g5 = boardGame();
  g5.command('startMatch', { mode: 'mirror', mapId: 'split' });
  assert.equal(g5.view.battle.mapId, 'split');
  g5.command('finishMatch');
  assert.equal(g5.view.club.week, 1, '모의전은 생략 시 턴 진행 없음');
  g5.reject({ type: 'startMatch', mode: 'mirror', mapId: 'volcano' });
});

test('Y-465 F7: 승급 게이지 4점 → 보스전 개방 · 패배 시 패널티 없이 재도전 · 승리 시 4→3부 승격과 보상', () => {
  const g = boardGame();
  // 게이지는 보드 승리로만 오르고 목표치에서 멈춘다
  g.command('startBoardMatch', { boardId: 'm2', autoFill: true });
  forceBattleResult(g, 'home');
  g.command('finishMatch', { autoAdvance: true });
  assert.equal(g.view.club.promoProgress, 2);
  assert.equal(g.view.schedule.bossChallenge.unlocked, false);
  g.reject({ type: 'startBossMatch' });
  g.command('startBoardMatch', { boardId: 'm1', autoFill: true });
  assert.equal(g.view.battle.matchKind, 'league8');
  forceBattleResult(g, 'home');
  const unlockEvents = g.command('finishMatch', { autoAdvance: true });
  assert.ok(unlockEvents.some((e) => e.type === 'bossUnlocked'));
  assert.equal(g.view.club.promoProgress, 4);
  g.command('startBoardMatch', { boardId: 'm2', autoFill: true });
  forceBattleResult(g, 'home');
  g.command('finishMatch', { autoAdvance: true });
  assert.equal(g.view.club.promoProgress, 4, '게이지가 목표치를 넘음');
  assert.equal(g.view.schedule.bossChallenge.unlocked, true);

  // 패배: 강등·게이지 초기화·게임오버 없음
  const lossGold = g.view.club.gold;
  g.command('startBossMatch', { autoFill: true });
  const bv = g.view.battle;
  const boss = g.view.schedule.bossChallenge;
  assert.equal(bv.mode, 'boss');
  assert.equal(bv.matchKind, 'boss');
  assert.equal(bv.mapId, 'bridge');
  assert.equal(bv.opponentName, '지하 투기장 군주 그로크');
  assert.deepEqual(bv.units.filter((u) => u.side === 'away').map((u) => u.name).sort(), boss.previewUnits.map((u) => u.name).sort());
  forceBattleResult(g, 'away');
  g.command('finishMatch', { autoAdvance: false });
  let v = g.view;
  assert.equal(v.club.division, 4);
  assert.equal(v.club.promoProgress, 4);
  assert.equal(v.schedule.bossChallenge.unlocked, true);
  assert.equal(v.club.gold, lossGold);

  // 재도전 승리: 3부 승격 · 3000G · 명성 40 · 트로피 · 폼 회복 · 새 디비전 보드
  const winGold = v.club.gold;
  const winRenown = v.club.renown;
  const trophies = v.club.trophies.length;
  g.command('startBossMatch', { autoFill: true });
  forceBattleResult(g, 'home');
  const evs = g.command('finishMatch', { autoAdvance: false });
  assert.ok(evs.some((e) => e.type === 'divisionPromoted' && e.from === 4 && e.to === 3));
  v = g.view;
  assert.equal(v.club.division, 3);
  assert.equal(v.club.promoProgress, 0);
  assert.equal(v.club.gold, winGold + 3000);
  assert.equal(v.club.renown, winRenown + 40);
  assert.equal(v.club.trophies.length, trophies + 1);
  assert.ok(v.roster.every((u) => u.form === 100), '승격 후 폼 회복 누락');
  assert.equal(v.schedule.matchBoard[0].rewardGold, 1000, '보드가 3부 상금으로 갱신되지 않음');
  assert.equal(v.schedule.bossChallenge.division, 3);
  assert.equal(v.schedule.bossChallenge.name, '변경 용병왕 발더');
  assert.equal(v.schedule.bossChallenge.mapId, 'split');
  assert.equal(v.schedule.bossChallenge.unlocked, false);
  const rivals = v.standings.divisionClubs.filter((x) => !x.isPlayer).map((x) => x.name);
  assert.ok(rivals.includes('흑사막 저격대'), '3부 라이벌 구단 미갱신');

  // 1부 최종 결전 승리: 마왕성 탈환 트로피 · 게이지 리셋 · 1부 유지
  g.state.club.division = 1;
  g.state.club.promoProgress = 4;
  g.command('startBossMatch', { autoFill: true });
  assert.equal(g.view.battle.mapId, 'open');
  forceBattleResult(g, 'home');
  g.command('finishMatch', { autoAdvance: true });
  v = g.view;
  assert.equal(v.club.division, 1);
  assert.equal(v.club.promoProgress, 0);
  assert.ok(v.club.trophies.includes('마왕성 탈환 챔피언'));
  assert.equal(v.club.storyMilestone.cleared, true);
});

test('Y-465 F7: 구 세이브는 매치 보드·승급 게이지·보스전을 자동 생성하고 손상 값은 거부한다', () => {
  const g = boardGame(11);
  const old = JSON.parse(serialize(g.state));
  delete old.schedule.matchBoard;
  delete old.schedule.boardNonce;
  delete old.schedule.lastBoardUnitIds;
  delete old.club.matchCount;
  delete old.club.promoProgress;
  delete old.club.freeBoard;
  const restored = deserialize(JSON.stringify(old));
  const v = exportStateView(restored);
  assert.equal(v.schedule.matchBoard.length, 3);
  assert.deepEqual(v.schedule.matchBoard, g.view.schedule.matchBoard);
  assert.equal(v.club.matchCount, 0);
  assert.equal(v.club.promoProgress, 0);
  assert.equal(v.club.freeBoard, false);
  assert.equal(v.schedule.bossChallenge.division, 4);
  const r = apply(restored, { type: 'startBoardMatch', boardId: 'm1', autoFill: true });
  assert.equal(r.ok, true);

  const corrupt = (mutate) => {
    const s = JSON.parse(serialize(g.state));
    mutate(s);
    assert.throws(() => deserialize(JSON.stringify(s)));
  };
  corrupt((s) => { s.schedule.matchBoard = 'board'; });
  corrupt((s) => { s.schedule.matchBoard = s.schedule.matchBoard.slice(0, 2); });
  corrupt((s) => { s.schedule.matchBoard[0].mapId = 'volcano'; });
  corrupt((s) => { s.schedule.matchBoard[1].size = 4; });
  corrupt((s) => { s.schedule.matchBoard[2].src = null; });
  corrupt((s) => { s.club.promoProgress = -1; });
  corrupt((s) => { s.club.promoProgress = '4'; });
  corrupt((s) => { s.club.matchCount = 1.5; });
  corrupt((s) => { s.club.freeBoard = 'yes'; });

  // 결정성: 같은 시드·같은 명령이면 보드와 결과 SHA-256이 같다
  const run = () => {
    const x = boardGame(5);
    x.command('refreshMatchBoard');
    x.command('startBoardMatch', { boardId: 'm2', autoFill: true });
    completeBattle(x);
    x.command('finishMatch');
    return sha(x);
  };
  assert.equal(run(), run());
});

test('Astra 회귀 7: 모의전 턴 미소비·보스 패배 무패널티(폼/부상 0)·battle.board 손상 거부·구 좌표 석주 탈출·promoPoints 표시', () => {
  // 1) 모의전 finishMatch({ autoAdvance: true })는 턴·주차·골드·정규전을 소비하지 않는다
  const g1 = game(7);
  const beforeWeek = g1.view.club.week;
  const beforeGold = g1.view.club.gold;
  g1.command('startMatch', { mode: 'mirror', mapId: 'pillars', autoFill: true });
  completeBattle(g1);
  g1.command('finishMatch', { autoAdvance: true });
  assert.equal(g1.view.club.week, beforeWeek);
  assert.equal(g1.view.club.gold, beforeGold);
  assert.equal(g1.view.schedule.leagueDone, false);

  // 2) 보스전 패배 시 출전 선수 폼 차감 0 · 부상 0 · 턴 미소비
  const g2 = boardGame(19);
  g2.state.club.promoProgress = 4;
  const formBefore = new Map(g2.view.roster.map((u) => [u.id, u.form]));
  const weekBefore = g2.view.club.week;
  g2.command('startBossMatch', { autoFill: true });
  // 아군 전멸(쓰러진 상태)로 패배 시나리오
  forceBattleResult(g2, 'away');
  g2.command('finishMatch', { autoAdvance: true });
  assert.equal(g2.view.club.week, weekBefore);
  assert.equal(g2.view.club.promoProgress, 4);
  for (const u of g2.view.roster) {
    assert.equal(u.form, formBefore.get(u.id), `${u.name} 보스 패배 시 폼 차감 발생`);
    assert.equal(u.injuryWeeks, 0, `${u.name} 보스 패배 시 부상 발생`);
  }

  // 3) 진행 중 보드(m0/m1/m2)·보스 정상 저장은 복원 성공, rewardGold 누락·boss 전체 누락은 예외 거부
  for (const bid of ['m0', 'm1', 'm2']) {
    const gb = boardGame(23);
    gb.command('startBoardMatch', { boardId: bid, autoFill: true });
    const okRestored = deserialize(serialize(gb.state));
    assert.equal(okRestored.battle.board.id, bid);
    const badBoard = JSON.parse(serialize(gb.state));
    delete badBoard.battle.board.rewardGold;
    assert.throws(() => deserialize(JSON.stringify(badBoard)));
  }
  const gBoss = boardGame(24);
  gBoss.state.club.promoProgress = 4;
  gBoss.command('startBossMatch', { autoFill: true });
  const okBoss = deserialize(serialize(gBoss.state));
  assert.equal(okBoss.battle.boss.division, 4);
  const missingBoss = JSON.parse(serialize(gBoss.state));
  delete missingBoss.battle.boss;
  assert.throws(() => deserialize(JSON.stringify(missingBoss)));

  // 4) 구 전장 좌표(180, 372) 석주(165, 390, r=34) 안쪽 복원 시 기둥 밖으로 밀어냄
  const g4 = game(1);
  g4.command('startMatch', { mode: 'mirror', mapId: 'pillars', autoFill: true });
  const oldPos = JSON.parse(serialize(g4.state));
  oldPos.battle.units[0].x = 180;
  oldPos.battle.units[0].y = 372;
  const r4 = deserialize(JSON.stringify(oldPos));
  const u4 = r4.battle.units[0];
  const distToPillar = Math.hypot(u4.x - 165, u4.y - 390);
  assert.ok(distToPillar >= 34 + u4.radius - 0.1, `복원 후 기둥 내부 잔류(${distToPillar})`);

  // 5) boardRewards에 승리 시 promoPoints 포함
  const g5 = boardGame(29);
  g5.command('startBoardMatch', { boardId: 'm2', autoFill: true });
  // 적 전멸 시켜 step에서 정상 종료 및 rewards 생성
  for (const u of g5.state.battle.units) {
    if (u.side === 'away') { u.hp = 0; u.alive = false; }
  }
  g5.tick();
  assert.equal(g5.view.battle.done, true);
  assert.equal(g5.view.battle.winner, 'home');
  assert.equal(g5.view.battle.rewards.promoPoints, 2);
});
