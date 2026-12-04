# Slotbound 재조사 · 슬롯 소환 통제 장치 · 캠페인 군단 육성 · 유물 레퍼런스 (2026-12-02)

- **배경:** 결정 `Y-424`(군단이 이어지는 캠페인 + 오토체스식 등급·합성·분기 전직 + 「슬롯을 돌려 우리 편 카드를 얻는 느낌」 + 유물·아티팩트). 기획서 `docs/design/ISLAND_GDD_2026-12-01.md` 5·6·9·13장을 다시 쓰기 위한 자료.
- **앞 조사와의 관계:** `docs/research/SLOT_SUMMON_FUSION_REFS_2026-11-27.md`의 8종 비교표는 다시 쓰지 않는다. 이 문서는 그 표의 Slotbound 칸을 **공식 상점·팬 위키 수치로 확인·정정**하고, 앞 조사에 없던 캠페인 연속 육성·유물을 더한다.
- **앞 조사 정정 1건:** 앞 문서는 Slotbound의 억까 방지를 「Nudge + 아이템·코어」로 적었다. 실제로 **아이템은 슬롯을 건드리지 않고**(전투 효과 위주), 슬롯 확률을 비트는 것은 **코어**뿐이다(2.4절). 또 「수동 드래그 합체 번거로움」은 리뷰에서 확인됐다(1.9절).
- **규칙:** 메커니즘만 참고한다. 다른 게임의 이름·캐릭터·그림·심볼 디자인을 우리 판에 쓰자는 제안은 하지 않는다. 수치는 출처가 있는 것만 적고, 못 찾은 것은 「확인 못 함」으로 적는다.
- **출처 신뢰도:** Slotbound 세부 수치는 대부분 팬 위키 `wikily.gg/slotbound`(게임 1.0.x 기준, 패치마다 바뀔 수 있음)에서 왔다. 공식 출처는 Steam 상점 페이지뿐이다.

---

## 한 장 요약

1. **Slotbound는 실재하고 성과도 확인된다.** Optima Arch 1인 개발, 2026-11-12 출시, $9.99, 영어 리뷰 654개 중 91% 긍정. 다만 「사흘 만에 10만 장」은 제3자 글에만 있다(확인 못 함).
2. **슬롯은 생각보다 「잘 안 터진다」.** 3×3, 8줄, 칸마다 6계열 독립 추첨 → **한 번 돌려 한 줄이라도 맞을 확률 22.7%**. 웨이브당 6회, 100골드부터 +50씩 오르고 웨이브마다 되돌아간다. 넛지는 웨이브당 1회 무료.
3. **잭팟(9칸 같은 그림)은 약 1/620,000이라 사실상 「코어로 만드는 꿈」이다.** 재미의 본체는 잭팟이 아니라 **코어 48종이 슬롯 규칙을 비트는 것**(조커 심기, 진 스핀 보정, 넛지 강화 등)이다.
4. **성장 = 흡수 레벨(Absorb LV) 하나.** 흡수 1회 = +1, 등급별 문턱에서 ★이 오르며 그때마다 하위 직업 두 갈래 중 하나를 고른다(1★ → 2★ 둘 → 3★ 둘). 흡수한 유닛의 **각인**을 물려받는다(등급별 칸 1~5개, 최대 Lv.5).
5. **진영 시너지는 「같은 하위 직업 중복은 1로 센다」**라서 섞을수록 유리하다. 10진영, 2★·3★ 하위 직업마다 하나씩.
6. **한 런은 판 하나(쉬움 10 / 보통 20 / 어려움 30웨이브).** 5로 끝나는 웨이브 = 심판, 0으로 끝나는 웨이브 = 보스. 런 사이에 남는 것은 **기원석(Originite) 영구 업그레이드 113개뿐**이고 군단은 이어지지 않는다.
7. **불만의 핵심은 「몇 라운드째 아무것도 안 나옴」이다.** 부정 리뷰 상위권이 거의 모두 운(RNG) 이야기이고, 그다음이 초반 영구 강화 노가다와 합치기 조작의 번거로움이다. 칭찬은 코어가 주는 통제감과 「프리즘·전설을 키웠을 때의 기쁨」이다.
8. **캠페인에서 군단을 이어 키우는 게임들은 거의 모두 「상한」으로 긴장을 지킨다.** 출전 수 제한(Slotbound 5→8, Fire Emblem 계열), 이야기 진행에 묶인 레벨 상한(Tactics Ogre Reborn, 여신전생 합체), 레벨이 높으면 낮은 던전 출전 거부(Darkest Dungeon), 전직 때 레벨을 1로 되돌림(Fire Emblem 일반 규칙).
9. **유물은 「판 안 규칙 비틀기(초기화)」와 「이어지는 장비(칸 제한)」 두 갈래다.** Slay the Spire·Slotbound 코어는 판마다 초기화, Path of Champions 유물은 영구·칸 3개·여러 챔피언이 같이 낀다.
10. **우리 판 제안(결정 아님):** 슬롯은 **「꽝 없는 1줄 3릴」을 뼈대로 두고, 3×3·조커·넛지는 유물로 하나씩 여는 확장**으로 둔다. 흡수는 「남는 몬스터 먹이기 → 각인 계승」만 가져오고, 성장 숫자는 별 하나(`Y-414`)를 지킨다. 캠페인 연속 육성의 세 위험(눈덩이·회복 불가·같은 군단 고착)은 **섬마다 출전 수·데려갈 수 상한 + 장마다 오르는 별 상한**으로 막는 안을 권한다.

---

## 1. Slotbound 깊게

### 1.1 기본 정보

| 항목 | 내용 | 출처 |
|---|---|---|
| 개발·배급 | Optima Arch(1인 개발) | https://store.steampowered.com/app/4459590 |
| 출시·가격 | 2026-11-12, $9.99. 무료 데모 있음(앱 4906570) | 같은 곳, https://store.steampowered.com/app/4906570 |
| 평가 | 영어 리뷰 654개 중 91% 긍정(Very Positive) | 같은 곳 |
| 장르 태그 | Auto Battler, Roguelite, Tower Defense, Pixel Graphics, Perma Death 등 | 같은 곳 |
| 언어 | 한국어 포함 13개(자막·인터페이스) | 같은 곳 |
| AI 공개 | 「일부 시각 자산과 홍보물은 생성형 AI 도움으로 만들었고 개발자가 검수·다듬었다」 | 같은 곳 |
| 판매량 | 「출시 사흘 뒤 10만 장」은 제3자 가이드 글에만 있음 — **확인 못 함** | https://www.windowsmode.com/?p=50156 |
| 상점 문구 요지 | 「레버를 당겨 유닛 소환 → 약한 유닛을 바쳐 다른 유닛 강화 → 분기 직업 선택 → 수십 가지 랜덤 능력치·각인·아이템·코어로 순수한 운을 이긴다」 | https://store.steampowered.com/app/4459590 |

