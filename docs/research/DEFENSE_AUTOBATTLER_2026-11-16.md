# 디펜스·오토배틀러 조사 — 손맛과 읽힘, 그리고 디펜스 본질 체크리스트 (2026-11-16)

## 맨 앞 요약 (7줄)
1. **깊이를 만드는 일곱 자리(앞조사)는 코드에 거의 다 있다.** 길 만들기·함정 방향·미는 판 도착지·적의 카운터·무리 AI는 ○, 연쇄 보상과 낮 길 표시는 △다. 모자란 것은 시스템이 아니라 **낮 화면에서 읽히고 손맛 나게 보여 주는 쪽**이다.
2. **예고는 HUD 칸보다 출현 자리 위 그림으로 한다.** Thronefall은 출현 지점 위에 적 아이콘 무리를 띄우고, Bad North는 배가 건너오는 모습 자체를 예고로 쓴다. 우리는 위쪽 웨이브 칸 글자와 입구 등불 깜빡임뿐이다.
3. **큰 웨이브는 짧고 크게 알린다.** PvZ는 판 한가운데 붉은 큰 글자를 약 3초 띄우고, 진행 막대에 깃발을 꽂고, 첫 적에게 깃발을 들려 보낸다.
4. **손을 대는 동안 시간이 느려지는 것은 이미 맞다.** Bad North처럼 손에 들면 ×0.3이다(`BALANCE.handSlow`). 다만 무엇을 집을 수 있는지, 어디에 내려놓으면 되는지가 판 위에 강조되지 않는다.
5. **오토배틀러가 「보는 시간」을 견디게 하는 장치는 셋이다.** 적 자리 미리 보기(Despot's Game), 순서가 보이는 짧은 교전과 보기 조절(Super Auto Pets 멈춤·빨리·건너뛰기), 전투 뒤 「무엇이 일했나」 표(Backpack Battles 피해 표, Mechabellum 가이드의 「피해 숫자를 봐라」).
6. **개입이 있는 자동 전투는 개입을 굵고 적게 둔다.** Hero's Hour는 주문, Thronefall은 영웅 하나, Bad North는 부대 4개다. 우리 손·충격파·대시 3개는 이 범위 안이다. 늘리지 말고 연출을 키운다.
7. **고칠 곳 상위 10은 `docs/review/DEFENSE_BOARD_GAP_2026-11-16.md`에 있다.** 1순위는 함정 방이 낮에 비어 보이는 문제, 2순위는 입구 위 예고 그림이다.

## 디펜스 본질 체크리스트 (15)
- 판정 기준: ○ = 코드에 있고 캡처에서도 보임, △ = 코드에 있으나 화면에서 약하거나 일부만 있음, × = 없음.
- 대상: 브랜치 `prototype/day3-v1` 커밋 `e87282d`(작업트리 `C:\Users\JAEWAN\.t3\worktrees\new-game-lab\t3-f2dd6839-b0d73871dbda15bb`).
- 캡처:
  - `C:\ArcaneScratch\target-base-1116\B_day_defense_hud.png`, `_clean.png`(1장 4일째 낮 첫 웨이브, 배율 1.0)
  - `C:\ArcaneScratch\qa-1116\shots\028_fight_2.jpg`(0장 T6 옥좌 방 침입), `083_day3_overview.jpg`(1장 3일째 낮)
- **한계:** ○ 판정의 상당수는 코드와 정지 캡처로 했다. 이번에 사람이 원래 속도로 플레이해 보지는 않았다(CLAUDE.md 「화면으로 판단」 기준으로는 영상 확인이 남아 있다).

| # | 디펜스가 재밌으려면 꼭 있어야 하는 것 | 출처 | 판정 | 근거(코드·캡처) |
|---|---|---|---|---|
| 1 | **길을 내가 만든다**(완전 차단은 금지) | 앞조사 자리 1 | ○ | 칸막이·다리·파기(`src/main.js:1718` 파기 도구, `src/mod/info_tutor.js:482` 「방을 넓히고 칸막이로 꺾어」), 길 다시 잡기(`src/day.js:267`). 밤 설계 캡처 `C_night_build_hud.png`에 갈래 길이 있다 |
| 2 | **함정은 자리와 방향이 한 결정이다** | 앞조사 자리 2 | ○ | R로 4방향 회전, 놓기 전 미리 보기(`src/trap_preview.js` `previewNew`). UI/UX 검토 11-16 「미는 판 회전·낙하 미리보기는 좋다」 |
| 3 | **옮기는 함정에 도착지가 있다** | 앞조사 자리 3 | ○ | 용수철 판 도착 칸 미리 보기(`src/trap_preview.js` spring `landAt`), 추락은 구덩이로만(Y-32) |
| 4 | **연쇄가 그 자리에서 보이는 보상이다** | 앞조사 자리 4 | △ | 처치 때 「N연쇄! ×배율」·조합 이름·「새 조합!」 띠(`src/main.js:2729-2740`), 3연쇄 이상이면 흔들림. 그러나 단계가 오를 때(`chainUp`)는 소리만 나고(`src/main.js:2463`) 머리 위에 단계가 쌓이지 않는다. OMD3처럼 맞은 자리의 「×3」 딱지가 없다 |
| 5 | **적이 내 정답을 깬다** | 앞조사 자리 5 | ○ | 도적 해제·공병 칸막이 부수기·마법사 장치 저격·궁수(`src/day_adv.js:2`, `:82`, `:277`), 전사 정면 방패(`src/main.js` `case 'block'`) |
| 6 | **몬스터가 무리로 싸운다** | 앞조사 자리 6 | ○ | 경보 공유·모이기·협공·뒤치기·교대·일으키기·순찰(`src/day_mon.js:2`), 「협공 ×N」「교대!」 띠(`src/main.js` `teamHit`·`rotate`), 집결 G. 다만 B 캡처에서는 몬스터 4가 옥좌 방에 몰려 있다(고칠 곳 4번) |
| 7 | **길이 보인다**(낮엔 떴다 사라짐) | 앞조사 자리 7 | △ | 9초마다 2.5초 페이드(`src/main.js:3129-3154`, `src/data.js:684 pathPulseEvery: 9`), V 키, 빈도 설정. B 캡처의 바닥 붉은 화살표는 바닥 무늬와 비슷한 명도라 흐리다(고칠 곳 3번) |
| 8 | **다음 위협이 출현 자리에서 보인다**(종류·수·때) | 이번(Thronefall·Bad North·PvZ), 앞조사 RELEASE_BAR 1.1 | △ | 위쪽 웨이브 칸(「1 정문 2/2」「2 정문 43초」), 일찍 부르기 +30%(B 캡처), 입구 등불 6초 깜빡임(`src/data_tension.js:70`), 화면 밖 첫 적은 카메라가 훑음(`src/main.js:2697`). **입구 위에 적 종류·수 아이콘이 없다**(고칠 곳 2번) |
| 9 | **고조 → 큰 웨이브 → 숨 고르기 리듬과 시간 조절** | 앞조사 RELEASE_BAR 2.1, 이번 PvZ | ○ | 큰 웨이브 20초 전 예고(`src/data_tension.js:50 bigWarn`), QA 11-16 「큰 웨이브가 옵니다 · 15」 확인. 멈춤(보기만, Y-28), 배속 ×1/×1.5/×2(`src/mod/battle_hud.js:33-35`). 진행 막대 깃발은 없다(웨이브 칸이 대신함) |
| 10 | **타격감 층**(번쩍·멈칫·흔들림·숫자·소리) | 이번(juice 글 모음) | ○ | 맞으면 멈칫 0.035초, 큰 타격 0.07초(`src/day.js:1148`). 화면 흔들림(`src/fx.js:34`), 피해 숫자 규칙과 끄기(`src/mod/battle.js:394-454`), 겹침 규칙이 있는 효과음(`src/audio.js:527`). **원래 속도 영상으로는 확인하지 않았다** |
| 11 | **붐벼도 무엇이 어디 있는지 읽힌다**(함정·지킬 것·적·아군의 색과 크기 역할) | 이번(Bloons·Bad North·Defense Grid) | △ | 왕관 도둑 표시, 납치 남은 칸 띠(`src/mod/tension.js` `crisisband`)는 있다. 그러나 함정은 어두운 바닥 판이라 낮에 잘 안 보인다(028 캡처). 마왕님 위협은 「목적지 · 마왕 3」 글 띠다(B 캡처). 안내 줄이 월드 위에서 잘린다(B 캡처 왼쪽) |
| 12 | **개입 연출**(손 대는 동안 느려짐 + 대상·놓을 곳 강조 + 결과가 바로 보임) | 이번(Bad North·Thronefall·Hero's Hour) | △ | 손에 들면 ×0.3(`src/data.js:623 handSlow`, `src/main.js:3757`). 0장에서 「여기에 내려꽂기」 표시가 전사에 뜬다(QA 11-16 12:30). 그러나 낮 본편에서 집을 수 있는 몬스터·일꾼 강조와 내려놓을 칸 표시는 캡처로 확인하지 못했고, 손은 회색 그림 하나다 |
| 13 | **「내 배치가 통했다」가 한 점에서 터진다** | 이번(Kingdom Rush 붙잡기, OMD3, TFT 설계 기둥) | △ | 큰 순간 느린 화면(`src/mod/battle_hud.js:347-362`), 보스 등장 느린 화면과 흔들림. 그러나 몬스터는 옥좌 방에, 함정은 앞 방에 있어 화력이 한 점에 모이는 장면이 기본 배치에서 잘 생기지 않는다(B 캡처) |
| 14 | **싸움 뒤 「무엇이 일했나」가 남는다** | 이번(Backpack Battles·Mechabellum), 앞조사 RELEASE_BAR 2.3 | ○ | 피해 미터 Tab(`src/mod/battle_hud.js:240`), 정산 MVP 카드·기여 막대·웨이브별 격퇴(`src/mod/battle_settle.js:1`, `:119`), 처치 로그. 바닥에 남는 흔적은 없다(고칠 곳 9번) |
| 15 | **자동 전투가 볼 만하다**(편 색, 시너지가 판에 보임, 교전이 눈으로 따라갈 길이) | 이번(TFT·Auto Chess·Super Auto Pets) | △ | 종족 시너지 계산·정산 표시(`src/mod/battle_settle.js:9 synergyProgress`). 판 위에는 「시너지 3」 글 딱지 하나뿐이다(B 캡처). 누가 묶였는지 같은 색 표시가 없다. 교전 길이는 측정하지 않았다 |

**정리:** ○ 8 · △ 7 · × 0.
- 앞조사 일곱 자리 중 **이미 된 것은 1·2·3·5·6**이다(길 만들기, 함정 방향, 미는 판 도착지, 적의 카운터, 무리 AI).
- **반만 된 것은 4·7**이다(연쇄가 그 자리에 쌓이지 않음, 낮 길 화살표가 흐림).
- 이번에 새로 본 손맛·읽힘 여덟 항목(8~15) 가운데 **△ 다섯 개(8·11·12·13·15)가 낮 화면 문제**다. 고칠 목록 10은 모두 이 다섯과 4·7에서 나왔다.

---

## 1. 앞조사와 이번 조사의 경계
| 문서 | 이미 다룬 것(이번엔 [앞조사]로 인용만) |
|---|---|
| `DEFENSE_DEPTH_REFS_2026-11-15.md`(시제품 작업트리 `docs/research/`) | 깊이 일곱 자리. Dungeon Warfare 2, Orcs Must Die, Kingdom Rush, RimWorld, War for the Overworld |
| `RELEASE_BAR_REFS_2026-11-15.md`(같은 곳) | 웨이브 미리 보기·일찍 부르기·고조/숨 고르기(L4D)·위기 경보·두 층 비상 수단·시간 조절, **오토배틀러 「보는 재미」 표 2.3**(스킬 게이지, 시너지 패널, TFT 전투 속도 조정, 주목도 순서, 피해 미터, 피해 숫자 규칙, 처치 로그, 큰 장면, 결과 화면, 배속) |
| `review/RELEASE_GAP_AUDIT_2026-11-15.md`(같은 곳) | 위 두 문서 대비 시제품 빈 곳 감사 |
| `ONBOARDING_REFS_2026-11-16.md`(이 저장소) | PvZ·Bad North·Thronefall·Kingdom Rush 첫 10~30분 **가르치는 법**(영상 프레임 근거) |

**이번에 새로 본 것:**
- (가) 오토배틀러의 고리 자체(준비 → 보기 → 결과 → 다시 준비), 개입이 있는 쪽과 없는 쪽의 차이
- (나) 실시간 디펜스의 손맛과 읽힘(예고 그림, 큰 웨이브 연출, 붐빌 때 색·크기 역할, 개입 연출, 흔적·보상)
- (다) PvZ·Bloons·Bad North·Thronefall의 **싸움 화면**
- (라) 던전 키퍼형 하이브리드의 싸움 화면만

## 2. 실시간 디펜스 — 손맛과 읽힘

### 2.1 예고: 「무엇이 어디서」가 그림으로 온다
| 게임 | 화면에서 본 것 | 근거 |
|---|---|---|
| Thronefall | 밤 전에 출현 지점 위로 적 종류 아이콘 무리가 뜬다. 아이콘 수가 곧 오는 수다. 화면 밖 출현 지점은 가장자리 붉은 원 아이콘에 숫자를 붙인다 | [화면] `B21_thronefall` 1·2. [요약만] Siliconera 「저녁 전 적 아이콘이 종류마다 몇이 오는지 보여 준다」, NGN 「어떤 적이 어디서 나올지 미리 알려 준다」, 패치 노트 「레벨 시작 전 적 미리 보기」 |
| Bad North | 배가 바다를 건너오는 모습 자체가 예고다. 흰 물결이 닿을 해안을 가리킨다. 글 예고는 위 가운데 작은 띠 「Final Wave Incoming」뿐이다 | [화면] `B21_badnorth` 1·5. [원문 읽음, 도구 요약 경유] PCGamesN 「적은 보이기 전에 들린다(안개 속 뿔나팔)」 |
| PvZ | 판 시작 전 카드 고르기 화면 오른쪽에 오늘 올 좀비가 서 있다 | [화면] `B21_pvz` 1 |
| Dungeon Warfare 2 [앞조사] | 왼쪽 세로 띠에 다가오는 웨이브 번호가 내려온다 | [화면] `B21_prev` 4 |
| Despot's Game | 싸우기 전 적 자리를 붉은 방패·해골 칸으로 깐다 | [화면] `B21_autobattler2` 5 |

**원리:** 예고의 정보(종류·수·자리·때)는 HUD 칸에 둘 수 있다. 하지만 **「자리」는 지도 위에 있어야 바로 읽힌다.** 우리 입구는 하나지만(Y-21) 하루 내내 적이 온다(Y-61). 그래서 입구 아치 위 「다음 무리」 아이콘 줄이 가장 값싸고 효과가 크다.

### 2.2 큰 웨이브: 짧고 크게, 그리고 막대에 깃발
- PvZ:
  - 「A HUGE WAVE OF ZOMBIES IS APPROACHING!」 붉은 큰 글자가 판 한가운데를 가로지른다. 영상에서 약 3초 떠 있었다.
  - 오른쪽 아래 진행 막대에 큰 웨이브 자리마다 깃발이 꽂혀 있다.
  - 큰 웨이브의 첫 좀비는 깃발을 들고 온다.
  - [화면] `B21_pvz` 3·4, 영상 411·420초.
- 우리:
  - 「큰 웨이브가 옵니다 · 15」 예고 띠와 숨 고르기가 있다(QA 11-16에서 확인). ○다.
  - 더할 것은 **진행 막대 위 깃발**(하루 시계 띠에 큰 웨이브 자리 표시)과 **깃발 든 선두**(큰 무리 첫 모험가 머리 위 깃발)다. 둘 다 그림 하나면 된다.

### 2.3 붐빌 때 읽힘: 색·크기·자리의 역할 나누기
- Bloons TD 6 [화면 `B21_btd6`]:
  - 적은 원색 덩어리다. 이펙트는 흰색·반투명이 많아 몸을 가리지 않는다.
  - 큰 적(비행선)은 몇 배 크고 줄무늬가 있다.
  - HUD는 판 가장자리 띠에 붙어 있다.
  - 후반에는 화면 대부분이 폭발로 덮인다. 이 단계에서는 읽힘을 버리고 쾌감을 택한다.
  - [요약만] 「작은 풍선」 숨은 시각 옵션이 있고, 효과 줄이기 옵션은 적다는 사용자 요청이 있다.
- Bad North [화면]: 부대가 깃발 색 덩어리라 싸움 중에도 누가 누군지 보인다. [원문 읽음, 도구 요약 경유] PCGamesN 「한 번에 넷 넘게 조종하지 않는다」, 「스크롤이 아예 없다」, 「90%가 자리 잡기」.
- Thronefall [화면]: 어두운 밤에 성벽·탑만 밝고 적은 붉은 점이다. 불빛이 싸우는 곳에만 있다. [요약만] 한 리뷰는 「적 종류가 비슷해 멈춤 메뉴에서만 구분됐다」고 했다. 다른 리뷰는 「건물과 적 종류가 늘 읽힌다」고 했다.
- Defense Grid [앞조사, 화면 `B21_prev` 5]: 지킬 것(코어)이 기지 가운데 빛나는 몸으로 쌓여 있다. 적이 들고 가면 그 몸이 붙어 이동한다. **우리 「마왕님 납치」와 같은 구조**다. 지킬 것이 크고 밝게 보여야 위협이 그림으로 읽힌다.

**우리에게(제안):**
1. 함정은 낮에도 **바닥 판 + 위로 솟은 작은 실루엣**(가시 끝·판 화살표·구덩이 입)으로 보이게 한다.
2. 마왕님 둘레는 늘 가장 밝게 한다. 납치범이 들면 마왕님 몸 자체가 함께 이동하는 것을 크게 보여 준다(글 띠는 보조).
3. 안내 줄은 화면 아래 띠로 내리고, 월드 위에 문장을 두지 않는다.

### 2.4 타격감: 작은 층을 겹치고, 크기는 사건 크기에 맞춘다
- [요약만] 글 모음(Vlambeer 2013 강연을 출처로 드는 2차 글, Mega Cat 가이드 등):
  - 한 번 맞는 느낌은 멈칫(히트스톱)·번쩍·밀림·흔들림·파편·소리를 약 0.1초 안에 겹쳐 만든다.
  - 멈칫은 0.05~0.1초가 흔한 출발값이다. 맞은 쪽만 멈추면 딸꾹질처럼 보이므로 때린 쪽도 멈춘다.
  - 흔들림은 모든 타격에 걸지 말고 큰 처치에만 건다. 흔들림 줄이기 옵션을 둔다.
- 우리 코드:
  - 멈칫 0.035/0.07초가 시뮬 전체에 걸린다(`src/day.js:1148`). 그래서 때린 쪽도 함께 멈춘다.
  - 흔들림은 3연쇄 이상·보스에만 걸린다(`src/main.js:2737`, `src/mod/battle_hud.js:342`).
  - 흔들림 크기 설정이 있다(`src/audio.js:18 shake`).
  - **원리는 이미 맞다.** 남은 것은 사람이 원래 속도로 보는 확인과, 레드팀 L(맞을 때 흰 번쩍임이 실루엣보다 커 보임)의 재확인이다.
- PvZ [화면]: 체력 막대 없이 몸으로 버틴다. 맞으면 팔·머리가 떨어진다는 것은 [기억]이다(정지 화면으로는 확인 못 함). 「몸으로 보이는 남은 체력」은 우리 모험가에게도 갑옷 조각·모자가 날아가는 식으로 쓸 수 있다(후보).

### 2.5 개입 연출: 느려짐 + 강조 + 결과
| 게임 | 개입 | 연출 | 근거 |
|---|---|---|---|
| Bad North | 부대를 고르고 칸을 누른다 | 고르면 시간이 느려지고 섬이 격자로 드러난다. HUD는 왼쪽 아래 지휘관 얼굴뿐이다 | [원문 읽음, 도구 요약 경유] PCGamesN 「궁수 부대를 누르면 시간이 느려지고 섬이 칸 격자로 드러난다」. [화면] 영상 408초 |
| Thronefall | 영웅이 직접 달려간다 | 발밑 흰 고리, 따르는 병사 수 「⚔ 6/8」, 공격 방향 점선 | [화면] 영상 437초. [요약만] NGN 「전투 중에도 명령할 수 있다」 |
| Hero's Hour | 주문만 | 전투는 저절로 진행되고 주문으로 결과를 바꾼다. 배속이 있다 | [원문 읽음, 도구 요약 경유] Turn Based Lovers 리뷰 「싸움은 저절로, 주문으로 결과에 영향」, 「배속을 크게 올릴 수 있다」, 「주문 효과는 크지 않다」 |
| Kingdom Rush [앞조사] | 증원·광역기·집결 깃발 | 놓을 자리를 누르는 동안 붉은 원 표시, 아래 띠 「Press SPACE to cancel」 | [화면] 영상(ONBOARDING_REFS) |

- **우리:** 손에 들면 ×0.3으로 느려진다(Bad North와 같다). 0장에서는 「여기에 내려꽂기」 표시가 뜬다.
- **모자란 것:**
  - ① 손이 비었을 때 집을 수 있는 대상(일하는 몬스터 포함, Y-52)이 테두리로 떠오르지 않는다.
  - ② 들고 있을 때 「내려놓으면 싸울 자리」(적이 있는 칸·막는 자리)가 칸 색으로 강조되지 않는다.
  - ③ 내려놓는 순간의 쿵 연출(착지 먼지·주변 밀림)은 `land` 소리와 손 밀림(`src/day.js` `knock(...,'hand')`)이 있으나 크기가 작다(정지 화면 판단).

### 2.6 흔적과 보상: 지킨 자리에서 나온다
- Bad North [화면]: 싸움이 끝난 눈밭에 피와 쓰러진 몸이 남는다. 섬이 끝나면 지킨 집 위로 동전이 떠오른다.
- Orcs Must Die! 3 [앞조사 화면]: 맞은 자리 위 「×3」 별 딱지와 떨어지는 돈 숫자가 있다.
- **우리:**
  - 처치 시 「+N 자원」 숫자와 HUD로 날아가는 자원(`flyRes`, `src/main.js:2754`)이 있다.
  - 바닥에 남는 흔적(쓰러진 자리 얼룩·부서진 방패)은 없다(`decal` 층은 함정 판·금 간 효과에만 쓴다, `src/draw.js:32`, `src/fx.js:489-547`).
  - 흔적은 「어디서 막았나」를 하루 동안 기록한다. 설계 화면을 열었을 때 「어제 많이 쓰러뜨린 칸」을 보여 주는 데 그대로 쓸 수 있다.

## 3. 오토배틀러 — 배치하고 보는 시간

### 3.1 고리와 우리 게임의 자리
| 단계 | 오토배틀러(TFT·Auto Chess·SAP·Mechabellum) | 우리(Y-61·Y-62 한 시계) |
|---|---|---|
| 준비 | 라운드 사이 상점·배치. 시간 제한이 있다 | 설계 화면(언제든 열고, 여는 동안 멈춤)·손으로 몬스터 옮기기 |
| 보기 | 전투는 저절로 진행되고 개입이 없다(TFT·SAP·Mechabellum). [요약만] Mechabellum 가이드 「전투 단계엔 영향을 줄 수 없다」, 「배치 단계가 전부」 | 실시간 침공 + 손·집사·충격파 개입 |
| 결과 | 체력 감소·순위, 피해 표 | 정산 MVP·피해 미터(○) |
| 다음 준비에 반영 | 「상대가 놓은 것을 보고 다음 라운드에 카운터」([요약만] Mechabellum 가이드) | 다음 날 브리핑·게시판 |

- **우리는 「보기」 단계에 손이 있는 하이브리드**다. 개입 없는 오토배틀러는 보기 단계의 지루함을 미리 보기와 결과 표로 버틴다. 개입 있는 쪽(Hero's Hour·Bad North·Thronefall)은 「굵고 적은 개입」으로 버틴다.
- 우리는 둘 다 쓸 수 있다. 다만 개입이 많아질수록 「배치가 통했다」의 무게가 줄어든다.
  - [요약만] 한 개발 일지는 「오토배틀러는 싸움 전 결정에 관한 게임이고, 실시간 조작은 그것을 조용히 깎는다」, 「왜 졌는지 가르쳐 주지 않는 오토배틀러는 슬롯머신일 뿐」이라고 썼다(itch.io devlog, 원문 404로 못 읽음).
  - → **손은 「배치를 고치는 손」(몬스터를 막는 자리로 옮기기)으로 쓰고, 직접 딜을 넣는 손은 늘리지 않는다**(Y-52와 맞음).

### 3.2 보는 시간을 지루하지 않게 하는 장치
1. **적 자리 미리 보기 → 내 배치 맞추기**: Despot's Game의 붉은 칸[화면]. 우리는 2.1의 입구 아이콘 + 설계 화면 길(○)이 이 자리다.
2. **순서가 보이는 전투**: Super Auto Pets는 맨 앞끼리 한 번에 하나씩 부딪친다[화면 `B21_autobattler` 5].
   - [요약만] 위키·가이드: 공격력 높은 순으로 능력이 발동하고, 시작 단계 능력이 먼저 터진다.
   - [요약만] 개발자 글(레딧): 「펫은 이해하기 쉬워야 하므로 능력은 짧게」, 「순서가 플레이어의 두 번째로 중요한 결정」.
   - [요약만] Steam 토론: 「기절 능력과 시작 능력의 순서가 헷갈린다」는 불만이 있다.
   - → 우리 함정 연쇄도 **순서가 눈에 보여야** 한다(미는 판 → 가시가 0.2초 차로 차례차례 터짐. 자리 4의 △).
3. **보기 조절**: SAP 위쪽의 되감기·멈춤·자동·빨리·건너뛰기[화면], Backpack Battles 배속 「0.9」와 ×8[화면]. 우리 멈춤·×1.5·×2는 ○다. 되감기·다시 보기는 앞조사 RELEASE_BAR 2.3에 「나중 후보」로 있다.
4. **교전 길이**: TFT가 전투가 너무 빨라 체력을 올린 사례는 [앞조사 RELEASE_BAR S23]이다. 이번엔 새로 보지 않았다.
5. **결과 표**: Backpack Battles는 물건별 피해 표와 시간순 전투 로그를 보여 준다[화면 `B21_autobattler2` 2]. [요약만] Mechabellum 초보 가이드는 「싸움을 보고 피해 숫자를 확인하라」고 한다. 우리는 ○(Tab 피해 미터, 정산 MVP).

### 3.3 시너지가 화면에 읽히는 법
- TFT: 같은 효과를 받는 유닛에 같은 색 빛기둥이 서서 판 위에서 묶인다[화면 `B21_autobattler` 1]. 편은 체력 막대 색으로 가른다[화면 2].
- Auto Chess: 왼쪽 세로 목록에 특성 아이콘과 채운 수가 있고, 전투 중에도 떠 있다[화면 3].
- 우리:
  - 판 위에는 「시너지 3」 글 딱지 하나다(B 캡처 1535,447).
  - 정산에는 시너지 진행이 있다(`src/mod/battle_settle.js`).
  - 앞조사 RELEASE_BAR 2.3이 「분대별 아이콘과 채움 칸」을 제안했다.
  - **이번에 더하는 것:** 같은 분대(시너지가 켜진 무리)의 발밑 칸을 같은 색 테두리로 묶어 판 위에서 보이게 한다. 글 딱지는 마우스를 올렸을 때만 띄운다.

### 3.4 「내 배치가 통했다」 쾌감
- Kingdom Rush [앞조사 화면 `B21_prev` 2]: 병사가 길에서 적을 붙잡으면 탑의 공격선이 그 한 점으로 모인다. **배치의 성공이 한 점에서 보인다.**
- OMD3 [앞조사 화면]: 「×3」이 맞은 자리에서 터진다.
- TFT 설계 기둥(밀쳐 넣어 광역기에 맞추는 장면)은 [앞조사 RELEASE_BAR S25]에 있다.
- 우리: 느린 화면·흔들림(○)은 있다. 그러나 기본 배치에서 몬스터는 옥좌 방에, 함정은 앞 방에 있어 화력이 한 점에 모이지 않는다(B 캡처).
  - → 몬스터 무리의 **기본 자리를 함정 방 출구(막는 자리)**로 유도한다. 설계 화면에서 「막는 자리」 칸을 표시하고, 거기 분대를 두면 「붙잡기」가 되게 한다.
  - 그러면 「붙잡은 적에게 함정·집사 사격이 모이는」 장면이 매번 생긴다.

## 4. 던전 키퍼형 하이브리드 — 싸움 화면만
| 게임 | 싸움 화면 | 우리에게 |
|---|---|---|
| Dungeons 4 | 무리 대 무리가 경계선에서 정면으로 맞부딪친다. 옥좌 방은 밝고 크게 보인다[화면 `B21_hybrid` 1·6] | 지킬 곳을 가장 밝게(2.3) |
| Legend of Keepers | 옆에서 본 방 하나 = 한 싸움 장면이다. 몬스터 3 vs 영웅 4가 줄지어 서고 발밑에 체력·상태가 있다. 피해 숫자는 머리 위 색 숫자다[화면 2·3] | 「방 하나가 한 장면」은 우리 섬 방 구조와 맞다. 싸우는 방을 카메라가 살짝 당기는 연출 후보 |
| Evil Genius 2 | 기지 단면 위에서 요원과 부하가 싸운다. 오른쪽 위에 위협 추적 띠, 아래에 경보 아이콘이 있다[화면 4] | 우리 crisisband와 같은 자리다. 띠보다 월드 표시를 먼저 둔다 |
| Dungeon Maker(GameCoaster, 모바일) | 보라 칸 = 몬스터 자리, 붉은 X = 쓰러진 자리. 영웅이 격자를 지나며 칸마다 부딪친다[화면 5] | **몬스터 자리를 바닥 칸 색으로**(3.3·3.4의 「막는 자리」 표시) |
| 마왕성 스토리 | 11-13 조사에서 다룸(`DEMON_CASTLE_GENRE_2026-11-13.md`). 이번엔 새 그림을 보지 않음 | — |

- 메모: Steam의 「Dungeon Maker」(1851790)는 TRPG 지도 도구로, 다른 게임이었다. 보드에는 Google Play의 GameCoaster 판을 썼다.

## 5. 반영 (ROADMAP 5장 반영표에 올릴 줄 — PM이 넣음)
| 이 문서 | 들어갈 마일스톤·장부 행(제안) |
|---|---|
| 체크리스트 15 | M1 관문 ① 「PM 직접 플레이」 때 같이 채점. 레드팀이 짚은 「디펜스 본질 체크리스트 없음」의 답 |
| 고칠 목록 10(`DEFENSE_BOARD_GAP_2026-11-16.md`) | M1 새 묶음 「낮 디펜스 읽힘·손맛」(U2 가독성과 D6 목표 화면 사이). 1~3·6·8번은 M1, 9·10번은 M1 끝 또는 M2 |

## 6. 출처
표기: [원문 읽음] = 이번에 페이지를 열어 읽음(가져오기 도구의 요약을 한 번 거침), [요약만] = 검색 결과 요약·2차 글로만 봄, [화면] = 상점 스크린샷·영상 프레임을 직접 봄, [앞조사] = 저장소 앞선 조사, [기억] = 확인 못 함.

**글**
- [원문 읽음] PCGamesN, Bad North 전략 글 — https://www.pcgamesn.com/bad-north/strategy
- [원문 읽음] Turn Based Lovers, Hero's Hour 리뷰 — https://turnbasedlovers.com/review/heros-hour-review
- [원문 읽음, 쓸 내용 없음] Game Developer, Bad North Richard Meredith 게임 필 인터뷰(본문이 영상이라 글에 세부 없음) — https://www.gamedeveloper.com/design/-i-bad-north-s-i-richard-meredith-talks-about-making-good-gamefeel-
- [원문 읽음, 쓸 내용 없음] Game Developer, Hearthstone Battlegrounds 설계 이유 — https://www.gamedeveloper.com/design/why-the-i-hearthstone-i-devs-wanted-to-make-an-auto-battler
- [못 읽음(404), 요약만] Lordsworn devlog 「Designing combat」 — https://adantede.itch.io/lordsworn/devlog/870992/designing-combat-i-how-bazaar
- [요약만] PC Gamer, Bad North 리뷰 — https://pcgamer.com/bad-north-is-easy-to-pick-up-but-its-a-fiendish-strategy-game
- [요약만] Siliconera, Thronefall 리뷰 — https://www.siliconera.com/review-thronefall-is-a-beautifully-simplistic-rts-game/
- [요약만] NGN, Thronefall 리뷰 — https://www.newgamenetwork.com/article/2820/thronefall-review
- [요약만] SteamDB, Thronefall 패치 노트(적 미리 보기) — https://steamdb.info/patchnotes/13789489
- [요약만] Super Auto Pets 위키 「The Basics」 — https://superautopets.wiki.gg/wiki/The_Basics
- [요약만] Super Auto Pets 개발자 글(레딧 미러) — https://redlib.belloworld.it/r/superautopets/comments/u9dxg6/developers_perspective_on_game_balance
- [요약만] Super Auto Pets Steam 토론(순서 혼란) — https://steamcommunity.com/app/1714040/discussions/0/3086646248547568129
- [요약만] Mechabellum 표적 규칙 위키 — https://mbwiki.dreamhaven.com/mechanics/targeting
- [요약만] Mechabellum 초보 가이드 — https://gamepretty.com/mechabellum-beginners-guide/
- [요약만, 본문 잘림] PC Gamer, Mechabellum — https://www.pcgamer.com/i-cant-stop-playing-this-autobattling-strategy-masterpiece
- [요약만] Bloons TD 6 「작은 풍선」 옵션 — https://guides.magicgameworld.com/?p=25418
- [요약만] Mega Cat Studios 「Juice Guide」 — https://megacatstudios.com/blogs/game-development/mega-cat-developer-juice-guide-v1-0-08-23-17
- [요약만] 게임 필 피드백 글(번쩍·흔들림·숫자) — https://eastondev.com/blog/en/posts/dev/20260521-game-feedback-feel/
- [요약만] Godot 4 흔들림·멈칫 글 — https://dev.to/saltmire/godot-4-screen-shake-and-hit-stop-in-one-script-11eh
- [요약만] PvZ George Fan GDC 2012(가르치는 법, 앞 온보딩 조사와 겹침) — https://gamedeveloper.com/design/gdc-2012-10-tutorial-tips-from-i-plants-vs-zombies-i-creator-george-fan

**화면**(보드별 상세 주소는 `C:\NewGameAssets\00_boards\B21_defense_autobattler\SOURCES.md`)
- [화면] Steam 상점 공식 스크린샷: Plants vs. Zombies GOTY(3590), Bloons TD 6(960090), Bad North: Jotunn Edition(688420), Thronefall(2239150), Super Auto Pets(1714040), Backpack Battles(2427700), Mechabellum(669330), Hero's Hour(1656780), Auto Chess(1530300), Despot's Game(1227280), Legend of Keepers(978520), Evil Genius 2(700600), Dungeons 4(1643310), Defense Grid(18500), Rogue Tower(1843760), Mindustry(1127400), Kingdom Rush(246420), Dungeon Warfare 2(698540), Orcs Must Die! 3(1522820)
  - Rogue Tower·Mindustry는 원본만 받아 두었고 들여다보지 않았다. 보드에도 넣지 않았다(접촉 시트 `C:\ArcaneScratch\b21-1116\sheets\roguetower.jpg`, `mindustry.jpg`).
- [화면] Google Play 공식 스크린샷: TFT(com.riotgames.league.teamfighttactics), Dungeon Maker(com.GameCoaster.DungeonMaker)
- [화면] 영상 프레임(11-16 온보딩 조사 때 받은 것): PvZ 411·420초, Bad North 262·408초, Thronefall 420·437초

**앞조사**
- `C:\Users\JAEWAN\.t3\worktrees\new-game-lab\t3-f2dd6839-b0d73871dbda15bb\docs\research\DEFENSE_DEPTH_REFS_2026-11-15.md`
- 같은 폴더 `RELEASE_BAR_REFS_2026-11-15.md`, `..\review\RELEASE_GAP_AUDIT_2026-11-15.md`
- 이 저장소 `docs/research/ONBOARDING_REFS_2026-11-16.md`, `DEMON_CASTLE_GENRE_2026-11-13.md`, `BASE_DEFENSE_EXPEDITION_2026-11-13.md`
