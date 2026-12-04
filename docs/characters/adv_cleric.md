---
id: cleric
이름: 성직자
분류: adv
진영: 모험가(인간)
등장 장: 1장~
코드 id: ADV.cleric
역할 한 줄: 치료 — 동료를 치유하고 쓰러진 동료를 4초 만에 일으킨다
체형/크기: 0.97 (코드)
실루엣 특징: 넓은 아이보리 후드 + 바닥까지 닿는 로브 + Y자 나무 지팡이
색: #fae4d0 아이보리 후드(f7 추출) / #c3a398 크림 회색 로브(f7 추출) / #a27967 나무 지팡이(f7 추출) / #e7b385 모래색 머리(f7 추출)
무기/도구: Y자 나무 지팡이(오른손, 분리형)
성격: 온순 · 수줍음 · 동료 우선
말투 예: 본문 참조
싸움 방식(필드 동작): 뒷줄에서 치유. 쓰러진 동료 곁에 무릎 꿇고 일으킨다(기도 자세 그림 1장 추가)
상태 그림 목록: 대기 ×3단계(무기 분리), 무기 조각 ×3단계, 쓰러짐(기절), 업기(납치범용 — 벨을 등에 업은 상체 교체), 걷기(코드), 공격(코드), 맞음(코드), 밀림·추락·매달림·얼음(코드), 기도 자세(무릎)
그림 장수 추정: 전체 9 / 오늘 밤 1차 3
디자인 근거: CA\f7_lineup\cleric.png · CA\f7_lineup\r4_grip\ · CA\f16_parts_plus\cleric
확정 범위: 직업·무기(Y-24, X-01), f7 그림(K-05 추천대로)
관련 결정: Y-24, X-01, K-05
상태: confirmed
기존 그림: 필드 CA\f7_lineup\cleric.png · 조각 CA\f16_parts_plus\cleric
그림 시트:
그림 필드: NGA\02_sprites\art1116\E2_adventurers\chars\cleric_idle_SE.png
그림 조각: NGA\02_sprites\art1116\E2_adventurers\chars\cleric_staff_idle_SE.png
그림 초상:
---

# 성직자 (`cleric`)

> 형식·규칙: [RULES.md](RULES.md) · 색인: [INDEX.md](INDEX.md) · 허브: [../HUB.md](../HUB.md)

## 배경 스토리

- 대신전 소속 견습
- 「옛 성지 순례」 소문으로 온다
- 성녀 세라피나·군의관과 구분된다

### 이야기

<!-- 글: gemini·astra 초안을 PM 기준으로 엮음 11-16 -->
대신전에 속한 견습 성직자다. 옛 성지 순례길이라는 소문을 믿고 따라왔다. 싸움에는 아직 서툴다. 그래도 동료가 다치면 뒷줄에서 바로 손을 모은다. 쓰러진 동료 곁에는 무릎을 꿇고 일으킬 때까지 떠나지 않는다.

## 말투 예

- 등장: 「저도 따라가도 될까요?」
- 공격·일: 「조금만 가만히 계세요.」
- 쓰러짐: 「죄송해요… 먼저 쉴게요.」
- 자유: 「다친 곳은 없으세요?」

## 직업 정보

- 길 고르는 성향(파티 대장일 때): 신중
- 게임 안 역할: 치료 — 동료를 치유하고 쓰러진 동료를 4초 만에 일으킨다
- 장비 단계(RULES.md 7.2):
  - 신참: f7 그대로
  - 숙련: 후드 가장자리 하늘색 띠, 지팡이 끝에 작은 놋쇠 방울
  - 베테랑: 흰 망토 덧입음, 지팡이 끝 놋쇠 꽃봉오리 장식, 허리에 경전

## 그림 지시용 외형 묘사 (영어)

앞에 [RULES.md](RULES.md) 2.1 「필드 SD 공통 머리말」을 붙이고, 이 문단을 이어 붙인다. 무기는 따로 그린다(분리형).

```text
Ordinary novice HUMAN CLERIC, simple ivory/off-white hood and modest full-length cream-gray robe, sandy short hair barely visible, small dark brown bar eyes, kind shy tiny line smile, brown simple belt, small dark shoes. Holds ONE plain forked wooden staff securely in the right hand at chest/hip level, natural Y-shaped top resting beside the body to the ground. No crystal, no gold, no glow.
```

## 다른 캐릭터와 구별되는 점

- Y자 지팡이 + 아이보리 후드. 세라피나는 흰 베일·땋은 머리·푸른 보석 지팡이.

## 메모 (결정과 부딪치는 것·열린 질문)

- 없음

## 그림 파일

> 11-16 밤 그림(후보, 사용자 확정 전). 머리 블록 칸에 못 넣는 상태 그림. 묶음 설명·슬롯 표는 `NGA\02_sprites\art1116\<묶음>\REPORT_KO.md`·`slots.json`.

- 대기(idle): NGA\02_sprites\art1116\E2_adventurers\chars\cleric_idle_SE.png
- 무기·도구 조각: NGA\02_sprites\art1116\E2_adventurers\chars\cleric_staff_idle_SE.png
- 쓰러짐: NGA\02_sprites\art1116\E2_adventurers\chars\cleric_down_SE.png

> E3 주인공 포즈(후보, 사용자 확정 전). 슬롯 표·조립 기준은 `NGA\02_sprites\art1116\E3_main_poses\slots.json`·`NGA\02_sprites\art1116\E3_main_poses\REPORT_KO.md`, 미리보기 `NGA\02_sprites\art1116\E3_main_poses\PREVIEW_mining.gif`·`NGA\02_sprites\art1116\E3_main_poses\PREVIEW_carried.gif`.
- 쓰러짐 정리판(E2 그림 재사용, 여백 2px·접점 통일): NGA\02_sprites\art1116\E3_main_poses\chars\cleric_down.png
