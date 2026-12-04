# 마계 투기장 구단 경영 1차 회색 상자 — 공용 API & 파일 계약 (2026-12-04, Y-461)

> **목적:** Track A(Opus 5.5 `medium` · 코어 시뮬), Track B(Gemini 4 Hydrogen `high` · 모바일 세로 UI·렌더러·VFX·SFX), Track C(Codex `gpt-6.2-sol` `medium` · 단위 테스트·30주 시뮬러너·서버)가 **각자 겹치지 않는 파일만** 병렬 구현해 1회 통합으로 완벽히 맞물리게 하는 정본 계약서다.

---

## 1. 트랙별 소유 파일 (절대 타 트랙 파일 수정 금지!)

| 트랙 | 담당 모델 | 소유 파일 |
|---|---|---|
| **Track A** | Claude Opus 5.5 (`effort: "medium"`) | `m0/arena/data.mjs`, `m0/arena/battle.mjs`, `m0/arena/club.mjs`, `m0/arena/index.mjs` |
| **Track B** | Gemini 4 Hydrogen (`thought_level: "high"`) | `web/arena.html`, `web/arena/style.css`, `web/arena/renderer.js`, `web/arena/audio.js`, `web/arena/app.js` |
| **Track C** | Codex `gpt-6.2-sol` (`reasoningEffort: "medium"`) | `m0/tests/arena-core.test.mjs`, `m0/tools/arena/sim-run.mjs`, `m0/tools/arena/server.mjs` |

- **외부 의존성 0:** 순수 ES Module (`.mjs` / `.js`), Node 22+ 및 브라우저 `<script type="module">` 공통 실행.
- **결정성 필수:** `m0/arena/*.mjs` 안에 `Math.random()`, `Date.now()`, `window`, `document` 사용 **절대 금지**. 모든 난수는 상태에 저장되는 시드 PRNG(`mulberry32` 등)로만 생성한다.

---

## 2. `m0/arena/index.mjs` 공개 API

```js
export {
  createGame,      // (opts?: { seed?: number, clubName?: string, featureUp?: { weeklyWages?: boolean } }) => state
  apply,           // (state, cmd) => { ok: boolean, reason?: string, events: GameEvent[], state }
  step,            // (state, dtSec: number) => { events: GameEvent[], state }
  exportStateView, // (state) => UIViewSnapshot (JSON-safe)
  serialize,       // (state) => string
  deserialize,     // (json: string) => state
  ARENA_W,         // 360
  ARENA_H,         // 440
  FIXED_DT,        // 1 / 30
  RACES,           // 10종
  CLASSES,         // 14종 중립 코어 직업군
  FINAL_CLASSES,   // 5종 (demonLord, hero, swordmaster, archmage, saint)
  SKILLS,          // 직업별 스킬 + 전문화 2택1(A/B) 카탈로그
  RELICS,          // 눈에 보이는 특수 효과 유물 12종+
  FACILITIES,      // 6종 시설 (hq, training, infirmary, academy, scout, vault)
  STAFF_TYPES,     // 4종 스태프 계열 (medical, scout, training, treasure)
  ORDERS,          // 감독 작전 3버튼 (charge, protect, belRoar)
  PERSONALITIES,   // 성격 11종
  SEASON_MODIFIERS,// 시즌 2+ 변형 규칙 10종+
  ROLL_TIERS,      // C, B, A, S, S+ 독자 포텐 굴림 등급표
} from './...';
```

---

## 3. 핵심 데이터 스키마 (`exportStateView(state)`)

