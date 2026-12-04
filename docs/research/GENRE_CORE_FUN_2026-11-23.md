# 세 장르의 핵심 재미 — 원리와 우리 게임 판정 (2026-11-23, 조사 레인)

> 사용자 말(11-22 밤): 「오토배틀러나 디펜스, 기지 육성 이 세 가지 장르… 진짜 핵심 재미들이 뭔지를 제대로 조사해서 우리 게임에 녹이란 말이야. 레퍼런스 수집은 하루 종일 해 놓고 제대로 적용된 거 맞나?」
> 범위: 레퍼런스 목록이 아니라 **재미의 원리**와 **우리 판에서 살아 있나 죽어 있나**. Y-326(이상한 것 덧붙이지 않기)·Y-331(밸런스 숫자로 재미 때우지 않기)를 지켜, 새 시스템보다 **이미 있는 기둥을 살리는 고리**를 앞에 둔다.
> 읽기 전용으로 일했다. 게임 코드·Git·설정은 바꾸지 않았다. 남의 게임은 메커니즘만 적고, 이름은 출처 표시로만 쓴다.
> 표기: **[원문]** 이번에 본문을 읽음 · **[요약]** 검색 결과 요약으로만 봄 · **[앞조사]** 저장소 예전 문서 · **[플레이]** 이번에 ego lite로 직접 함 · **[코드]** worktree `t3-d7bf35d6…` 읽기만 · **[추정]** 내 판단.

---

## 0. 한 줄 결론

**세 장르의 핵심 재미는 모두 「내가 한 준비가, 손을 뗀 순간에 눈앞에서 증명되고, 그 증명에서 나온 것이 다음 준비를 바꾼다」는 한 고리다. 우리 판에는 고리의 부품(미로·함정·등짐·결산·가격표)은 다 있는데, 1일째 실제 플레이에서는 집사가 98명 중 64명을 잡고 함정은 6명만 잡았다. 그래서 「내 미로가 막았다」는 증명이 사라졌고, 줍기와 막기는 서로를 먹여 살리지 않은 채 따로 돈다.**

### 이번 직접 플레이 근거 (M0-a, 씨앗 7, 2→3배속, 사람처럼 함정 6개 깔고 집사로 한 번 왕복해 넣음)
- 캡처: `C:/ArcaneScratch/genre-fun-1123/` (`p03_placed.png` 함정 놓기, `d1_5.png`·`d1_mid3x.png` 하루 도중, `d1_collect.png`·`d1_back2.png` 등짐 왕복, `d1_summary.png` 결산)
- 1일째 결산 원문: 처치 98/98, **딜량 함정 74(처치 6) · 몬스터 371(처치 28) · 집사 567(처치 64)** · 연쇄 처치 0 · 한꺼번 처치 2번 · 번 것 골드 +14·마력 +5 · MVP 고블린.
- 하루 끝에 **바닥에 남은 떨굼 94개**(`state.drops`). 등짐 12칸이 입구 쪽에서 금방 MAX가 되고, 곳간까지 길이 지그재그로 멀어서 한 번 왕복으로 끝났다.
- 처음 몇 분은 입구 쪽 고블린·박쥐가 다 잡아 함정이 한 번도 일하지 않았다(처치 출처 15명 모두 몬스터). 그 뒤에는 짐이 찬 집사가 함정 구간 한가운데 서서 「집사 × 전사 36연속」을 찍었다(`d1_mid3x.png` 오른쪽 기록).

---

## 1. 우리 게임에서 죽어 있는 핵심 재미 상위 5와 외부 해법

