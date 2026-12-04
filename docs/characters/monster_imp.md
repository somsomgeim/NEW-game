---
id: imp
이름: 임프
분류: monster
진영: 마왕군
등장 장: 2장~
코드 id: MONSTERS.imp
역할 한 줄: 사수(사거리 3). 불장난으로 바닥에 불을 붙인다
체형/크기: 0.7 (코드)
실루엣 특징: 작은 두 뿔 + 큰 귀 + 작은 박쥐 날개 + 손 위 불꽃 조각
색: #d8806a 붉은 벽돌 피부(코드 tint ff6a5a 계열) / #6a5a8a 긴 작업 튜닉 / #f0a040 불꽃(면 색, 발광 없음) / #3a2a2a 뿔
무기/도구: 손바닥 위 작은 불꽃(분리 조각)
성격: 장난 · 불 좋아함 · 산만
말투 예: 본문 참조
싸움 방식(필드 동작): 멀리서 불덩이를 던진다. 스킬 「불장난」(바닥 불 — 각진 불꽃 조각)
상태 그림 목록: 대기, 쓰러짐, 일하기(밤 일 대표 동작 1장), 잠(휴게실), 걷기(코드), 공격(코드 — 대기 그림 기울이기·찌르기), 맞음(코드), 던지기 자세
그림 장수 추정: 전체 5 / 오늘 밤 1차 2
디자인 근거: CA\s1\S3_monsters_sheet_a.png 3행(옛 애니풍 후보) — 색은 코드에 맞춰 바꿈
확정 범위: 없음(C-27 몬스터 설정 보류). 종·수치는 CAMPAIGN 3.4
관련 결정: Y-13, Y-14, Y-35, C-27, S-08, K-32
상태: candidate
기존 그림: 옛 시트 CA\s1\S3_monsters_sheet_a.png
그림 시트:
그림 필드: NGA\02_sprites\art1116\E1_monsters\chars\imp_idle.png
그림 조각: NGA\02_sprites\art1116\E1_monsters\chars\imp_weapon_flame.png
그림 초상:
---

# 임프 (`imp`)

> 형식·규칙: [RULES.md](RULES.md) · 색인: [INDEX.md](INDEX.md) · 허브: [../HUB.md](../HUB.md)

## 배경 스토리

- 원화 초기부터 있던 몬스터(CO 몬스터)
- 주방 요리 일 1.4

### 이야기

<!-- 글: gemini·astra 초안을 PM 기준으로 엮음 11-16 -->
고블린, 슬라임과 함께 원래 동굴에 살던 장난꾸러기 소악마다. 손바닥 위에 작은 불덩이를 띄워 멀리서 던진다. 바닥에 불을 붙이는 게 제일 재미있다. 불꽃이 튀면 하던 일을 잊는다. 밤에는 주방 아궁이를 맡아 요리를 돕는다.

## 말투 예

- 등장: 「키히히! 불 붙여도 돼?」
- 공격·일: 「요만큼만 태울게!」
- 쓰러짐: 「앗, 뿔에 불똥!」
- 자유: 「아궁이 불은 내 담당!」

## 그림 지시용 외형 묘사 (영어)

앞에 [RULES.md](RULES.md) 2.1 「필드 SD 공통 머리말」을 붙이고, 이 문단을 이어 붙인다. 무기는 따로 그린다(분리형).

```text
IMP, small mischievous demon with brick-red skin, two tiny dark horns, large pointed ears, small dark bat wings, a thin tail with a plain rounded tip, no hair. Wears a modest long dusty-indigo work tunic and shorts fully covering the hips. A tiny flat orange flame shape floats above one open palm (separate part, no glow). Grinning bar eyes.
```

## 다른 캐릭터와 구별되는 점

- 벨과 겹치는 날개·뿔이 있어 머리카락·왕관 없음 + 붉은 피부 + 불꽃으로 확실히 가른다. CH 제안(보라 피부)을 코드 tint(붉은색)에 맞춰 바꿨다.

## 메모 (결정과 부딪치는 것·열린 질문)

- 없음

## 그림 파일

> 11-16 밤 그림(후보, 사용자 확정 전). 머리 블록 칸에 못 넣는 상태 그림. 묶음 설명·슬롯 표는 `NGA\02_sprites\art1116\<묶음>\REPORT_KO.md`·`slots.json`.

- 대기(idle): NGA\02_sprites\art1116\E1_monsters\chars\imp_idle.png
- 무기·도구 조각: NGA\02_sprites\art1116\E1_monsters\chars\imp_weapon_flame.png
- 쓰러짐: NGA\02_sprites\art1116\E1_monsters\chars\imp_down.png
