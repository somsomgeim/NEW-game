---
id: rakazuel
이름: 라카즈엘
분류: main
진영: 마왕군
등장 장: 1~9장(전부)
코드 id: PLAYER.rak
역할 한 줄: 주인공·플레이어·집사. WASD로 걷고 자동 사격·충격파·손으로 싸우며 밤에 짓고 캔다
체형/크기: 1.0 (90px 기준, 키 기준 인물). 2.2등신
실루엣 특징: **금발 살짝 올백(이마가 드러나게 뒤로 넘기고 옆·뒤는 짧은 덩어리)** + **외눈안경(오른눈, 금테·가는 줄이 옷깃으로)** + 뒤로 누운 작은 뿔 한 쌍 + 뾰족 귀 + 연미복 꼬리 자락 (Y-120, 11-18 사용자. 옛 「검은 곱슬머리」는 폐기 — 검은 잔가닥이 배경 따기에서 지저분해짐)
색: #f3b971 꿀빛 금발 머리 / #d79859 황토 머리 그늘(Y-120 새 그림 rak_head 추출, 11-18) / #654846 연미복 따뜻한 숯갈색(f4 A 추출) / #f7dcc3 아이보리 조끼·피부(f4 A 추출) / #906a6c 먼지 낀 보라 크라바트(f4 A 추출) / #ca915a 황토 금 덩굴 자수·외눈안경 금테(f4 A 추출)
무기/도구: 빈손(C-16). 마법 탄 자동 사격 + 쿨타임 충격파(C-17). 손(집게) 조종(Y-31)
성격: 침착 · 지략 · 츳코미 · 충성
말투 예: 본문 참조
싸움 방식(필드 동작): 가까운 적에게 마법 탄을 자동으로 쏜다. 충격파는 둘레를 밀친다. 대시(그림자 걸음). 밤에는 근처 자원을 자동으로 캐고 등짐에 쌓는다(업그레이드하면 화면 밖까지 쌓임, Y-29)
상태 그림 목록: 대기(조각, f16), 걷기(다리 IK·코드), 마법 쏘기(뻗은 팔 조각), 충격파(두 손 앞으로 내미는 자세), 등짐 운반(carry 조각), 채집 곡괭이질(곡괭이 무기 조각 + 팔 휘두르기 — PM 임시 선택 11-16, Q-12), 쓰러짐(통그림), 앉기(통그림), 얼굴 3(보통·기쁨·아픔), 대시(코드 — 잔상 없이 빠른 이동), 맞음(코드)
그림 장수 추정: 전체 11 / 오늘 밤 1차 2
디자인 근거: CA\f4_rak27\rak27_a.png(필드 화풍 기준, A-14) · CA\r22\Y0b_rakazuel_sheet.png(시트, C-18) · CA\f16_parts_plus\rak\(조각)
확정 범위: 마족 표식·빈손·마법(C-15~C-18). 필드 화풍은 시험 기준(A-14)
관련 결정: W-03, C-15~C-18, Y-29, Y-31, A-14, Q-12, Q-17
상태: confirmed
기존 그림: 시트 CA\r22\Y0b_rakazuel_sheet.png · 필드 CA\f4_rak27\rak27_a.png · 조각 CA\f16_parts_plus\rak\ · 초상 CA\s5\P_rakazuel_portraits.png
그림 시트:
그림 필드:
그림 조각: NGA\02_sprites\art1116\E3_main_poses\chars\rak_arm_pick.png · NGA\02_sprites\art1116\E3_main_poses\chars\rak_tool_pickaxe.png
그림 초상:
---

# 라카즈엘 (`rakazuel`)

> 형식·규칙: [RULES.md](RULES.md) · 색인: [INDEX.md](INDEX.md) · 허브: [../HUB.md](../HUB.md)

## 배경 스토리

- 사천왕의 참모 「지략의 라카즈엘」
- 최후 공세 날 긴급 복귀해 소녀가 된 마왕을 봉인·피신시키다 자기 힘도 봉인당했다
- 5년 뒤 하급 던전을 마왕성 삼아 운영한다
- 플레이어가 직접 움직이는 주인공이다