| 순위 | 죽어 있는 재미 | 우리 판 증상 (근거) | 외부 해법 (원리 · 근거 게임) | 정본 안에서 할 수 있는 방향 |
|---|---|---|---|---|
| **1** | **「내 설계가 막았다」는 증명** — 오토배틀러·디펜스 공통의 가장 큰 재미 | [플레이] 함정 처치 6/98, 집사 64/98. QA8도 1일째 집사 77·몬스터 34·함정 9(`plan/MORNING_2026-11-23.md` H1). 결과가 내 미로가 아니라 집사 자동 전투의 증명이 됨 | **전투는 「준비의 증명」이어야 한다.** TFT 설계 기둥은 「이번 판을 얼마나 읽었나(perception)」를 숙련으로 꼽고, 이긴 결과가 「내 판단이 중요했다」로 돌아오게 한다[원문 TFT]. Kingdom Rush 개발자는 탑 디펜스를 「전략을 짜고 물러앉아 쇼를 본다」로 정의하고, 개입(병영 집결·주문)은 **보조**로만 더했다[원문 Kodeco]. Thronefall은 왕을 약하게 두고 「경제냐 병력이냐」를 핵심 결정으로 남겼다[원문 Thronefall] | 몬스터·함정이 먼저 맞는 자리(함정 구간 출구)를 시작 판 기본 자리로, 집사는 「거들기」로 보이게. 집사 세기 자체는 사용자 결정(아래 7.2) |
| **2** | **두 재미가 서로를 먹여 살리는 고리** (막기 ↔ 줍기) | [플레이] 집사가 막기와 줍기를 혼자 다 해서, 줍으러 자리를 비워도 위험이 없고(어차피 집사가 싸움), 막기가 줍기에 「이유」를 주지 않음. 떨굼 94개를 놔둬도 하루가 「훌륭합니다」로 끝남 | **각 활동이 다른 활동의 이유이자 제약이어야 한다.** Dome Keeper: 「채굴은 전투에서 살아남으려고 필요하고, 전투는 채굴에 제약을 건다」, 전투는 「채굴 성과를 보여 주는 무대」[원문 Dome Keeper]. Cult of the Lamb: 「두 쪽이 서로를 먹여 살릴 때만 게임이 돈다 — 한쪽이 약하면 전체가 무너진다」[원문 Unity 블로그]. The King Is Watching: 일꾼은 **왕이 보는 곳에서만** 일한다 — 「관심이 가장 귀한 자원」[요약 Inverse·Aftermath] | 집사가 줍으러 간 동안은 함정·몬스터가 막아야 하는 구조(= 1번이 풀리면 저절로 생김). 「집사의 자리 = 관심」 틀은 사용자 결정 |
| **3** | **번 것이 바로 세계를 바꾸는 짧은 고리** (모으는 맛 → 키우는 맛) | [플레이] 98명을 잡고 곳간에 들어온 건 골드 +14·마력 +5. 떨굼이 입구 쪽에 쌓이고 곳간은 반대편 끝. [앞조사] 2~3일째에 마력·골드 쓸 곳이 끝남(`FIRST30_PROGRESSION_REFS` 4.1) | **자원은 물건이고, 넣는 순간 쓸 곳이 보여야 한다.** Kingdom: 「모든 것이 물체 — 동전 하나는 화면 숫자가 아니라 주머니 속 동전 하나」(1:1 설계)[원문 Kingdom]. 아케이드 아이들: 「몇 초 안에 이해, 몇 분 안에 몇 시간 할 게임임을 느끼게」, 구역마다 비싸지만 수입도 늘어 계속 다음이 열림[원문 Homa]. Dome Keeper: 「업그레이드는 채굴 성공을 강하게 보여 줘야」, 「모든 업그레이드를 아주 강하게」[원문 Dome Keeper] | 등짐 탑·가격표는 이미 레퍼런스급. 막는 자리(1번)가 곳간 가까이 오면 왕복이 짧아짐. 창고방은 방째 옮길 수 있음(Y-319) → 「창고방을 싸움터 근처로」가 첫날 안내 한 줄감 |
| **4** | **긴장–해소 리듬과 위험을 걸고 고르는 순간** | [플레이] 1~2명씩 끊이지 않고 와서(Y-328) 흐름이 평평함. 설계 화면은 언제든 시간이 멈추고, 첫 3일은 대충 해도 버팀(Y-159) → 1일째 마왕님 피해 0, 뚫린 곳 0. 「아슬아슬」이 한 번도 없음 | **긴장이 있어야 결정이 의미 있다.** Dome Keeper: 「전투 시계가 없으면 흥미로운 결정이 없다」, 긴장된 전투 → 이상하게 고요한 채굴 → 종소리로 끝[원문 Dome Keeper]. Against the Storm: 「안정되면 찔러서 균형을 깨든지, 지루하게 두든지 둘 중 하나」[원문 GameDeveloper ATS]. Kingdom Rush: 웨이브를 일찍 부르면 위험한 만큼 더 받는다, 그리고 「모든 게임엔 숨 돌리는 판이 필요」[원문 KR 레벨 디자인] | 큰 무리 예고·숨 고르기(Y-42)는 이미 정본. 「큰 무리 끝 = 종소리 + 결산 전 짧은 고요」 같은 **연출만**으로 곡선을 또렷하게. 위험 걸고 부르기는 새 규칙이라 사용자 거리 |
| **5** | **부품끼리 엮여 터지는 상호작용(연쇄)** | [플레이] 연쇄 처치 0(조건: 서로 다른 함정 2개에 정해진 시간 안에 맞음, `sim/systems/deaths.mjs:81`). 시작 재고 미는 판 1·구덩이 1뿐. [앞조사] 마왕성 스토리 반복 불만 1순위가 「함정끼리 시너지가 없다」(`DEMON_CASTLE_GENRE` 요약 2) | **규칙은 단순하게, 복잡함은 상호작용에서.** Dome Keeper: 「메커닉은 가능한 단순하게, 복잡함은 상호작용·상호의존에서」[원문]. Orcs Must Die: 타르로 느리게 → 벽 화살 → 콤보 점수, 「루브 골드버그식 연쇄」가 첫 작품의 갈고리[요약 Engadget·GamersNexus]. TFT: 「맞물리는 특성 시너지」가 숙련의 한 축[원문 TFT] | 끈끈이(느림)+가시처럼 **이미 있는 함정끼리** 붙여 놓으면 연쇄가 나게 시작 재고·첫날 안내를 맞춤(값 아닌 구성). 설계 화면에서 「이 칸에 놓으면 연쇄」 표시(보이기만) |

> 상위 5 밖이지만 약한 것: 새 적이 새 질문을 던지는 상성(→ `ENEMY_MONSTER_REFS_2026-11-22.md`에 이미 해법 있음), 하루 끝 고르기(모듈은 있고 꺼져 있음, Y-286).

---

## 2. 장르별 핵심 재미 표 (원리 수준)

