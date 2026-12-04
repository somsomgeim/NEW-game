---
id: ogre
이름: 동굴 오우거
분류: monster
진영: 마왕군
등장 장: 4장~(탄생)
코드 id: MONSTERS.ogre
역할 한 줄: 큰 한 방(대지 강타)과 많이 나르는 일꾼(등짐 8)
체형/크기: 2.0 (S-08 큰 몬스터, 코드 1.32). 둥글고 큰 몸
실루엣 특징: 작은 머리에 짧은 외뿔 + 둥근 큰 배 + 어깨에 멘 큰 몽둥이
색: #b4c098 이끼 낀 회녹 피부(코드 tint b0c890) / #8a6a48 누더기 가죽 / #6a5a4a 나무 몽둥이 / #d8c8a0 이빨·뿔
무기/도구: 큰 나무 몽둥이(분리형)
성격: 순함 · 느림 · 힘셈
말투 예: 본문 참조
싸움 방식(필드 동작): 스킬 「대지 강타」: 몽둥이로 바닥을 찍어 둘레 기절
상태 그림 목록: 대기, 쓰러짐, 일하기(밤 일 대표 동작 1장), 잠(휴게실), 걷기(코드), 공격(코드 — 대기 그림 기울이기·찌르기), 맞음(코드), 등짐 산더미
그림 장수 추정: 전체 5 / 오늘 밤 1차 2
디자인 근거: 신규 — PM 설정 11-15
확정 범위: 없음(C-27 몬스터 설정 보류). 종·수치는 CAMPAIGN 3.4
관련 결정: Y-13, Y-14, Y-35, C-27, S-08, K-32
상태: candidate
기존 그림: 없음
그림 시트:
그림 필드: NGA\02_sprites\art1116\E1_monsters\chars\ogre_idle.png
그림 조각: NGA\02_sprites\art1116\E1_monsters\chars\ogre_weapon_club.png
그림 초상:
---

# 동굴 오우거 (`ogre`)

> 형식·규칙: [RULES.md](RULES.md) · 색인: [INDEX.md](INDEX.md) · 허브: [../HUB.md](../HUB.md)

## 배경 스토리

- 시체 2 + 마석 1로 보육실에서 태어난다
- Y-29 「힘센 오우거형은 많이 나른다」의 대표

### 이야기

<!-- 글: gemini·astra 초안을 PM 기준으로 엮음 11-16 -->
보육실에서 시체와 마석으로 태어난 거구다. 걸음은 느리지만 힘은 동굴에서 손꼽힌다. 몽둥이로 바닥을 내려치면 가까운 적이 휘청인다. 밤에는 남들 몇 배의 짐을 한 번에 나른다. 순해서 화내는 일이 거의 없다.

## 말투 예

- 등장: 「나… 왔어.」
- 공격·일: 「바닥 친다. 비켜.」
- 쓰러짐: 「무릎이… 접혔어.」
- 자유: 「무거운 건… 나 줘.」

## 그림 지시용 외형 묘사 (영어)

앞에 [RULES.md](RULES.md) 2.1 「필드 SD 공통 머리말」을 붙이고, 이 문단을 이어 붙인다. 무기는 따로 그린다(분리형).

```text
CAVE OGRE, big round gentle ogre about twice a person's height, mossy gray-green skin, a small head with one short stubby horn and two small lower tusks, sleepy kind bar eyes, round belly, ragged leather loincloth-skirt and shoulder strap, bare feet. A big wooden club rests on its shoulder. Still toy-like rounded proportions, not muscular realism.
```

## 다른 캐릭터와 구별되는 점

- 외뿔과 둥근 배, 2배 크기.

## 메모 (결정과 부딪치는 것·열린 질문)

- 없음

## 그림 파일

> 11-16 밤 그림(후보, 사용자 확정 전). 머리 블록 칸에 못 넣는 상태 그림. 묶음 설명·슬롯 표는 `NGA\02_sprites\art1116\<묶음>\REPORT_KO.md`·`slots.json`.

- 대기(idle): NGA\02_sprites\art1116\E1_monsters\chars\ogre_idle.png
- 무기·도구 조각: NGA\02_sprites\art1116\E1_monsters\chars\ogre_weapon_club.png
- 쓰러짐: NGA\02_sprites\art1116\E1_monsters\chars\ogre_down.png
- 손(뒤): NGA\02_sprites\art1116\E1_monsters\parts\ogre\game_hand_back.png
- 손(앞): NGA\02_sprites\art1116\E1_monsters\parts\ogre\game_hand_front.png
