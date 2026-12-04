---
id: mimic
이름: 미믹
분류: monster
진영: 마왕군
등장 장: 4장~(연구 「미믹 상자」)
코드 id: TRAPS.mimic(함정 장치)
역할 한 줄: 보물인 척 보물 사냥꾼을 끌어들여 문다. 길을 꺾는 미끼
체형/크기: 격자 1칸 장치. 높이는 캐릭터의 약 0.5
실루엣 특징: 나무 보물상자 + 황동 모서리 + 뚜껑 입
색: #a87a4a 나무(근사) / #d8b060 황동 / #e88a9a 분홍 혀 / #f4ece0 둥근 이빨
무기/도구: —
성격: 배고픔 · 참을성 · 덥석
말투 예: 본문 참조
싸움 방식(필드 동작): 닫힌 상자로 기다리다 열려 문다
상태 그림 목록: 닫힘(미끼), 열림(물기), 부서짐, 흔들림(코드)
그림 장수 추정: 전체 3 / 오늘 밤 1차 3
디자인 근거: CA\s1\S4_monsters_sheet_b.png 3행(옛 후보)
확정 범위: 없음(C-27 몬스터 설정 보류). 종·수치는 CAMPAIGN 3.4
관련 결정: Y-13, Y-14, Y-35, C-27, S-08, K-32
상태: candidate
기존 그림: 옛 시트 CA\s1\S4_monsters_sheet_b.png
그림 시트:
그림 필드: NGA\02_sprites\art1116\E1_monsters\traps\mimic_idle.png
그림 조각:
그림 초상:
---

# 미믹 (`mimic`)

> 형식·규칙: [RULES.md](RULES.md) · 색인: [INDEX.md](INDEX.md) · 허브: [../HUB.md](../HUB.md)

## 배경 스토리

- CH에서는 몬스터 제안이었고 코드에서는 함정(TRAPS.mimic)이다
- 그림은 함정 묶음과 같이 쿼터뷰 2:1 축으로 그린다(AS 0.4)

### 이야기

<!-- 글: gemini·astra 초안을 PM 기준으로 엮음 11-16 -->
보물상자인 척 입을 다물고 기다리는 마물이다. 보물을 쫓는 모험가는 상자를 보면 길을 꺾어 다가온다. 뚜껑 앞에 얼굴을 들이미는 순간 덥석 문다. 배가 고파도 발소리가 가까워질 때까지 참는다.

## 말투 예

- 등장: 「…반짝, 여기야.」
- 공격·일: 「덥석!」
- 쓰러짐: 「턱 아파… 뚜껑 닫을래.」
- 자유: 「꼬르륵… 조금만 더 와.」

## 그림 지시용 외형 묘사 (영어)

앞에 [RULES.md](RULES.md) 2.1 「필드 SD 공통 머리말」을 붙이고, 이 문단을 이어 붙인다. 무기는 따로 그린다(분리형).

```text
MIMIC chest trap in 2:1 quarter-view, a sturdy wooden treasure chest with brass corner fittings; open state shows the lid as a mouth with soft rounded little teeth and a pink tongue, friendly hungry grin, no body horror.
```

## 다른 캐릭터와 구별되는 점

- 보물상자(보물 창고 설비)와 같은 모양이어야 미끼가 된다 — 닫힘 그림은 진짜 상자와 거의 같게, 황동 모서리 하나만 이빨 모양.

## 메모 (결정과 부딪치는 것·열린 질문)

- 없음

## 그림 파일

> 11-16 밤 그림(후보, 사용자 확정 전). 머리 블록 칸에 못 넣는 상태 그림. 묶음 설명·슬롯 표는 `NGA\02_sprites\art1116\<묶음>\REPORT_KO.md`·`slots.json`.

- 대기(idle): NGA\02_sprites\art1116\E1_monsters\traps\mimic_idle.png
- 부서짐(broken): NGA\02_sprites\art1116\E1_monsters\traps\mimic_broken.png
- 발사(fire): NGA\02_sprites\art1116\E1_monsters\traps\mimic_fire.png