### 이야기

<!-- 글: gemini·astra 초안을 PM 기준으로 엮음 11-16 -->
사천왕의 참모, 「지략의 라카즈엘」이다. 최후 공세 날 소녀가 된 마왕님에게 급히 돌아와 봉인해 피신시켰다. 결계를 억지로 깨느라 자기 힘도 봉인당했다. 5년이 지난 지금은 하급 던전을 마왕성 삼아 꾸린다. 약해진 마법 대신 함정과 배치로 싸운다. 마왕님이 모험가 쪽으로 걸어가면 한숨부터 쉰다.

## 말투 예

- 등장: 「마왕님, 제 뒤에 계십시오.」
- 공격·일: 「그쪽 함정으로 모시죠.」
- 쓰러짐: 「마왕님부터… 지키십시오.」
- 자유: 「…지금은 소녀이십니다.」
- 장 시작: 「오늘 밤 설계부터 끝내죠.」
- 승급전 등장: 「준비한 길로 오셨군요.」

## 그림 지시용 외형 묘사 (영어)

앞에 [RULES.md](RULES.md) 2.1 「필드 SD 공통 머리말」을 붙이고, 이 문단을 이어 붙인다. 무기는 따로 그린다(분리형).

```text
RAKAZUEL, demon butler. Huge chunky matte dark warm charcoal-brown wavy hair mass, a SMALL peach face set LOW in the hair, small narrow purple vertical-dash eyes under short upper lids, tiny curved smile. One small pointed ear visible, modest swept-back muted burgundy-black horns lying low along the hair, not huge or shiny. Muted warm charcoal tailcoat with ONE broad simple ochre-gold vine motif per coat tail, ivory waistcoat, dusty muted purple cravat, a few simple dot buttons. Small rounded white gloves, EMPTY hands relaxed beside the belly, no book, no prop. Small compact torso, straight short legs, small simple boots.
```

## 다른 캐릭터와 구별되는 점

- 뿔은 뒤로 눕고(벨은 위로 휜 빨간 뿔), 날개·꼬리가 없다. 머리 덩어리가 가장 크고 어두우므로 옷은 밝은 중간톤으로 지켜야 바닥에 안 묻힌다(A-16).

## 메모 (결정과 부딪치는 것·열린 질문)

- Q-17: 뿔 색 — 시트는 검정(바탕 버건디), f4 A는 「muted burgundy」. 사용자 결정 전이라 필드는 f4 A 그대로. Q-12(일할 때 도구): **PM 임시 선택(11-16 밤) — 곡괭이.** 시제품 코드·ART_MANIFEST가 곡괭이로 맞춰져 있어 통일. 평소 필드는 빈손(C-16), 채집할 때만 곡괭이를 꺼낸다. 사용자가 정하면 고친다.

## 그림 파일

> E3 주인공 포즈(후보, 사용자 확정 전). 슬롯 표·조립 기준은 `NGA\02_sprites\art1116\E3_main_poses\slots.json`·`NGA\02_sprites\art1116\E3_main_poses\REPORT_KO.md`, 미리보기 `NGA\02_sprites\art1116\E3_main_poses\PREVIEW_mining.gif`·`NGA\02_sprites\art1116\E3_main_poses\PREVIEW_carried.gif`.
- 채집 팔(`work`일 때만 기존 `arm_front` 교체, 어깨 [431,541]·손잡이 [529,643]): NGA\02_sprites\art1116\E3_main_poses\chars\rak_arm_pick.png
- 곡괭이 조각(채집 중에만 표시, D 곡괭이 원본 파생): NGA\02_sprites\art1116\E3_main_poses\chars\rak_tool_pickaxe.png
- 평소 대기·걷기는 기존 빈손 f16 그대로(이번에 새로 그리지 않음).
- 조립 메모: `NGA\02_sprites\art1116\E3_main_poses\pivots.json`·`NGA\02_sprites\art1116\E3_main_poses\motion_recipe.json`
