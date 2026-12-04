# FUN-1 · 1막 회색 상자 재미 구조 보강 — 기획·구현 명세 (2026-11-27, Y-411)

근거: Astra 6.2 상용 재미 감사(`C:/ArcaneScratch/redteam-astra-1127/REDTEAM_COMMERCIAL_FUN_AUDIT.md`, 4.4/10) · 사용자 확정 Y-411 · 코드 기준 `api-impl-1124` = `ffa0e6eb`(경로는 모두 `m0/` 아래).
판 이름표: **회색 상자**(칸·화살표·막대·글만. 그림·소리 마감은 3단계). 값은 모두 **(시안)** — 봇 수치 목표 없음(C10·Y-359).

## 0. 공통 규칙 (어기면 반려)
- **스위치 하나 `features.fun1`.** 모든 시뮬 규칙은 `fun1On(state)` 뒤에만. 상태 칸(`state.fun1`·`dayStats.fun1*`·`adv.fun1`·`monster.ration`·`monster.drill`)은 **켠 판에서 처음 쓸 때만** 만든다 → 끈 판 지문 불변.
- **새 판만 켬:** `web/switches.mjs` SWITCHES에 `fun1`(기본 끔) + BUNDLES `play2`·`econ4`에 `'fun1'` + `web/fun1/switch.mjs withFun1(config)`를 `web/play-config.mjs playConfig` 끝에 감쌈(경제 2판 판만). **`LATE_FEATURE_IDS`·`M0FINISH_IDS`에 넣지 않는다**(옛 저장은 올리지 않음 = 끔).
- **재생 불변:** `node m0/tools/replay-check.mjs <사용자 기록>` 지문 `cdb2a34b`·`660459cc` 그대로. 기존 시험 1,120개 0실패 유지.
- **구조:** `sim → web` 참조 0, `web` 순환 0, 모든 파일 1,000줄 이하. `sim/systems/traps.mjs`(991)·`monsters.mjs`(952)·`web/events.mjs`(910)는 **한 줄도 늘리지 않는다**. 새 시뮬 = `sim/systems/fun1/*` + `sim/data/fun1.mjs`, 새 화면 = `web/fun1/*`. 기존 파일은 아래 「연결점 고침」 표의 훅 몇 줄만.
- **글:** 새 문자열은 전부 `web/i18n/fun1/{ko,en,ja,zh-CN}.mjs`(`fun1Ko` 등을 본 사전 끝에 펼침, 키 `fun1.*`·`guest.*`). 시뮬 사건·결산에는 키와 숫자만. `i18n-check`·`text-check`·`hangul-guard` 통과, 용어는 `tools/glossary_m0.json`(Y-351·Y-352).
- 순서 표 `sim/order.mjs`에 새 이름을 반드시 넣는다: SYSTEM_ORDER `fun1Enter`(`endlessGuest` 뒤)·`fun1Rouse`(`bossRouse` 바로 뒤)·`fun1Tick`(`branchTick` 뒤), dayStart `fun1`(`varMods` 뒤), dayEnd `fun1`(`dayflow` **앞**).

## 1. 헷갈리기 쉬운 것
- 축소·숨기기 금지(Y-411 ②): 농사·화덕·훈련장은 **선택과 결과가 보이게 키운다**. 밭·화덕·훈련장 짓기 틀(Y-325·Y-349 ⑪·Y-363 ①)은 그대로.
- 직접 조작은 집사 중심(Y-404) 그대로. 감속은 「볼 시간」만 주고 새 조작을 만들지 않는다.
- 낮밤·피로·0장 되살리지 않음(Y-394~396). 종류별 개별 추격 행동 추가 금지(Y-331). 역할은 **고르는 것**이지 종에 못 박지 않는다(Y-195·Y-333).
- 평일 옆굴(V2 `sideTunnel`)·승급전 굴(`bossBreach`)·부축(`rouse` 시전)은 **이미 있다** — 새로 짜지 말고 꽂는다.
- 재도전은 「그날 되돌리기」(`retry`, 아침 사본 = 재배치 단계)를 쓴다. 새 저장 방식 금지.

