import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { apply, createGame, exportStateView, FIXED_DT, serialize, step } from '../../arena/index.mjs';

const strategies = ['lazy', 'singleClass', 'balanced', 'weeklyWages'];
const facilityCosts = [2000, 10000, 20000, 35000];
const potentialScore = { D: 0, C: 1, B: 2, A: 3, S: 4 };
const reserve = 500;
const battleStep = 3 * FIXED_DT;

function potential(unit) {
  return Object.values(unit.potentials ?? {}).reduce((sum, grade) => sum + potentialScore[grade], 0);
}

function available(unit) {
  return unit.injuryWeeks === 0 && unit.reclassWeeks === 0 && unit.academyRestWeeks === 0;
}

function lineup(units) {
  return units.map(({ id }, index) => ({
    unitId: id,
    row: index < 3 ? 0 : 1,
    col: index < 3 ? index + 1 : index - 3,
    opening: 'default',
  }));
}

function digest(state) {
  return createHash('sha256').update(serialize(state)).digest('hex');
}

function runCampaign(seed, seasons, strategy) {
  const balanced = strategy === 'balanced' || strategy === 'weeklyWages';
  let state = createGame({ seed, featureUp: { weeklyWages: strategy === 'weeklyWages' } });
  const view = () => exportStateView(state);
  const summaries = [];
  let favoredClass;

  function command(type, args = {}) {
    const result = apply(state, { type, ...args });
    assert.equal(result.ok, true, `${type} ${JSON.stringify(args)}: ${result.reason ?? '거절됨'}`);
    state = result.state;
  }

  function fillRoster() {
    const { club, roster, market } = view();
    if (roster.length >= (balanced ? 10 : 9)) return;
    const candidates = market.candidates.filter((candidate) =>
      !candidate.isChampion && candidate.price + reserve + (balanced ? candidate.scoutCost : 0) <= club.gold &&
      (favoredClass === undefined || candidate.classId === favoredClass));
    candidates.sort((a, b) => a.price - b.price);
    if (!candidates.length) return;

    const candidate = candidates[0];
    if (balanced && !candidate.scouted) command('scoutCandidate', { candidateId: candidate.id });
    const scouted = view().market.candidates.find(({ id }) => id === candidate.id);
    if (balanced && roster.length >= 8 && potential(scouted) < 8) return;
    command('buyCandidate', { candidateId: candidate.id });
    if (!balanced) favoredClass = candidate.classId;
  }

  function manageClub() {
    if (strategy === 'lazy') return;
    fillRoster();
    if (!balanced) return;

    const { club, roster } = view();
    const trainee = roster.filter(available).sort((a, b) => potential(b) - potential(a) || a.level - b.level)[0];
    if (trainee && !trainee.training && !roster.some(({ training }) => training)) {
      command('assignTraining', { unitId: trainee.id, active: true });
    }
    if (trainee && club.tomes > 0) command('useTome', { unitId: trainee.id });

    if (club.week % 4 === 0) {
      const facilityId = ['training', 'infirmary', 'academy', 'scout', 'hq', 'vault']
        .find((id) => club.facilities[id] < 4 && club.gold >= reserve + facilityCosts[club.facilities[id] - 1]);
      if (facilityId) command('upgradeFacility', { facilityId });
    }
  }

  function selectLineup(mode, size) {
    const units = view().roster.filter(available);
    if (mode === 'academy3') {
      units.sort((a, b) => a.level - b.level || a.form - b.form);
    } else if (balanced) {
      units.sort((a, b) => b.form - a.form || b.level - a.level);
    } else {
      units.sort((a, b) => Number(b.classId === favoredClass) - Number(a.classId === favoredClass));
    }
    if (units.length < size) return false;
    command('setLineup', { mode, slots: lineup(units.slice(0, size)) });
    return true;
  }

  function playMatch(mode, orderId) {
    command('startMatch', { mode, autoFill: true });
    let orderIssued = false;

    let battle = view().battle;
    const maxCalls = Math.ceil((battle.maxTime + 15) / battleStep) + 2;
    for (let calls = 0; calls < maxCalls && !battle.done; calls++) {
      if (orderId && !orderIssued && battle.ordersUsed < battle.maxOrders && battle.homeHeat >= (battle.heatMax || 100)) {
        command('issueOrder', { orderId });
        orderIssued = true;
      }
      state = step(state, battleStep).state;
      battle = view().battle;
    }
    assert.equal(battle.done, true, `${mode} 전투가 시간 제한 안에 끝나지 않음`);
    assert.ok(['home', 'away', 'draw'].includes(battle.winner), `${mode} 결과 누락`);
    command('finishMatch', { autoAdvance: false });
    return battle.winner;
  }

  try {
    command('dismissIntro');
    for (let season = 1; season <= seasons; season++) {
      const startingDivision = view().club.division;
      let wins = 0;
      let deficitWeeks = 0;
      for (let week = 1; week <= 30; week++) {
        assert.equal(view().club.season, season);
        assert.equal(view().club.week, week);
        manageClub();
        if (strategy !== 'lazy') selectLineup('league5', 5);
        const orderId = balanced ? ['charge', 'protect', 'belRoar'][(week - 1) % 3] : undefined;
        if (playMatch('league', orderId) === 'home') wins++;

        if (balanced) {
          if (view().schedule.league8Due) {
            selectLineup('league8', 8);
            playMatch('league8', 'belRoar');
          }
          if (selectLineup('academy3', 3)) playMatch('academy');
          if (view().schedule.cupDue && !view().schedule.cupDone) playMatch('cup', orderId);
          command('autoResolveGrowth');
        }

        const wasInDebt = view().club.gold < 0;
        command('advanceWeek');
        if (wasInDebt || view().club.gold < 0) deficitWeeks++;
      }

      const { club, roster } = view();
      assert.equal(club.season, season + 1);
      assert.equal(club.week, 1);
      for (const value of [club.gold, club.renown, club.division]) assert.ok(Number.isFinite(value));
      summaries.push({
        season,
        division: `${startingDivision}→${club.division}`,
        winRate: `${(100 * wins / 30).toFixed(1)}%`,
        gold: club.gold,
        renown: club.renown,
        belLevel: roster.find(({ isBel }) => isBel).level,
        deficitWeeks,
        hash: digest(state),
      });
    }
    return { summaries };
  } catch (error) {
    const { club } = view();
    return { summaries, error: `시즌 ${club.season} W${club.week} ${error.message}` };
  }
}

