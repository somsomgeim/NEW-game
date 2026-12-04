---
id: turned
이름: 세뇌된 모험가
분류: monster
진영: 마왕군
등장 장: 4장~(세뇌실)
코드 id: MONSTERS.turned
역할 한 줄: 세뇌실로 동료가 된 모험가. 원래 직업 기술 하나를 쓴다
체형/크기: 원 직업과 같음
실루엣 특징: 원 직업 그림 그대로 + 보라 완장 + 이마의 작은 보라 마족 문양
색: 원 직업 색 + #9a6ac8 보라 완장 + #c8a0e8 문양
무기/도구: 원 직업 무기
성격: 멍함 · 순종 · 옛 버릇
말투 예: 본문 참조
싸움 방식(필드 동작): 원 직업 기술(CAMPAIGN 3.4 세뇌된 모험가 표)
상태 그림 목록: 원 직업 그림 재사용 + 오버레이 조각 2(보라 완장·이마 문양) — 직업별 새 그림 없음
그림 장수 추정: 전체 2 / 오늘 밤 1차 2
디자인 근거: 신규 — PM 설정 11-15
확정 범위: 없음(C-27 몬스터 설정 보류). 종·수치는 CAMPAIGN 3.4
관련 결정: Y-13, Y-14, Y-35, C-27, S-08, K-32
상태: candidate
기존 그림: 없음
그림 시트:
그림 필드:
그림 조각:
그림 초상:
---

# 세뇌된 모험가 (`turned`)

> 형식·규칙: [RULES.md](RULES.md) · 색인: [INDEX.md](INDEX.md) · 허브: [../HUB.md](../HUB.md)

## 배경 스토리

- 모험가 그림 위에 보라 완장과 문양을 겹쳐 「우리 편」을 보인다
- 코드 tint d0a0f0만으로는 색맹·어두운 곳에서 약하므로 오버레이를 쓴다

### 이야기

<!-- 글: gemini·astra 초안을 PM 기준으로 엮음 11-16 -->
세뇌실을 거쳐 우리 편이 된 모험가다. 팔에 두른 보라 완장이 우리 편이라는 표시다. 늘 멍한 얼굴로 시키는 일을 한다. 싸움이 붙으면 몸에 밴 직업 기술 하나가 저절로 나온다. 보물을 보면 옛 버릇이 먼저 튀어나오기도 한다. 퇴마사의 방울 소리를 들으면 머리를 감싸 쥔다.

## 말투 예

- 등장: 「여기가… 우리 편.」
- 공격·일: 「몸이… 기억해요.」
- 쓰러짐: 「제가… 누구 편이었죠?」
- 자유: 「보물이다… 아, 지키는 거죠.」

## 그림 지시용 외형 묘사 (영어)

앞에 [RULES.md](RULES.md) 2.1 「필드 SD 공통 머리말」을 붙이고, 이 문단을 이어 붙인다. 무기는 따로 그린다(분리형).

```text
(Overlay parts only, same canvas as each adventurer job.) A purple cloth armband with a small stitched demon-horn emblem for the upper arm, and a small violet horn-shaped mark for the forehead. Flat matte, no glow.
```

## 다른 캐릭터와 구별되는 점

- 완장 하나로 적/아군을 가른다(규칙은 RULES.md 7.5).

## 메모 (결정과 부딪치는 것·열린 질문)

- 없음

## 그림 파일

> 11-16 밤 그림(후보, 사용자 확정 전). 머리 블록 칸에 못 넣는 상태 그림. 묶음 설명·슬롯 표는 `NGA\02_sprites\art1116\<묶음>\REPORT_KO.md`·`slots.json`.

- 완장(overlay): NGA\02_sprites\art1116\E1_monsters\overlays\turned_armband.png
- 이마 문양(overlay): NGA\02_sprites\art1116\E1_monsters\overlays\turned_forehead.png
