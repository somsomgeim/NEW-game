---
id: gargoyle
이름: 가고일
분류: monster
진영: 마왕군
등장 장: 6장~(대장간 제작)
코드 id: MONSTERS.gargoyle
역할 한 줄: 석상인 척 서 있다 급강하해 원거리 적을 친다
체형/크기: 1.5 (코드 1.22). 날개 접은 석상
실루엣 특징: 쪼그려 앉은 돌 몸 + 접은 큰 돌 날개 + 짧은 두 뿔
색: #a0a0aa 회색 돌(코드 tint 8c8c9a) / #7a7a86 그늘 / #c8b890 이끼·금 간 자국 / #e0a040 호박색 눈
무기/도구: 없음(돌 주먹)
성격: 무뚝뚝 · 묵묵 · 경계심
말투 예: 본문 참조
싸움 방식(필드 동작): 석상 상태(코드: 흑백 처리) → 스킬 「급강하」
상태 그림 목록: 대기(석상 웅크림), 날개 편 급강하 자세, 쓰러짐(금 간 돌덩이), 걷기(코드), 맞음(코드). 잠 없음
그림 장수 추정: 전체 3 / 오늘 밤 1차 2
디자인 근거: 신규 — PM 설정 11-15
확정 범위: 없음(C-27 몬스터 설정 보류). 종·수치는 CAMPAIGN 3.4
관련 결정: Y-13, Y-14, Y-35, C-27, S-08, K-32
상태: candidate
기존 그림: 없음
그림 시트:
그림 필드: NGA\02_sprites\art1116\E1_monsters\chars\gargoyle_idle.png
그림 조각:
그림 초상:
---

# 가고일 (`gargoyle`)

> 형식·규칙: [RULES.md](RULES.md) · 색인: [INDEX.md](INDEX.md) · 허브: [../HUB.md](../HUB.md)

## 배경 스토리

- 돌 30 + 마석 2로 대장간에서 만든다
- 먹이 대신 하루 돌 1

### 이야기

<!-- 글: gemini·astra 초안을 PM 기준으로 엮음 11-16 -->
대장간에서 돌과 마석을 깎아 만든 수호자다. 먹이 대신 하루에 돌 하나를 먹는다. 평소에는 날개를 접고 석상처럼 꼼짝하지 않는다. 멀리서 활이나 지팡이를 겨누는 적이 보이면 그때 급강하한다. 말은 적고 경계는 쉬지 않는다.

## 말투 예

- 등장: 「…경계 중.」
- 공격·일: 「뒤의 놈. 내려간다.」
- 쓰러짐: 「금 갔다.」
- 자유: 「오늘 돌, 받았다.」

## 그림 지시용 외형 묘사 (영어)

앞에 [RULES.md](RULES.md) 2.1 「필드 SD 공통 머리말」을 붙이고, 이 문단을 이어 붙인다. 무기는 따로 그린다(분리형).

```text
GARGOYLE, a chunky cute stone gargoyle crouching like a statue, gray stone body with soft cracks and a little moss, two short horns, folded big stone wings, small amber bar eyes, stubby clawed feet on a small plinth-like stance. Matte stone texture kept simple.
```

## 다른 캐릭터와 구별되는 점

- 돌 회색과 접은 날개.

## 메모 (결정과 부딪치는 것·열린 질문)

- 없음

## 그림 파일

> 11-16 밤 그림(후보, 사용자 확정 전). 머리 블록 칸에 못 넣는 상태 그림. 묶음 설명·슬롯 표는 `NGA\02_sprites\art1116\<묶음>\REPORT_KO.md`·`slots.json`.

- 대기(idle): NGA\02_sprites\art1116\E1_monsters\chars\gargoyle_idle.png
- 쓰러짐: NGA\02_sprites\art1116\E1_monsters\chars\gargoyle_down.png
