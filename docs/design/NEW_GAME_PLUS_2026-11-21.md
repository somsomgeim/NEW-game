# 본편 반복 회차(다회차) 기획 — 카이로소프트식 (2026-11-21, 사용자 확정 Y-275)

- 계기: 사용자 「카이로소프트처럼 본편 반복 회차 플레이 가능하게 기획해 봐」.
- 기존 기록: C판 `docs/CAMPAIGN_10H.md` 5장(물려받기·악몽 난이도·시작 지도 3종·장 골라 다시 하기), DESIGN_GAPS GP-31(저주 사다리), 조사 `research/YT_CHANNEL_JINJJAGAME_2026-11-17.md`(윤회형 — 「쓸 곳 단추를 처음부터 화면에」), DUNGEON_MECHANICS 「1회차 끝에 몬스터 1마리·함정 개수·칭호 이월은 시제품 뒤 판단」, ROADMAP 3.9 대기열.
- 위치: **설계만.** 구현은 M3(9장 엔딩) 뒤 → M4 출시에 포함. 넓히기 동결(K-48)·K-100에 따라 지금 코드는 손대지 않는다. 단 M0-a 바탕(개체 id·설계도 저장·id 고정)이 이것을 받칠 수 있게만 한다.

## 1. 조사 — 카이로소프트의 회차 (메커니즘만, 재현하지 않음)
출처: Kairosoft Wiki 게임별 「Endgame」 문서(아래 링크).
- **꼴은 같다**: 정해진 기간(예: 20년)이 끝나면 **점수 평가** → 같은 저장으로 **계속 하기** 또는 **새 회차**.
- **새 회차에서 거의 늘 초기화되는 것**: 돈.
- **자주 물려받는 것**: 무엇의 「레벨」(시설·가구·직업·재료·손님), 해금 기록·도감, 일부 인물(점장·선수·첫 주민)을 능력치째, 메달·포인트 일부.
- **게임마다 다르다**: 「쓴 것만 물려받음」(라멘 — 레시피에 쓴 토핑만), 「메달을 써서 물려받을 것을 고름」(라멘 2 — 상점), 「지난 값보다 낮으면 지난 값 유지」(수영장), 「겹겹이 쌓임」(High Sea Saga — 미확인).
- **우리에게 맞는 점**: 회차가 끝없이 버티기가 아니라 「같은 본편을 더 잘, 다르게」 다시 하는 맛이다. 우리 노스스타(Y-247)의 키우는 맛과 잘 맞는다.

## 2. 우리 회차의 꼴
1. 본편 9장 끝(마왕성 되찾기) → **회차 평가 화면**: 걸린 날 수, 처치, 최고 연쇄, 털린 곳간, 마왕님이 위험했던 순간, MVP 몬스터 → 점수와 칭호.
2. 고르기:
   - **A. 이어서 하기** — 엔딩 뒤 던전 샌드박스(M5)로 그대로 간다(Y-80).
   - **B. 새 회차** — 1장 40×40부터 다시. 물려받을 것을 고른다(3절).
3. 회차마다 **변주 하나 이상**이 바뀌어(4절) 같은 판을 다른 문제로 다시 푼다.

## 3. 물려받는 것 (PM 안)
| 무엇 | 물려받나 | 어떻게 |
|---|---|---|
| 골드·마력·버섯·연구 점수 | ✕ | 다 초기화(카이로소프트 공통) |
| 판·배치·곳간·밭 | ✕ | 1장 40×40 시작 판으로 |
| 마왕 단계·장 | ✕ | 1장부터 |
| 도감·업적·칭호·마왕님 옷·기록 | ○ | 계정 단위, 늘 남음 |
| **고참 몬스터** | 고름 | 키운 몬스터 가운데 몇 마리(회차마다 +1, 시안: 1회차 끝 2마리)를 **이름·Lv 일부(시안: 절반)·특성째** 데려간다. 노스스타 「키우는 맛」과 M6 「키운 힘 그대로」(Y-92)의 다리 |
| 연구 | 일부 | 한 번 끝낸 연구는 「기록」으로 남아 다음 회차에서 **연구 점수 절반**으로 다시 할 수 있다(바로 열리지는 않음 — 처음 30분 손맛을 지키려고) |
| 함정 강화 | 일부 | 회차 끝에 가장 많이 잡은 함정 1종의 강화 Lv 1을 시작부터 |
| 회차 점수 메달 | ○ | 평가 점수로 메달을 받아, 새 회차 시작 때 물려받을 것을 **메달로 사서 고른다**(라멘 2식). 고르는 것 자체가 전략(Y-196 정답 하나 금지) |