### 1.2 슬롯 3×3의 정확한 규칙

출처: https://wikily.gg/slotbound/slot-machine , https://wikily.gg/slotbound

| 항목 | 규칙 |
|---|---|
| 칸·심볼 | 9칸이 **칸마다 따로** 심볼을 뽑는다(릴 띠 개념이 아님). 확률: 전사 20%, 궁수 20%, 창병 20%, 마법사 15%, 기병 15%, 결투가 10% |
| 줄 판정 | 가로 3 + 세로 3 + 대각 2 = **8줄**. 줄마다 같은 심볼 3개면 그 계열 유닛 1기 소환. 여러 줄이면 차례로 모두 지급 |
| 한 번 돌려 맞을 확률(코어·보정 없음) | 한 줄 이상 **22.7%**, 정확히 한 줄 20.4%, 두 줄 2.04%, 세 줄 이상 0.28%. 스핀당 평균 0.254줄 |
| 스핀 수 | **웨이브당 6회.** 안 쓴 스핀은 웨이브 끝에 사라지고 다시 6회로 채워진다 |
| 비용 곡선 | 첫 스핀 100골드, 그다음부터 +50골드씩(100·150·200·250·300·350, 6회 합 1,350). **웨이브마다 100으로 되돌아감.** 코어·업그레이드로 깎을 수 있다 |
| 넛지 | 웨이브당 1회 무료. 릴 하나를 한 칸 아래로 밀고 맨 위에 새 심볼이 들어온다 |
| 폭파(Blast) 기계 | 해금 뒤 고를 수 있는 다른 기계. 웨이브당 1회 무료로, 두 번 이상 나온 심볼 한 종류를 모두 터뜨리고 위에서 새로 채운다 |
| 조커 | 기본 기계에는 없다. **코어로만 생긴다**(칸당 최대 5% 등). 모든 심볼로 셈. 조커 3개 줄은 특수 유닛(직업 선택 없음) |
| 잭팟 | 9칸이 한 심볼(조커 포함). 약 **1/620,000**. 8줄 전부 지급 = 8기, 마지막 줄 유닛은 **프리즘**(최상위 등급) |
| 프리즘 일반 확률 | 영구 업그레이드 「프리즘 해금」(200 기원석, 5번째 판 쉬움 클리어 필요) 뒤 유닛마다 0.02%, 연구로 0.1% |
| 소환 유닛 등급 | 유닛마다 따로 굴림. 연구 전에는 전부 일반(Normal). 최상위 연구 뒤 예: 일반 80 / 고급 15 / 희귀 4.5 / 전설 0.4 / 프리즘 0.1(%) |
| 부대 상한 | 기본 **5자리**(무거운 유닛은 2자리), 영구 업그레이드로 6·7·8. **상한을 넘으면 슬롯이 돌지 않는다**(흡수해서 자리를 비워야 함). 운명의 돌 스핀은 예외 |
| 정수(Essence) | 아이템 상점 화폐. 웨이브 끝 +1, 0으로 끝나는 웨이브 승리 +5, 5로 끝나는 웨이브 승리 +3, 한 스핀 5줄 이상 +2 |

**사용자 설명과 다른 점:** 「잭팟·최상위 프리즘」은 맞지만 기본 확률로는 거의 볼 수 없다. 리뷰에서 「프리즘을 뽑았다」는 기쁨은 영구 연구·코어가 쌓인 뒤의 이야기다(200시간 넘게 한 리뷰어, 1.9절).

### 1.3 흡수 · 별 · 각인

출처: https://wikily.gg/slotbound/absorb-and-stars , https://wikily.gg/slotbound/imprints , https://wikily.gg/slotbound/traits

| 항목 | 규칙 |
|---|---|
| 성장 숫자 | **흡수 레벨(Absorb LV) 하나**가 별과 능력치를 모두 정한다. 모든 유닛은 LV1·1★로 시작 |
| 흡수 1회에 오르는 양 | 기본 +1. 먹힌 유닛의 각인마다 (등급값 + 각인Lv − 1) 추가(등급값 일반1·고급2·희귀3·전설4·프리즘5). 먹힌 유닛의 흡수 레벨 3당 +1. 「도시락」 특성은 +1~+5 |
| 별 문턱(2★ / 3★) | 일반 5 / 12 · 고급 6 / 14 · 희귀 8 / 18 · 전설 10 / 20 · 프리즘 16 / 28 |
| 능력치 | 레벨 30까지 1레벨당 체력 +1.5%, 공격 +1%, 공격속도 +0.5%. 30 이후는 절반. 예: LV30 = 체력 +43.5% |
| 흡수 조작 | 전투 사이에만. 「흡수 모드」 단추(부대 상한을 넘으면 자동으로 켜짐). 각인 칸이 다 찬 유닛은 **「모두 흡수」**(누르고 있으면 낮은 등급·낮은 별·가까운 순으로 하나씩 먹음) |
| 잠금 | 유닛을 잠그면 흡수 대상(수동·모두 흡수)에서 빠진다 |
| 각인 계승 | 먹으면 먹힌 유닛의 각인을 Lv1로 얻거나 이미 있으면 +1(최대 Lv5). **각인 칸 = 등급별 일반1·고급2·희귀3·전설4·프리즘5.** 칸이 차면 「하나를 골라 바꾸기」 또는 「흡수 레벨로 바꾸기」 |
| 각인 종류 | 33종. 어떤 유닛이 어떤 각인을 주는지는 계열·등급이 정한다(예: 관통은 창병 계열, 연타는 궁수 계열) |
| 랜덤 특성 | 소환될 때 1개, 승급 때 1개씩 더해 최대 5개. 등급 확률 소환 시 일반70/희귀25/전설5(%) 등. 예: 「무거운 몸」(자리 2칸, 체력 +50%·공격 +35%), 「도시락」(먹힐 때 흡수 레벨 +1~5) |

