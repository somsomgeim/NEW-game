---
id: pslime
이름: 독 슬라임
분류: monster
진영: 마왕군
등장 장: 3장~
코드 id: MONSTERS.pslime
역할 한 줄: 독(지속 피해). 독 웅덩이를 깐다
체형/크기: 1.0 (코드). 슬라임과 같은 크기
실루엣 특징: 슬라임 돔 + 등에 동그란 거품 세 개가 솟음
색: #b8dc8a 연두 젤리(코드 tint 9af08a 밝힘) / #8fb86a 그늘 / #b49ac8 보라 거품 점
무기/도구: 없음
성격: 심술 · 장난 · 끈적함
말투 예: 본문 참조
싸움 방식(필드 동작): 닿으면 독. 스킬 「독 웅덩이」(2×2칸 바닥 얼룩 — 각진 무늬, 원형 금지)
상태 그림 목록: 대기, 쓰러짐, 일하기(밤 일 대표 동작 1장), 잠(휴게실), 걷기(코드), 공격(코드 — 대기 그림 기울이기·찌르기), 맞음(코드)
그림 장수 추정: 전체 4 / 오늘 밤 1차 2
디자인 근거: 신규 — PM 설정 11-15
확정 범위: 없음(C-27 몬스터 설정 보류). 종·수치는 CAMPAIGN 3.4
관련 결정: Y-13, Y-14, Y-35, C-27, S-08, K-32
상태: candidate
기존 그림: 없음
그림 시트:
그림 필드: NGA\02_sprites\art1116\E1_monsters\chars\pslime_idle.png
그림 조각:
그림 초상:
---

# 독 슬라임 (`pslime`)

> 형식·규칙: [RULES.md](RULES.md) · 색인: [INDEX.md](INDEX.md) · 허브: [../HUB.md](../HUB.md)

## 배경 스토리

- 슬라임이 버섯을 많이 먹어 갈라진 갈래 진화(Lv3·버섯 8)

### 이야기

<!-- 글: gemini·astra 초안을 PM 기준으로 엮음 11-16 -->
슬라임이 동굴 버섯을 잔뜩 먹고 다른 갈래로 자란 모습이다. 몸에 닿은 적에게 독을 묻힌다. 지나간 자리에는 독 웅덩이를 남긴다. 누가 웅덩이를 밟으려 하면 웃음을 못 참는다. 보통 슬라임보다 심술이 한 숟갈 더 들었다.

## 말투 예

- 등장: 「뽀글, 나 왔지롱.」
- 공격·일: 「거기 밟았지롱?」
- 쓰러짐: 「뽀글… 거품 다 꺼졌어.」
- 자유: 「복도에 한 방울만 떨굴까?」

## 그림 지시용 외형 묘사 (영어)

앞에 [RULES.md](RULES.md) 2.1 「필드 SD 공통 머리말」을 붙이고, 이 문단을 이어 붙인다. 무기는 따로 그린다(분리형).

```text
POISON SLIME, same jelly dome shape as the sky-blue slime but muted lime-green, with three round bubbles rising on its back and a few small dusty-violet speckles inside. Mischievous small bar eyes, a tiny crooked grin. Matte, no glow.
```

## 다른 캐릭터와 구별되는 점

- 슬라임과 모양이 같아 색과 등 거품으로만 가른다.

## 메모 (결정과 부딪치는 것·열린 질문)

- 없음

## 그림 파일

> 11-16 밤 그림(후보, 사용자 확정 전). 머리 블록 칸에 못 넣는 상태 그림. 묶음 설명·슬롯 표는 `NGA\02_sprites\art1116\<묶음>\REPORT_KO.md`·`slots.json`.

- 대기(idle): NGA\02_sprites\art1116\E1_monsters\chars\pslime_idle.png
- 쓰러짐: NGA\02_sprites\art1116\E1_monsters\chars\pslime_down.png
