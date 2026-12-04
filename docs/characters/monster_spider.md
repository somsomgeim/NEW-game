---
id: spider
이름: 거미
분류: monster
진영: 마왕군
등장 장: 3장~
코드 id: MONSTERS.spider
역할 한 줄: 지원. 거미줄로 줄 3칸을 느리게. 벽을 타고 위·아랫길을 오간다
체형/크기: 0.74 (코드). 낮고 넓다
실루엣 특징: 동글한 털 몸 + 짧고 통통한 다리(귀엽게 여섯으로 줄임) + 등의 크림 무늬
색: #7a7290 회보라 털(코드 tint 4e4a5e를 밝힘) / #e8d8b0 등 무늬 / #c86a6a 작은 눈 여럿 대신 막대 눈 둘
무기/도구: 없음
성격: 수줍음 · 손재주 · 꼼꼼
말투 예: 본문 참조
싸움 방식(필드 동작): 스킬 「거미줄」(줄 모양 그림 조각, 불이 붙는다)
상태 그림 목록: 대기, 쓰러짐, 일하기(밤 일 대표 동작 1장), 잠(휴게실), 걷기(코드), 공격(코드 — 대기 그림 기울이기·찌르기), 맞음(코드), 벽 타기 자세
그림 장수 추정: 전체 5 / 오늘 밤 1차 2
디자인 근거: 신규 — PM 설정 11-15
확정 범위: 없음(C-27 몬스터 설정 보류). 종·수치는 CAMPAIGN 3.4
관련 결정: Y-13, Y-14, Y-35, C-27, S-08, K-32
상태: candidate
기존 그림: 없음
그림 시트:
그림 필드: NGA\02_sprites\art1116\E1_monsters\chars\spider_idle.png
그림 조각:
그림 초상:
---

# 거미 (`spider`)

> 형식·규칙: [RULES.md](RULES.md) · 색인: [INDEX.md](INDEX.md) · 허브: [../HUB.md](../HUB.md)

## 배경 스토리

- 정비(재장전) 1.2 — 손재주 좋은 일꾼

### 이야기

<!-- 글: gemini·astra 초안을 PM 기준으로 엮음 11-16 -->
거미줄을 다루는 수줍은 일꾼이다. 벽을 타고 위아래 길을 오간다. 길목에 줄을 쳐서 적의 발을 느리게 만든다. 손재주가 좋아 밤에는 장치를 다시 감고 조인다. 일을 끝내면 매듭을 한 번 더 살핀다. 모험가와 눈이 마주치면 벽 뒤로 숨는다.

## 말투 예

- 등장: 「저… 벽으로 갈게요.」
- 공격·일: 「잠깐만 묶여 주세요.」
- 쓰러짐: 「다리가 꼬였어요….」
- 자유: 「매듭 하나만 더 볼게요.」

## 그림 지시용 외형 묘사 (영어)

앞에 [RULES.md](RULES.md) 2.1 「필드 SD 공통 머리말」을 붙이고, 이 문단을 이어 붙인다. 무기는 따로 그린다(분리형).

```text
SPIDER, a cute round fuzzy gray-lilac spider with a cream heart-like pattern on its back, six short stubby rounded legs (simplified for cuteness), two small dark bar eyes and a tiny smile, no fangs or creepy detail.
```

## 다른 캐릭터와 구별되는 점

- 다리 많은 낮은 실루엣은 거미뿐이다.

## 메모 (결정과 부딪치는 것·열린 질문)

- 없음

## 그림 파일

> 11-16 밤 그림(후보, 사용자 확정 전). 머리 블록 칸에 못 넣는 상태 그림. 묶음 설명·슬롯 표는 `NGA\02_sprites\art1116\<묶음>\REPORT_KO.md`·`slots.json`.

- 대기(idle): NGA\02_sprites\art1116\E1_monsters\chars\spider_idle.png
- 쓰러짐: NGA\02_sprites\art1116\E1_monsters\chars\spider_down.png