## 2. 자료 `sim/data/fun1.mjs` (한 곳, 전부 시안)
```js
export const FUN1 = {
  rehearsal: { order: ['shield', 'pair', 'side'],            // 1장 n번째 큰 날(bigDay) → 예습 종류. 승급 뒤·끝없는 침공은 없음
    shield: { job: 'warrior', taken: 250, down: sec(3) },    // 앞에서 온 공격 25%만, 밀림·구덩이·묶임이면 3초 내려감(TRIAL.guard와 같은 값)
    pair: { jobs: ['warrior', 'cleric'], wound: 500, range: 4, cast: sec(3), heal: 500 }, // TRIAL.rouse와 같은 값
    side: { goals: ['treasure', 'lord'] } },                 // (씨앗 + 날) % 2
  branch: { minLevel: 2, need: { spike: 40, pit: 12 }, fromDay: 4, guaranteeDay: 5 },
  call: { holdMax: sec(20) },
  ration: { garnish: 1, menus: {
    wall: { crop: 'mushroom', hurt: 800 },                   // 전열: 받는 피해 80%
    run: { crop: 'moonradish', speed: 1250, work: 1250 },    // 기동·운반
    bite: { crop: 'shadowbarley', attack: 1150, noHeal: sec(3) } } }, // 화력·회복 저지
  drill: { grad: sec(120), courses: { hold: { pinned: 1333 }, escort: { range: 4, carry: 2000 } } },
  guests: { fromDay: 8, untilDay: 10 },
};
```

## 3. 축 ① 평일 예습 + 시험 원인 칸·재도전 (지키기·막기)
**3.1 예습 3종** — `sim/systems/fun1/rehearsal.mjs`. 대상: `state.stage === 0 && !state.endless && !promoDay`인 날 중 `bigDay(state, day)`(variables.mjs)가 참인 **n번째 큰 날**(1일째부터 셈 → 표대로면 3·6·9일). 하루 시작 훅 `fun1`에서 큰 무리 일정(`rank === 'horde'`)을 고친다(인원 그대로, 바꿔 넣기).

| 큰 날 | 넣는 것 | 규칙(시험과 같은 동사) | 놓치면 |
|---|---|---|---|
| 첫째 `shield` | 큰 무리 맨 앞 전사 1명 → `spec.fun1 = 'shield'`, 세기는 그날 정예 전사 값 | 걷는 쪽(앞)에서 온 집사·몬스터·마왕님·벽 함정 피해 25%. 바닥 함정은 그대로. 밀림(`registerPushHook`)·구덩이/묶임(`trappedUntil`·`heldUntil`) 때 3초 내려감. 구현 = `registerHurtMod` + `fun1Tick`에서 걷는 쪽 갱신(trial.mjs 방패 셈과 같은 식, 3인조 코드는 안 건드림) | 보통 정예 하나가 더 들어온 것과 같음 |
| 둘째 `pair` | 큰 무리 2명 → 부상병(`pairA`, 들어올 때 체력 50%)·부축병(`pairB`, A를 따름 `followTag`) | A가 쓰러지는 틱에 B가 4칸 안·시전 중 아님이면 A는 `down`, B가 `startCast(…, 'rouse', 3초, { who })`. 끝나면 체력 50%로 한 번 일어남(기존 `registerCastDone('rouse')`가 처리). 밀기·구덩이·초음파·묶임으로 끊김(이미 제어 전용 시전). 끊기면 A 그대로 쓰러짐. 시스템 `fun1Rouse`는 `bossRouse` 바로 뒤(쓰러짐 처리 앞) | 정예 하나가 한 번 되살아남 |
| 셋째 `side` | 그날 옆굴(`state.sideTunnel`, 이미 있음)로 오는 몫(`spec.side`)의 목적을 하나로 통일 | 목적 = `treasure`/`lord` 중 씨앗으로 하나. 굴 자리·목적·인원을 사건 `fun1SidePlan`으로 냄(재배치 내내 판 위 마커) | 엑스트라 몫만큼 창고 조금 털림 또는 옥좌 조금 맞음 → 하루 계속 |

