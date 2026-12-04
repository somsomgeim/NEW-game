---
id: nina
이름: 도적 니나
분류: boss
진영: 모험가(인간)
등장 장: 3장 승급전
코드 id: CHAPTERS[2].boss flags 0 「니나」(job thief)
역할 한 줄: 3장 보스. 칸막이를 뛰어넘고 분신을 낸다. 마검을 가지고 있다
체형/크기: 0.95 → 보스 표시 1.05
실루엣 특징: 초록 후드 + 짧은 초록 망토 + 단검
색: #4f7a4a 숲 초록 후드(근사) / #a87a52 밝은 갈색 가죽 재킷(근사) / #4a4a50 숯색 바지(근사) / #c9a24a 금 장신구(근사)
무기/도구: 놋쇠 손잡이 단검(분리형)
성격: 돈 좋아함 · 재빠름 · 의리
말투 예: 본문 참조
싸움 방식(필드 동작): 스킬 「그림자 도약」·「분신」·「연막」
상태 그림 목록: 대기(무기 분리), 무기 조각, 기술 예고 자세(대표 기술 1장), 쓰러짐, 업기(납치범일 때), 걷기(코드), 공격(코드), 맞음(코드), 분신 자세
그림 장수 추정: 전체 6 / 오늘 밤 1차 3
디자인 근거: CA\r22\Y5_nina_sheet.png(C-23)
확정 범위: 시트 디자인(C-23 추천대로), 여자(W-07)
관련 결정: W-04, W-07, C-23, Q-25
상태: confirmed
기존 그림: 시트 CA\r22\Y5_nina_sheet.png
그림 시트:
그림 필드: NGA\02_sprites\art1116\E2_adventurers\chars\nina_idle_SE.png
그림 조각: NGA\02_sprites\art1116\E2_adventurers\chars\nina_dagger_idle_SE.png
그림 초상:
---

# 도적 니나 (`nina`)

> 형식·규칙: [RULES.md](RULES.md) · 색인: [INDEX.md](INDEX.md) · 허브: [../HUB.md](../HUB.md)

## 배경 스토리

- 5년 전 마왕을 쓰러뜨린 파티의 도적(WO 2.7)
- 정찰·함정 해제 담당
- 전쟁 뒤 폐허 마왕성을 털어 부자가 됐고 말하는 마검을 훔쳐 가지고 있다
- 기존 대사 출처: data.js CHAPTERS[2]
- 유물 「니나의 단검」

### 이야기

<!-- 글: gemini·astra 초안을 PM 기준으로 엮음 11-16 -->
5년 전 마왕을 쓰러뜨린 파티의 도적이다. 그때는 정찰과 함정 해제를 맡았다. 전쟁이 끝나자 폐허가 된 마왕성을 털어 부자가 됐다. 그때 말하는 마검도 들고 나왔다. 팔려고 내놨지만 칼이 너무 시끄러워 아무도 사지 않았다. 돈 얘기를 하다가도 동료가 위험하면 먼저 뛰어간다.

## 말투 예

- 등장: 「여기 좀 짭짤해 보이는데?」
- 공격·일: 「이쪽인 줄 알았지?」
- 쓰러짐: 「아야, 수지 안 맞네!」
- 자유: 「이 칼, 말만 줄이면 팔릴 텐데.」
- 승급전 등장: 「보물도 칼도 내 거야!」
- 패배: 「에잇, 시끄러운 칼 가져가!」

## 그림 지시용 외형 묘사 (영어)

앞에 [RULES.md](RULES.md) 2.1 「필드 SD 공통 머리말」을 붙이고, 이 문단을 이어 붙인다. 무기는 따로 그린다(분리형).

```text
NINA, nimble mischievous female rogue (field SD), dark brown short side-swept hair with a small low side braid, lively hazel bar eyes, knowing grin. GREEN HOOD and short forest-green cape, light brown fitted leather jacket over a closed cream blouse, belt with a coin purse and lockpick pouch, charcoal full-length loose trousers, small leather boots, fingerless gloves, a small gold earring. One brass-hilted dagger as a separate part. Modest fully covered clothes.
```

## 다른 캐릭터와 구별되는 점

- 초록 후드. 일반 도적은 갈색 후드.

## 메모 (결정과 부딪치는 것·열린 질문)

- Q-25(필드 비율 검토)는 픽셀 시기 기록이라 이번 SD에는 적용하지 않는다.

## 그림 파일

> 11-16 밤 그림(후보, 사용자 확정 전). 머리 블록 칸에 못 넣는 상태 그림. 묶음 설명·슬롯 표는 `NGA\02_sprites\art1116\<묶음>\REPORT_KO.md`·`slots.json`.

- 대기(idle): NGA\02_sprites\art1116\E2_adventurers\chars\nina_idle_SE.png
- 무기·도구 조각: NGA\02_sprites\art1116\E2_adventurers\chars\nina_dagger_idle_SE.png
- 쓰러짐: NGA\02_sprites\art1116\E2_adventurers\chars\nina_down_SE.png
