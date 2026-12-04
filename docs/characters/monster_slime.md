---
id: slime
이름: 슬라임
분류: monster
진영: 마왕군
등장 장: 1장~
코드 id: MONSTERS.slime
역할 한 줄: 맷집. 때리면 적이 느려진다. 밤엔 농사·운반 일꾼
체형/크기: 1.0 (코드). 높이는 사람의 약 0.55 — 낮고 넓은 젤리
실루엣 특징: 둥근 젤리 돔 + 양옆 작은 볼록 + 꼭대기 작은 뾰족
색: #c3d8e0 분홍기 없는 연하늘 젤리(f7 추출) / #acc3d5 그늘(f7 추출) / #f3eee3 크림 반사(f7 추출)
무기/도구: 없음
성격: 느긋 · 말랑 · 잘 웃음
말투 예: 본문 참조
싸움 방식(필드 동작): 몸으로 막는다. 스킬 「찰싹 덮치기」는 위로 늘어났다 덮친다(코드 늘이기)
상태 그림 목록: 대기, 쓰러짐(납작 퍼짐), 일하기(머리에 버섯 얹고 나르기), 잠, 걷기(코드 — 출렁), 공격(코드 — 늘이기), 맞음(코드)
그림 장수 추정: 전체 4 / 오늘 밤 1차 2
디자인 근거: CA\f7_lineup\slime.png(f4 A 화풍)
확정 범위: f7 그림(K-05 지적 없음 → 추천대로). 역할 세부는 C-27 보류
관련 결정: Y-13, Y-14, Y-35, C-27, S-08, K-32
상태: confirmed
기존 그림: 필드 CA\f7_lineup\slime.png
그림 시트:
그림 필드: NGA\02_sprites\art1116\E1_monsters\chars\slime_idle.png
그림 조각:
그림 초상:
---

# 슬라임 (`slime`)

> 형식·규칙: [RULES.md](RULES.md) · 색인: [INDEX.md](INDEX.md) · 허브: [../HUB.md](../HUB.md)

## 배경 스토리

- 동굴에 원래 살던 하급 마물
- 일꾼형(운반·청소·버섯밭)으로 강해진 뒤에도 쓸모가 있다(SY 4장)
- 큰 슬라임 → 킹 슬라임으로 진화한다

### 이야기

<!-- 글: gemini·astra 초안을 PM 기준으로 엮음 11-16 -->
고블린과 함께 원래 이 동굴에 살던 하급 마물이다. 말랑한 몸으로 앞을 막는다. 몸에 부딪힌 적은 끈적해서 걸음이 느려진다. 밤에는 짐을 나르고 버섯밭과 바닥을 돌본다. 크게 자란 뒤에도 살림에서 빠지지 않는다. 언제 봐도 웃고 있다.

## 말투 예

- 등장: 「말랑, 왔어어.」
- 공격·일: 「찰싹 붙을게에.」
- 쓰러짐: 「납작해졌네에….」
- 자유: 「바닥도 닦아 줄까아?」

## 그림 지시용 외형 묘사 (영어)

앞에 [RULES.md](RULES.md) 2.1 「필드 SD 공통 머리말」을 붙이고, 이 문단을 이어 붙인다. 무기는 따로 그린다(분리형).

```text
Cute small SKY-BLUE SLIME. One rounded semi-translucent jelly dome with two small side lobes and a small top peak, no arms, legs or clothes. Small dark short bar eyes and a tiny happy mouth low on the front-right. Muted powder-blue with warm cream reflection patches, 2-3 light blues, matte cartoon jelly shading, no glossy sparkle, no glow. Low creature: width about 60%, height about 45% of canvas, base near 80%.
```

## 다른 캐릭터와 구별되는 점

- 슬라임 계열 넷(슬라임·독·큰·킹)은 색과 크기로만 가른다: 연하늘 / 연두 / 진한 하늘 1.5배 / 금노랑 2배.

## 메모 (결정과 부딪치는 것·열린 질문)

- 없음

## 그림 파일

> 11-16 밤 그림(후보, 사용자 확정 전). 머리 블록 칸에 못 넣는 상태 그림. 묶음 설명·슬롯 표는 `NGA\02_sprites\art1116\<묶음>\REPORT_KO.md`·`slots.json`.

- 대기(idle): NGA\02_sprites\art1116\E1_monsters\chars\slime_idle.png
- 쓰러짐: NGA\02_sprites\art1116\E1_monsters\chars\slime_down.png
