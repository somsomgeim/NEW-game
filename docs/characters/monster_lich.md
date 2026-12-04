---
id: lich
이름: 리치
분류: monster
진영: 마왕군
등장 장: 8장~(탄생·해골 셋 합체)
코드 id: MONSTERS.lich
역할 한 줄: 사수(사거리 3.4). 쓰러진 모험가 자리에 해골 졸개를 부른다
체형/크기: 1.05 (코드)
실루엣 특징: 작은 해골 + 높은 깃 낡은 망토 + 꼭대기에 청록 보석 박힌 뼈 지팡이
색: #ece6cc 상아 뼈 / #5a8a80 청록 망토(코드 tint 6ee0bc를 가라앉힘) / #70d0b8 보석(면 색, 발광 없음) / #c9a24a 바랜 금
무기/도구: 뼈 지팡이(분리형) + 허리의 낡은 책
성격: 학자연 · 잔소리 · 연구욕
말투 예: 본문 참조
싸움 방식(필드 동작): 멀리서 쏜다. 스킬 「망자 소환」(손을 든 자세)
상태 그림 목록: 대기, 쓰러짐, 일하기(밤 일 대표 동작 1장), 잠(휴게실), 걷기(코드), 공격(코드 — 대기 그림 기울이기·찌르기), 맞음(코드), 소환 자세(지팡이 치켜듦)
그림 장수 추정: 전체 5 / 오늘 밤 1차 2
디자인 근거: 신규 — PM 설정 11-15
확정 범위: 없음(C-27 몬스터 설정 보류). 종·수치는 CAMPAIGN 3.4
관련 결정: Y-13, Y-14, Y-35, C-27, S-08, K-32
상태: candidate
기존 그림: 없음
그림 시트:
그림 필드: NGA\02_sprites\art1116\E1_monsters\chars\lich_idle.png
그림 조각: NGA\02_sprites\art1116\E1_monsters\chars\lich_weapon_staff.png
그림 초상:
---

# 리치 (`lich`)

> 형식·규칙: [RULES.md](RULES.md) · 색인: [INDEX.md](INDEX.md) · 허브: [../HUB.md](../HUB.md)

## 배경 스토리

- 해골 병사 셋 합체 + 마석 3, 또는 탄생

### 이야기

<!-- 글: gemini·astra 초안을 PM 기준으로 엮음 11-16 -->
해골 병사 셋이 마석과 합쳐져 된 언데드 술사다. 처음부터 리치로 태어나기도 한다. 뒷줄에서 마법을 쏘며 싸운다. 모험가가 쓰러진 자리에는 해골 졸개를 불러 세운다. 학자인 척하며 졸개들 자세에 잔소리를 늘어놓는다.

## 말투 예

- 등장: 「흠, 관찰을 시작하지.」
- 공격·일: 「일어나라. 할 일이 있다.」
- 쓰러짐: 「흠… 다시 계산해야겠군.」
- 자유: 「졸개, 방패 각도가 삐뚤다.」

## 그림 지시용 외형 묘사 (영어)

앞에 [RULES.md](RULES.md) 2.1 「필드 SD 공통 머리말」을 붙이고, 이 문단을 이어 붙인다. 무기는 따로 그린다(분리형).

```text
LICH, small cute skeleton scholar-mage, ivory skull with teal dot eyes, a tall-collared tattered teal-gray cloak with faded gold trim, a small old book hanging from the belt, holding a bone staff topped with a flat teal gem. No glow, no horror.
```

## 다른 캐릭터와 구별되는 점

- 해골 병사(투구·방패)와 달리 망토·지팡이.

## 메모 (결정과 부딪치는 것·열린 질문)

- 없음

## 그림 파일

> 11-16 밤 그림(후보, 사용자 확정 전). 머리 블록 칸에 못 넣는 상태 그림. 묶음 설명·슬롯 표는 `NGA\02_sprites\art1116\<묶음>\REPORT_KO.md`·`slots.json`.

- 대기(idle): NGA\02_sprites\art1116\E1_monsters\chars\lich_idle.png
- 무기·도구 조각: NGA\02_sprites\art1116\E1_monsters\chars\lich_weapon_staff.png
- 쓰러짐: NGA\02_sprites\art1116\E1_monsters\chars\lich_down.png
- 손(뒤): NGA\02_sprites\art1116\E1_monsters\parts\lich\game_hand_back.png
- 손(앞): NGA\02_sprites\art1116\E1_monsters\parts\lich\game_hand_front.png
