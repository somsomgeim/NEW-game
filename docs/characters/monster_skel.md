---
id: skel
이름: 해골 병사
분류: monster
진영: 마왕군
등장 장: 4장~(되살리기)
코드 id: MONSTERS.skel
역할 한 줄: 먹지도 자지도 않는 방패. 뼈 방패로 정면 피해를 막는다
체형/크기: 0.9 (코드)
실루엣 특징: 둥근 상아 뼈 + 머리보다 큰 녹슨 투구 + 찌그러진 둥근 방패
색: #ece6cc 상아 뼈(코드 tint e8e4cc) / #a07050 녹슨 투구 / #8a8c90 쇠 / #70c8b8 작은 청록 점 눈(발광 없음)
무기/도구: 짧은 칼 + 찌그러진 둥근 방패(분리형)
성격: 순진 · 성실 · 지치지 않음
말투 예: 본문 참조
싸움 방식(필드 동작): 정면 방패. 스킬 「뼈 방패」
상태 그림 목록: 대기(무기 분리), 쓰러짐(뼈 무더기), 일하기, 걷기(코드), 공격(코드), 맞음(코드). 잠 없음(안 잔다)
그림 장수 추정: 전체 3 / 오늘 밤 1차 3
디자인 근거: CA\s1\S4_monsters_sheet_b.png 2행(옛 후보)
확정 범위: 없음(C-27 몬스터 설정 보류). 종·수치는 CAMPAIGN 3.4
관련 결정: Y-13, Y-14, Y-35, C-27, S-08, K-32
상태: candidate
기존 그림: 옛 시트 CA\s1\S4_monsters_sheet_b.png
그림 시트:
그림 필드: NGA\02_sprites\art1116\E1_monsters\chars\skel_idle.png
그림 조각: NGA\02_sprites\art1116\E1_monsters\chars\skel_weapon_sword.png · NGA\02_sprites\art1116\E1_monsters\chars\skel_weapon_shield.png
그림 초상:
---

# 해골 병사 (`skel`)

> 형식·규칙: [RULES.md](RULES.md) · 색인: [INDEX.md](INDEX.md) · 허브: [../HUB.md](../HUB.md)

## 배경 스토리

- 처치실에서 시체 1 + 마력 30으로 일으킨다
- 셋이 모여 리치가 된다
- 리치가 부르는 「해골 졸개」는 이 그림을 0.8배로 줄이고 투구·방패를 뺀 판을 쓴다(그림 1장 추가)

### 이야기

<!-- 글: gemini·astra 초안을 PM 기준으로 엮음 11-16 -->
처치실에서 시체와 마력으로 일으킨 병사다. 먹지도 자지도 않는다. 정면에서 오는 공격은 뼈 방패로 받아 낸다. 쉬라고 해도 다음 근무가 언제냐고 묻는다. 셋이 모이면 리치가 되기도 한다.

## 말투 예

- 등장: 「달그락, 근무 시작입니다!」
- 공격·일: 「뼈 방패, 올립니다!」
- 쓰러짐: 「와르르… 뼈 좀 주워 주세요.」
- 자유: 「다음 근무는 언제입니까?」

## 그림 지시용 외형 묘사 (영어)

앞에 [RULES.md](RULES.md) 2.1 「필드 SD 공통 머리말」을 붙이고, 이 문단을 이어 붙인다. 무기는 따로 그린다(분리형).

```text
SKELETON SOLDIER, cute rounded simplified ivory bones, an oversized rusty helmet slipping over the skull, two small teal dot eyes (no glow), a short sword and a dented round shield. Innocent posture, no gore or horror.
```

## 다른 캐릭터와 구별되는 점

- 뼈 몸과 큰 투구. 졸개판은 투구가 없다.

## 메모 (결정과 부딪치는 것·열린 질문)

- 없음

## 그림 파일

> 11-16 밤 그림(후보, 사용자 확정 전). 머리 블록 칸에 못 넣는 상태 그림. 묶음 설명·슬롯 표는 `NGA\02_sprites\art1116\<묶음>\REPORT_KO.md`·`slots.json`.

- 대기(idle): NGA\02_sprites\art1116\E1_monsters\chars\skel_idle.png
- 무기·도구 조각: NGA\02_sprites\art1116\E1_monsters\chars\skel_weapon_sword.png
- 무기·도구 조각: NGA\02_sprites\art1116\E1_monsters\chars\skel_weapon_shield.png
- 쓰러짐: NGA\02_sprites\art1116\E1_monsters\chars\skel_down.png
- 손(뒤): NGA\02_sprites\art1116\E1_monsters\parts\skel\game_hand_back.png
- 손(앞): NGA\02_sprites\art1116\E1_monsters\parts\skel\game_hand_front.png
- 방패 든 손(뒤): NGA\02_sprites\art1116\E1_monsters\parts\skel\game_shield_hand_back.png
- 방패 든 손(앞): NGA\02_sprites\art1116\E1_monsters\parts\skel\game_shield_hand_front.png