```js
{
  seed: number,
  tick: number,
  club: {
    name: string,
    season: number,          // 1..∞
    week: number,            // 1..30 (에슬라봉 30주 달력)
    division: 4 | 3 | 2 | 1, // 4부 → 1부
    gold: number,            // 시작 1500G (적자 허용, 게임오버 없음)
    renown: number,          // 시작 100
    tomes: number,           // 아카데미 육성서
    introSeen: boolean,
    seasonModifier: { id, name, desc } | null, // 시즌 1은 null, 시즌 2부터 활성(W15 교체)
    featureUp: { weeklyWages: boolean },       // 기본 false (에슬라봉 원작 그대로), 켜면 주급 활성화
    facilities: { hq: 1, training: 1, infirmary: 1, academy: 1, scout: 1, vault: 1 }, // Lv 1..4
    staff: Array<{ id, type, name, rarity, bonusPct, desc }>, // 최대 3슬롯
    relicBag: Array<{ uid, relicId }>,
    rakazuelBrief: string,   // 이번 주 라카즈엘 한 줄 브리핑
    storyMilestone: { stage: number, title: string, goal: string, cleared: boolean },
    lastFinance: { sponsor, prize, sales, wages, net },
    recentLogs: string[],    // 최근 12줄 구단 뉴스
  },
  schedule: {
    week: number,
    nextOpponent: { clubId, name, style, power, avgLevel, previewUnits: Array<{ name, classId, finalClassId, level, row, col }> },
    leagueDone: boolean,
    league8Due: boolean,     // W8, W12, W16, W20, W23, W25(순위전)
    league8Done: boolean,
    academyDone: boolean,    // 매주 1회(건강한 3인, 폼 소모 0, Tome 2 + XP)
    cupDue: boolean,         // W26~W30 상위 8팀 결선
    cupDone: boolean,
    cupStage: string | null, // 'QF'|'SF'|'F'|null
    specialDue: boolean,     // W5, W13, W21 무료 특별대회 신청
    draftCooldown: number,   // 드래프트 컵 쿨다운(주)
    seasonSummary: object | null, // W30 종료 후 승강/개인상 결산 모달 데이터
  },
  standings: {
    divisionClubs: Array<{ clubId, name, isPlayer, style, w, d, l, pts, power }>, // 8팀
    league8Clubs: Array<{ clubId, name, isPlayer, w, d, l, pts }>,                // 6팀
  },
  roster: Array<{
    id: string,
    name: string,
    isBel: boolean,          // 구단주 겸 주장(판매 불가, 벤치 휴식 가능, 자유 전직→마왕)
    raceId: string,
    classId: string,         // 14 중립 직업군 id
    finalClassId: string | null, // 최종 전직 id
    level: number,
    xp: number,
    xpNext: number,
    stats: { hp, pwr, def, spd, mp, sp, mpRegen, spRegen },
    potentials: { hp:'D'|'C'|'B'|'A'|'S', pwr:'D'|'C'|'B'|'A'|'S', def:'D'|'C'|'B'|'A'|'S', spd:'D'|'C'|'B'|'A'|'S' },
    personalityId: string,
    form: number,            // 0..100
    injuryWeeks: number,     // 0이면 건강
    academyRestWeeks: number,// 아카데미 출전 시 다음 주 1군 휴식
    reclassWeeks: number,    // 원석 전직 훈련 중 결장 남은 주
    training: boolean,
    autoGrow: boolean,       // 라카즈엘 자동 육성 위임 토글
    skills: Array<{ skillId: string, level: number, spec: 'A'|'B'|null }>,
    inheritedSkillId: string | null, // 원석 전직 시 계승한 스킬 1개
    relics: [string | null, string | null], // relic uid 2칸
    tactics: {
      aggression: 0|1|2|3|4,
      teamwork: 0|1|2|3|4,
      targetPriority: 'nearest'|'threat'|'support'|'lowHp',
      engageRange: 'close'|'default'|'far',
      comboRole: 'opener'|'finisher'|'adaptive',
      protectBackline: boolean,
      skillTimings: Record<string, 'open'|'default'|'save'|'emergency'>,
    },
    career: { matches, wins, kills, damage, healing, mvps },
    marketValue: number,
    wage: number,
    loanedWeeks: number,     // >0이면 임대 선수
  }>,
  lineups: {
    league5: Array<{ unitId, row:0|1|2, col:0|1|2|3|4, opening }>,
    league8: Array<{ unitId, row:0|1|2, col:0|1|2|3|4, opening }>,
    academy3: Array<{ unitId, row:0|1|2, col:0|1|2|3|4, opening }>,
  },
  pendingGrowth: Array<{
    id: string,
    unitId: string,
    unitName: string,
    kind: 'statRoll' | 'skillCard' | 'specCard',
    rerolled: boolean,
    // kind === 'statRoll': cards: Array<{ stat:'hp'|'pwr'|'def'|'spd', tier:'C'|'B'|'A'|'S'|'S+', roll:number, delta:number }>
    // kind === 'skillCard': cards: Array<{ skillId, name, rarity:'T1'|'T2'|'T3'|'T4', tag, resource:'mp'|'sp', cost, desc }>
    // kind === 'specCard': skillId, skillName, branches: [{ branch:'A', name, pro, con }, { branch:'B', name, pro, con }]
    cards?: any[],
    skillId?: string,
    skillName?: string,
    branches?: any[],
  }>,
  market: {
    candidates: Array<{
      id, name, raceId, classId, isChampion, level, stats, personalityId,
      scouted: boolean,
      potentials: { hp, pwr, def, spd } | null, // scouted===false면 null
      injuryRisk: 'low'|'mid'|'high' | null,
      price: number,
      marketValue: number,
      scoutCost: number, // 250G
      watched: boolean,
      sellerClubName: string | null,
      loanFee: number,
    }>,
    relics: Array<{ id, relicId, name, rarity, price, desc }>,
    staff: Array<{ id, type, name, rarity, price, bonusPct, desc }>,
  },
  draft: null | {
    active: boolean,
    size: 3 | 5,
    phase: 'picking' | 'ready' | 'bracket' | 'claim' | 'done',
    pool: any[],
    playerPicks: any[],
    aiPicks: any[],
    round: number, // 1=QF, 2=SF, 3=Final
    won: boolean,
  },
  battle: null | {
    mode: 'league' | 'league8' | 'academy' | 'cup' | 'draft' | 'mirror',
    title: string,
    opponentName: string,
    time: number,
    maxTime: number,       // 45s
    suddenDeath: boolean,  // 컵/드래프트 연장 15s (치유 -50%, 피해 +50%)
    paused: boolean,
    speed: 1 | 2 | 3,
    queuedOrder: 'charge' | 'protect' | 'belRoar' | null,
    ordersUsed: number,
    maxOrders: number,     // 2
    orderCooldown: number, // 12s
    activeOrderBuff: { id, name, remaining } | null,
    arena: { w: 360, h: 440 },
    units: Array<{
      uid, unitId, name, side:'home'|'away', isBel, isSummon,
      raceId, classId, finalClassId, role:'tank'|'melee'|'ranged'|'support',
      x, y, vx, vy, radius,
      hp, maxHp, shield, mp, maxMp, sp, maxSp,
      alive, hitstop, flash, shake,
      casting: { skillId, name, progress, duration, radius, targetX, targetY } | null,
      primarySkillReady: boolean,
      primarySkillName: string,
      primarySkillCd: number,
      primarySkillMaxCd: number,
      targetUid: string | null,
      dmgDealt, healDone, dmgTaken, ccCount, kills,
    }>,
    projectiles: Array<{ id, side, kind:'straight'|'homing', x, y, vx, vy, tx, ty, targetUid, color, radius, trail: Array<{x,y}> }>,
    zones: Array<{ id, side, kind:'windup'|'burst'|'hazard', x, y, radius, progress, color, urgent: boolean }>,
    chainKills: { side:'home'|'away', count: number, timer: number },
    done: boolean,
    winner: 'home' | 'away' | 'draw' | null,
    mvpUnitId: string | null,
    highlightText: string, // 실제 일어난 결정적 1장면 요약
    rewards: { gold, renown, xpEach, tomes, chestText } | null,
  }
}
```

