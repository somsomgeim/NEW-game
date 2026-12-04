---
id: fallen
이름: 타락 기사
분류: monster
진영: 마왕군
등장 장: 7장~(탄생·승급)
코드 id: MONSTERS.fallen
역할 한 줄: 동료의 피해를 대신 받고 일부를 되돌린다(검은 맹세)
체형/크기: 1.2 (코드 1.12)
실루엣 특징: 투구 틈의 보라 막대 눈 + 금이 간 성기사 방패(문양이 뒤집힘) + 찢어진 망토
색: #7a6aa0 검보라 갑옷(코드 tint 6a4a9a를 밝힘) / #b0a0c8 갑옷 빛면 / #c9a24a 바랜 금 장식 / #5a3a5a 찢긴 망토
무기/도구: 장검 + 금 간 방패(분리형)
성격: 과묵 · 맹세 · 동료 감쌈
말투 예: 본문 참조
싸움 방식(필드 동작): 스킬 「검은 맹세」(방패를 앞에 세운 자세)
상태 그림 목록: 대기, 쓰러짐, 일하기(밤 일 대표 동작 1장), 잠(휴게실), 걷기(코드), 공격(코드 — 대기 그림 기울이기·찌르기), 맞음(코드), 방패 세운 자세
그림 장수 추정: 전체 5 / 오늘 밤 1차 2
디자인 근거: 신규 — PM 설정 11-15
확정 범위: 없음(C-27 몬스터 설정 보류). 종·수치는 CAMPAIGN 3.4
관련 결정: Y-13, Y-14, Y-35, C-27, S-08, K-32
상태: candidate
기존 그림: 없음
그림 시트:
그림 필드: NGA\02_sprites\art1116\E1_monsters\chars\fallen_idle.png
그림 조각: NGA\02_sprites\art1116\E1_monsters\chars\fallen_weapon_sword.png · NGA\02_sprites\art1116\E1_monsters\chars\fallen_weapon_shield.png
그림 초상:
---

# 타락 기사 (`fallen`)

> 형식·규칙: [RULES.md](RULES.md) · 색인: [INDEX.md](INDEX.md) · 허브: [../HUB.md](../HUB.md)

## 배경 스토리

- 세뇌된 전사·성기사 Lv4 승급, 또는 시체 3 + 전리품 3 + 마석 2로 탄생

### 이야기

<!-- 글: gemini·astra 초안을 PM 기준으로 엮음 11-16 -->
세뇌된 전사나 성기사가 더 깊이 물든 기사다. 시체와 전리품, 마석으로 새로 빚어지기도 한다. 금 간 방패를 들고 늘 동료 앞에 선다. 「검은 맹세」로 동료가 받을 피해를 대신 받는다. 받은 공격의 일부는 적에게 돌려준다. 성기사의 빛을 보면 말없이 방패를 고쳐 잡는다.

## 말투 예

- 등장: 「…내 뒤에 서라.」
- 공격·일: 「이건 내가 받는다.」
- 쓰러짐: 「뒤는… 무사하군.」
- 자유: 「빛은 이제 필요 없다.」

## 그림 지시용 외형 묘사 (영어)

앞에 [RULES.md](RULES.md) 2.1 「필드 SD 공통 머리말」을 붙이고, 이 문단을 이어 붙인다. 무기는 따로 그린다(분리형).

```text
FALLEN KNIGHT, compact armored knight in dusky violet plate with lighter lilac planes, a closed helmet with two small violet bar eyes visible in the visor slit, faded gold trim, a torn dark plum cape. Holds a longsword and a cracked kite shield whose sun emblem is turned upside down. Solemn, not scary.
```

## 다른 캐릭터와 구별되는 점

- 성기사(크림·금)를 보라로 뒤집은 짝. 금 간 방패가 표식.

## 메모 (결정과 부딪치는 것·열린 질문)

- 없음

## 그림 파일

> 11-16 밤 그림(후보, 사용자 확정 전). 머리 블록 칸에 못 넣는 상태 그림. 묶음 설명·슬롯 표는 `NGA\02_sprites\art1116\<묶음>\REPORT_KO.md`·`slots.json`.

- 대기(idle): NGA\02_sprites\art1116\E1_monsters\chars\fallen_idle.png
- 무기·도구 조각: NGA\02_sprites\art1116\E1_monsters\chars\fallen_weapon_sword.png
- 무기·도구 조각: NGA\02_sprites\art1116\E1_monsters\chars\fallen_weapon_shield.png
- 쓰러짐: NGA\02_sprites\art1116\E1_monsters\chars\fallen_down.png
- 손(뒤): NGA\02_sprites\art1116\E1_monsters\parts\fallen\game_hand_back.png
- 손(앞): NGA\02_sprites\art1116\E1_monsters\parts\fallen\game_hand_front.png
- 방패 든 손(뒤): NGA\02_sprites\art1116\E1_monsters\parts\fallen\game_shield_hand_back.png
- 방패 든 손(앞): NGA\02_sprites\art1116\E1_monsters\parts\fallen\game_shield_hand_front.png