### 2.1 오토배틀러 (TFT · Super Auto Pets · Backpack Battles · The Bazaar)
| # | 핵심 재미 | 왜 재밌나 (원리) | 근거 |
|---|---|---|---|
| A1 | **결정은 전투 전, 전투는 그 결정의 증명** | 실시간 손재주를 빼고 판단만 남겨, 결과를 「내 머리가 맞았다/틀렸다」로 받아들이게 한다. TFT는 「MOBA의 신체 능력은 싫지만 숙련·경쟁은 좋은 사람」을 겨냥했다 | [원문] [TFT 설계 기둥](https://teamfighttactics.leagueoflegends.com/en-gb/news/dev/dev-design-pillars-of-tft) · [요약] GDC 2020 Abecassis(win.gg 보도) |
| A2 | **짧은 시간 압박 속 고르기** | 「이 챔피언이냐 저 아이템이냐 — 몇 초 안에!」 고르기 자체가 긴장 | [원문] TFT 설계 기둥 |
| A3 | **맞물리는 시너지** | 부품 하나는 단순한데 조합이 새 결과를 낸다 → 실험할 이유 | [원문] TFT · [요약] 장르 해설들 |
| A4 | **한 줄로 읽히는 부품** | SAP 개발자: 펫 능력은 「가능한 짧고 단순하게」, 상태도 단순하게 — 짧은 판을 위해 | [요약] SAP 개발자 레딧 글(커뮤니티 게시) |
| A5 | **결과가 「무엇이 일했나」로 돌아옴** | 피해 표·전투 기록이 있어야 「왜 졌나」를 배우고 다음 판에 반영. 없으면 슬롯머신 | [앞조사] `DEFENSE_AUTOBATTLER_2026-11-16.md` 3.2(Backpack Battles 피해 표) |
| A6 | (반론) **전투가 「0인 게임」이 되는 위험** | 결과가 전투 전에 정해지면 보는 이유가 없다는 비판 → 보는 시간에 볼거리(연쇄·역전)가 필요 | [요약] [PocketGamer.biz](https://www.pocketgamer.biz/marvel-avengers-alliance-2-needs-an-autoplay-feature-if-it-doesnt-want-to-lose-players) |
- Backpack Battles·The Bazaar는 개발자 설계 글을 찾지 못했다. 「가방 자리 = 시너지 판」, 「PvP 비동기」 정도만 리뷰로 확인 [요약 PC Gamer·GamesRadar]. 우리에게 가져올 새 원리는 없다고 본다 [추정].

### 2.2 디펜스 (Kingdom Rush · Bloons TD 6 · Orcs Must Die · Thronefall · Bad North · Dungeon Warfare)
| # | 핵심 재미 | 왜 재밌나 (원리) | 근거 |
|---|---|---|---|
| D1 | **막는 점이 한 곳에 모인다** | KR 병영 병사가 적을 붙잡아 멈추게 하면 탑 공격이 그 점에 모인다 → 배치 성공이 한 점에서 보임 | [요약] KR 분석 · [앞조사] `DEFENSE_AUTOBATTLER` 3.4 |
| D2 | **새 적 = 새 질문, 미리 읽히게** | KR은 판마다 성격이 뚜렷한 적 하나씩(빠른 늑대·치유 주술사·맷집 오우거)을 넣고, 「문제를 일으킬 수 있을 때」 등장시킨다. 거미가 동쪽 어두운 숲에서 오는 것처럼 입구로 예고 | [원문] [KR 레벨 디자인](https://www.gamedeveloper.com/design/kingdom-rush---the-wonderful-campaign-level-design) |
| D3 | **긴장–해소, 숨 돌리는 판** | 「모든 게임엔 숨 돌리는 판이 필요」. 어려움은 쌓이되 쉼표가 있다 | [원문] KR 레벨 디자인 |
| D4 | **위험을 걸고 앞당기기** | 웨이브를 일찍 부르면 「역경을 이기면 위험만큼 더 받는다」 | [원문] KR 레벨 디자인 |
| D5 | **자리가 모자라 고르게 됨** | 값싼 탑만 깔면 자리가 떨어진다. 길이 둘로 갈리면 돈을 나눠야 한다 | [원문] KR 레벨 디자인 |
| D6 | **함정 연쇄** | 느리게 → 맞히기 → 콤보 점수, 루브 골드버그식 | [요약] [Engadget OMD 미리보기](https://www.engadget.com/2011/06/10/orcs-must-die-preview-pleasure-in-panic/) · GamersNexus |
| D7 | **강화는 갈래를 고르는 것** | BTD6는 탑마다 세 갈래 중 하나만 끝까지 → 희소함이 고르기를 만든다. KR도 3단 뒤 두 갈래 중 하나 | [요약] 위키·리뷰(개발자 글 못 찾음) |
| D8 | **덜어 내서 하나의 축만** | Thronefall: 「단순하게 하려면 빼야 한다」, 짓는 자리를 정해 두고 「언제 지을까」만 남김. 「이유 없이 메커닉을 더하지 마라」 | [원문] [Thronefall 인터뷰](https://www.gamedeveloper.com/design/mastering-minimalism-and-layering-complexity-with-strategy-game-thronefall) |
| D9 | **너그러움 — 털려도 끝은 아님** | Thronefall: 부서진 건물은 아침에 공짜로 다시 서지만 다시 설 때까지 금을 못 냄 → 지킬 이유는 남고 좌절은 줄임 | [원문] Thronefall 인터뷰 |
| D10 | **보기만 해도 읽힘** | Bad North: 최소한의 그림으로 모든 것이 시각 신호, 소리도 「눈을 감아도 무슨 일인지 알게」 | [요약] [Nintendo UK 인터뷰](https://www.nintendo.co.uk/News/2018/April/Interview-Taking-on-hordes-of-invading-Vikings-in-Bad-North-1368315.html) · gamingaudionews |
- Dungeon Warfare 2의 넉백 함정 설계 글은 이번에도 못 찾았다. 「물리 넉백 함정이 호평」은 앞조사 `DEMON_CASTLE_GENRE` 요약 3에 있다.

### 2.3 기지 육성 (Cult of the Lamb · Dome Keeper · Against the Storm · RimWorld · Kingdom Two Crowns · 모바일 아케이드 아이들)
| # | 핵심 재미 | 왜 재밌나 (원리) | 근거 |
|---|---|---|---|
| B1 | **자원이 물체다(1:1)** | 「동전 하나는 화면 숫자가 아니라 주머니 속 동전 하나」. 넘치면 쏟아진다 → 손에 쥔 감각 | [원문] [Kingdom 인터뷰](https://www.gamedeveloper.com/design/-i-kingdom-two-crowns-i-and-the-practical-intersection-of-pixel-art-and-roguelike-design) |
| B2 | **들고 나르고 쓰면 세계가 넓어짐** | 몇 초 안에 이해 → 구역 열기 → 구역마다 비싸지만 수입도 늘어 「다음」이 계속 | [원문] [Homa 아케이드 아이들](https://www.homagames.com/blog/arcade-idle-a-new-hybridcasual-genre-enters-the-game) |
| B3 | **내가 하던 일을 부하가 대신** | 아케이드 아이들은 일꾼을 고용해 판매·가공을 넘긴다. 앞쪽은 손이 바쁘고 뒤로 갈수록 자동 | [요약] 아케이드 아이들 해설들 · [앞조사] `PRODUCTION_CHAIN_REFS` |
| B4 | **부하를 아끼는 마음을 비용으로** | CotL: 「아끼는 것일수록 끔찍한 짓을 하고 싶게」, 제물은 처음엔 금만 줘서 가치가 없었고 즉시 레벨업으로 바꾸자 늘 씀 | [원문] [Unity 블로그 CotL](https://unity.com/blog/games/recipe-behind-smash-hit-cult-of-the-lamb) |
| B5 | **카메라 밖에서도 마을이 산다** | CotL: 스크립트가 뒤에서 돌아 「화면 밖에서도 마을 생활이 이어짐」 | [원문] Unity 블로그 |
| B6 | **도시가 곧 내 분신, 일부러 흔든다** | Against the Storm: 「도시가 너의 아바타」, 안정되면 찔러 균형을 깸, 지루해지기 전에 판을 끝냄 | [원문] [GameDeveloper ATS](https://www.gamedeveloper.com/road-to-igf-2023/how-against-the-storm-managed-to-mix-city-building-and-roguelite-play) |
| B7 | **잘못되는 게 이야기** | RimWorld는 게임이 아니라 「이야기 생성기」로 설계, 사건끼리 겹쳐(낙진+화재+습격) 일이 꼬이게 | [요약] [GDC 2017 영상 소개](https://gamedeveloper.com/design/video-how-i-rimworld-i-found-success-through-ridiculous-contrarian-design) · PC Gamer |
| B8 | **관심이 자원** | The King Is Watching: 일꾼은 왕이 보는 곳에서만 일한다 → 「어디를 볼까」가 매 순간 결정 | [요약] [Inverse](https://www.inverse.com/gaming/the-king-is-watching-steam-city-builder-strategy) · [Aftermath](https://aftermath.site/the-king-is-watching-pc-steam-review-impressions.md) |

---

## 3. 조합형 히트작의 고리 분석 — 「두 재미가 서로를 먹여 살린다」

| 게임 | A 활동 | B 활동 | A → B (A가 B에 주는 것) | B → A (B가 A에 주는 것) | 둘을 묶는 장치 |
|---|---|---|---|---|---|
| Dome Keeper [원문] | 채굴 | 돔 방어 | 자원 → 무기·채굴 강화 | 웨이브 시계가 채굴에 **제약**(얼마나 깊이·얼마나 들고 올까) + 전투가 채굴 성과의 「쇼룸」 | **시간 압박 하나**. 「전투 시계가 없으면 흥미로운 결정이 없다」 |
| Thronefall [원문] | 낮 건설(경제) | 밤 방어(병력) | 금 → 병력·탑 | 방어가 금 건물을 지켜 줌(부서지면 아침까지 금 없음) | 「경제냐 병력이냐」 **한 축의 고르기** |
| Cult of the Lamb [원문] | 원정(던전) | 신도·기지 | 전리품 → 기지 | 신도 → 새 무기·능력 → 더 멀리 | 「두 쪽이 서로를 먹일 때만 돈다」. 한쪽을 복잡하게 하면 다른 쪽이 죽었다 |
| Kingdom Two Crowns [원문·요약] | 동전 줍기 | 밤 방어 | 동전 → 궁수·벽 | 벽이 동전 줄(농장·일꾼)을 지킴 | **동전 = 물체**, 왕이 직접 들고 다님 |
| The King Is Watching [요약] | 생산(관심) | 방어 | 자원 → 방어 | 관심을 방어 쪽에 돌리면 생산이 멈춤 | **관심(시선) 하나를 두 곳이 나눠 씀** |
| 9 Kings [요약] | 3×3 판에 카드 한 장 | 자동 전투(디펜스) | 건물·유닛 → 전투 | 전투 결과 → 다음 카드 고르기 | **한 번에 한 장** — 결정 단위를 아주 작게 |
| Against the Storm [원문] | 도시 경영 | 폭풍·여왕 압박 | 생산 → 평판 | 압박이 안정을 깨서 경영에 새 문제 | 「도시가 아바타」 + **찌르기** |

**공통 원리 세 줄** [추정, 위 원문들에서 뽑음]
1. **한 자원·한 시간·한 사람을 두 활동이 나눠 쓴다.** (Dome Keeper의 시계, King Is Watching의 시선, Kingdom의 왕 한 명) → 나눠 쓰니까 고르기가 생긴다.
2. **B가 A의 결과를 「보여 주는 무대」다.** (Dome Keeper 쇼룸, Thronefall 밤) → 강화가 크게 보여야 한다.
3. **어느 한쪽이 다른 쪽 없이 이기면 고리가 끊긴다.** (CotL 「한쪽이 약하면 전체가 무너진다」)

**우리 게임의 고리 판정 — 막기 → 떨굼 → 수집 → 키우기 → 더 잘 막기**
| 고리 마디 | 정본(기획서) | 1일째 실제 플레이 | 판정 |
|---|---|---|---|
| 막기 → 떨굼 | 함정이 대부분 잡고 몬스터·집사가 마무리(Y-182) | 집사 64·몬스터 28·함정 6 | **약함** — 떨굼은 나오지만 「미로가 낳은 떨굼」이 아님 |
| 떨굼 → 수집 | 집사가 두두두 쓸어 담음(Y-198), 등짐 탑 | 두두두·탑·MAX는 레퍼런스급으로 손맛 좋음. 다만 12칸이 금방 차고 곳간이 멂, 94개 방치 | **살아 있음(손맛) / 약함(흐름)** |
| 수집 → 키우기 | 골드·마력으로 강화(가격표 판 위) | +14골드·+5마력, 가격표는 보임(가시 14→20) | **약함** — 산 것이 하루에 한두 번 |
| 키우기 → 더 잘 막기 | 강화하면 확실히 세짐(Y-182·Y-195) | 1일째엔 확인할 기회 없음. [앞조사] 2~3일째 쓸 곳 끝 | **판정 못 함(1일째 범위 밖)** |
| **막기 ↔ 수집이 서로를 제약** | (정본에 명시 없음) | 집사가 막기 주인공이라 줍으러 가도 막기가 같이 따라감 → 「줍느라 자리 비운 사이 뚫릴까」가 없음 | **없음** |
- 결론: 우리 고리는 **한 방향 컨베이어**다(막기 → 줍기 → 사기). 히트작들의 고리는 **서로 당기는 줄다리기**다(줍으러 가면 막기가 약해지고, 막기를 단단히 하면 더 멀리 줍으러 갈 수 있다). 줄다리기가 생기려면 **막기가 집사 없이도 서야** 한다. 그래서 1번(증명)과 2번(고리)은 같은 뿌리다.

---

## 4. 트렌드 (2024~2026, 출처 있는 것만)

| 흐름 | 근거 | 우리 조합과 맞나 |
|---|---|---|
| **「뭔가 만들고 지키는 전략」이 넥스트 페스트 상위** | 2025년 2월 넥스트 페스트: 「만들고-짓는-시뮬-전략 게임이 다시 차트 맨 위」, 9 Kings·The King Is Watching(둘 다 픽셀 도시 방어 빌더)이 두드러짐, 9 Kings는 그 행사 최다 플레이 전략 게임 | [원문] [How To Market A Game, 2025-02](https://howtomarketagame.com/2025/03/04/steam-next-fest-feb-2025/) · [요약] [GamesRadar](https://www.gamesradar.com/games/city-builder/the-hottest-city-builder-in-steam-next-fest-is-actually-a-roguelike-deck-builder-in-disguise-break-the-game-with-thousands-of-insane-builds) | **딱 맞음.** 둘 다 「결정 단위가 작다」(카드 한 장 / 시선 하나) |
| **아이들·오토배틀러가 조용히 큼** | 2025년 10월: Desktop Defender(「화면 구석에 놓고 다른 일 하는 아이들 오토배틀러」)가 팔로워 200명에서 시작해 행사 중 위시리스트 약 2만, 3일째 상위 데모. 「아이들은 느리게 타오른다」 | [원문] [How To Market A Game, 2025-10](https://howtomarketagame.com/2025/10/20/steam-next-fest-october-2025-checking-in-on-the-games-that-broke-through/) | 「손을 놓아도 터지는」 보는 맛(노스스타 4)과 맞음 |
| **친구 협동(friend slop)이 가장 뜨거움** | 같은 10월 글: 상위작 대부분이 친구 협동 또는 아이들 | [원문] 같은 글 · [앞조사] `TRENDING_GAMES` 요약 1 | 우리와 거리 멂. 쫓지 않음 [추정] |
| **짧게 끝나는 깊은 게임** | Thronefall: 「일과 책임에 묶여 100시간을 쏟을 수 없게 됐다」 → 끝낼 수 있는 게임, 둘이 만들어 첫해 100만 장 | [요약] [berlin.de 인터뷰](https://www.berlin.de/gamescapital/interviews/paul-schnepf-easy-accessibility-is-particularly-important-to-us-1576827.en.php) · Wikipedia | 하루 10분 박자(Y-276)와 맞음 |
| **서바이버류 우르르** | 「편안한 우세 ↔ 큰 무리로 다시 압박」의 교대, 조작은 이동뿐이고 공격은 자동 | [요약] 서바이버류 분석 기사들(개발자 원문 아님) | 엑스트라 우르르(Y-304)와 맞음. **다만 우르르를 쓸어 내는 주체가 함정이어야** 우리 게임 [추정] |
| **로그라이트 포화** | 2026년 9월까지 Action Roguelike 태그 1,505개 | [앞조사] `TRENDING_GAMES` 요약 3 | 로그라이트 고르기는 양념(하루 끝 고르기 모듈)으로만 |
- 넥스트 페스트 흥행 요인 공통: 행사 전 「불씨」(바이럴 영상·크리에이터·쇼케이스)가 있었다 [원문 2025-10]. 이건 마케팅이라 이 문서 범위 밖.

---

## 5. 우리 게임 판정표 (핵심 재미 15개)

판정: **살아 있음** = 정본에 있고 이번 플레이 화면에서도 느낌 · **약함** = 있는데 화면에서 약하거나 다른 것에 덮임 · **없음**.

| # | 핵심 재미 (출처 장르) | 판정 | 근거 (파일·화면) | 왜 |
|---|---|---|---|---|
| 1 | 결정은 전에, 전투는 그 증명 (오토·디펜스) | **약함** | `d1_summary.png` 함정 처치 6/98 | 집사 자동 전투가 결과를 가져감. 미로를 바꿔도 결과가 별로 안 바뀔 것 [추정] |
| 2 | 결과가 「무엇이 일했나」로 돌아옴 (오토) | **살아 있음** | 결산 딜량 4칸·MVP·「오늘의 명장면」·왜 뚫렸나 | 표는 좋다. 다만 표가 보여 주는 진실이 「집사가 다 했다」 |
| 3 | 막는 점이 한 곳에 모임 (디펜스) | **약함** | `p01_start.png` 시작 자리: 고블린 입구 통로, 박쥐 첫 방, 나머지 옥좌 방 | 몬스터가 함정 구간 **앞**에 있어 함정까지 적이 안 옴(처음 15명 전부 몬스터 처치) |
| 4 | 부품끼리 엮인 연쇄 (오토 시너지·OMD) | **약함→거의 없음** | 연쇄 처치 0, `deaths.mjs:81` 서로 다른 함정 2개 | 연쇄가 날 구성이 시작 재고·안내에 없음 |
| 5 | 짧은 시간 압박 속 고르기 (오토) | **없음** | 설계 화면은 늘 시간 멈춤(기획 3절), 하루 끝 고르기 `reward:false`(`sim/config.mjs` M0A) | 멈춤은 좋지만 「몇 초 안에」의 맛을 줄 곳이 없음 |
| 6 | 새 적 = 새 질문 (디펜스) | **약함** | [앞조사] `ENEMY_MONSTER_REFS` 4.1, 결산 「내일 예고」는 있음 | 예고는 있는데 엑스트라는 누가 쳐도 한두 대 |
| 7 | 긴장–해소, 숨 돌림 (디펜스·Dome Keeper) | **약함** | 1~2명씩 끊임없음(Y-328), 1일째 마왕님 피해 0 | 평평함. 큰 무리는 3일째부터 |
| 8 | 위험을 걸고 앞당기기 (KR) | **없음** | 다 잡으면 저절로 앞당김(Y-323)만 | 플레이어가 거는 위험이 없음 |
| 9 | 덜어 내서 한 축만 (Thronefall) | **약함** | 1일째부터 함정 5장 카드·몬스터 5종·작전 칩 7·강화 2곳·밭·휴게실이 한 화면 | 「오늘 무엇을 고를까」의 축이 여럿이라 흐림 [추정] |
| 10 | 자원이 물체 (Kingdom) | **살아 있음** | `d1_collect.png` 등짐 한 줄 탑 MAX, 바닥 동전·마력 덩어리 | 레퍼런스급(K-106 이후). 이 게임의 강점 |
| 11 | 나르면 세계가 바뀜 (아케이드 아이들) | **약함** | +14골드·+5마력, 떨굼 94개 방치, 곳간이 반대편 끝 | 넣어도 바뀌는 게 작고 늦음 |
| 12 | 내가 하던 일을 부하가 대신 (아케이드·CotL) | **없음(M0-a)** | `M0A_FEATURES.automation:false` | M1-a로 정해져 있음(Y-263). 다만 「줍기 업무 몬스터」(Y-318)는 M0-a에서도 이 맛의 씨앗 |
| 13 | 기지가 위험해서 의미 있음 (Thronefall·KTC) | **약함** | 1일째 곳간 털림 0, 기획서 18절 「지키는 맛은 표 계산에서 약하게 나온다」 | 첫 3일은 위험이 일부러 없음(Y-159) |
| 14 | 두 활동이 서로의 이유·제약 (Dome Keeper·CotL) | **없음** | 3절 고리 판정 | 집사 한 명이 막기·줍기를 다 해서 줄다리기가 없음 |
| 15 | 보기만 해도 읽힘 (Bad North) | **살아 있음** | 적 경로 화살 줄, 입구 예고 「다음 메인 파티 171초 뒤·3명」, 판 위 가격표, 오른쪽 전투 기록 | 읽힘은 밤샘에서 많이 올라옴 |

**합계: 살아 있음 3 · 약함 8 · 없음 4.** 살아 있는 셋(결산 표·1:1 자원·읽힘)은 모두 「보여 주는 쪽」이고, 죽은 것들은 「결정과 그 증명」 쪽이다.

---

## 6. 적용안

### 6.1 정본을 어기지 않고 넣을 수 있는 것 (새 시스템·새 숫자 없음, 구성·자리·안내·연출만)
| # | 무엇 | 살리는 재미(5절 번호) | 근거 원리 | 정본 확인 |
|---|---|---|---|---|
| 1 | **시작 판 몬스터 기본 자리를 「함정 구간 출구」로** — 입구 통로·첫 방에 있던 고블린·박쥐를 함정 뒤로. 적이 함정을 다 지난 뒤 몬스터를 만나게 | 1·3·14 | KR 병영(붙잡은 점에 화력이 모임), Y-182 「함정이 대부분, 몬스터는 마무리」 | 자리는 플레이어가 바꿈(Y-283) — 시작 배치도(`sim/data/layout_start.mjs`)만 바꿈. 숫자 아님 |
| 2 | **시작 재고 구성을 「연쇄 한 벌」로** — 지금 가시 4·구덩이 1·밀기 1·끈끈이 2·방벽 1(+벽 함정). 첫날 안내 한 줄: 「끈끈이 옆에 가시를 두면 연쇄가 납니다」 | 4·1 | OMD 타르 → 화살 콤보, Dome Keeper 「복잡함은 상호작용에서」 | 함정 8종·연쇄 보너스(Y-235)는 정본. 구성·문구만 |
| 3 | **설계 화면에서 「이 칸에 놓으면 연쇄 자리」를 바닥에 표시**(보이기만, 규칙 없음) | 4·15 | TFT 시너지 빛기둥처럼 판 위에서 묶여 보이게([앞조사] 3.3) | 「적 경로 보이기」(Y-72)의 연장. 보이기만 |
| 4 | **결산 첫 줄을 「미로가 잡은 몫」으로** — 지금은 4칸 나란히. 함정 몫이 가장 위에 크게, 「놓친 떨굼 N개」도 한 줄 | 1·11 | TFT 「결과가 내 판단이 중요했음을 알려 줌」, Backpack Battles 피해 표 | 결산 항목(Y-194)은 있음. 순서·한 줄만. 「몇 %여야 한다」 목표는 붙이지 않음(Y-195) |
| 5 | **첫날 안내에 「창고방은 옮길 수 있습니다 — 싸움터 가까이」 한 줄** | 11·14 | 아케이드 아이들 「몇 초 안에 이해」, Kingdom 동전은 왕이 직접 나름 | 창고방 방째 이동(Y-319) 정본. 안내만 |
| 6 | **큰 무리 끝 = 종소리 + 2~3초 고요 연출**, 큰 무리 전 예고는 지금처럼 | 7 | Dome Keeper 「경보 → 전투 → 고요한 종소리」 | 숨 고르기·예고(Y-42·Y-193) 정본. 소리·연출만 |
| 7 | **봇 판정 질문에 한 줄 추가**: 「함정 구성만 바꿨을 때 처치 출처 순위가 바뀌나?」 | 1 | 노스스타 「막는 맛」 판정 질문(기획서 1절)을 그대로 씀 | 판정 방법. 목표 숫자 아님 |
- 1·2번만 해도 「집사가 다 잡는다」가 줄어들 수 있다 [추정 — 확인은 봇·플레이로]. 다만 짐이 찬 집사가 함정 구간 한가운데 서서 싸우는 장면(`d1_mid3x.png`)은 자리만으로는 안 풀린다. 그건 6.2.

### 6.2 사용자 기획 거리 (큰 질문 한 줄 + 추천)

**큰 질문: 집사의 일을 「막기 주인공」에서 「관심을 쓰는 사람」(곁에 있으면 줍기·파기·재장전이 빨라지고, 싸움은 위기 때 거들기)으로 바꿀까?**

- **추천: 예.** 이건 새 시스템이 아니라 이미 정본에 있는 「집사가 곁에 가면 두두두 빨리 판다」(기획서 4절 파기 ①)를 막기·줍기 전체의 원리로 넓히는 것이다.
  - 근거: 히트작의 고리는 모두 **한 사람·한 시선·한 시계를 두 활동이 나눠 쓰는** 구조다(3절 공통 원리 1). The King Is Watching은 「관심이 자원」, Dome Keeper는 「시계가 결정을 만든다」, Thronefall·Kingdom Rush는 「주인공은 약하고 배치가 주력」.
  - 이렇게 되면 「줍으러 입구 쪽에 간 사이 함정이 버텨 줄까?」가 매 순간의 결정이 되고, 막기(미로)와 모으기(두두두)가 줄다리기로 묶인다 → 1·2·14번이 같이 산다.
  - 아침 보고 결정 거리 1번(`plan/MORNING_2026-11-23.md` 3절 「H1 집사 역할」)과 같은 질문이다. 이 문서는 그 질문에 **외부 원리 근거**를 더한다.
  - 지켜야 할 것: Y-195(자동으로도 판을 풀 수 있게, 집사·마왕님 세기는 강화로) — 집사를 키우면 여전히 세게 싸울 수 있어야 한다. 「약하게 숫자로 깎기」가 아니라 **역할로** 바꾼다(Y-331).
- 작은 거리(묻지 않고 추천만): 하루 끝 고르기 모듈(Y-286)을 M0-a에서 한 번 켜 보기 — 5번 「시간 압박 고르기」를 이미 만든 모듈로 채움. 위험을 걸고 앞당기기(8번)는 새 규칙이라 M0 판정 뒤로.

---

## 7. 확인 못 한 것 · 한계
- 1일째만 했다. 2~4일째(큰 무리·마법사·강화 효과)는 이번에 보지 않았다 — 키우기 → 더 잘 막기 마디는 판정하지 못했다.
- 플레이는 PM이 아니라 조사 레인 1회, 씨앗 7. 함정 배치가 서툴렀을 수 있다(사람 하나의 배치). 다만 QA8 결과(집사 77·몬스터 34·함정 9)와 방향이 같다.
- 개발자 원문을 못 찾은 것: Backpack Battles·The Bazaar·BTD6·Dungeon Warfare 2·9 Kings(일본어 인터뷰 앞부분만)·The King Is Watching·RimWorld GDC 본문. 이들 줄은 [요약]으로 표시했다.
- Cult of the Lamb PC Gamer 제작기는 본문이 안 읽혔다(Unity 블로그·GWO로 대신).
- 「상위 5」 순위는 내 판단이다 [추정]. 사용자의 「재밌다」 판정이 최종이다.

## 8. 출처
- TFT 설계 기둥 [원문]: https://teamfighttactics.leagueoflegends.com/en-gb/news/dev/dev-design-pillars-of-tft
- Kingdom Rush 캠페인 레벨 디자인 [원문 앞부분]: https://www.gamedeveloper.com/design/kingdom-rush---the-wonderful-campaign-level-design
- Ironhide 인터뷰(Kodeco) [원문 1쪽]: https://www.kodeco.com/30636/top-developer-interviews-ironhide-game-studio
- Thronefall 인터뷰 [원문]: https://www.gamedeveloper.com/design/mastering-minimalism-and-layering-complexity-with-strategy-game-thronefall
- Thronefall 개발자(berlin.de) [요약]: https://www.berlin.de/gamescapital/interviews/paul-schnepf-easy-accessibility-is-particularly-important-to-us-1576827.en.php
- Against the Storm [원문]: https://www.gamedeveloper.com/road-to-igf-2023/how-against-the-storm-managed-to-mix-city-building-and-roguelite-play · https://www.shacknews.com/article/135267/against-the-storm-gdc-2023-interview
- Cult of the Lamb [원문]: https://unity.com/blog/games/recipe-behind-smash-hit-cult-of-the-lamb · https://gameworldobserver.com/2022/08/12/cult-of-the-lamb-interview-massive-monster
- Dome Keeper [원문]: https://www.gamedeveloper.com/road-to-igf-2023/how-dome-keeper-focuses-on-systems-that-feed-into-one-another
- Kingdom Two Crowns [원문]: https://www.gamedeveloper.com/design/-i-kingdom-two-crowns-i-and-the-practical-intersection-of-pixel-art-and-roguelike-design
- 아케이드 아이들(Homa) [원문]: https://www.homagames.com/blog/arcade-idle-a-new-hybridcasual-genre-enters-the-game
- Orcs Must Die 미리보기 [요약]: https://www.engadget.com/2011/06/10/orcs-must-die-preview-pleasure-in-panic/ · https://gamersnexus.net/news/614-orcs-must-die-dev-diary-robot-entertainment
- Bad North [요약]: https://www.nintendo.co.uk/News/2018/April/Interview-Taking-on-hordes-of-invading-Vikings-in-Bad-North-1368315.html · https://gamingaudionews.com/2018/04/26/bad-norths-developers-talk-about-inspiration-behind-audio-and-gameplay/
- RimWorld GDC 2017 소개 [요약]: https://gamedeveloper.com/design/video-how-i-rimworld-i-found-success-through-ridiculous-contrarian-design · https://www.pcgamer.com/games/strategy/the-challenges-of-developing-the-colony-sim-from-dungeon-keeper-to-dwarf-fortress-and-beyond/
- The King Is Watching [요약]: https://www.inverse.com/gaming/the-king-is-watching-steam-city-builder-strategy · https://aftermath.site/the-king-is-watching-pc-steam-review-impressions.md
- 9 Kings [요약]: https://www.gamesradar.com/games/city-builder/the-hottest-city-builder-in-steam-next-fest-is-actually-a-roguelike-deck-builder-in-disguise-break-the-game-with-thousands-of-insane-builds · https://en.wikipedia.org/wiki/9_Kings
- Super Auto Pets 개발자 글 [요약]: https://redlib.belloworld.it/r/superautopets/comments/u9dxg6/developers_perspective_on_game_balance/i5vqoyh/?context=3
- 오토배틀러 비판·옹호 [요약]: https://www.pocketgamer.biz/marvel-avengers-alliance-2-needs-an-autoplay-feature-if-it-doesnt-want-to-lose-players
- BTD6 갈래 [요약]: https://en.wikipedia.org/wiki/Bloons_TD_6
- 서바이버류 분석 [요약]: https://theconversation.com/vampire-survivors-how-developers-used-gambling-psychology-to-create-a-bafta-winning-game-203613
- 넥스트 페스트 2025 [원문]: https://howtomarketagame.com/2025/03/04/steam-next-fest-feb-2025/ · https://howtomarketagame.com/2025/10/20/steam-next-fest-october-2025-checking-in-on-the-games-that-broke-through/
- 앞조사: `docs/research/DEFENSE_AUTOBATTLER_2026-11-16.md`, `TRENDING_GAMES_2026-11-13.md`, `DEMON_CASTLE_GENRE_2026-11-13.md`, `ENEMY_MONSTER_REFS_2026-11-22.md`, `FIRST30_PROGRESSION_REFS_2026-11-22.md`, `BASE_DEFENSE_EXPEDITION_2026-11-13.md`
