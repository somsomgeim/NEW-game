# 행동 강령(먼저 칠 적) 외부 레퍼런스 조사 · 설계안 — 2026-11-22

> 요청: 사용자 11-22 밤 「행동 강령 같은 것도 조사해서 힐러 성직자 먼저 공격 이런 거를 만들어 주던가. 캐릭터별로 누구를 먼저 친다 이렇게 정해 버리면 전략이 제한적이잖아. 이게 조사한 거야? 외부를?」 → 결정 Y-330.
> 범위: 새 시스템이 아니라 이미 있는 작전(Y-66·Y-234·Y-279 ⑥·Y-314)의 「먼저 칠 적」 한 칸을 넓힌다(Y-326 「이상한 거 덧붙이지 말고 재밌게」).
> 이 문서는 조사·설계안이다. 코드·Git은 건드리지 않았다.

## 한 줄 결론

**외부 게임 대부분은 「한 줄로 고르는 표적 규칙 + 동점은 가까운 순」으로 초보를 받고, 깊이는 「두 번째 줄」과 「상황에 따라 바꾸기」에서 나온다 → 우리는 「먼저 칠 적」을 직업 목록에서 7개 표적 규칙(가까운 적·힐러·원거리·약한 적·보물 든 적·마왕님 노리는 적·센 적)으로 바꾸고, 「그다음」 칸 하나를 더해 2단까지만 쌓게 한다.**

## M0에 넣을 행동 강령 설계 요약

1. **표적 규칙 7개(M0)**: 가까운 적(기본) · 힐러 먼저 · 원거리 먼저 · 약한 적 마무리 · 보물 든 적 · 마왕님 노리는 적 · 센 적(메인 파티원) 먼저. 직업 이름이 아니라 **역할·상황**으로 부른다(같은 직업이라도 상황에 따라 바뀌는 것이 전략이 된다).
2. **구조 = 2단**: 「먼저 칠 적」 1순위 + 「그다음」 2순위(기본 「가까운 적」). 맞는 적이 없으면 다음 줄로 내려가고, 마지막은 늘 가까운 순(동점도 가까운 순 → 번호 순). 3단 이상·조건문(체력 몇 % 이하일 때 등)은 M0에 넣지 않는다.
3. **지정 범위 = 종류 일괄 + 개별**(지금 있는 `kindTactics` · `monster.tactic` 그대로). 종류 기본값은 모두 「가까운 적」(Y-330). 무리 묶기는 나중(Y-67).
4. **UI**: 몬스터 창 「전투」 묶음의 `select`를 **아이콘 칩 7개 한 줄**로 바꾸고, 칩을 누르면 그 자리에서 바로 바뀐다(1번 누름). 옆의 「○○ 모두」 버튼으로 종류 일괄(2번 누름). 「그다음」 칸은 접어 두고 펼치면 같은 칩 줄.
5. **처음 30분 알려 주기**: 규칙을 한꺼번에 보여 주지 않고, **그 적이 처음 나온 순간 칩이 열리고 한 줄 알림**(예: 2일째 성직자가 처음 회복하면 「힐러 먼저」가 열림 + 「임프를 눌러 힐러 먼저로 바꿔 보세요」).
6. **시뮬**: `best()`를 「규칙표(`TARGET_RULES`) → 점수 묶음 비교」로 일반화. 정수만, 동점은 거리 → `id` 순이라 결정성 유지. 적은 많아야 20명 안팎이라 성능 걱정 없음. 이미 사거리 안에서 치고 있는 적은 **더 높은 단(1순위)의 적이 생길 때만** 바꾼다(표적 깜빡임 방지).

---

## 1. 외부 조사

### 1.1 게임별 표