function positiveInteger(value, flag) {
  const number = Number(value);
  if (!/^\d+$/.test(value) || !Number.isSafeInteger(number) || number < 1) {
    throw new Error(`${flag}에는 양의 정수를 지정하세요.`);
  }
  return number;
}

function formatTable(headers, rows) {
  const widths = headers.map((header, index) => Math.max(header.length, ...rows.map((row) => row[index].length)));
  const formatRow = (row) => row.map((cell, index) => cell.padEnd(widths[index])).join(' | ');
  return [formatRow(headers), widths.map((width) => '-'.repeat(width)).join('-+-'), ...rows.map(formatRow)].join('\n');
}

const { values } = parseArgs({
  options: {
    seeds: { type: 'string', default: '3' },
    seasons: { type: 'string', default: '2' },
    out: { type: 'string' },
  },
});
const seeds = positiveInteger(values.seeds, '--seeds');
const seasons = positiveInteger(values.seasons, '--seasons');
const rows = [];
const hashes = [];
const errors = [];

for (let seed = 1; seed <= seeds; seed++) {
  for (const strategy of strategies) {
    const first = runCampaign(seed, seasons, strategy);
    const second = runCampaign(seed, seasons, strategy);
    if (first.error) errors.push(`시드 ${seed} ${strategy} 첫 실행 ${first.error}`);
    if (second.error) errors.push(`시드 ${seed} ${strategy} 재실행 ${second.error}`);

    for (let season = 1; season <= seasons; season++) {
      const summary = first.summaries[season - 1];
      const repeated = second.summaries[season - 1];
      const same = summary && repeated && summary.hash === repeated.hash;
      if (summary && repeated && !same) errors.push(`시드 ${seed} ${strategy} 시즌 ${season} SHA-256 불일치`);
      if (summary) hashes.push(`${seed} ${strategy} S${season} ${summary.hash} ${same ? '일치' : '미확인 또는 불일치'}`);
      const errorCount = Number(!summary) + Number(!repeated) + Number(Boolean(summary && repeated && !same));
      rows.push([
        seed, strategy, season, summary?.division, summary?.winRate, summary?.gold,
        summary?.renown, summary?.belLevel, summary?.deficitWeeks, errorCount,
      ].map((value) => String(value ?? '-')));
    }
  }
}

const table = formatTable(
  ['Seed', 'Strategy', 'Season', 'Div.', 'Win %', 'Gold', 'Renown', 'Bel Lv', 'Debt weeks', 'Errors'],
  rows,
);
const report = [
  `마계 투기장 ${seeds}개 시드 × ${seasons}시즌 × ${strategies.length}전략 (각 2회 실행)`,
  '승률은 정규 리그 30경기 기준. 골드와 디비전은 다음 시즌 전환 직후 기준.',
  '', table, '', '시즌별 최종 상태 SHA-256', ...hashes,
  '', `오류 ${errors.length}건`, ...errors, '',
].join('\n');
process.stdout.write(report);
if (values.out) {
  const output = resolve(values.out);
  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, report, 'utf8');
}
if (errors.length) process.exitCode = 1;
