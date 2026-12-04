import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { test } from 'node:test';
import { apply, createGame, deserialize, exportStateView, FIXED_DT, serialize, step } from '../arena/index.mjs';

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
  assert.equal(view.club.seasonModifier, null);
});

test('동일 시드와 명령·전투 기록의 직렬화 SHA-256이 같다', () => {
  function replay() {
    const simulation = game();
    simulation.command('dismissIntro');
    simulation.command('startMatch', { mode: 'league' });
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

test('5v5 데뷔전은 45초 이내 완주하고 타격·스킬·종료 이벤트와 MVP를 남긴다', () => {
  const simulation = game();
  const { battle, events } = league(simulation);
  assert.equal(battle.mode, 'league');
  assert.equal(battle.maxTime, 45);
  assert.ok(battle.time > 0 && battle.time <= 45 + FIXED_DT);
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

for (const orderId of orderIds) {
  test(`${orderId} 작전은 일시정지 중 예약되고 재개 시 한 번 발동한다`, () => {
    const simulation = game();
    simulation.command('startMatch', { mode: 'league' });
    simulation.command('setBattlePause', { paused: true });
    const time = simulation.view.battle.time;
    simulation.command('issueOrder', { orderId });
    assert.equal(simulation.view.battle.queuedOrder, orderId);
    assert.equal(simulation.view.battle.ordersUsed, 0);
    assert.deepEqual(simulation.tick(3 * FIXED_DT), []);
    assert.equal(simulation.view.battle.time, time);
    const events = [...simulation.command('setBattlePause', { paused: false }), ...simulation.tick()];
    assert.equal(simulation.view.battle.queuedOrder, null);
    assert.equal(simulation.view.battle.ordersUsed, 1);
    assert.equal(events.filter((event) => event.type === 'order' && event.orderId === orderId).length, 1);
  });
}

test('감독 작전은 버튼 전체가 12초 쿨타임과 경기당 2회를 공유한다', () => {
  const simulation = game();
  simulation.command('startMatch', { mode: 'league' });
  assert.equal(simulation.view.battle.maxOrders, 2);
  simulation.command('issueOrder', { orderId: 'charge' });
  assert.equal(simulation.view.battle.orderCooldown, 12);
  simulation.reject({ type: 'issueOrder', orderId: 'protect' });
  for (let frame = 0; frame < 119; frame++) simulation.tick(3 * FIXED_DT);
  simulation.reject({ type: 'issueOrder', orderId: 'protect' });
  simulation.tick(6 * FIXED_DT);
  simulation.command('issueOrder', { orderId: 'protect' });
  assert.equal(simulation.view.battle.ordersUsed, 2);
  for (let frame = 0; frame < 121; frame++) simulation.tick(3 * FIXED_DT);
  assert.equal(simulation.view.battle.done, false, '3번째 작전을 거절할 때 전투 진행 중이어야 함');
  simulation.reject({ type: 'issueOrder', orderId: 'belRoar' });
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
      simulation.command('issueOrder', { orderId: 'charge' });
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
  simulation.tick();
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