- 들어온 틱(`fun1Enter`): `spec.fun1`을 `adv.fun1 = { kind, … }`로 옮기고 사건 `fun1Rehearse { kind, id, cell }`.
- 예고: 결산 `summary.fun1Next = { kind, day }`(내일이 예습 날이면), 하루 시작 사건 `fun1RehearseDay { kind }`.
- 1~3일 구간 값은 그대로 두되 첫째 큰 날(3일)에 방패병 1명이 **바뀌어** 들어간다 — fun1 켠 판의 tut·grow 구간 지문은 새로 찍는다(끈 판 지문 그대로).

**3.2 시험 원인 기록** — `sim/systems/fun1/examlog.mjs`. 승급전 날만 `state.dayStats.fun1Exam = { firsts: [] }`에 종류별 **첫 번째**를 적는다(판은 안 바꿈, `fun1Tick`에서 그 틱 사건을 읽음).

| kind | 적는 때(사건) | 칸 |
|---|---|---|
| `bypass` | `breachOpen` 뒤 보스가 함정 피해·몬스터 접촉 없이 옥좌 6칸(`BREACH.keep`) 안에 든 틱 | `promotion.breach.at` |
| `rouse` | `roused` | 일어난 칸 |
| `bandage` | `bandaged` | 시전 칸 |
| `chargeShove` / `chargeLord` | `chargeShove` / `chargeLord` | 밀쳐진 몬스터 칸 / 토비 칸 |
| `hush` | `hush`(성공) | 모모 칸 |
| `bigLoot` | `bigLoot` 뒤 덩크 탈출 | 턴 창고 칸 |

- 결산 훅(`registerSummaryExtra`): `summary.fun1Exam = { failed, why: 'lord'|'escaped'|'bossGone', cause: { kind, cell, tick } | null, firsts }`. `cause` = `firsts` 중 **가장 이른 틱**(Y-411 「최초」). 승리한 날도 `failed: false`로 넣어 「막아 낸 것」을 보여 준다.

**3.3 아침 배치 고쳐 재도전** — 명령 `examRetry`(phases `['summary', 'defeat']`, feature `fun1`): `summary.fun1Exam.failed && state.morning`일 때만. `dayflow.mjs`의 `retry` 본문을 `export function retryDay(state)`로 내보내 그대로 부른 뒤 `state.fun1.examMark = { kind, cell }`를 적는다(다음 `startDay`에 지움).
- **시험은 그대로 유지:** `m0b/promotion.mjs` `onRetry`의 「그대로 다시 싸운다」 갈래(지금 `promo.revisit && u1Pack`) 조건에 `|| morning.config.features.fun1`을 더한다 → 판돈·날짜·굴 자리가 남고 재배치 단계로 돌아옴(판돈은 아침 사본에 이미 빠져 있음). 기존 `retry`(패배 창 Enter)도 같은 결과.
- 되돌아간 재배치 화면: `examMark` 칸에 고리 + 한 줄, 굴 예정 자리 마커는 기존 `breach-ui` 그대로.

## 4. 축 ② 갈래 앞당김 + 드래그 연속 설치 (키우기·막기)
**4.1 갈래** — `sim/systems/fun1/branch-early.mjs`. `m1loop/branch.mjs`에 훅 하나 `registerBranchTune(fn)`: `fn(state, kind) → { need?, minLevel? } | null`을 `progress()`·`branchInfo()`·`branchOf()`가 읽게 한다(없으면 `BRANCH` 값 그대로).
- fun1 + `stage === 0`: 가시·구덩이 과제 `need` 40·12, 걸리는 Lv 2(시안). 과제 문구·갈래 4종(강철/독, 깊은/가시)·고르면 그 판 고정(Y-369·Y-371)은 그대로.
- 과제 셈은 `fromDay`(4일째)부터만 오른다(1~3일 튜토리얼에 갈래 창이 뜨지 않게).
- **보장:** `guaranteeDay`(5일째) 하루 끝 훅 `fun1`에서 아직 하나도 안 열렸으면 진행 비율이 가장 높은 종류(같으면 가시)를 연다 — 사건 `branchOpen { kind, early: true }`.
- 결산: `summary.fun1Branch = { pending: [열렸고 안 고른 kind], trial: { warrior, cleric, pit? } }` — `trial`은 내일 본대(`forecast`) 인원에서 「그 갈래가 답이 되는 적」 수(전사 = 강철, 성직자 = 독, 무리 크기 = 구덩이).
- 감사에서 갈래가 두 번 열렸는데 고른 명령 0회였다 → **결산에서 반드시 눈앞에 온다**(5.B `branch-prompt.mjs`). 건너뛰기는 가능(다음 결산에 다시 뜸).