---

## 4. `apply(state, cmd)` 지원 명령 전수 목록

| 분류 | 명령 `type` & 인자 | 동작 규칙 |
|---|---|---|
| 인트로/옵션 | `dismissIntro` · `setFeatureUp { key, value }` | 인트로 닫기 / `weeklyWages` 등 스위치 전환 |
| 전투 시작/진행 | `startMatch { mode, autoFill? }` · `setBattlePause { paused }` · `setBattleSpeed { speed }` · `issueOrder { orderId }` · `finishMatch { autoAdvance? }` · `advanceWeek` | `startMatch`는 결원 시 자동 보충(또는 약한 임시 용병 1회 투입)으로 막힘 0. `issueOrder`는 일시정지 중 호출 시 `queuedOrder`로 예약 후 재개 즉시 발동. W1 데뷔전 종료 시 `pendingGrowth`에 첫 `statRoll` 1건 확정 지급! |
| 편성/전술 | `setLineup { mode, slots }` · `setUnitTactics { unitId, tactics }` · `toggleAutoGrow { unitId, enabled }` · `equipRelic { unitId, slot, relicId }` · `autoOptimizeRelics` · `assignTraining { unitId, active }` · `healUnit { unitId }` | `autoOptimizeRelics`로 유물 일괄 최적화(원작 호평 기능). |
| 성장 선택 | `chooseStatRoll { choiceId, stat }` · `rerollChoice { choiceId }` · `chooseSkillCard { choiceId, skillId }` · `chooseSpecialization { choiceId, skillId, branch }` · `useTome { unitId }` · `autoResolveGrowth { unitId? }` | `rerollChoice`는 1회 무료(또는 소액). `autoResolveGrowth`는 라카즈엘 추천으로 1명 또는 전체 일괄 처리. |
| 전직 | `reclassUnit { unitId, targetClassId, inheritSkillId? }` · `promoteFinalClass { unitId, finalClassId }` | 벨은 14중립직업 무료 자유 전직. 동료 원석 개조는 `800G` + 1주 훈련 + `inheritSkillId` 1개를 새 직업의 주 자원(MP/SP)으로 자동 환산 계승! |
| 시장/시설 | `scoutCandidate { candidateId }` · `buyCandidate { candidateId }` · `sellUnit { unitId }` · `toggleWatchlist { candidateId }` · `tradeUnit { giveUnitId, takeCandidateId, goldDelta }` · `loanCandidate { candidateId, weeks }` · `buyRelic { relicId }` · `hireStaff { staffId }` · `upgradeFacility { facilityId }` | `sellUnit`은 벨(`isBel:true`) 거부(`ok:false`). 스카우트 `250G`. |
| 드래프트 컵 | `enterDraft { size }` · `draftPick { candidateId }` · `startDraftBattle` · `claimDraftWinner { unitId }` | AI와 번갈아 픽 → 토너먼트 승리 시 드래프트 선수 1명 영입! |

