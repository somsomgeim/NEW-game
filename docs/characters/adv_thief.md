---
id: thief
이름: 도적
분류: adv
진영: 모험가(인간)
등장 장: 1장~
코드 id: ADV.thief
역할 한 줄: 해제 — 앞의 함정 하나를 멈추고 비밀문을 찾는다. 밧줄로 구덩이에서 빨리 올라온다
체형/크기: 0.94 (코드)
실루엣 특징: 크고 둥근 갈색 후드 + 짧은 망토 + 허리 주머니
색: #aa6e56 갈색 후드·망토(f7 추출) / #6c493e 짙은 갈색 바지(f7 추출) / #d4ad8f 황갈 셔츠(f7 추출) / #512e23 검갈 머리(f7 추출)
무기/도구: 단검 한 자루(오른손, 분리형)
성격: 재빠름 · 욕심 · 조심성
말투 예: 본문 참조
싸움 방식(필드 동작): 보물 쪽 갈래를 고른다. 함정 앞에 쪼그려 앉아 해제(해제 자세 그림 1장 추가)
상태 그림 목록: 대기 ×3단계(무기 분리), 무기 조각 ×3단계, 쓰러짐(기절), 업기(납치범용 — 벨을 등에 업은 상체 교체), 걷기(코드), 공격(코드), 맞음(코드), 밀림·추락·매달림·얼음(코드), 해제 자세(쪼그림)
그림 장수 추정: 전체 9 / 오늘 밤 1차 3
디자인 근거: CA\f7_lineup\thief.png · CA\f16_parts_plus\thief\ · CA\f7_lineup\r5_thief\(휘두르기)
확정 범위: 직업·무기(Y-24, X-01), f7 그림(K-05 추천대로)
관련 결정: Y-24, X-01, A-14, K-05
상태: confirmed
기존 그림: 필드 CA\f7_lineup\thief.png · 조각 CA\f16_parts_plus\thief
그림 시트:
그림 필드: NGA\02_sprites\art1116\E2_adventurers\chars\thief_idle_SE.png
그림 조각: NGA\02_sprites\art1116\E2_adventurers\chars\thief_dagger_idle_SE.png
그림 초상:
---

# 도적 (`thief`)

> 형식·규칙: [RULES.md](RULES.md) · 색인: [INDEX.md](INDEX.md) · 허브: [../HUB.md](../HUB.md)

## 배경 스토리

- 신참 마을 길드에서 가장 흔한 직업
- 「초보자용 던전」 소문을 듣고 금화를 노린다
- 이름 있는 도적 니나와 구분된다(초록 후드 vs 갈색 후드)

### 이야기

<!-- 글: gemini·astra 초안을 PM 기준으로 엮음 11-16 -->
신참 마을 길드에서 가장 흔한 직업이다. 초보자용 던전이라는 소문을 듣고 금화를 노리고 온다. 앞에 놓인 함정 하나는 손끝으로 멈춘다. 벽을 더듬어 비밀문도 곧잘 찾는다. 욕심이 나도 발밑은 먼저 살핀다. 구덩이에 빠져도 밧줄을 던져 금세 올라온다.

## 말투 예

- 등장: 「흐흐, 쉬운 던전이라며?」
- 공격·일: 「이 함정은 잠깐 쉬어.」
- 쓰러짐: 「내 밧줄 어디 갔어!」
- 자유: 「반짝인다고 바로 잡지 마.」

## 직업 정보

- 길 고르는 성향(파티 대장일 때): 탐욕
- 게임 안 역할: 해제 — 앞의 함정 하나를 멈추고 비밀문을 찾는다. 밧줄로 구덩이에서 빨리 올라온다
- 장비 단계(RULES.md 7.2):
  - 신참: f7 그대로(천 후드·가죽 주머니 하나·짧은 단검)
  - 숙련: 후드 가장자리 가죽 덧댐, 허리에 열쇠 꾸러미, 강철 단검
  - 베테랑: 짙은 갈색 후드 + 검은 반가면 천, 허리띠 주머니 셋, 굽은 단검

## 그림 지시용 외형 묘사 (영어)

앞에 [RULES.md](RULES.md) 2.1 「필드 SD 공통 머리말」을 붙이고, 이 문단을 이어 붙인다. 무기는 따로 그린다(분리형).

```text
Ordinary novice HUMAN THIEF, plain warm BROWN HOOD (not green), dark short hair, small dark bar eyes, cautious tiny smile. Taupe shirt, brown short cape, charcoal-taupe long trousers, small brown boots, simple belt and one leather pouch. ONE small dagger held by its handle in the right hand near the hip, blade angled down outside the body. Empty left hand.
```

## 다른 캐릭터와 구별되는 점

- 후드 덩어리가 머리 실루엣. 니나는 초록 후드, 소매치기는 납작 캡.

## 메모 (결정과 부딪치는 것·열린 질문)

- 없음

## 그림 파일

> 11-16 밤 그림(후보, 사용자 확정 전). 머리 블록 칸에 못 넣는 상태 그림. 묶음 설명·슬롯 표는 `NGA\02_sprites\art1116\<묶음>\REPORT_KO.md`·`slots.json`.

- 대기(idle): NGA\02_sprites\art1116\E2_adventurers\chars\thief_idle_SE.png
- 무기·도구 조각: NGA\02_sprites\art1116\E2_adventurers\chars\thief_dagger_idle_SE.png
- 쓰러짐: NGA\02_sprites\art1116\E2_adventurers\chars\thief_down_SE.png

> E3 주인공 포즈(후보, 사용자 확정 전). 슬롯 표·조립 기준은 `NGA\02_sprites\art1116\E3_main_poses\slots.json`·`NGA\02_sprites\art1116\E3_main_poses\REPORT_KO.md`, 미리보기 `NGA\02_sprites\art1116\E3_main_poses\PREVIEW_mining.gif`·`NGA\02_sprites\art1116\E3_main_poses\PREVIEW_carried.gif`.
- 쓰러짐 정리판(E2 그림 재사용, 여백 2px·접점 통일): NGA\02_sprites\art1116\E3_main_poses\chars\thief_down.png