**4.2 드래그 연속 설치** — 화면만(`web/design/press.mjs` + `web/fun1/drag-buy.mjs`). 지금 끌기 칠하기(`paintMode`)는 파기 표시·벽만 된다.
- 함정 카드를 든 상태에서 누른 첫 칸은 **지금과 완전히 같게** `apply(cmd)`. 그 명령이 `placeTrap`이면 `paintMode = 'placeTrap'`으로 두고, 끄는 동안 새 칸마다 `apply(cmd, true)`(원클릭 사기 `buyAndPlace` 경로 포함, 칸마다 `recordUndo` → Ctrl+Z 한 칸씩 그대로).
- 골드 부족·거절이 나온 첫 칸에서 그 끌기는 멈추고 이유 한 번만. 끄는 동안 마우스 곁에 `−N골드 · k칸`(`drag-buy.mjs runningTotal`). 벽 함정은 처음 누른 방향을 유지.
- 스위치 `fun1drag`(화면 스위치, play2 묶음) — 끄면 예전 그대로.

## 5. 축 ③ 핵심 순간 자동 감속 + 다음 무리 호출 (보기·모으기)
**5.1 자동 감속** — 화면만 `web/fun1/focus.mjs`(배속은 `V.speed` 화면 값이라 기록·재생과 무관).
- 걸리는 사건: `castStart` 중 `kind ∈ { rouse, bandage, charge }`, `sideOpen`, `breachOpen`, 그리고 `fun1Rehearse`(첫 등장). 
- 동작: `V.speed`가 1배 단추(`tempoOf(1)`)보다 빠를 때만 `V.slowBase = V.speed; V.speed = tempoOf(1)`로 **실시간 2.5초**, 끝나면 원래 배속. 그 칸에 고리(굵은 원 + 이름 글)와 화면 밖이면 기존 `camalert` 화살표. 연속 발동 최소 간격 8초(같은 시전 반복으로 계속 느려지지 않게).
- 바로 풀기: 배속 단추·숫자 키·Space(→ `input.mjs setSpeed`/`togglePause`가 `focusCancel()` 호출). `V.slowBase` 쓰는 법은 `web/tutor/chapter.mjs` 218~244줄과 같게(풀 때 플레이어가 고른 배속을 덮지 않음).
- 설정 `web/settings-ui.mjs`에 토글 「핵심 순간 자동 감속」(`prefs.focusSlow`, 기본 켬).

**5.2 다음 무리 호출** — `sim/systems/fun1/call.mjs` + `rush.mjs` 훅 둘: `registerRushHold(fn)`(참이면 이번 틱 자동 당기기를 미룸), `export function rushNow(state)`(틈을 0으로 두고 `rushNext` 한 번).
- 자동 당기기 미룸: 판이 비었고 **떨굼이 바닥에 남아 있는 동안** 최대 `holdMax`(20초)까지 자동으로 부르지 않는다(판이 빈 틱은 `state.fun1.emptyAt`). 떨굼이 다 주워지면 기존 틈(3~8초) 그대로.
- 명령 `callNext`(phases `['play']`, feature `fun1`): 판이 비었고 `rushNext`의 기존 금지 조건(숨 고르기·하루 창 끝·첫 적 전)이 아니면 `rushNow`. 거절 사유 `notEmpty`·`guarded`. 성공 사건은 기존 `rushNext { how }` + `fun1Called`.
- 실익의 양쪽: **기다리면** 집사가 안전하게 다 나른다(다음 무리의 도적·짐꾼에게 안 밟힘) / **부르면** 그날 더 많은 적 = 더 많은 수입(`dayStats.rushAdded`). 덤 보상·벌 숫자는 넣지 않는다.
- 화면 `web/fun1/call-ui.mjs`: 판이 비면 하루 막대 곁 단추 「다음 무리 부르기」 + 남은 자동 대기 초 + 바닥 떨굼 수. 단축키는 `keyhelp-ui.mjs`에서 비어 있는 키 하나(제안 `N`)를 확인해 등록.

