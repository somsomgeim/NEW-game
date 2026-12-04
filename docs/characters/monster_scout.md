---
id: scout
이름: 고블린 척후
분류: monster
진영: 마왕군
등장 장: 2장~
코드 id: MONSTERS.scout
역할 한 줄: 빠르다. 뒤로 돌아가 친다(뒤치기·표식)
체형/크기: 0.78 (코드). 고블린보다 마른 몸
실루엣 특징: 고블린 귀 + 머리를 덮은 하늘색 두건 + 두 갈래 목도리 끝
색: #9fae6a 올리브 피부 / #8fbfe0 하늘색 두건(코드 tint 9ad0ff 계열) / #6a5a4a 짙은 가죽 / #d8c8a0 크림 붕대
무기/도구: 짧은 단검 둘 중 하나만 손에(분리형). 하나는 허리
성격: 눈치 · 겁 · 몰래
말투 예: 본문 참조
싸움 방식(필드 동작): 무리 옆을 돌아 적 뒤로 가서 찌른다. 스킬 「표식」
상태 그림 목록: 대기, 쓰러짐, 일하기(밤 일 대표 동작 1장), 잠(휴게실), 걷기(코드), 공격(코드 — 대기 그림 기울이기·찌르기), 맞음(코드), 웅크린 달리기 자세
그림 장수 추정: 전체 5 / 오늘 밤 1차 2
디자인 근거: 신규 — PM 설정 11-15
확정 범위: 없음(C-27 몬스터 설정 보류). 종·수치는 CAMPAIGN 3.4
관련 결정: Y-13, Y-14, Y-35, C-27, S-08, K-32
상태: candidate
기존 그림: 없음
그림 시트:
그림 필드: NGA\02_sprites\art1116\E1_monsters\chars\scout_idle.png
그림 조각: NGA\02_sprites\art1116\E1_monsters\chars\scout_weapon_dagger.png
그림 초상:
---

# 고블린 척후 (`scout`)

> 형식·규칙: [RULES.md](RULES.md) · 색인: [INDEX.md](INDEX.md) · 허브: [../HUB.md](../HUB.md)

## 배경 스토리

- 고블린 중 날랜 놈
- 그림자로 진화한다(6장)

### 이야기

<!-- 글: gemini·astra 초안을 PM 기준으로 엮음 11-16 -->
고블린 가운데 몸이 마르고 발이 빠른 녀석이다. 정면 싸움은 무서워서 늘 옆으로 돌아간다. 적의 등 뒤에 닿으면 표식을 남기고 찌른다. 표식이 찍힌 적에게는 동료들이 몰려든다. 더 자라면 소리 없는 그림자가 된다.

## 말투 예

- 등장: 「쉿, 아직 못 봤어.」
- 공격·일: 「등 뒤 비었네?」
- 쓰러짐: 「들켰다! 때리지 마!」
- 자유: 「정면은 큰 놈이 가.」

## 그림 지시용 외형 묘사 (영어)

앞에 [RULES.md](RULES.md) 2.1 「필드 SD 공통 머리말」을 붙이고, 이 문단을 이어 붙인다. 무기는 따로 그린다(분리형).

```text
GOBLIN SCOUT, lean small goblin with olive skin and big pointed ears poking out of a snug sky-blue hood, two short scarf tails flying behind, dark leather vest with cream bandage wraps on forearms and shins, soft shoes. Crouched alert eyes. Holds ONE short dagger by the handle in the right hand, a second sheathed at the hip.
```

## 다른 캐릭터와 구별되는 점

- 하늘색 두건과 목도리 꼬리가 고블린과 갈리는 표식.

## 메모 (결정과 부딪치는 것·열린 질문)

- 없음

## 그림 파일

> 11-16 밤 그림(후보, 사용자 확정 전). 머리 블록 칸에 못 넣는 상태 그림. 묶음 설명·슬롯 표는 `NGA\02_sprites\art1116\<묶음>\REPORT_KO.md`·`slots.json`.

- 대기(idle): NGA\02_sprites\art1116\E1_monsters\chars\scout_idle.png
- 무기·도구 조각: NGA\02_sprites\art1116\E1_monsters\chars\scout_weapon_dagger.png
- 쓰러짐: NGA\02_sprites\art1116\E1_monsters\chars\scout_down.png
- 손(뒤): NGA\02_sprites\art1116\E1_monsters\parts\scout\game_hand_back.png
- 손(앞): NGA\02_sprites\art1116\E1_monsters\parts\scout\game_hand_front.png