**설계상 읽을 것:** 별(★)은 결과이고, 플레이어가 다루는 것은 「누구에게 몰아줄까」다. 공략 글도 「쓸 만한 힐러나 딜러는 남기고 다 하나에 몰지 말라」, 「소환·강화 결과를 본 뒤에 하위 직업을 정하라」고 적는다(https://gamerblurb.com/articles/slotbound-tips-and-tricks).

### 1.4 레벨·전직 트리

출처: https://wikily.gg/slotbound/units , https://wikily.gg/slotbound/upgrades

- **유닛 155종 = 기본 31 + 하위 직업 124.** 6계열(전사·궁수·창병·마법사·기병·결투가) × 5등급(일반·고급·희귀·전설·프리즘, 각 30종) + 특수 5종.
- **한 계열·한 등급 안의 모양:** 1★ 하나 → 2★ 둘 중 하나 → 3★ 둘 중 하나. 일반 등급 기준 계열마다 5종(1★ 1 + 2★ 2 + 3★ 2). 2★ 선택이 3★ 후보를 정하는지(나무 모양인지, 2★ 뒤에 3★ 둘이 다 열리는지)는 페이지에 명시가 없다 — **확인 못 함.**
- **전직 시점:** 흡수 레벨이 별 문턱을 넘는 순간 하위 직업을 고른다. 선택 화면 생김새는 **확인 못 함.**
- 영구 업그레이드 「성장 갈래」(45 기원석): 3★ 승급 때 서로 다른 특성을 단 후보 셋 중 하나를 고른다. 승급 때 후보마다 특성이 하나씩 붙어 보인다(traits 페이지).
- **같은 1★ 그림이라도 등급이 다르면 다른 나무다.** 즉 「계열 6 × 등급 5」 = 30개의 작은 나무. 다양성은 나무 수가 아니라 **등급 굴림 + 랜덤 특성 + 각인**에서 나온다.

### 1.5 아이템과 코어 — 얻는 길이 다르다

| | 아이템 | 코어 |
|---|---|---|
| 하는 일 | 전투 효과(공격 속도, 첫 타 묶기, 보호막, 계열 교범 등). **슬롯은 안 건드린다** | **슬롯이 돈을 주는 규칙을 바꾼다** |
| 수 | 63종(일반24·고급20·희귀10·전설9) | 48종(일반16·고급16·희귀11·전설5). 처음부터 22, 해금 26 |
| 얻는 길 | **정수 상점.** 3개 진열, 2웨이브마다 새로 진열. 다시 사면 레벨업. 새로고침 2정수(+1씩 오름). 팔면 50% 환불 | 런 중에 고른다(「코어 선택」). 영구 업그레이드 「이른 선택」 설명이 「첫 코어 선택까지 필요한 **스핀 수**를 1 줄인다」이므로 **스핀을 일정 횟수 돌리면 선택이 열리는 구조**로 보인다. 정확한 횟수·보유 상한은 **확인 못 함** |
| 상한 | 아이템 칸 6(영구 업그레이드로 8) | **확인 못 함** |
| 영구 보조 | 칸 확장, 새로고침 할인, 환불률 80% | 「코어 확률 업」(런 전에 1종을 골라 자주 나오게), 코어 선택 새로고침, 첫·둘째 선택에 고급 이상 1개 보장 |

출처: https://wikily.gg/slotbound/items , https://wikily.gg/slotbound/cores , https://wikily.gg/slotbound/upgrades

**코어가 비트는 슬롯 규칙(대표만, 이름은 메커니즘 설명용):**

| 묶음 | 예 |
|---|---|
| 조커 심기 | 칸마다 1.5% / 2% 조커, 웨이브 첫 스핀에 조커 1개 보장, 6번째 스핀마다 조커 보장, 넛지로 들어올 심볼을 조커로 |
| 진 스핀 보정 | 웨이브 첫 스핀이 꽝이면 1회 무료 재굴림, 꽝이면 한 줄을 확정으로 만드는 한 칸 밀기, 꽝이면 같은 두 개를 잠그고 마지막 릴만 다시, 꽝이면 다음 스핀 25골드 할인 |
| 심볼 조종 | 고른 심볼 등장 +5%, 다음 스핀에서 한 심볼 금지, 2×2 구역 90° 회전, **릴 셋을 손으로 멈추기** |
| 넛지 강화 | 넛지로 새 줄이 생기면 넛지를 안 씀, 위로도 밀기, 같은 릴 한 번 더 |
| 흡수 연동 | 웨이브 첫 흡수 뒤 다음 스핀에 흡수한 계열 심볼 3개, 첫 흡수 뒤 다음 스핀 반값 |
| 돈 | 웨이브 첫 당첨 뒤 다음 스핀 무료, 안 쓴 스핀마다 골드 적립(전투에 지면 잃음), 200골드 내고 일반 유닛 3택 1(2회) |
| 당첨 키우기 | 직전 당첨 심볼로 또 맞추면 +1기, 네잎 칸을 포함한 줄은 +2기, 5번째 스핀마다 황금 스핀(등급 +1) |

**읽을 것:** 코어는 「확률을 올린다」보다 **「꽝을 줄인다 / 꽝이 나도 무언가 남는다 / 손으로 고친다」**가 훨씬 많다. 기본 22.7%의 빈 손을 코어로 메우게 한 설계다. 긍정 리뷰 「코어 몇 개는 전략 층을 더해 주체성을 느끼게 한다」(1.9절)와 맞는다.

### 1.6 경제 — 골드·정수·이자

출처: https://wikily.gg/slotbound/upgrades , https://wikily.gg/slotbound/slot-machine , https://gamerblurb.com/articles/slotbound-tips-and-tricks

- **화폐 둘:** 골드(스핀 전용) · 정수(상점 전용). 공략 글: 「골드를 소환에 써도 상점용 정수는 줄지 않는다」.
- **웨이브 수입(처치 골드·클리어 골드)·시작 골드 기본값:** **확인 못 함.** 영구 업그레이드로 시작 골드 +50 두 번, 「승리 보너스」 웨이브 승리당 +5골드가 있다.
- **이자:** 기본 규칙이 아니라 **영구 업그레이드 「전술 이자」**(8 기원석): 전투 시작 때 가진 골드 100당 10, 최대 50. 사용자 설명의 「이자(코인 보유) 운영」은 이 업그레이드를 산 뒤의 이야기다.
- 운명의 돌 퀘스트에 「3웨이브 연속 500골드 이상으로 시작」 같은 **모으기 과제**가 있어, 「안 돌리고 모으기」도 하나의 길로 쓰인다(1.8절).
- 패배해도 런이 이어지는 경우 「재도전 보급」 100(→150)골드(영구 업그레이드). 기지 생명(몇 번 새면 지는가)의 수치는 **확인 못 함.**

### 1.7 진영 시너지

출처: https://wikily.gg/slotbound/factions , https://wikily.gg/slotbound/upgrades

- **10진영.** 2★·3★ 하위 직업마다 진영이 하나씩 붙는다(1★은 진영 없음). 즉 **전직해야 시너지가 생긴다.**
- **같은 하위 직업 두 기는 1로 센다.** 같은 진영의 **서로 다른** 하위 직업 수로 단계가 켜진다. 단계별 필요 수는 **확인 못 함**(2/4/6인지 모름).
- 대부분 자기 진영 유닛에만 걸리고, 두 진영은 아군 전체, 한 진영은 아이템에 건다.
- 진영 시너지 자체가 영구 업그레이드(「동맹의 문장」 15 기원석)로 열리고, 일부 진영은 따로 해금(40~120).
- 같은 방향의 아이템: 「서로 다른 계열 수에 따라 피해 +8/16/24%」(https://wikily.gg/slotbound/items).

### 1.8 웨이브 주기 · 운명의 돌 · 메타

| 항목 | 내용 | 출처 |
|---|---|---|
| 판(스테이지) | 6개. 앞 판을 보통으로 깨면 다음 판 열림 | https://wikily.gg/slotbound/stages |
| 한 런 길이 | 쉬움 10 / 보통 20 / 어려움 30웨이브. 적 능력치는 셋 다 같고 길이만 다름 | https://wikily.gg/slotbound/difficulties |
| 심판·보스 | **5로 끝나는 웨이브 = 심판, 0으로 끝나는 웨이브 = 보스.** 쉬움은 5심판·10보스 | https://wikily.gg/slotbound/stages/open-forest , https://wikily.gg/slotbound/fate-stone-quests |
| 운명의 돌 | 해금 뒤 C·B·A 카드 3장이 떠 있다. 카드마다 그 등급의 돌 하나 + 같은 등급 퀘스트 하나. **퀘스트를 깨면 그 돌을 한 번 쓴다**(=스핀 횟수를 쓰지 않는 확정 소환). 쓴 카드·실패한 카드는 보스 웨이브 승리 뒤 새 퀘스트. 런당 1회 퀘스트 새로고침. 돌 가게에서 기원석으로 살 수도 있음(퀘스트 없음) | https://wikily.gg/slotbound/fate-stone-quests , https://wikily.gg/slotbound/difficulties |
| 운명의 돌 종류 | 15종. 1기 소환, 2·3기 소환, 3기 보여 주고 1기 고르기, **2★ 1기(하위 직업 둘 중 고름)**, 3★ 1기(무한 모드 전용) 등 | https://wikily.gg/slotbound/fate-stones |
| 퀘스트 예 | 「6웨이브 안에 슬롯 당첨 6번」, 「4웨이브 안에 2★ 하나」, 「4웨이브 연속 넛지·폭파 안 쓰기」, 「다음 심판을 1기 이하 사망으로」, 「다음 보스에 5계열 이상」, 「3웨이브 연속 모든 유닛 홀수 레벨」 | https://wikily.gg/slotbound/fate-stone-quests |
| 기원석(메타 화폐) | 5웨이브마다 (웨이브/5) × 판 계수 × 난이도 계수, 런 끝에 지급, 처음 도달 때 2배. 진 런도 도달한 웨이브만큼 받음 | https://wikily.gg/slotbound/difficulties , https://gamerblurb.com/articles/slotbound-tips-and-tricks |
| 영구 업그레이드 | **113개, 각 1회 구매, 전부 6,990 기원석.** 분류: 연구(등급 해금·등급 확률) 25 · 코어 28 · 상점 17 · 유닛 13 · 폭파 8 · 보급 15 · 기타 7 | https://wikily.gg/slotbound/upgrades |
| 무한 모드 | 6번째 판 쉬움 클리어로 해금. 고른 판의 어려움 웨이브 30개 뒤로 계속, 31웨이브부터 웨이브마다 적 체력 +3.6%·공격 +1.8%(복리), 60초 넘기면 피해 증가. 50·70·90·110에 메달 | https://wikily.gg/slotbound/endless-mode |
| 도감 | 위키 대문에 도감 항목 언급은 있으나 게임 안 도감 규칙(보상 여부)은 **확인 못 함** | https://wikily.gg/slotbound |
| **런 사이에 남는 것** | **기원석으로 산 영구 업그레이드와 해금뿐. 군단·코어·아이템은 런마다 0에서 시작** | 위 여러 페이지 |

**사용자 설명과 맞춰 본 결과:** 「심판 웨이브·보스 웨이브·운명의 돌 퀘스트·기원석 영구 해금·무한 모드·6계열·10진영(중복 1)」은 모두 확인됐다. 「기지 생명」 수치와 「전후열 배치」 규칙은 확인 못 했다. 아이템 이름에 「레인(lane)·맞은편 레인」이 나오는 것으로 보아 전장은 **여러 줄(레인)** 구조로 보이나(https://wikily.gg/slotbound/items), 칸·열 규칙은 확인 못 함.

### 1.9 플레이어 평가 — 재미 핵심과 불만

출처: https://steamcommunity.com/app/4459590/positivereviews/?browsefilter=toprated&l=english , https://steamcommunity.com/app/4459590/negativereviews/?browsefilter=toprated&l=english (인용은 원문, 괄호는 리뷰어 플레이 시간)

**재미 핵심(긍정 리뷰)**

| 무엇 | 인용 |
|---|---|
| 코어가 주는 통제감 | "Some of the cores add levels of strategy that allow you to feel like you have more agency" (28.9h) |
| 운이 판을 새롭게 함 | "Gameplay is fun, surprisingly strategic, and RNG keeps things interesting" (21.1h) / "Sometimes I'm a genius, sometimes I'm just a clown with bad luck." (21.1h) |
| 조합 폭 | "The randomness, troop variations, item and slot machine modifier combinations are endless." (30.3h) |
| 최상위 유닛을 키우는 기쁨 | "The amount of joy you will have building a prismatic or legendary unit (should you get one) is out of this world." (223.3h) |
| 메타 깊이 | "Actually more meta progression and depth than I even expected." (66.1h) |
| 한 판 더 | "very easy to convince yourself you're only going to do one more run." (1.9h) |
| 경고(긍정 리뷰 안에서) | "You will never have complete control over a run, and for some people that is too frustrating." (28.9h) |

**불만(부정 리뷰)**

| 갈래 | 인용 |
|---|---|
| **운 스트레스 — 「빈 라운드」** | "it is possible to go multiple rounds (6 or so rolls) without a single successful pull." (12.9h) / "number of times where I spent rounds without gaining anything is way too high." (5.5h) |
| 성장이 내 손 밖 | "Ninety percent of runs will end purely because you didn't roll an upgraded unit within the few rounds." (4.0h) / "the bulk of your power progression through a run is out of your control." (3.8h) |
| 초반 영구 강화 노가다 | "the initial grind is currently too harsh." (1.3h) / "Upgrades take forever" (1.3h) |
| 판이 단조로움 | "They feel too linear and don't introduce any meaningful or exciting changes to the next round" (1.9h) |
| 합치기 조작이 불편 | "the merge mechanic doesn't feel satisfying and its quite annoying too." (0.5h) / "This game feels very clunky" (0.5h) |

- **결정 피로·후반 늘어짐**은 부정 리뷰 상위 12개에서 직접 언급을 찾지 못했다(확인 못 함). 「빈 라운드」가 사실상 같은 불만(할 게 없는 라운드)으로 읽힌다.
- 개발사 패치(11-16)로 희귀 유닛 해금 조건을 낮추고, 진 런도 웨이브만큼 기원석을 주게 바꿨다는 공략 글 정리가 있다(https://gamerblurb.com/articles/slotbound-tips-and-tricks) — 초반 노가다 불만에 대한 대응으로 읽힌다.

---

## 2. 「슬롯·뽑기로 우리 편 얻기」 계열 — 통제감 장치 비교

| 게임 | 뽑는 방식 | 통제감 장치 | 출처 |
|---|---|---|---|
| **Slotbound** | 3×3, 8줄, 칸마다 독립 추첨, 웨이브당 6회·비용 상승·웨이브마다 초기화 | 넛지 1회/웨이브(무료) · 폭파 1회/웨이브(해금) · 코어(조커·꽝 보정·손으로 멈추기·금지 도장) · 잠금(흡수 제외) · 운명의 돌(퀘스트 보상 확정 소환, 3택 1 포함) · 돈 내고 3택 1 코어 · 부대 상한으로 스핀 막힘 | 1장 |
| **Luck be a Landlord** | 슬롯의 심볼을 판 동안 직접 모은다(덱 빌딩). 「추가할 수 있는 심볼이 매번 다르다」 | **제거 토큰**(심볼을 빼서 빈칸으로) · **재굴림 토큰** · 정수 토큰. 집주인 메일로 두 주기마다 각 2개(4층부터 절반) · 일부 심볼·아이템이 제거 토큰을 줌 | https://store.steampowered.com/app/1404850/ , https://dopppuce.pages.dev/posts/how-to-remove-symbols-in-luck-be-a-landlord |
| **운빨존많겜 (Lucky Defense)** | 소환은 완전 랜덤 | 같은 유닛 3개 합성 → 한 등급 위 랜덤 · 낮은 등급 **판매 → 행운석** · 행운석으로 상위 등급 도전 · **신화 조합표**(필요 유닛을 필드에 표시하는 옵션) · 새로고침 | https://www.pocketgamer.com/lucky-defense-omfg/guide , https://apps.apple.com/us/app/%EC%9A%B4%EB%B9%A8%EC%A1%B4%EB%A7%8E%EA%B2%9C/id6482291732?l=ko |
| **DUNSPIN** (데모, 2026-10) | 레버를 당길 때마다 영웅 줄이 새로 뜬다. 같은 영웅 셋 = 잭팟 | 같은 영웅 셋 합쳐 강화 · **「다시 돌릴지, 골드를 아낄지」** 선택 · 갈림길 지도 | https://store.steampowered.com/app/5469960 |
| **Random Dice** | 고정 칸에 랜덤 주사위 | 같은 종류·같은 눈 둘을 합치면 한 단계 위인데 **종류는 랜덤으로 바뀜**. 조커·성장 주사위는 이번 검색에서 확인 못 함 | https://www.appgamer.com/random-dice-pvp-defense/answers/35921-when-to-merge-dice |
| **Merge & Blade** | 전투 뒤 모집을 합치기 퍼즐로 | 같은 유닛 3개 이상 합쳐 상위 병과 · 정해진 턴 안에 최대한 강한 분대 | https://store.steampowered.com/app/1446930/Merge__Blade/ |
| **TFT(증강)** | 상점 5장(유닛) + 증강 3택 | 증강 한 판 3번, 매번 3택 1, 선택지마다 새로고침 1회 | https://leagueoflegends.fandom.com/wiki/Augment_(Teamfight_Tactics) |

**국내 「랜덤 디펜스」(스타크래프트 유즈맵 계열):** 이번 조사에서 규칙을 정리한 믿을 만한 출처를 찾지 못했다(확인 못 함). 운빨존많겜이 그 문법(랜덤 소환 + 합성 + 조합식)의 모바일 대표로 위 표에 있다.

**통제감 장치를 네 갈래로 묶으면**

| 갈래 | 하는 일 | 예 |
|---|---|---|
| ① 결과를 손으로 고치기 | 멈춘 결과를 한 번 바꾼다 | 넛지, 손으로 멈추기, 잠그고 다시 돌리기, 재굴림 토큰 |
| ② 판(풀)을 깎기 | 다음 결과의 분포를 바꾼다 | 제거 토큰, 금지 도장, 심볼 등장 +%, 코어 확률 업 |
| ③ 꽝을 재료로 | 원치 않는 결과가 다른 자원이 된다 | 판매 → 행운석, 흡수 → 레벨·각인, 실패 스핀 할인 |
| ④ 고르기를 끼워 넣기 | 운 사이에 3택 1을 둔다 | 운명의 돌 3택 1, 돈 내고 일반 유닛 3택 1, 증강 3택 |

**공통 교훈:** 성공작은 운의 「빈 손」을 **장치로 메우되, 메우는 장치를 판 안에서 얻게** 한다(Slotbound 코어, LBaL 토큰). Slotbound의 최대 불만은 그 메우는 장치를 얻기 전(초반·영구 업그레이드 전)의 빈 라운드다.

---

## 3. 캠페인에서 군단을 이어 키우는 구조

Slotbound 자체는 **군단이 이어지지 않는다**(런마다 0, 남는 것은 기원석 업그레이드). 「합성·분기 전직 + 군단이 캠페인 내내 이어짐」을 한 게임이 다 가진 예는 오토배틀러에서 드물었다. 그래서 군단 육성형 RPG·전략 게임의 **긴장 지키는 장치**를 사례별로 모았다.

| 게임 | 무엇이 이어지나 | 합성·전직 | 「판마다 새로」의 긴장을 지키는 장치 | 출처 |
|---|---|---|---|---|
| **Fire Emblem 계열**(성마의 광석) | 부대원·레벨 | 레벨 10 이후 전직 아이템으로 **두 갈래 중 하나**로 전직 | **전직하면 레벨이 1로 돌아가** 20레벨을 다시 키운다(시리즈 일반 규칙. 성마의 광석에 똑같이 적용되는지는 이 페이지에서 확인 못 함). 장마다 출전 수 제한은 확인 못 함 | https://fireemblemwiki.org/wiki/Promotion |
| **Tactics Ogre: Reborn** | 부대원·레벨 | 직업 변경 | **유니온 레벨 = 이야기 진행에 묶인 레벨 상한.** 상한에 닿은 유닛은 경험치를 못 받고 나머지에게 나뉜다. 주요 보스보다 보통 2레벨 낮게 걸린다는 리뷰 | https://rpgsite.net/review/13468-tactics-ogre-reborn-review , https://www.square-enix-games.com/news/tactics-ogre-reborn-new-features |
| **Darkest Dungeon** | 영웅 명단 | 레벨(해결 단계) | **레벨이 원정 단계보다 2 이상 높은 영웅은 출전을 거부** → 명단을 돌려 쓰게 만듦(플레이어들도 설계 의도로 읽음, 일부는 불만) | https://darkestdungeon.wiki.gg/wiki/Expedition , https://steamcommunity.com/app/262060/discussions/0/412446292765819641 |
| **여신전생 계열**(합체) | 악마 동료 | 두 악마를 합쳐 새 악마. **기술 계승**(IV는 계승 기술을 손으로 고름) | **주인공 레벨보다 높은 악마는 합체로 못 만든다**(녹턴: 주인공 레벨 ≥ 결과 레벨). 도감으로 예전 악마를 다시 부름 | https://www.supercheats.com/shin-megami-tensei-iv/walkthrough/demon-fusion , https://www.siliconera.com/demon-fusion-is-more-convenient-than-ever-in-shin-megami-tensei-iv/ , https://game8.co/games/Shin-Megami-Tensei-III-Nocturne/archives/332176 |
| **드래곤 퀘스트 몬스터즈** | 몬스터 | 두 마리 합성 → 새 몬스터. 재능(기술 묶음) 계승, 플러스 값 누적 | 합성 재료는 **레벨 10 이상**(다크 프린스). 자식 능력치는 부모 합의 약 1/4에서 시작(옛 공식) → 합성하면 다시 키운다. 「레벨 1로 리셋」은 이번 출처로 확인 못 함 | https://dragon-quest.org/wiki/Monster_synthesis , https://samurai-gamers.com/dragon-quest-monsters-the-dark-prince/synthesis-guide/ |
| **Path of Champions**(LoR) | 챔피언 레벨(최대 30)·별·유물 — 영구 | 조각으로 별(별마다 별 능력) | 모험(런)마다 덱은 다시 꾸려 나감. **유물 칸 3개가 레벨로 열림**(1칸 → 13·25레벨). 일반·희귀 유물은 한 개로 여러 챔피언이 동시에 낌. 모험 안 임시 강화가 초기화되는지는 공식 페이지에서 확인 못 함 | https://support.riotgames.com/legends-of-runeterra/gameplay/champion-levels-and-stars-the-path-of-champions , https://support.riotgames.com/en-us/legends-of-runeterra/gameplay/relics-the-path-of-champions |
| **AFK Arena**(모바일 수집) | 영웅 — 영구 | **같은 진영 사본을 재료로 먹여** 등급 승급(엘리트 → 전설 → 신화 → 승천) | 재료가 귀해서 「너무 많은 영웅을 올리지 말라」가 공략의 기본 → **몰아주기 강제** | https://www.pocketgamer.com/afk-arena/afk-arena-ascension-guide |
| **Merge & Blade** | 분대·기지 | 같은 유닛 3+ 합쳐 상위 병과, 전투 뒤 모집도 합치기 | 성을 되찾을수록 기지·분대가 강해지는 캠페인. 분대 칸 제한 여부 확인 못 함 | https://store.steampowered.com/app/1446930/Merge__Blade/ |
| **We March as One** | 군대 — 쓰러진 병사도 다음 전투에 돌아옴 | 병종을 갈래 기술 나무로 해금 | 「더 강한 군대로 돌아온다」 점증형. 긴장 장치는 확인 못 함 | https://store.steampowered.com/app/5189160/We_March_as_One/ |
| **Slotbound**(반대 예) | 없음(기원석 업그레이드만) | 흡수·분기 전직 | **부대 상한 5→8** · 상한을 넘으면 슬롯이 멈춤 | 1장 |

**장치를 일반화하면**

| 장치 | 무엇을 지키나 | 사례 |
|---|---|---|
| A. 출전 수 상한 | 군단이 커져도 한 판에 쓰는 힘은 제한 → 고르기가 남음 | Slotbound 부대 상한, 우리 기획서 출전 👥 |
| B. 진행에 묶인 성장 상한 | 앞 장에서 과하게 키워 뒤 장 긴장이 무너지는 것 방지 | Tactics Ogre 유니온 레벨, 여신전생 합체 레벨 |
| C. 강한 유닛의 출전 제한 | 늘 같은 최강 군단만 쓰는 것 방지, 명단 돌려쓰기 | Darkest Dungeon 레벨 거부 |
| D. 전직·합성 때 되돌림 | 「다시 키우는 맛」을 장마다 새로 만듦 | Fire Emblem 전직 레벨 1, DQM 합성 |
| E. 몰아주기 재료 희소 | 「누구를 키울까」가 매번 결정 | AFK Arena 사본 재료, Slotbound 흡수 |
| F. 영구 = 장비·유물만, 판 안 = 새로 | 정체성은 이어지고 판 안 빌드는 매번 새로 | Path of Champions(유물 영구, 덱은 모험마다) |

---

## 4. 유물 · 아티팩트

| 게임 | 유물이 하는 일 | 얻는 길 | 개수 상한 | 판을 넘어 이어지나 | 출처 |
|---|---|---|---|---|---|
| **Slotbound 코어** | **슬롯 규칙 비틀기**(조커, 꽝 보정, 넛지 강화, 당첨 키우기, 흡수 연동) | 런 중 선택(스핀 수에 묶인 것으로 보임) · 돈 내고 3택 | 확인 못 함 | 아니오(런마다 초기화). 메타로 「확률 업할 코어 1종 지정」만 | https://wikily.gg/slotbound/cores , https://wikily.gg/slotbound/upgrades |
| **Slotbound 아이템** | 전투 효과·계열 교범·진영 증폭 | 정수 상점(3개, 2웨이브마다 교체, 다시 사면 레벨업) | 6칸(→8) | 아니오 | https://wikily.gg/slotbound/items |
| **Slay the Spire 유물** | 규칙·수치 변화 | 정예 처치·상자·상인·이벤트. **보스 유물은 보스 처치 뒤 3택 1** | 총 상한 없음(모닥불 유물만 2개) | 아니오 | https://slaythespire.wiki.gg/wiki/Relics |
| **TFT 증강** | 판 전체 규칙·시너지 증폭 | 한 판 3번 3택 1(새로고침 1회) | 3개 | 아니오 | https://leagueoflegends.fandom.com/wiki/Augment_(Teamfight_Tactics) |
| **Runeroots TD** | 특전 = 탑 종류 하나 수정 / 아이템 = 탑 하나 강화 / **유물 = 판 전체 규칙 변화** | 5웨이브마다 다음 목적지(룬 기념비·보물 상자·대장간) 고르기 | 확인 못 함 | 판 밖은 마을 레벨 해금 | https://store.steampowered.com/app/2393340/Runeroots_TD |
| **Monster Train 계열 아티팩트** | Slay the Spire 유물과 같은 상시 효과 | 시작 때 1개 보장, 진행 중 몇 개 중 고르기 | 확인 못 함 | 아니오 | https://www.supercheats.com/monster-train-walkthrough-guide/artifacts-guide , https://www.destructoid.com/best-artifacts-in-monster-train-2/ |
| **Path of Champions 유물** | 능력치 + 패시브 | 유물 상자(보장 등급), 챔피언 캠페인 보상 | **챔피언당 3칸**(레벨로 열림) | **예(영구).** 한 개를 여러 챔피언이 동시에 낌 | https://support.riotgames.com/en-us/legends-of-runeterra/gameplay/relics-the-path-of-champions |

**정리:** 로그라이트의 유물은 세 일을 한다 — ① 규칙 비틀기(Slotbound 코어, 런 유물) ② 시너지 증폭(아이템·증강) ③ 확률 조작(코어). 얻는 길은 거의 **「보스·특별 칸 뒤 3택 1」**이 뼈대다. **이어지는 유물은 칸 수로 묶인다**(Path of Champions 3칸). 판 안에서 비트는 유물을 영구로 들고 다니게 한 예는 이번에 찾지 못했다.

---

## 5. 우리 판에 옮길 때의 제안 (조사자 의견, 결정 아님)

전제: 벽 위에만 서는 몬스터(5.1), 밀어 떨어뜨리기, 도발(`Y-425`), 화폐 마력 하나(9.1), 상점 없음·이자 없음(6.1·9.3), 성장 숫자 별 하나(`Y-414`), 꽝 없음(`Y-415`), 군단 이어지는 캠페인(`Y-424`).

### 5.1 「그대로 / 바꿔서 / 안 씀」 표

| Slotbound 요소 | 판정 | 우리 판에서 | 까닭 |
|---|---|---|---|
| 3×3 · 8줄 판정 | **바꿔서(나중)** | 1줄 3릴을 뼈대로 두고, 3×3은 유물·해금으로 여는 「확장 기계」 후보 | 기본 22.7%라 빈 손이 많다. 최대 불만(1.9)과 `Y-415` 꽝 없음이 정면으로 부딪친다. 5.2 표 참조 |
| 스핀 비용이 라운드 안에서 오르고 라운드마다 되돌아감 | **그대로** | 이미 같은 꼴(10·12·14…). 캠페인에서는 「판」이 아니라 **「라운드」마다** 되돌리는지 정해야 함 | 「한 라운드에 몰아 돌릴까」 고민이 생긴다 |
| 라운드당 스핀 횟수 상한 | 바꿔서 | 넣을지 말지 열린 질문. 비용 상승만으로도 사실상 상한 | Slotbound는 6회로 「안 쓰면 사라짐」을 만든다. 우리는 판 끝 마력 소멸이 비슷한 일을 한다 |
| 넛지 1회/라운드 | 바꿔서 | 기획서 「릴 붙잡기」(2-4)와 같은 자리. 하나만 둔다 | 결과를 손으로 고치는 장치는 하나면 충분 |
| 폭파 기계 | 안 씀(1막) | — | 슬롯 퍼즐이 무거워진다(`Y-415`이 빼낸 것) |
| 조커 | 바꿔서 | **유물로만** 생긴다 | Slotbound도 기본엔 없다. 「유물 = 슬롯 규칙 비틀기」의 첫 예로 좋다 |
| 잭팟 = 최상위 등급(1/620,000) | 바꿔서 | 셋 같음 = ★2 즉시(약 10%, 기존)를 유지. 「드문 큰 잭팟」은 유물이 여는 꿈으로 | 거의 안 나오는 잭팟은 첫 시간에 재미가 없다 |
| 부대 상한 + 넘치면 소환 멈춤 | **그대로** | 출전 👥 + 대기석 4칸 + 「대기석이 꽉 찼어요」. 이미 같은 구조 | 흡수·돌려보내기로 자리를 비우게 하는 압력 |
| 흡수(Absorb LV) | **바꿔서** | 레벨 숫자는 두지 않는다. **「남는 몬스터를 벽 위 몬스터에게 먹이기」 = 다음 별까지의 재료 한 칸 + 특성 계승**으로 읽는다. 3합 ★은 유지 | 별 하나(`Y-414`)를 지키면서 「꽝 제로」와 몰아주기를 얻는다. 단 「먹이기」와 「돌려보내기(마력 환원)」가 겹치므로 둘 중 하나로 합칠지 결정 필요(**충돌 — 사용자에게 물을 것**) |
| 각인 계승(칸 = 등급, 최대 Lv5) | 바꿔서 | **칸 = 별 수(★1 1칸 · ★2 2칸 · ★3 3칸) 시안**, 먹인 종의 「카드 한 줄」 능력 하나를 물려받음 | 캠페인에서 「내 고참은 이런 녀석」이라는 정체성이 생긴다. Lv 단계는 빼서 숫자를 줄임 |
| 분기 전직(별마다 2택) | **그대로** | 기획서 ★3 두 갈래(5.4)를 ★2에도 넣을지는 열린 질문 | Slotbound는 2★·3★ 모두 고른다. 선택 화면은 결산 뒤(기획서 5.4) 그대로 |
| 랜덤 특성(소환 때 1개) | 안 씀(1막) | — | 카드 한 줄 원칙과 화면 밀도(14.3) |
| 진영 시너지 · 중복은 1로 셈 | **바꿔서** | 기획서 무리 결속에 「같은 종 같은 분기 중복은 1로」 규칙만 가져옴. 자리 결속은 우리 것 | 「섞을수록 유리」가 같은 군단 고착(5.3 위험 ③)을 줄인다 |
| 아이템(정수 상점) | 안 씀 | 3택(함정·왕명·유물)이 그 자리 | 화폐 하나·상점 없음 결정 |
| 코어 | **바꿔서 → 우리 「유물」** | 슬롯·합체·벽·추락 규칙을 비트는 유물. 침공 일정 👑/🎁 칸이나 보스 뒤 **3택 1** | 4장 정리: 3택 1이 업계 뼈대 |
| 운명의 돌 퀘스트 | 바꿔서 | 「왕명」을 퀘스트형으로: 조건(예: 이번 라운드 추락 n명)을 채우면 **확정 소환·분기 고르기 소환** 보상 | 운 사이에 「고르기」와 목표를 끼운다. 도발과 같은 「위험 지면 보상」 결 |
| 이자 | 안 씀 | 기획서 9.3 유지 | Slotbound도 기본 규칙이 아니라 메타 업그레이드다 |
| 기원석 영구 능력치 113개 | 안 씀 | 해금만(13.1) | 초반 노가다가 두 번째 불만이다(1.9) |
| 심판(5)·보스(10) 주기 | 바꿔서 | 침공 일정 칸에 「심판 칸」을 둘 수 있음. 숫자는 판 길이에 맞춰 PM이 정함 | 리듬이 분명하다 |
| 무한 모드 | 그대로 | `Y-389` 「끝없는 침공」 | 이미 결정 |

### 5.2 기존 1줄 3릴 vs 3×3 슬롯

| | 1줄 3릴(현재, `Y-415`) | 3×3 · 8줄(Slotbound) |
|---|---|---|
| 꽝 | 없음(다 달라도 1마리) | 기본 77%가 빈 손(1.2) |
| 「카드 얻는 느낌」 | 결과 = 바로 1~3마리 | 여러 줄이 차례로 터질 때 크다. 8줄 잭팟은 거의 없음 |
| 읽기 쉬움 | 규칙 한 문장 | 줄 8개를 눈으로 따라가야 함 |
| 화면 | 작다(준비 단계 주인공 = 길) | 크다(Slotbound는 화면 왼쪽 절반) |
| 통제 장치 붙이기 | 붙잡기 1개면 충분 | 넛지·조커·회전 등 붙일 곳이 많아 **유물 재료로 풍부** |
| 이미 있는 구현 | `core1` 릴 | 예전 `fun2/slot`(무겁다고 1장에서 뺌) |
| 위험 | 단조로울 수 있다(늘 같은 결과 꼴) | 운 스트레스(최대 불만) |

**의견:** 뼈대는 1줄 3릴 유지. 「슬롯을 돌려 카드를 얻는 느낌」은 **결과가 카드로 뒤집혀 손에 들어오는 연출**로 살리고, 3×3은 2장 이후 **유물(「릴을 한 줄 더」) 또는 섬 해금**으로 단계적으로 넓히는 안. 3×3로 넓혀도 「줄이 없으면 가운데 줄 1장」 같은 **꽝 없음 규칙은 기계에 기본으로 박아야** 한다(Slotbound에서는 이것이 코어 몫이었고, 그 전의 빈 라운드가 최대 불만이었다).

### 5.3 캠페인 연속 육성의 위험 3가지와 대처

| 위험 | 모습 | 대처 후보(사례) |
|---|---|---|
| **① 눈덩이** | 앞 섬에서 키운 ★3이 다음 섬 초반을 혼자 막아 「길을 짜는 고민」이 사라진다. 일반 TD 문법(센 유닛 하나로 끝)으로 돌아감 — `Y-421` 독창 요소 훼손 | **섬마다 출전 👥 상한을 처음부터 다시 연다**(군단은 남아도 한 번에 세우는 수는 제한, 3장 A) · **장마다 오르는 별 상한**(1장 ★2까지 등, Tactics Ogre·여신전생 B) · 섬 지형이 바뀌어 벽 자리 자체가 다름(기획서 3.3) |
| **② 회복 불가** | 한 섬에서 크게 지거나 몰아준 몬스터가 쓸모없는 분기로 가면 뒤 섬이 막힌다. 저장이 이어지니 처음부터 다시 해야 함 | 라운드 다시(기획서 15.3) 유지 · 섬 시작 때 고정 보충 소환(Slotbound 「재도전 보급」의 결) · **분기 되돌리기 1회**(돈·유물로) · 진 섬은 군단을 잃지 않고 다시 도전 |
| **③ 같은 군단 고착** | 매 섬 같은 4마리, 새 종을 뽑을 이유가 없다. 릴이 「재료 공급기」로만 남음 | **섬마다 데려갈 수 제한**(나머지는 「섬을 지키러 남음」 — 기획서 13.3의 이야기와 이어짐, Darkest Dungeon C의 부드러운 판) · 결속 중복 1로 셈(1.7) · 새 섬의 지형·손님이 다른 종을 요구 · 섬 고유 유물이 특정 종을 밀어줌 |

**덧붙임(위험 아님, 결정 필요):**
- `Y-406`·`Y-413 ②`(고참 이월 시 별 한 단계 낮춤)와 `Y-424`(군단이 이어짐)는 범위가 다르다. 「전부 이어지고 별 그대로」인지 「데려가는 몇 마리만, 별 낮춤」인지는 **결정끼리의 충돌이라 PM이 혼자 정하지 말고 사용자에게 물을 것.**
- 유물이 캠페인에서 이어지는가: 사례는 **「판 안 규칙 비틀기 = 섬마다 초기화」, 「이어지는 것 = 칸 수 제한 장비」**로 나뉜다(4장). 두 층(섬 유물 / 군단 유물)으로 나눌지는 기획 판단 몫.

---

## 출처 모음

- Slotbound 상점: https://store.steampowered.com/app/4459590 · 데모: https://store.steampowered.com/app/4906570
- Slotbound 리뷰: https://steamcommunity.com/app/4459590/positivereviews/?browsefilter=toprated&l=english · https://steamcommunity.com/app/4459590/negativereviews/?browsefilter=toprated&l=english
- Slotbound 팬 위키(wikily.gg): https://wikily.gg/slotbound · /slot-machine · /absorb-and-stars · /imprints · /traits · /units · /cores · /items · /factions · /upgrades · /fate-stones · /fate-stone-quests · /stages · /stages/open-forest · /difficulties · /endless-mode
- Slotbound 공략: https://gamerblurb.com/articles/slotbound-tips-and-tricks · 판매량(미확인): https://www.windowsmode.com/?p=50156
- Luck be a Landlord: https://store.steampowered.com/app/1404850/ · https://dopppuce.pages.dev/posts/how-to-remove-symbols-in-luck-be-a-landlord
- 운빨존많겜: https://www.pocketgamer.com/lucky-defense-omfg/guide · https://apps.apple.com/us/app/%EC%9A%B4%EB%B9%A8%EC%A1%B4%EB%A7%8E%EA%B2%9C/id6482291732?l=ko
- DUNSPIN: https://store.steampowered.com/app/5469960 · Random Dice: https://www.appgamer.com/random-dice-pvp-defense/answers/35921-when-to-merge-dice · Merge & Blade: https://store.steampowered.com/app/1446930/Merge__Blade/ · We March as One: https://store.steampowered.com/app/5189160/We_March_as_One/
- TFT 증강: https://leagueoflegends.fandom.com/wiki/Augment_(Teamfight_Tactics)
- Fire Emblem: https://fireemblemwiki.org/wiki/Promotion · Tactics Ogre Reborn: https://rpgsite.net/review/13468-tactics-ogre-reborn-review · https://www.square-enix-games.com/news/tactics-ogre-reborn-new-features
- Darkest Dungeon: https://darkestdungeon.wiki.gg/wiki/Expedition · https://steamcommunity.com/app/262060/discussions/0/412446292765819641
- 여신전생: https://www.supercheats.com/shin-megami-tensei-iv/walkthrough/demon-fusion · https://www.siliconera.com/demon-fusion-is-more-convenient-than-ever-in-shin-megami-tensei-iv/ · https://game8.co/games/Shin-Megami-Tensei-III-Nocturne/archives/332176
- 드래곤 퀘스트 몬스터즈: https://dragon-quest.org/wiki/Monster_synthesis · https://samurai-gamers.com/dragon-quest-monsters-the-dark-prince/synthesis-guide/
- Path of Champions: https://support.riotgames.com/legends-of-runeterra/gameplay/champion-levels-and-stars-the-path-of-champions · https://support.riotgames.com/en-us/legends-of-runeterra/gameplay/relics-the-path-of-champions
- AFK Arena: https://www.pocketgamer.com/afk-arena/afk-arena-ascension-guide
- Slay the Spire: https://slaythespire.wiki.gg/wiki/Relics · Runeroots TD: https://store.steampowered.com/app/2393340/Runeroots_TD · Monster Train: https://www.supercheats.com/monster-train-walkthrough-guide/artifacts-guide · https://www.destructoid.com/best-artifacts-in-monster-train-2/