## 6. 축 ④ 농사·화덕·훈련장·공로 (키우기·모으기)
**6.1 전투 배식 메뉴** — `sim/systems/fun1/ration.mjs`. 밭 3종 → 메뉴 3종, **오늘 무엇을 먹이나**가 전선을 바꾼다.

| 메뉴 | 작물 | 먹은 몬스터(다음 끼니까지) | 전선 역할 |
|---|---|---|---|
| `wall` 든든한 버섯찜 | 버섯 | 받는 피해 80%(`registerMonsterPower` `hurt`) | 전열 몸막기 |
| `run` 달빛무 꼬치 | 달빛무 | 걸음·일 125%(`speed`·`work`) | 수집·운반·예비대 이동 |
| `bite` 그림자보리 매운죽 | 그림자보리 | 공격 115% + 맞은 적 3초 회복 불가(`adv.noHealUntil` — 붕대·기도·부축 회복 저지, 기존 `bandageGate`가 읽음) | 화력·회복 저지 |

- 명령 `setRation { menu: 'auto' | 'wall' | 'run' | 'bite' }`(phases `['reposition', 'play', 'summary']`). 상태 `state.fun1.ration = { menu, today }`. 기본 `auto`: 하루 시작에 `today`를 정함 — 승급전·둘째 큰 날(부축) = `bite`, 그 밖 큰 날 = `wall`, 평일 = 재고가 가장 많은 작물의 메뉴. 그 작물 재고가 0이면 재고 많은 순으로 내려감.
- 화덕(`m1/stove.mjs`): 훅 `registerStoveCrop(fn)` 추가 — 재료로 받아 오는 작물을 버섯 고정에서 `fn(state)`로(없으면 버섯). fun1은 `today` 메뉴 작물, 없으면 재고 최다 작물 → **세 작물이 모두 화덕으로 탄다**(400개 쌓이던 재고 해소).
- 배식: 요리를 먹어 `monster.fed === 'feast'`가 된 직후 그 메뉴 작물 `garnish`(1)개를 더 쓰고 `monster.ration = today`. 작물이 없으면 그냥 잔치(역할 효과 없음). 요리를 못 먹은 끼니엔 `ration` 지움. 사건 `fun1Ration { menu, fed, of }`(끼니마다 한 번). 요리가 싸우는 몬스터부터 도는 규칙(`feastGuard`·`morningFeast`)은 그대로.
- 결산 `summary.fun1Ration = { menu, dishes, fed, short: [모자랐던 작물] }`.

**6.2 훈련장 = 수련 과정** — `sim/systems/fun1/drill.mjs`(기존 `econ4/training.mjs`의 경험치·값·자리는 그대로).
- 명령 `setDrill { id: 훈련장 설비 id, course: 'hold' | 'escort' }`(기본 `hold`). 방 안에서 훈련한 틱이 몬스터에 `monster.drillAt[course]`로 쌓이고 `grad`(120초)에 닿으면 **수료**: `monster.drill = course`(하나만, 다른 과정을 수료하면 바뀜) + 사건 `fun1Drilled { id, course }`.
- `hold` 전열 붙들기: 이 몬스터와 붙어 싸우는 적에게 들어가는 「붙잡힌 표적」 엮임이 1.5배 → 2배(`registerTrapVictim`에서 ×1333, 엮임 훅 뒤) + 토비 돌파에 밀쳐지지 않음(`trial.mjs braced()`에 `|| monster.drill === 'hold'` — fun1 판만).
- `escort` 창고 호위: 창고 4칸 안에 서 있는 동안 **짐을 든 적**(`adv.carrying`)에게 주는 피해 2배(`registerHurtMod`, `source.side === 'monster'`).
- **방치 해결:** 훈련장에 빈 자리가 있고 맡은 몬스터가 0이면 `summary.fun1Drill = { rooms: [{ id, free, pick }] }` — `pick` = 권장 한 마리(전투 업무·수료 없음·Lv 가장 낮음, 같으면 id). 화면이 원클릭으로 기존 명령 `setTactic { id: pick, key: 'site', value: 방 id }`를 보낸다. 완공 사건 때도 같은 단추. **말없이 자동 입소는 하지 않는다**(전열에서 한 마리 빼는 비용은 플레이어 결정).