- 상한: 물려받는 힘이 너무 쌓여 1장이 지루해지지 않게, **1장 적은 회차 수만큼 강해진다**(적 세지는 기준 = 날짜·승급, Y-262 + 회차).

## 4. 회차 변주 (같은 본편, 다른 문제)
| 변주 | 내용 |
|---|---|
| 시작 지도 | 3종 가운데 고름: 긴 통로(기본) / 갈림길 / 처음부터 입구 둘 |
| 난이도 | 보통 / 악몽(적 체력·공격↑, 떨구는 것↑ — C판 CAMPAIGN 5장 안을 B판 숫자로 다시) |
| 도전 규칙(스스로 켬, 점수 배율↑) | 함정 한도 절반 / 소환 없이 / 집사 마법 없이 / 집게손 없이 / 벽 쌓기 유료 |
| 장 순서 섞기 | 장 보스(승급전 적) 순서와 공격 판(마을·왕궁·다른 마왕성) 상대가 바뀜 |
| 장 골라 다시 하기 | 깬 장의 승급전만 골라 다시(「보스 순례」 연전) |

## 5. 장기 목표와의 연결
- **M5 샌드박스**: 2절 A로 이어진다. 회차와 샌드박스는 따로 노는 모드가 아니라 엔딩에서 갈라지는 두 길.
- **M6 유저 경쟁(제출된 던전 공격, Y-274)**: 고참 몬스터가 회차를 넘어 자라므로 「키운 힘」이 계정에 쌓인다. 제출 던전은 그 회차의 방어 진형 그대로.
- **바탕(지금 지킬 것)**: 몬스터 개체 id(이미 M0-a 바탕), 계정 단위 기록 저장(C판 F3 교훈 — 도감·업적이 저장 칸 안이면 회차 이월이 막힘), 콘텐츠 id 고정.

## 6. 마일스톤
- 설계: 이 문서 → 「설계 정비」(GAME_PLAN_V2 8절, 9장 뼈대 표와 함께)에서 숫자까지.
- 구현: **M4 출시 묶음**에 넣는다(본편 9장이 다 있어야 회차가 의미 있음). M0~M3 동안은 바탕만.
- ROADMAP 3.9 대기열의 「윤회형 다회차」 행을 이 문서로 바꾼다.

## 7. 사용자 결정 (Y-275)
1. 물려받기 = **회차 메달로 골라 사기**.
2. **고참 몬스터 몇 마리를 Lv 일부·이름·특성째 데려간다.**
3. **M4 출시에 포함.**
- 숫자(메달 값·데려갈 수·Lv 비율·변주 배율)는 「설계 정비」 단계에서 9장 뼈대 표와 함께 표로 짠다(K-101).

## 출처
- [Endgame (The Ramen Sensei)](https://kairosoft.wiki.gg/wiki/Endgame_(The_Ramen_Sensei)) · [Endgame (The Ramen Sensei 2)](https://kairosoft.wiki.gg/wiki/Endgame_(The_Ramen_Sensei_2)) · [Endgame (Pool Slide Story)](https://kairosoft.wiki.gg/wiki/Endgame_(Pool_Slide_Story)) · [Endgame (Dream House Days)](https://kairosoft.wiki.gg/wiki/Endgame_(Dream_House_Days)) · [Endgame (Pocket Arcade Story)](https://kairosoft.wiki.gg/wiki/Endgame_(Pocket_Arcade_Story)) · [Endgame (Wild Park Manager)](https://kairosoft.wiki.gg/wiki/Endgame_(Wild_Park_Manager)) · [Endgame (Dream Town Island)](https://kairosoft.wiki.gg/wiki/Endgame_(Dream_Town_Island)) · [Endgame (Biz Builder Delux)](https://kairosoft.wiki.gg/wiki/Endgame_(Biz_Builder_Delux)) · [Endgame (Dungeon Village 2)](https://kairosoft.wiki.gg/wiki/Endgame_(Dungeon_Village_2)) · [Endgame (High Sea Saga)](https://kairosoft.wiki.gg/wiki/Endgame_(High_Sea_Saga)) · [Endgame (March to a Million)](https://kairosoft.wiki.gg/wiki/Endgame_(March_to_a_Million)) · [Endgame (Pocket League Story 2)](https://kairosoft.wiki.gg/wiki/Endgame_(Pocket_League_Story_2)) · [Endgame (Ninja Village)](https://kairosoft.wiki.gg/wiki/Endgame_(Ninja_Village))
- 위키 검색 결과 요약만 읽었다. 각 게임을 직접 해 보지는 않았다. High Sea Saga 「겹겹이 쌓임」은 위키에도 미확인 표시.
