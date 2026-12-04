---
id: garet
이름: 전사 가렛
분류: boss
진영: 모험가(인간)
등장 장: 4장 승급전(정문 조), 9장 최종전
코드 id: CHAPTERS[3].boss flags 0 「가렛」(job warrior)
역할 한 줄: 4장 보스. 칸막이를 부수며 방패 돌진, 회전 베기. 밀리지 않는다
체형/크기: 1.15(넓은 몸) → 보스
실루엣 특징: 노란 목도리 + 겹친 큰 어깨갑옷 + 연 모양 방패
색: #7a8088 짙은 강철(근사) / #e0c040 노란 목도리(근사) / #e8c878 금발(근사) / #6a5040 가죽 끈(근사)
무기/도구: 연 모양 방패 + 한손검(분리형)
성격: 호탕 · 큰형님 · 후배 사랑
말투 예: 본문 참조
싸움 방식(필드 동작): 스킬 「방패 돌진」·「회전 베기」, 최종전 「방패벽」
상태 그림 목록: 대기(무기 분리), 무기 조각, 기술 예고 자세(대표 기술 1장), 쓰러짐, 업기(납치범일 때), 걷기(코드), 공격(코드), 맞음(코드), 방패 돌진 자세
그림 장수 추정: 전체 6 / 오늘 밤 1차 3
디자인 근거: CA\r22\Y4_garet_sheet.png(C-23)
확정 범위: 시트 디자인(C-23 추천대로)
관련 결정: W-07, C-23
상태: confirmed
기존 그림: 시트 CA\r22\Y4_garet_sheet.png
그림 시트:
그림 필드: NGA\02_sprites\art1116\E2_adventurers\chars\garet_idle_SE.png
그림 조각: NGA\02_sprites\art1116\E2_adventurers\chars\garet_shield_idle_SE.png · NGA\02_sprites\art1116\E2_adventurers\chars\garet_sword_idle_SE.png
그림 초상:
---

# 전사 가렛 (`garet`)

> 형식·규칙: [RULES.md](RULES.md) · 색인: [INDEX.md](INDEX.md) · 허브: [../HUB.md](../HUB.md)

## 배경 스토리

- 그 파티의 방패(WO 2.7)
- 지금 신참 마을 모험가 길드 마스터(CAMPAIGN에서는 지부장, 총마스터는 헤스터)
- 우리 동굴을 「초보자용」으로 게시판에 올린 사람
- 기존 대사 출처: data.js CHAPTERS[3]

### 이야기

<!-- 글: gemini·astra 초안을 PM 기준으로 엮음 11-16 -->
5년 전 용사 파티에서 방패를 맡았던 전사다. 지금은 신참 마을 모험가 길드의 지부장이다. 이 동굴을 「초보자용」으로 게시판에 올린 것도 가렛이다. 후배들 앞에서는 늘 크게 웃는다. 위험한 길에는 직접 방패를 들고 앞장선다. 후배가 다치는 꼴은 못 본다.

## 말투 예

- 등장: 「하하! 초보자용치고 활기차구나!」
- 공격·일: 「내 방패 뒤로 와라!」
- 쓰러짐: 「크허, 이거 장난 아닌걸!」
- 자유: 「다친 놈은 뒤로 빠져!」
- 승급전 등장: 「초보자용이라 적은 건 나다. 직접 보마!」
- 패배: 「허허, 등급을 올려야겠구나.」

## 그림 지시용 외형 묘사 (영어)

앞에 [RULES.md](RULES.md) 2.1 「필드 SD 공통 머리말」을 붙이고, 이 문단을 이어 붙인다. 무기는 따로 그린다(분리형).

```text
GARET, big hearty male warrior (field SD, broad sturdy doll), short rugged blond hair, short blond stubble, square jaw, cheerful blue-gray bar eyes. Heavy dark steel plate armor with layered large pauldrons, a thick YELLOW scarf at the neck, dark leather straps, brown armored boots. Kite shield with a simple mountain-chevron emblem and a one-handed sword as separate parts.
```

## 다른 캐릭터와 구별되는 점

- 노란 목도리 + 넓은 강철.

## 메모 (결정과 부딪치는 것·열린 질문)

- 없음

## 그림 파일

> 11-16 밤 그림(후보, 사용자 확정 전). 머리 블록 칸에 못 넣는 상태 그림. 묶음 설명·슬롯 표는 `NGA\02_sprites\art1116\<묶음>\REPORT_KO.md`·`slots.json`.

- 대기(idle): NGA\02_sprites\art1116\E2_adventurers\chars\garet_idle_SE.png
- 무기·도구 조각: NGA\02_sprites\art1116\E2_adventurers\chars\garet_shield_idle_SE.png
- 무기·도구 조각: NGA\02_sprites\art1116\E2_adventurers\chars\garet_sword_idle_SE.png
- 쓰러짐: NGA\02_sprites\art1116\E2_adventurers\chars\garet_down_SE.png