**6.3 몬스터 공로** — `sim/systems/fun1/honor.mjs`(기록만). `state.dayStats.fun1Honor[몬스터 id] = { hold, assist, assistKills, saved }`.
- `hold`: 그 몬스터를 표적으로 서서 싸우는 적이 1명 이상인 틱 수(`adv.target.k === 'm' && standing(adv)` — 「붙잡힌 표적」과 같은 판정).
- `assist`·`assistKills`: 그렇게 붙들린 적이 **함정**에게 받은 피해·처치(`registerTrapVictim`·`onAdventurerDeath`).
- `saved`: 그 몬스터가 붙들었거나 마무리한 적이 쓰러지며 떨군 짐(골드·마력) 합.
- 결산 `summary.fun1Honor = [{ id, name키, hold초, assist, assistKills, saved, ration, drill }]`(붙든 초 내림차순, 위 5줄).

## 7. 축 ⑤ 1장 후반 손님 카드 맛보기 (다음 장 약속)
`sim/data/m1loop.mjs` GUESTS 끝에 2장 추가(`needs: 'fun1'`, `stage: [0, 0]`, `fromDay: 8`, `untilDay: 10` — `guest.mjs guestPool`에 「결산 날이 범위 안」 검사 2줄). 규칙은 `sim/systems/fun1/guests.mjs`. 본편 영구 해금(2장 두 문·용수철 판 = 2장 승급 보상)은 **그대로**.

| id | 카드 | 그날 한 번 일어나는 일 |
|---|---|---|
| `feint` 양동 정찰대 | 전사 2·도적 2, 위험 2 | 절반은 정문, 절반은 얕은 옆굴(`breachPlan(state, SIDE.depth)`)로 **같은 시각**에 들어옴. 그날 옆굴이 이미 있으면 그 굴을 씀. 굴은 하루 끝에 메워짐(기존 규칙) → 2장 「두 문 양동」 맛보기 |
| `springLoan` 용수철 상인의 계약 | 전사 2·짐꾼 2, 위험 2 | 고르는 순간(`onGuestChoose` after) 재고에 용수철 판 1개(`loan: true`)가 들어와 다음 날 재배치에 놓을 수 있음. 그날 하루 끝에 놓였든 재고든 **회수**(사건 `fun1LoanBack`). 카드를 바꾸면 즉시 회수. 살 수는 없음 → 3장 「벽 너머 던지기」 맛보기 |

- 용수철 잠금 풀기: `systems/chapter.mjs` 54줄 보상 잠금에 「대여 중인 종류는 놓기만 허용」 예외(`loanKind(state, kind)` 훅). 사기·강화는 잠금 그대로.