---

## 5. `step(state, dtSec)` 이벤트 규격 (`events[]` — Track B 렌더러·SFX 연동)
- `{ type: 'hit', side, targetUid, x, y, amount, crit, isSkill }`
- `{ type: 'dodge', uid, x, y }`
- `{ type: 'heal', uid, x, y, amount }`
- `{ type: 'shield', uid, x, y, amount }`
- `{ type: 'skillWindup', uid, x, y, radius, name }`
- `{ type: 'skillBurst', uid, x, y, radius, name, color }`
- `{ type: 'projectile', side, x, y, kind }`
- `{ type: 'ko', uid, side, name, x, y, chainCount }`
- `{ type: 'order', orderId, name }`
- `{ type: 'battleEnd', winner, mvpName, highlightText }`

---

## 6. 검증된 SFX 파일 매핑 (`/web/assets/sfx/s4/*.ogg`, Track C 서버 마운트)
서버(`m0/tools/arena/server.mjs`, 포트 `4476`)는 `/web/assets/sfx/s4/*` 요청을 기존 검증 폴더 `C:/Users/JAEWAN/.t3/worktrees/new-game-lab/t3-d7bf35d6-7f376297d3180711/m0/web/assets/sfx/s4`로 서빙한다:
- 평타: `hit-1..3.ogg`, `swing-1..3.ogg` / 치명·스킬 타격: `hitBig-1..3.ogg`, `skillHit-1..3.ogg`, `skillHit2-1..3.ogg`
- 스킬 시전: `skillCast-1..3.ogg`, `skillCast2-1..3.ogg` / 투사체: `bolt-1..3.ogg` / 회피: `dodge-1..3.ogg` / 돌진: `dash-1..3.ogg`
- 치유: `heal-1..3.ogg` / 감독 작전·경기 시작: `horn-1..3.ogg`, `waveStart-1..3.ogg` / 킬·경보: `alarm-1..3.ogg`, `belDown-1..3.ogg`
- 레벨업·전직·업글: `levelup-1..3.ogg`, `upgrade-1..3.ogg` / UI·거래: `click-1..3.ogg`, `tab-1..3.ogg`, `bank-1..3.ogg`, `deny-1..3.ogg`
