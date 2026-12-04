---
id: wraith
이름: 그림자
분류: monster
진영: 마왕군
등장 장: 4장~(탄생·척후 진화)
코드 id: MONSTERS.wraith
역할 한 줄: 뒤치기 2배. 가장 약한 적 뒤로 순간 이동
체형/크기: 0.92 (코드). 떠 있는 천 덩어리
실루엣 특징: 후드 모양 천 덩어리 + 아래가 다리 대신 각진 천 자락 + 작은 낫
색: #8a7ab8 남보라 천(코드 tint 8a78c8) / #5a4a7a 그늘 / #f0d870 노란 막대 눈
무기/도구: 작은 낫(분리형)
성격: 무언 · 장난 · 등 뒤 좋아함
말투 예: 본문 참조
싸움 방식(필드 동작): 스킬 「그림자 베기」. 이동은 코드로 사라졌다 나타남(투명도, 발광 없음)
상태 그림 목록: 대기(무기 분리), 쓰러짐(천이 바닥에 흩어짐), 잠, 걷기(코드 — 떠다님), 공격(코드), 맞음(코드)
그림 장수 추정: 전체 3 / 오늘 밤 1차 3
디자인 근거: 신규 — PM 설정 11-15
확정 범위: 없음(C-27 몬스터 설정 보류). 종·수치는 CAMPAIGN 3.4
관련 결정: Y-13, Y-14, Y-35, C-27, S-08, K-32
상태: candidate
기존 그림: 없음
그림 시트:
그림 필드: NGA\02_sprites\art1116\E1_monsters\chars\wraith_idle.png
그림 조각: NGA\02_sprites\art1116\E1_monsters\chars\wraith_weapon_sickle.png
그림 초상:
---

# 그림자 (`wraith`)

> 형식·규칙: [RULES.md](RULES.md) · 색인: [INDEX.md](INDEX.md) · 허브: [../HUB.md](../HUB.md)

## 배경 스토리

- 척후 진화 또는 탄생
- 그림자 계열의 칼잡이

### 이야기

<!-- 글: gemini·astra 초안을 PM 기준으로 엮음 11-16 -->
고블린 척후가 자라거나 새로 태어나는 그림자 칼잡이다. 말은 한마디도 하지 않는다. 가장 약한 적의 등 뒤로 소리 없이 옮겨 간다. 상대가 돌아보기 전에 낫을 휘두르고 사라진다. 놀란 얼굴을 보는 게 유일한 낙이다.

## 말투 예

- 등장: 「(스르르…)」
- 공격·일: 「(서걱.)」
- 쓰러짐: 「(펄럭… 흩어진다.)」
- 자유: 「…(킥.)」

## 그림 지시용 외형 묘사 (영어)

앞에 [RULES.md](RULES.md) 2.1 「필드 SD 공통 머리말」을 붙이고, 이 문단을 이어 붙인다. 무기는 따로 그린다(분리형).

```text
WRAITH, a small floating hooded cloth spirit in dusty indigo-violet, no visible body inside the hood except two small yellow bar eyes, the lower half ends in squared stepped cloth tatters instead of legs, tiny cloth hands holding a small curved sickle. Physical cloth, NO glow, no smoke particles.
```

## 다른 캐릭터와 구별되는 점

- 다리 없는 천 자락과 노란 눈.

## 메모 (결정과 부딪치는 것·열린 질문)

- 없음

## 그림 파일

> 11-16 밤 그림(후보, 사용자 확정 전). 머리 블록 칸에 못 넣는 상태 그림. 묶음 설명·슬롯 표는 `NGA\02_sprites\art1116\<묶음>\REPORT_KO.md`·`slots.json`.

- 대기(idle): NGA\02_sprites\art1116\E1_monsters\chars\wraith_idle.png
- 무기·도구 조각: NGA\02_sprites\art1116\E1_monsters\chars\wraith_weapon_sickle.png
- 쓰러짐: NGA\02_sprites\art1116\E1_monsters\chars\wraith_down.png
- 손(뒤): NGA\02_sprites\art1116\E1_monsters\parts\wraith\game_hand_back.png
- 손(앞): NGA\02_sprites\art1116\E1_monsters\parts\wraith\game_hand_front.png