## 8. 연결점 고침(기존 파일 — 이 표 밖은 손대지 않음)
| 파일 | 고침 | 묶음 |
|---|---|---|
| `sim/systems/index.mjs` · `sim/order.mjs` | `./fun1/index.mjs` 불러오기 · 순서 이름 5개 | 1A |
| `sim/systems/m1loop/branch.mjs` | `registerBranchTune` + 읽는 3곳 | 1A |
| `sim/systems/m1loop/trial.mjs` | `braced()` 한 줄 | 1A |
| `sim/systems/m0b/promotion.mjs` | `onRetry` 조건 한 줄 | 1A |
| `sim/systems/dayflow.mjs` | `export function retryDay` | 1A |
| `sim/systems/rush.mjs` | `registerRushHold` · `rushNow` | 1A |
| `sim/systems/m1/stove.mjs` | `registerStoveCrop`(버섯 고정 3곳) | 1A |
| `sim/systems/chapter.mjs` · `m1loop/guest.mjs` · `data/m1loop.mjs` | 대여 예외 · 날 범위 · 카드 2장 | 1A |
| `web/switches.mjs` · `web/play-config.mjs` · `web/main.mjs` | 스위치·묶음 · `withFun1` · `initFun1()` 한 줄 | 1B |
| `web/design/press.mjs` | 끌기 칠하기에 `placeTrap` | 1B |
| `web/day-report.mjs` · `web/dayflow-ui.mjs` | 결산 첫 카드 위 공로 줄·시험 원인 카드·갈래 고르기 카드 끼움 · 패배 창에 원인 줄과 단추 | 1B |
| `web/input.mjs` · `web/settings-ui.mjs` · `web/keyhelp-ui.mjs` | 감속 풀기·호출 키 · 토글 · 키 표 | 1B |
| `web/econ4/training-ui.mjs` · `web/m1a-stove.mjs` | 과정·입소 단추 · 메뉴 단추 진입 | 1B |
| `web/i18n/{ko,en,ja,zh-CN}.mjs` | `fun1` 사전 펼침 한 줄씩 | 1B |

## 9. 구현 분할 · 인터페이스 계약
**FUN-1A(시뮬 + 회귀 시험)** — 새 파일: `sim/data/fun1.mjs`, `sim/systems/fun1/{index,common,rehearsal,examlog,branch-early,call,ration,drill,honor,guests}.mjs`, `tests/fun1-a-{rehearsal,exam,branch,call,ration,drill,honor,guests,off}.test.mjs`(`off` = 끈 판 지문·사건 0). `sim/`·`tests/`만 건드림. 시험 판은 시뮬 설정에 `fun1: true`를 직접 줌(웹 스위치에 기대지 않음).
**FUN-1B(화면 + 화면 시험)** — 새 파일: `web/fun1/{switch,index,rehearsal-ui,exam-ui,branch-prompt,drag-buy,focus,call-ui,ration-ui,drill-ui,honor-card,taste-ui}.mjs`, `web/i18n/fun1/{ko,en,ja,zh-CN}.mjs`, `tests/fun1-b-{switch,focus,drag,i18n}.test.mjs`. `web/`·`tests/`만 건드림. 아래 계약만 지키면 1A와 **병렬** 가능, 합칠 때는 1A → 1B 차례.

| 종류 | 이름 | 모양 |
|---|---|---|
| 명령 | `examRetry` · `callNext` · `setRation { menu }` · `setDrill { id, course }` | 거절 사유 `featureOff`·`noSnapshot`·`notEmpty`·`guarded`·`badValue`·`noTarget` |
| 기존 명령 재사용 | `chooseBranch` · `chooseGuest` · `setTactic(site)` · `placeTrap` · `retry` | 그대로 |
| 사건 | `fun1RehearseDay { kind }` · `fun1Rehearse { kind, id, cell }` · `fun1SidePlan { at, hole, goal, count }` · `fun1Called` · `fun1Ration { menu, fed, of }` · `fun1Drilled { id, course }` · `fun1LoanBack { kind }` · `branchOpen { kind, early }` | 칸·id·키만(글 없음) |
| 결산 칸 | `fun1Next` · `fun1Exam` · `fun1Branch` · `fun1Ration` · `fun1Drill` · `fun1Honor` | 3~6절 정의 그대로 |
| 판 읽기(화면용, 판 안 바꿈) | `fun1On(state)` · `rehearsalOf(state, day)` · `rationInfo(state)` · `drillInfo(state, 방 id)` · `canCallNext(state)` · `state.fun1.examMark` | `sim/systems/fun1/*`에서 내보냄 |
| i18n 키 | `fun1.rehearse.{shield,pair,side}.{name,tip}` · `fun1.exam.cause.{bypass,rouse,bandage,chargeShove,chargeLord,hush,bigLoot}` · `fun1.exam.retry` · `fun1.branch.{prompt,trial}` · `fun1.drag.total` · `fun1.focus.{ring.*,setting}` · `fun1.call.{btn,wait,drops}` · `fun1.ration.{wall,run,bite,auto}.{name,effect}` · `fun1.drill.{hold,escort}.{name,effect}` · `fun1.drill.enroll` · `fun1.honor.{title,hold,assist,saved}` · `guest.{feint,springLoan}.{name,text,cond}` | 4언어 같은 키 집합 |

