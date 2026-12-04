---
id: bel
이름: 녹스벨리온(애칭 벨)
분류: main
진영: 마왕군
등장 장: 1~9장(전부)
코드 id: PLAYER.bel
역할 한 줄: 지켜야 할 대상. 모험가에게 업혀 나가면(납치) 게임오버
체형/크기: 0.9 (90px 기준, 코드 scale 0.9). 2.2등신 아이 인형. 왕관 포함 실루엣은 1.0에 가깝다
실루엣 특징: 확 큰 금 왕관(똑바로) + 작은 빨간 뿔 + 박쥐 날개·가는 꼬리 + 긴 은발
색: #eed9d0 은발(f7 추출) / #522c26 검정 고딕 드레스를 밝힌 따뜻한 숯색(f7 추출) / #b35c53 와인 리본(f7 추출) / #e0b450 왕관 금(근사)
무기/도구: 맨주먹 콩콩(1~3장) → 말하는 마검 그람몬(3장 승급전 뒤, CAMPAIGN 2.3)
성격: 고집 · 겁 없음 · 기세 셈 · 세상 물정 모름
말투 예: 「짐은 마왕이다!」(WO 2.4 원문) / 본문 참조
싸움 방식(필드 동작): 옥좌 근처를 제멋대로 돌아다니다 가까운 적을 주먹으로 콩콩 친다. 마검을 얻은 뒤엔 크게 휘두른다. 기분이 바닥이면 떼쓰기(바닥에 주저앉아 버둥, 둘레 기절). 손으로 집으면 버둥거린다
상태 그림 목록: 대기(조각, f16), 걷기(다리 IK·코드), 주먹 콩콩(뻗은 팔 조각), 마검 든 대기, 마검 휘두르기, 마검 끌기, 쓰러짐(통그림), 앉기(옥좌, 통그림), 업힘(납치될 때), 떼쓰기, 졸기(옥좌), 얼굴 3(보통·기쁨·아픔), 들림 버둥(코드 — 아픔 얼굴 + 흔들기), 맞음(코드)
그림 장수 추정: 전체 14 / 오늘 밤 1차 2
디자인 근거: CA\r23\Z1_bel_sheet.png(시트 정본, C-10) · CA\f7_lineup\bel.png(필드 f4 A 화풍) · CA\f16_parts_plus\bel\(조각·쓰러짐·앉기·운반)
확정 범위: 외형 전부(C-01~C-10). 필드 그림 화풍은 시험 기준(A-14)
관련 결정: C-01~C-10, A-14, P-02, Q-10, Q-17, Q-30
상태: confirmed
기존 그림: 시트 CA\r23\Z1_bel_sheet.png · 필드 CA\f7_lineup\bel.png · 조각 CA\f16_parts_plus\bel\ · 초상 CA\s5\P_bel_portraits.png
그림 시트:
그림 필드:
그림 조각: NGA\02_sprites\art1116\E3_main_poses\chars\bel_carried.png
그림 초상:
---

# 녹스벨리온(애칭 벨) (`bel`)

> 형식·규칙: [RULES.md](RULES.md) · 색인: [INDEX.md](INDEX.md) · 허브: [../HUB.md](../HUB.md)

## 배경 스토리

- 근육질 상남자 마왕 녹스벨리온이 여신의 「귀여워지는 축복」(오르티아의 꾀)으로 소녀가 되고 마력이 0이 됐다
- 라카즈엘의 봉인 속에서 5년을 자고 하급 던전에서 깨어났다
- 본인은 여전히 마왕이라 우긴다
- 게임에서는 지켜야 할 대상이며, 모험가가 업고 나가면 게임오버다

### 이야기

<!-- 글: gemini·astra 초안을 PM 기준으로 엮음 11-16 -->
원래는 근육질 상남자 마왕 녹스벨리온이다. 오르티아의 꾀로 여신의 「귀여워지는 축복」을 받아 소녀가 됐다. 마력도 하나도 남지 않았다. 라카즈엘의 봉인 속에서 5년을 자고 하급 던전에서 깨어났다. 그래도 본인은 여전히 마왕이라고 우긴다. 라카즈엘이 말려도 모험가를 보면 주먹부터 내민다.

## 말투 예

- 등장: 「짐은 마왕이다!」
- 공격·일: 「콩콩! 맞아라!」
- 쓰러짐: 「놓아라! 짐을 내려놓거라!」
- 자유: 「왕관이 큰 게 아니다, 의자가 낮은 거다!」
- 장 시작: 「여기가 짐의 성이라고?」
- 승급전 등장: 「감히 짐의 방까지 왔느냐!」

## 그림 지시용 외형 묘사 (영어)

앞에 [RULES.md](RULES.md) 2.1 「필드 SD 공통 머리말」을 붙이고, 이 문단을 이어 붙인다. 무기는 따로 그린다(분리형).

```text
BEL, small cheeky demon girl queen. Long straight silver hair shaded warm cream-gray with faint lavender, small muted red curved horns, an OVERSIZED gold crown with muted purple gems inherited from her adult king days, worn STRAIGHT and LEVEL. Tiny dark bat wings and a slender pointed red tail. Modest black gothic princess dress rendered as lighter warm charcoal: high collar, short lace capelet, small wine ribbon, short dark gloves, white ankle socks (no stockings), black Mary Jane shoes. Small purple bar eyes with a slightly upturned upper lid, proud tiny "hmph" smile with one tiny fang. Child doll body, huge head, narrow shoulders, stub limbs. Empty round fists unless the magic sword part is attached.
```

## 다른 캐릭터와 구별되는 점

- 날개·꼬리·큰 왕관은 벨만 가진다(라카즈엘은 날개·꼬리 없음, 임프는 왕관·머리카락 없음). 은발 + 검정 드레스의 명암 대비가 90px에서 가장 먼저 읽힌다.

## 메모 (결정과 부딪치는 것·열린 질문)

- Q-17: f7 필드 벨은 뾰족 귀·아이보리 레이스 깃, Z1 시트는 둥근 귀·검정 케이프 — 사용자 결정 전이라 지금 필드 그림(f7)을 그대로 따른다. Q-30: 일러스트 필드 벨은 큰 왕관(C-02). 마검으로 바뀌는 시점은 CAMPAIGN(3장 승급전 뒤)을 따르되 Q-10은 열려 있다.

## 그림 파일

> E3 주인공 포즈(후보, 사용자 확정 전). 슬롯 표·조립 기준은 `NGA\02_sprites\art1116\E3_main_poses\slots.json`·`NGA\02_sprites\art1116\E3_main_poses\REPORT_KO.md`, 미리보기 `NGA\02_sprites\art1116\E3_main_poses\PREVIEW_mining.gif`·`NGA\02_sprites\art1116\E3_main_poses\PREVIEW_carried.gif`.
- 업힌 벨(별도 통그림 승객, 골반 [520,760]을 업는 쪽 등 소켓에 맞춤, 업힐 때 서 있는 벨 리그는 숨김): NGA\02_sprites\art1116\E3_main_poses\chars\bel_carried.png
- 업는 쪽 상체는 모험가 쪽 파일(전사 `adv_warrior.md`)에 있다.
