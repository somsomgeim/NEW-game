---
id: bat
이름: 박쥐
분류: monster
진영: 마왕군
등장 장: 2장~
코드 id: MONSTERS.bat
역할 한 줄: 날쌘 지원. 초음파로 은신·연막을 걷는다
체형/크기: 0.6 (코드). 떠다니는 털뭉치
실루엣 특징: 동그란 털뭉치 + 아주 큰 귀 + 작은 날개
색: #7a6e8a 숯보라 털(코드 tint 7a6aa8, 근흑 금지) / #e8b0b0 분홍 귀 안 / #5a5068 날개막
무기/도구: 없음
성격: 호기심 · 시끄러움 · 겁 없음
말투 예: 본문 참조
싸움 방식(필드 동작): 공중에서 들이받는다. 스킬 「초음파」(각진 물결 조각, 원형 고리 금지)
상태 그림 목록: 대기(날개 편 정지), 쓰러짐, 잠(거꾸로 매달림), 일하기(작은 짐 물고 나르기), 걷기(코드 — 날갯짓 흔들기), 공격(코드), 맞음(코드)
그림 장수 추정: 전체 4 / 오늘 밤 1차 2
디자인 근거: CA\s1\S4_monsters_sheet_b.png 1행(옛 애니풍 후보) — 외형만 이어받음
확정 범위: 없음(C-27 몬스터 설정 보류). 종·수치는 CAMPAIGN 3.4
관련 결정: Y-13, Y-14, Y-35, C-27, S-08, K-32
상태: candidate
기존 그림: 옛 시트 CA\s1\S4_monsters_sheet_b.png
그림 시트:
그림 필드: NGA\02_sprites\art1116\E1_monsters\chars\bat_idle.png
그림 조각:
그림 초상:
---

# 박쥐 (`bat`)

> 형식·규칙: [RULES.md](RULES.md) · 색인: [INDEX.md](INDEX.md) · 허브: [../HUB.md](../HUB.md)

## 배경 스토리

- 정찰·지원
- 어두운 터에서도 본다

### 이야기

<!-- 글: gemini·astra 초안을 PM 기준으로 엮음 11-16 -->
동굴 천장에 매달려 사는 박쥐다. 빛이 하나도 없는 곳에서도 길을 본다. 낯선 소리가 나면 누구보다 먼저 날아가 확인한다. 초음파를 쏘면 숨은 적과 연막이 걷힌다. 겁이 없어서 큰 모험가에게도 그대로 들이받는다.

## 말투 예

- 등장: 「찍! 저기 뭐 있다!」
- 공격·일: 「삐이익! 숨어도 들려!」
- 쓰러짐: 「찍… 천장 어디 갔어….」
- 자유: 「한 번만 더 보고 올게!」

## 그림 지시용 외형 묘사 (영어)

앞에 [RULES.md](RULES.md) 2.1 「필드 SD 공통 머리말」을 붙이고, 이 문단을 이어 붙인다. 무기는 따로 그린다(분리형).

```text
BAT, a round fluffy charcoal-mauve fur ball with enormous ears (pink inside), tiny folded leathery wings, two small bar eyes and a tiny fang. Hovering pose with wings spread. Fur readable in medium tones, not black.
```

## 다른 캐릭터와 구별되는 점

- 임프와 달리 몸이 털뭉치 하나다.

## 메모 (결정과 부딪치는 것·열린 질문)

- 없음

## 그림 파일

> 11-16 밤 그림(후보, 사용자 확정 전). 머리 블록 칸에 못 넣는 상태 그림. 묶음 설명·슬롯 표는 `NGA\02_sprites\art1116\<묶음>\REPORT_KO.md`·`slots.json`.

- 대기(idle): NGA\02_sprites\art1116\E1_monsters\chars\bat_idle.png
- 쓰러짐: NGA\02_sprites\art1116\E1_monsters\chars\bat_down.png