화면 배치(회색 상자): 결산 맨 위 = 공로 줄(이름·붙든 초·연계 피해/처치·지킨 짐) → 시험 원인 카드(시험 날만, 「아침 배치 고쳐 재도전」 단추 → `examRetry`, 「칸 보기」는 기존 돌파 경로 보기 `peek` 방식) → 갈래 고르기 카드 → 기존 카드들. 아침(재배치) = 오늘의 예습 한 줄 + 판 위 마커 · 배식 메뉴 단추(화덕 창과 하루 시작 단추 곁) · 훈련장 빈 자리 배지.

## 10. 확인 순서(묶음마다) — 추측하지 말고 열어 볼 곳
1. 급식 두 경로(`growth.mjs feedMonsters` 아침 · `econ/econ.mjs` 221~255줄 끼니)에서 `registerFeedAfter`가 둘 다 불리는지. 아니면 끼니 루프에 훅 호출 한 줄.
2. `kindEnabled`가 `placeTrap`·`buyTrap` 어디서 불리는지(대여품: 놓기만 통과). 용수철 판 동작(`m2e/traps3.mjs`)이 `stage 0`에서도 도는지.
3. 쓰러짐 처리 순서: `SYSTEM_ORDER`에서 `bossRouse`와 죽음 처리의 앞뒤(둘째 큰 날 부축이 여기에 기댐).
4. 사건 구독은 `web/m1loop/trial-ui.mjs`·`breach-ui.mjs`가 쓰는 방식 그대로(새 구독 틀 금지).
5. `ECON4_FEATURES`와 `V4_FEATURE_IDS`가 같아야 한다는 시험이 있으면 fun1은 `withFun1` 경로라 해당 없음을 확인.
- 매 고침: `npm test` · `node tools/arch-check.mjs` · `node tools/i18n-check.mjs` · `node tools/replay-check.mjs <기록 2건>` · `npm run verify-pack -- --seg tut`·`grow`·`boss`. 묶음 끝: `verify-pack:full` + 4461 화면에서 사람처럼 1~11일 직접 플레이(ego lite). 시뮬을 바꿨으니 커밋 직후 `make-saves`.

## 11. 사람 플레이 판정 기준(봇 수치 목표 금지 — 축마다 한 줄)
1. **예습·재도전:** 첫 시험에서 진 사람이 원인을 자기 말로 말하고, 재도전 아침에 **실제로 다른 칸**을 고쳐 다른 결과를 낸다(예비대를 미리 옮겨 부축을 끊거나 길을 가름).
2. **갈래·드래그:** 4~5일째에 「나는 ○○ 갈래」라고 말하고 다음 날 사는 함정이나 동선이 달라진다. 긴 줄 깔기가 끌기 한두 번으로 끝난다.
3. **감속·호출:** 맨 위 배속에서도 부축·돌격을 **보고** 끊으려는 손이 나온다. 「집사를 왜 그쪽에 보냈나」「왜 지금 불렀나」에 답이 있다.
4. **농사·화덕·훈련·공로:** 오늘 메뉴와 수련 과정을 고른 까닭을 말하고, 결산 공로 줄에서 그 몬스터 이름을 찾아 말한다. 함정을 그대로 두고 메뉴·담당만 바꿔 결과가 달라짐을 본다.
5. **맛보기 카드:** 8~10일 카드로 양동이나 용수철을 한 번 겪고 「다음 장에선 이걸로 ○○ 하겠다」를 말한다.
- 공통: 다섯 맛 중 깎인 맛이 없어야 한다 — 특히 「손 놓아도 연쇄」(보기)가 감속·호출 때문에 입력 숙제로 바뀌지 않았는지 본다.

## 12. 안 하는 것
새 적 종류·새 함정·새 건물 추가 · 밸런스 숫자 훑기 · 2·3장 규칙 변경 · 도감/연대기 손보기 · 그림·소리 마감 · 옛 저장 올리기 · 종별 고정 역할.