| 게임 | 표적 항목(예) | 규칙 수·쌓는 방식 | 초보용·해금 | UI·바꾸는 손 | 지정 범위 | 출처 |
|---|---|---|---|---|---|---|
| **Final Fantasy XII 갬빗** | 가장 가까운 적, 아무 적, 리더가 노리는 적, 리더를 노리는 적, 동료가 노리는 적, 체력 70/50/30/10% 미만 적, 체력 가장 낮은 적 등 | 「조건 → 행동」 줄을 위에서부터 검사, 처음 맞는 줄 실행. 칸은 처음 몇 개에서 최대 12칸까지 늘어남 | 조건(갬빗)은 상점에서 사거나 얻어서 하나씩 늘어남 → 처음엔 「가까운 적」「리더의 표적」 정도만 | 줄 순서를 끌어 바꿈, 켜고 끄기 | 캐릭터마다 | [Game8 표적 목록](https://game8.co/games/Final-Fantasy-XII/archives/277029) · [Jegged 갬빗](https://jegged.com/Games/Final-Fantasy-XII/Gambits/) · [GamerGuides 칸 수](https://gamerguides.com/final-fantasy-xii/guide/basics/gameplay-mechanics/battle-system) · [StrategyWiki](https://strategywiki.org/wiki/Final_Fantasy_XII/Gambits) · [Game Developer: 설계 계보](https://gamedeveloper.com/design/why-i-final-fantasy-iv-i-was-key-to-i-ffxii-i-s-ai-driven-gambit-system) · [Retronauts](https://retronauts.com/article/421/the-trials-tribulations-and-trial-mode-of-final-fantasy-xii-the-zodiac-age) |
| **Dragon Quest 작전** | 표적 항목이 아니라 **태도 한 줄**: 거침없이 싸워라(MP 아끼지 않음) · 지혜롭게 싸워라(균형, 기본) · 회복 우선 · MP 아껴라 · 명령하기(수동) 등 | **한 줄 고르기** | 기본값 「지혜롭게」만 두면 알아서 함 | 전투 중 메뉴에서 한 번에 바꿈 | 캐릭터마다(작품에 따라 파티 전체) | [Dragon Quest Wiki: AI](https://dragon-quest.org/wiki/Artificial_Intelligence) · [Wccftech DQ3 HD-2D](https://wccftech.com/how-to/dragon-quest-iii-hd-2d-remake-dont-sleep-on-the-fight-wisely-auto-battle-option/) · [Siliconera DQ3](https://www.siliconera.com/how-to-control-characters-in-battle-in-dragon-quest-3-hd-2d-remake/) · [PC Gamer DQ11](https://www.pcgamer.com/11-things-i-wish-id-known-before-starting-dragon-quest-11) |
| **Dragon Age: Origins 전술** | 적: 가장 가까운, 리더의 표적, 체력 낮은, 무리 지은(DA2 예시 「적 3명 이상 뭉침」), 나를 공격하는 적 등 | 「조건 → 행동」 줄을 위에서부터. 칸 수는 레벨·기술로 늘어남(포럼: 1레벨 2칸 → 최대 25칸, **비공식**) | **직업별 프리셋**: 전사 「수비수·싸움꾼·궁수」, 마법사 「치유사·피해·지원·제어·약화」 + 직접 만들기 칸 3개(포럼 글) | 프리셋 한 번 고르기 → 원하면 줄 편집 | 캐릭터마다 | [Prima DAO 전술](https://primagames.com/eguides/dragon-age-origins-awakening-eguide/essentials/the-party/tactics) · [Dragon Age Wiki: Combat Tactics](https://dragonage.fandom.com/wiki/Combat_Tactics) · [Steam 프리셋 글](https://steamcommunity.com/app/47810/discussions/0/2579854400736575780) · [Prima DA2 전술](https://primagames.com/eguides/dragon-age-ii-eguide/essentials/strategy-analysis/tactics) |
| **Pillars of Eternity II AI 행동** | 조건 블록 + 행동 + **「우선순위 기준」**(가장 낮은 회피·가장 낮은 인내 등) | 조건 블록 여러 개를 위에서부터, 블록마다 행동 여러 개. 미리 만든 AI 세트 고르기 | 직업별 기본 AI 세트 → 원하면 복제해 편집, 파일로 나눔 | 캐릭터 창 → AI 창 → 행동 편집기(깊다) | 캐릭터마다 | [Gamepressure PoE2 AI](https://gamepressure.com/pillars-of-eternity-2/partys-ai/z1ae65) · [Obsidian 포럼 팁](https://forums.obsidian.net/topic/99663-lets-share-tips-on-the-party-ai-system) · [Obsidian 「prioritize by」](https://forums.obsidian.net/topic/101894-ai-scripting-what-does-prioritize-by-do/) |
| **Bloons TD 6 타워 표적** | 맨 앞(출구에 가장 가까운, 기본) · 맨 뒤 · 가까운 · 센(체력 가장 큰) + 일부 타워 전용 규칙 | **한 줄 고르기**, 동점이면 출구에 가까운 쪽. 시야가 막힌 적은 뺌 | 기본 「맨 앞」으로 그냥 됨 | 타워를 누르고 좌우 화살표 한 번 = 모바일 한 손 조작의 대표 예 | 타워마다 | [Bloons Wiki: Targeting option](https://www.bloonswiki.com/Targeting_option) · [Bloons Fandom: Strong](https://bloons.fandom.com/wiki/Strong) |
| **RimWorld 드래프트** | 원거리는 **가장 가까운 보이는 적**(포탑도 같은 규칙), 붙으면 근접, 직접 누른 표적이 우선 | 표적 규칙은 고를 수 없음. 「알아서 쏘기」 켬/끔 한 칸 + 손으로 찍기 | — | 드래프트 단추 → 적 우클릭 | 개별·여럿 선택 | [RimWorld Wiki: Drafting](https://rimworldwiki.com/wiki/Drafting) · [Steam 표적 글](https://steamcommunity.com/app/294100/discussions/0/3808408747684120004) |
| **Dungeon Keeper** | 표적 규칙 없음. 「도망」·「가두기」 켬/끔, 깃발로 집결 | 켬/끔 두 개 | — | 정보 패널 단추 | 던전 전체 | [DK Wiki: Information Panel](https://dungeonkeeper.fandom.com/wiki/The_Information_Panel) · [TV Tropes DK](https://tvtropes.org/pmwiki/pmwiki.php/Characters/DungeonKeeper) |
| **Dungeons 시리즈** | 조사로 확인하지 못함(**추정**: 하수인은 영역·집결 지시 위주, 표적 규칙 없음) | — | — | — | — | 출처 없음 |
| **Kingdom Rush 병사** | 병사는 **집결 지점**에서 가까이 온 적을 붙잡는다. 표적 규칙을 고르는 UI는 없음(**추정**, 공식 문서 없음) | 없음 | — | 집결 지점 끌기 | 병영마다 | [PocketGamer 팁](https://www.pocketgamer.com/kingdom-rush-frontiers/how-to-survive-in-kingdom-rush-frontiers-hints-tips-and-tricks/) · [Steam 표적 불만 글](https://steamcommunity.com/app/458710/discussions/0/350542145695133583) |
| **TFT(오토배틀러)** | 기본은 가장 가까운 적, **암살자는 뒷줄로 뛰어듦**, 일부 유닛은 고유 규칙 | 플레이어가 고르지 않음 — **자리 배치**로 표적을 조종 | — | 배치판 끌기 | 유닛 종류마다(고정) | [TV Tropes TFT](https://tvtropes.org/pmwiki/pmwiki.php/VideoGame/TeamfightTactics) · [LoL Wiki TFT 챔피언](https://wiki.leagueoflegends.com/en-us/Champions_(Teamfight_Tactics)) |
| **쿠키런: 킹덤(모바일 SD)** | 앞·가운데·뒤 **줄 표적** + 스킬마다 「공격력 가장 높은 적」 같은 고유 표적 | 플레이어가 고르지 않음 — **역할·자리 배치**로 | 쿠키마다 자리가 정해져 있어 자동 | 편성 화면 | 쿠키마다(고정) | [CRK Wiki: Targeting](https://cookierunkingdom.fandom.com/wiki/Targeting) · [CRK Wiki: Attack Types](https://cookierunkingdom.fandom.com/wiki/Attack_Types) · [cookierun.wiki: Battle Role](https://cookierun.wiki/w/Battle_Role) |
| **Epic Seven 등 수집형** | 적 AI는 「맨 앞 영웅」을 더 자주 노림, 그 밖은 위치 순 | 플레이어가 고르지 않음 | — | — | 고정 | [GamePress E7](https://gamepress.gg/epicseven/node/6821) |
| **Honkai: Star Rail 자동 전투** | 캐릭터별 자동 규칙(예: 현재 체력 % 낮은 적 먼저) | 고정 | — | 자동 단추 하나 | 캐릭터마다(고정) | [HSR Wiki: Auto-Battle](https://honkai-star-rail.fandom.com/wiki/Auto-Battle) |
| **Gladiabots(AI를 짜는 게임)** | 가장 가까운 · 가장 약한/센(체력+방패) · 비율(%) 조건 | 조건 트리를 위에서부터(먼저 맞는 것) | 튜토리얼 단계마다 블록이 하나씩 열림(**추정**) | 끌어 놓는 블록 편집기 | 로봇마다 | [Gladiabots Alpha 8.11 변경점](https://gfx47.itch.io/gladiabots/devlog/4872/alpha-811) · [Gladiabots Wiki](https://wiki.gladiabots.com) |
| **트릭컬** | 조사로 확인하지 못함(**추정**: 수집형 자동전투라 플레이어 표적 규칙 없음, 자리·역할 배치) | — | — | — | — | 출처 없음 |

### 1.2 질문별 정리

**표적 항목에는 무엇이 있나.** 여러 게임에 공통으로 나오는 것은 다음과 같다.
- 거리: 가장 가까운 적(거의 모든 게임의 기본값 — FF12·RimWorld·TFT·Bloons의 「가까운」)
- 목표 진행: 목표(출구·마왕님)에 가장 가까운 적(Bloons 「맨 앞」 = 기본값) — **우리 게임의 「마왕님 노리는 적」과 같은 축**
- 체력: 체력 가장 낮은 적(FF12·Gladiabots), 체력 몇 % 미만(FF12·HSR), 가장 센 적(Bloons 「센」)
- 역할: 힐러·원거리·뒷줄(TFT 암살자, 쿠키런 줄 표적, DAO 프리셋)
- 관계: 리더가 노리는 적·동료가 노리는 적(FF12 — 집중 공격), 나를/리더를 노리는 적(FF12·DAO)
- 방어 약점: 가장 낮은 방어 수치(PoE2 「prioritize by」)
- 상황 특수: 「보물 든 적」은 외부 게임에서 그대로 찾지 못했다. 다만 Bloons 「맨 앞」(놓치면 손해인 적 먼저)과 같은 생각이므로 우리 게임 맥락에서 만든 항목이다.

**규칙을 몇 개까지 쌓나.** 두 갈래다.
- 한 줄 고르기: Dragon Quest·Bloons·RimWorld(켬/끔) — 손이 가볍고 모바일에 맞는다.
- 조건-행동 목록: FF12(최대 12칸)·DAO(최대 25칸)·PoE2 — 깊지만 「짜는 게임」이 되고, 처음엔 2~4칸만 연다.
- 공통점: 위에서부터 검사하고 **처음 맞는 줄**을 쓴다. 맨 아래는 늘 「가까운 적」 같은 기본으로 떨어진다.

**초보에게 어떻게 보여 주나.**
- 기본값만으로 돌아간다(DQ 「지혜롭게」, Bloons 「맨 앞」, DAO 직업 프리셋).
- 항목은 **조금씩 열린다**(FF12 갬빗을 상점에서 하나씩, DAO 칸이 레벨마다).
- 프리셋 이름은 「무엇을 할지」를 말한다(DQ 「회복 우선」, DAO 「수비수」「치유사」).

**모바일 한두 번 눌러 바꾸는 UI.** 가장 잘 맞는 것은 Bloons의 「유닛을 누르고 → 표적 칸을 한 번 누름」이다. 수집형 모바일 SD(쿠키런·E7·HSR)는 표적을 고르게 하지 않고 배치·역할로 대신한다 — 그래서 우리가 표적 규칙을 주면 같은 화풍 게임과 다른 「내가 짠다」 맛이 생긴다(**추정**, 같은 화풍 게임 중 표적 규칙 UI가 있는 예는 찾지 못했다).

**파티 단위인가, 개별인가.** 깊은 시스템(FF12·DAO·PoE2)은 모두 캐릭터마다다. 고정형(TFT·쿠키런)은 종류마다다. 우리는 이미 「종류 기본 + 개별」(Y-279 ⑥, `kindTactics`)이 있어 두 장점을 다 쓴다.

### 1.3 우리에게 가져올 교훈 다섯

1. **기본값만으로 돌아가야 한다** — 손대지 않아도 「가까운 적」으로 충분히 막힌다(지금 밸런스 Y-329 그대로).
2. **역할로 부른다** — 「성직자」가 아니라 「힐러 먼저」. 나중에 회복하는 적이 늘어도 칸이 그대로 쓰인다(**추정**: 직업이 늘수록 직업 목록 방식은 길어진다).
3. **2단이면 충분하다** — FF12·DAO의 깊이는 대부분 1~2번째 줄에서 나온다(**추정**, 커뮤니티 추천 갬빗도 「체력 가장 낮은 적」 한 줄 + 「리더의 표적」 정도가 중심: [Jegged](https://jegged.com/Games/Final-Fantasy-XII/Gambits/)).
4. **보고 바꾸게 한다** — 상황이 바뀌는 순간(성직자가 처음 회복)에 그 칸이 열리면 「아, 저걸 먼저 쳐야겠다」가 플레이어 생각이 된다.
5. **표적 깜빡임을 막는다** — 「체력 낮은 적」 같은 수치 규칙은 매 틱 표적을 바꾸면 이리저리 오가며 손해를 본다(Bloons는 원거리 즉발이라 괜찮지만 우리는 걸어가서 친다). 바꾸는 기준을 「더 높은 단이 생길 때」로 둔다.

---

## 2. 우리 게임 지금 상태(읽기만 함)

- 기획 `docs/design/GAME_PLAN_V2_2026-11-21.md` 7절 「작전」: 자리 지킴·업무 우선순위·어그로·협공·순찰·교대·쫓는 거리·먼저 칠 적(플레이어가 고르는 우선순위, 기본 「가까운 적」, Y-330)·도망. 우선순위(시안) 도망 > 동료 돕기 > 어그로 > 순찰 > 일.
- 코드(worktree `t3-d7bf35d6…`, `m0/`):
  - `sim/systems/monsters.mjs` `best(candidates, monster, prefer)`: 거리×10, `prefer`가 직업이고 다르면 +1000. 한 칸짜리 규칙.
  - `pickTarget()`: 사거리 안 → 동료 돕기 > 나를 때린 적 > `best`. 사거리 밖 → 동료 돕기 > 어그로 > 보이는 적 중 `best`.
  - `TACTIC_KEYS.prefer`: `'nearest'` 또는 `JOBS` 키(전사·도적·성직자·마법사).
  - `sim/data/monsters.mjs` `tactic`: 임프 `prefer: 'cleric'`, 박쥐 `prefer: 'rogue'`, 해골 `prefer: 'mage'` — **Y-330으로 지울 값**(구현 레인 몫).
  - `sim/units.mjs` `tacticOf()`: 기본 → 종류 데이터 → `state.kindTactics[kind]` → `monster.tactic` 순으로 덮음. 종류 일괄 명령(`setTactic` + `kind`)이 이미 있다.
  - `web/monster-ui.mjs`: 「먼저 칠 적」 `select` 하나(가까운 적·전사·도적·성직자·마법사). 업무에는 「○○ 모두」 종류 일괄 단추가 있으나 전투 쪽에는 없다.
- 모험가 데이터에서 규칙에 쓸 수 있는 값: `job`(성직자 `heal`, 마법사 `range 4` = 유일한 원거리), `rank`(extra·main·큰 무리), `goal`(`treasure`·`lord`), `carrying`(훔친 보물), `hp`. 마왕님 납치범은 `goal === 'lord'`로 구분된다.

---

## 3. 설계안

### 3.1 표적 규칙 목록

**M0에 넣을 것 7개** (아이콘은 시안)

| id | 이름(창에 보이는 말) | 뜻 | 시뮬 판정 | 처음 열리는 때(시안) |
|---|---|---|---|---|
| `nearest` | 가까운 적 | 지금처럼 | 거리만 | 처음부터(기본) |
| `healer` | 힐러 먼저 | 동료를 회복하는 적 | `JOBS[job].heal` 있음 | 성직자 처음 등장(2일째) |
| `ranged` | 원거리 먼저 | 멀리서 쏘는 적 | `JOBS[job].range > 1` | 마법사 처음 등장(3일째) |
| `weakest` | 약한 적 마무리 | 남은 체력이 가장 적은 적 | `hp` 작은 순 | 처음부터 |
| `thief` | 보물 든 적 | 곳간을 털어 나가는 적 | `carrying` 있음 | 처음으로 보물을 들고 나가려 할 때 |
| `lordHunter` | 마왕님 노리는 적 | 마왕님을 노리거나 업고 가는 적 | `goal === 'lord'` | 처음으로 마왕님을 노리는 적이 나올 때 |
| `strongest` | 센 적 먼저 | 메인 파티원·큰 무리원 | `rank !== 'extra'`, 동점은 `hp` 큰 순 | 메인 파티 처음 등장 |

- 지금 있는 직업 값(`warrior` 등)은 위 규칙으로 옮긴다: `cleric → healer`, `mage → ranged`. `rogue`는 「보물 든 적」과 거의 겹치고, `warrior`는 「센 적」과 맞지 않으므로 직업 지정은 나중 칸으로 뺀다(옛 저장값은 읽을 때 바꿔 준다).
- **「나를 때린 적」·「동료를 때리는 적」은 표적 규칙에 넣지 않는다** — 이미 어그로·협공 켬/끔(Y-190·Y-35)으로 있다. 같은 것을 두 곳에 두지 않는다(Y-326).

**나중 것(M0 밖)**
- 직업 지정(전사·도적…), 함정에 걸린 적(덫에 묶인 적 몰아치기), 동료가 치는 적(집중 공격, FF12 「리더의 표적」), 자리에서 가장 가까운 적(지키는 칸 기준), 체력 % 조건(「체력 30% 아래인 적이 있으면 그 적」 같은 조건 줄), 3단 이상, 무리 단위 프리셋 저장.

### 3.2 규칙 구조 — **2단을 권한다**

| 안 | 장점 | 단점 |
|---|---|---|
| A. 한 줄 고르기(DQ·Bloons) | 가장 쉽다, 모바일 1번 누름 | 「힐러 먼저」인데 성직자가 없으면 그냥 가까운 적 → 「힐러 없을 땐 약한 적 마무리」 같은 조합이 안 됨 |
| **B. 1순위 + 그다음(권함)** | 한 줄과 똑같이 시작하고(그다음 기본 = 가까운 적), 원하는 사람만 펼쳐 조합 → 실력 차가 남(Y-329 「초보·고수 차이」) | 칸이 하나 늘어남 |
| C. 조건-행동 목록(FF12·DAO) | 가장 깊다 | 「짜는 게임」이 되어 M0 재미 관문과 맞지 않음, 새 시스템에 가깝다(Y-326 어긋남) |

권하는 이유: B는 A와 겉모습이 같아서 초보는 A로 쓰고, 고수만 「그다음」을 쓴다. 외부 게임의 깊이도 대부분 맨 위 두 줄에서 나온다(1.3 교훈 3). 7×7 = 49가지 조합이면 다섯 종 × 개별 지정과 곱해 전략이 충분히 넓다(**추정**).

판정 순서(한 몬스터가 표적을 고를 때):
1. 도망(켬이고 체력 낮으면) — 지금 그대로
2. 사거리 안 적이 있으면 그 안에서만 고른다(눈앞의 적을 두고 떠나지 않는다 — 지금 그대로, 길막기 Y-279 ⑤와도 맞음)
3. 그 안에서: **1순위 규칙에 맞는 적 → 동료 돕기 → 어그로 → 그다음 규칙 → 가까운 순** (3.6 사용자 결정 ②)
4. 사거리 밖: 같은 순서를 「보이는 적 + 쫓는 거리 안」에 적용

### 3.3 종류별 기본 · 무리 · 개별

- **종류 기본**: 다섯 종 모두 1순위 「가까운 적」, 그다음 「가까운 적」(Y-330). 플레이어가 「○○ 모두」로 종류 기본을 바꾸면 새로 부르는 몬스터도 따른다(업무 쪽과 같은 방식).
- **개별**: 몬스터 창에서 바꾸면 그 마리만. 종류 기본을 바꿔도 개별로 바꾼 칸은 그대로 둔다(지금 `tacticOf` 덮는 순서 그대로). 창에 「개별 설정 중 · 종류 기본으로 되돌리기」 한 줄.
- **무리**: M0에 넣지 않는다(Y-67 「무리 묶기는 나중」). 무리가 생기면 같은 칸을 무리에 거는 것으로 늘린다.

### 3.4 UI 흐름(모바일 SD)

**몬스터 창(한 마리)** — 지금 `select` 자리를 바꾼다.

```
[전투]  적이 오면 어떻게 싸우나
 먼저 칠 적   (가까운)(힐러)(원거리)(약한)(보물)(마왕님)(센)     ← 칩 한 줄, 누르면 바로 적용
             ▸ 그다음: 가까운 적                                 ← 누르면 같은 칩 줄이 펼쳐짐
             [임프 모두]                                           ← 종류 일괄
 자리 지킴 ● / 쫓는 거리 − 3칸 + / 동료 돕기 ● / 도망 ○
```

- 아직 안 열린 칩은 자물쇠 + 「아직 본 적 없는 적」 풍선 도움말(Y-46 용어 풀이 방식).
- 칩 위에 짧은 한 줄 설명: 「힐러 먼저 — 동료를 고치는 적부터. 없으면 그다음.」
- **판 위 표시(시안)**: 표적 규칙이 「가까운 적」이 아닌 몬스터는 머리 위 작은 아이콘(힐러 십자 등)을 단다 — 「왜 저 적을 치지?」를 화면으로 답한다. 표적이 된 적에게 작은 조준 표시를 잠깐 띄운다(이미 쓰는 UI 꾸밈 안에서).

**종류 일괄 창** — 새 창을 만들지 않고 몬스터 창 「○○ 모두」로 한다(새 기능 덧붙이기 금지 Y-326, K-79).

**프리셋 이름 예시** — M0에서는 프리셋 묶음을 따로 두지 않는다. 칩 이름 자체가 프리셋 구실을 한다. 나중에 묶음이 생기면 이런 이름을 쓴다(1순위 + 그다음):
- 「힐러 사냥」 = 힐러 먼저 + 약한 적 마무리
- 「도둑 잡이」 = 보물 든 적 + 가까운 적
- 「옥좌 사수」 = 마왕님 노리는 적 + 가까운 적
- 「마무리 담당」 = 약한 적 마무리 + 가까운 적
- 「저격수」 = 원거리 먼저 + 힐러 먼저

### 3.5 처음 30분 알려 주기

외부 게임처럼 **보고 나서 열리게** 한다(1.3 교훈 4). 기존 한 줄 알림(목표 줄·풍선) 안에서 한다.

| 때 | 일어나는 것 | 알림(시안) |
|---|---|---|
| 1일째 | 「가까운 적」「약한 적 마무리」만 열림, 따로 알리지 않음 | — |
| 2일째 성직자가 처음 동료를 회복 | 「힐러 먼저」 열림, 회복 이펙트 위에 풍선 | 「성직자가 동료를 고치고 있어요. 임프를 눌러 『힐러 먼저』로 바꿔 보세요.」 |
| 처음으로 보물을 든 적이 나가려 함 | 「보물 든 적」 열림 | 「보물을 들고 도망쳐요! 박쥐를 『보물 든 적』으로.」 |
| 메인 파티 처음 등장 | 「센 적 먼저」 열림 | 「센 녀석들이에요. 누구를 먼저 칠지 정해 두면 편해요.」 |
| 3일째 마법사 처음 등장 | 「원거리 먼저」 열림 | 「멀리서 쏘는 마법사. 해골을 『원거리 먼저』로.」 |
| 처음으로 마왕님을 노리는 적 | 「마왕님 노리는 적」 열림 | 「마왕님이 위험해요! 『마왕님 노리는 적』으로 막아요.」 |

- 알림 문구의 「임프·박쥐·해골」은 예시일 뿐이고 **그 종류가 정답이라는 뜻이 아니다**(Y-330). 실제 문구는 그 순간 판에서 가장 가까이 있는 몬스터 이름을 넣는다(**추정**으로 둔 시안, 문구는 한국어 글 레인 감수).
- 이미 바꿔 본 플레이어에게는 다시 띄우지 않는다.

### 3.6 시뮬 구현 메모

- **규칙표**: `sim/data/target-rules.mjs`(새 파일, K-79 「자기 파일」)에 `TARGET_RULES = { nearest, healer, ranged, weakest, thief, lordHunter, strongest }`. 각 규칙은 `match(adv, state) → boolean`과 선택적 `rank(adv) → 정수(작을수록 먼저)`.
  - `healer`: `Boolean(JOBS[adv.job].heal)` / `ranged`: `JOBS[adv.job].range > 1` / `thief`: `Boolean(adv.carrying)` / `lordHunter`: `adv.goal === 'lord'` / `strongest`: `adv.rank !== 'extra'`, rank = `-hp` / `weakest`: 모두 맞음, rank = `hp`.
- **`best()` 일반화**: 점수를 배열(사전순 비교)로 만든다.
  `key = [1순위 맞음 ? 0 : 1, 1순위 rank, 그다음 맞음 ? 0 : 1, 그다음 rank, 거리, adv.id]` → 가장 작은 것. 동료 돕기·어그로는 3.2 판정 순서대로 1순위와 그다음 사이에 끼운다.
- **결정성**: 정수만 쓰고, 마지막 비교는 `adv.id`라 같은 씨앗이면 같은 결과. 후보 목록을 도는 순서에 기대지 않는다.
- **표적 깜빡임 방지**: 몬스터에 `targetId`가 있고 그 적이 아직 사거리·쫓는 거리 안이면, 새 후보의 「단(1순위 맞음/돕기/어그로/그다음)」이 더 높을 때만 바꾼다. 같은 단 안의 수치(체력·거리) 변화로는 바꾸지 않는다.
- **성능**: 몬스터 수 × 보이는 적 수(많아야 수십) × 규칙 2개 비교 — 초당 20틱(K-106)에서도 무시할 만하다. 시야 판정(`hasLos`)이 비싸면 지금처럼 거리로 먼저 거른 뒤에만 부른다.
- **명령·저장**: `TACTIC_KEYS.prefer`를 `TARGET_RULES` 키로 바꾸고 `prefer2`(그다음)를 더한다. 옛 값 `cleric/mage/rogue/warrior`는 읽을 때 `healer/ranged/thief/nearest`로 바꾼다.
- **종류 데이터 정리**: `sim/data/monsters.mjs`의 `tactic.prefer` 세 개를 지운다(Y-330). 박쥐의 `leash: 8`도 「행동 값은 종류에 박지 않는다」(Y-279 ⑥)에 걸리는지 PM 확인이 필요하다(이 문서 범위 밖, 메모만).
- **근접 몬스터 주의**: 길을 막은 전사 뒤의 성직자를 「힐러 먼저」로 고르면 근접 몬스터는 닿지 못한다. 사거리 안 적이 있으면 그 안에서만 고르는 지금 규칙(3.2 순서 2)이 이것을 막는다 — 근접은 「눈앞 적 중 힐러」, 원거리(임프)는 「4칸 안 힐러」를 고르게 된다. 그래서 같은 「힐러 먼저」도 종류에 따라 쓸모가 다르고, 그게 **누구에게 무엇을 줄지가 전략**이 되는 지점이다.
- **봇 확인(시뮬 먼저, K-84)**: casual 봇은 기본값 그대로, good 봇은 「원거리 몬스터 = 힐러 먼저」 같은 단순 정책을 쓰게 해서 good·casual 차이가 벌어지는지 본다(Y-329 「실력 차가 결과에 드러나게」).

---

## 4. 사용자 결정이 필요한 것

| # | 큰 질문(한 줄) | PM 추천 |
|---|---|---|
| ① | 「먼저 칠 적」을 한 줄만 고르게 할까, 「그다음」까지 2단으로 할까? | **2단.** 겉으로는 한 줄과 같고(그다음 기본 = 가까운 적), 원하는 사람만 펼친다. 3단 이상·조건문은 넣지 않는다. |
| ② | 플레이어가 고른 1순위가 「나를 때린 적(어그로)」·「동료 돕기」보다 앞서야 하나? | **앞선다.** 「힐러 먼저」로 정했는데 전사가 한 대 쳤다고 전사로 돌아서면 고른 의미가 없다. 단 사거리 안 적이 있으면 그 안에서만 고르는 규칙은 그대로(길막기와 맞음). |
| ③ | 표적 규칙을 처음부터 다 보여 줄까, 그 적이 처음 나올 때 하나씩 열까? | **처음 나올 때 열기 + 한 줄 알림.** 처음 30분에 7개를 한꺼번에 보이지 않고, 「아 저걸 먼저 쳐야겠다」를 직접 느끼게 한다. |

정하지 않아도 되는 것(제안대로 진행): 규칙 이름·아이콘, 프리셋 이름은 나중, 무리 지정은 나중(Y-67), 깜빡임 방지 방식.

## 5. 출처 모음

- Final Fantasy XII: [Game8 갬빗 목록](https://game8.co/games/Final-Fantasy-XII/archives/277029) · [Jegged](https://jegged.com/Games/Final-Fantasy-XII/Gambits/) · [GamerGuides 전투](https://gamerguides.com/final-fantasy-xii/guide/basics/gameplay-mechanics/battle-system) · [StrategyWiki](https://strategywiki.org/wiki/Final_Fantasy_XII/Gambits) · [Prima 갬빗](https://primagames.com/eguides/final-fantasy-xii-the-zodiac-age-eguide/gambits) · [Game Developer 설계 계보](https://gamedeveloper.com/design/why-i-final-fantasy-iv-i-was-key-to-i-ffxii-i-s-ai-driven-gambit-system) · [Retronauts](https://retronauts.com/article/421/the-trials-tribulations-and-trial-mode-of-final-fantasy-xii-the-zodiac-age) · [RPG Site 인터뷰](https://www.rpgsite.net/interview/5595-final-fantasy-xii-the-zodiac-age-interview-developers-on-tactical-gameplay-cheats-legacy-and-more)
- Dragon Quest: [Dragon Quest Wiki AI](https://dragon-quest.org/wiki/Artificial_Intelligence) · [Wccftech DQ3](https://wccftech.com/how-to/dragon-quest-iii-hd-2d-remake-dont-sleep-on-the-fight-wisely-auto-battle-option/) · [Siliconera DQ3](https://www.siliconera.com/how-to-control-characters-in-battle-in-dragon-quest-3-hd-2d-remake/) · [PC Gamer DQ11](https://www.pcgamer.com/11-things-i-wish-id-known-before-starting-dragon-quest-11)
- Dragon Age: [Prima DAO 전술](https://primagames.com/eguides/dragon-age-origins-awakening-eguide/essentials/the-party/tactics) · [Dragon Age Wiki](https://dragonage.fandom.com/wiki/Combat_Tactics) · [Steam 프리셋 글](https://steamcommunity.com/app/47810/discussions/0/2579854400736575780) · [Prima DA2](https://primagames.com/eguides/dragon-age-ii-eguide/essentials/strategy-analysis/tactics)
- Pillars of Eternity II: [Gamepressure](https://gamepressure.com/pillars-of-eternity-2/partys-ai/z1ae65) · [Obsidian 포럼 팁](https://forums.obsidian.net/topic/99663-lets-share-tips-on-the-party-ai-system) · [Obsidian prioritize by](https://forums.obsidian.net/topic/101894-ai-scripting-what-does-prioritize-by-do/)
- Bloons TD 6: [Bloons Wiki Targeting option](https://www.bloonswiki.com/Targeting_option) · [Bloons Fandom Strong](https://bloons.fandom.com/wiki/Strong)
- RimWorld: [Wiki Drafting](https://rimworldwiki.com/wiki/Drafting) · [Steam 글](https://steamcommunity.com/app/294100/discussions/0/3808408747684120004)
- Dungeon Keeper: [Information Panel](https://dungeonkeeper.fandom.com/wiki/The_Information_Panel) · [TV Tropes](https://tvtropes.org/pmwiki/pmwiki.php/Characters/DungeonKeeper)
- Kingdom Rush: [PocketGamer](https://www.pocketgamer.com/kingdom-rush-frontiers/how-to-survive-in-kingdom-rush-frontiers-hints-tips-and-tricks/) · [Steam 글](https://steamcommunity.com/app/458710/discussions/0/350542145695133583)
- TFT: [TV Tropes](https://tvtropes.org/pmwiki/pmwiki.php/VideoGame/TeamfightTactics) · [LoL Wiki](https://wiki.leagueoflegends.com/en-us/Champions_(Teamfight_Tactics))
- 모바일 수집형: [CRK Targeting](https://cookierunkingdom.fandom.com/wiki/Targeting) · [CRK Attack Types](https://cookierunkingdom.fandom.com/wiki/Attack_Types) · [cookierun.wiki Battle Role](https://cookierun.wiki/w/Battle_Role) · [GamePress E7](https://gamepress.gg/epicseven/node/6821) · [HSR Auto-Battle](https://honkai-star-rail.fandom.com/wiki/Auto-Battle)
- Gladiabots: [Alpha 8.11](https://gfx47.itch.io/gladiabots/devlog/4872/alpha-811) · [Wiki](https://wiki.gladiabots.com)

**확인 못 한 것**: Dungeons 시리즈·트릭컬·Kingdom Rush 병사의 표적 규칙은 공식 출처를 찾지 못해 「추정」으로 두었다. 영상은 보지 않았고 웹 검색 요약·위키·포럼만 봤다. DAO 칸 수 일정은 포럼 글뿐이라 비공식이다.
