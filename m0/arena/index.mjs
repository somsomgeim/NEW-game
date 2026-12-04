// 마계 투기장 구단 경영 — 공개 API (계약서 docs/design/ARENA_CLUB_API_CONTRACT_2026-12-04.md §2)
// 순수 ESM · Node 22+ / 브라우저 <script type="module"> 공통. 외부 의존성 0, 완전 결정성.
//
// 사용 예:
//   const s = createGame({ seed: 7 });
//   apply(s, { type: 'startMatch', mode: 'league' });
//   step(s, 1 / 60);                 // 렌더 프레임마다(배속은 battle.speed로 처리)
//   apply(s, { type: 'finishMatch' }); // 끝나지 않았으면 끝까지 빨리 감은 뒤 정산
//   apply(s, { type: 'advanceWeek' });
//
// 메모:
// - apply/step은 state를 제자리에서 갱신하고 같은 state를 돌려준다.
// - finishMatch { autoAdvance: true }는 정산 뒤 advanceWeek까지 이어서 실행한다.
// - 계약 외 보조 명령: enterSpecial { tournamentId } (W5/13/21 무료 특별대회 신청), dismissSeasonSummary.

import {
  createGame as createGameImpl,
  applyCommand,
  stepGame,
  exportView,
  serializeState,
  deserializeState,
} from './club.mjs';

export { ARENA_W, ARENA_H, FIXED_DT } from './battle.mjs';
export {
  RACES,
  CLASSES,
  FINAL_CLASSES,
  SKILLS,
  RELICS,
  FACILITIES,
  STAFF_TYPES,
  ORDERS,
  PERSONALITIES,
  SEASON_MODIFIERS,
  ROLL_TIERS,
  RIVAL_CLUBS,
  STYLES,
} from './data.mjs';

export function createGame(opts) {
  return createGameImpl(opts || {});
}

export function apply(state, cmd) {
  const r = applyCommand(state, cmd);
  return { ok: r.ok, reason: r.reason, events: r.events || [], state, ...(r.queued != null ? { queued: r.queued } : {}) };
}

export function step(state, dtSec) {
  return stepGame(state, dtSec);
}

export function exportStateView(state) {
  return exportView(state);
}

export function serialize(state) {
  return serializeState(state);
}

export function deserialize(json) {
  return deserializeState(json);
}
