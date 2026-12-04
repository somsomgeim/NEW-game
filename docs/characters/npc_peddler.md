---
id: peddler
이름: 떠돌이 잡화상 롤로(가칭)
분류: npc
진영: 중립
등장 장: 2~9장 밤(장마다 4~5일째 + 밤 사건)
코드 id: 밤 사건 「행상인」(코드 id 없음)
역할 한 줄: 밤에 찾아와 장비·봉제 인형·재료를 판다
체형/크기: 0.8. 작은 체구 + 몸보다 큰 등짐 서랍장
실루엣 특징: 한쪽 눈을 가린 넓은 챙 모자 + 서랍이 여러 칸 달린 높은 등짐장 + 등짐에 매단 작은 종
색: #8a6a9a 빛바랜 자주 망토(근사) / #b88a52 나무 서랍장(근사) / #e8c070 놋쇠 종(근사) / #d8cbb0 크림 셔츠(근사)
무기/도구: 없음(지팡이 겸 막대)
성격: 장사꾼 · 수다 · 중립
말투 예: 본문 참조
싸움 방식(필드 동작): 싸우지 않는다. 밤 지도 한쪽에 서서 손님을 기다린다
상태 그림 목록: 대기, 물건 펼치기(서랍 연 자세), 걷기(코드)
그림 장수 추정: 전체 2 / 오늘 밤 1차 1
디자인 근거: 신규 — PM 설정 11-15
확정 범위: 없음(행상인이 온다는 것만 CAMPAIGN 2.0)
관련 결정: K-32
상태: candidate
기존 그림: 없음
그림 시트:
그림 필드: NGA\02_sprites\art1116\E2_adventurers\chars\peddler_idle_SE.png
그림 조각:
그림 초상:
---

# 떠돌이 잡화상 롤로(가칭) (`peddler`)

> 형식·규칙: [RULES.md](RULES.md) · 색인: [INDEX.md](INDEX.md) · 허브: [../HUB.md](../HUB.md)

## 배경 스토리

- 모험가 마을과 마물 소굴을 오가는 수상한 잡화상
- 라카즈엘이 뿔을 모자로 가리고 가던 뒷골목과 연이 있다
- 분류 목록(main~boss)에 없는 「npc」로 두었다

### 이야기

<!-- 글: gemini·astra 초안을 PM 기준으로 엮음 11-16 -->
모험가 마을과 마물 소굴을 오가는 수상한 잡화상이다. 밤이면 동굴 한쪽에 등짐 서랍을 펼친다. 서랍 안에는 장비와 재료, 봉제 인형이 섞여 있다. 라카즈엘이 뿔을 모자로 가리고 다니던 뒷골목과도 연이 있다. 마족이든 인간이든 값만 치르면 손님이다. 싸움이 나면 서랍부터 닫는다.

## 말투 예

- 등장: 「딸랑~ 롤로 잡화점, 문 열었습죠!」
- 공격·일: 「이 서랍부터 보시죠.」
- 쓰러짐: 「아이고, 서랍 쏟아진다!」
- 자유: 「모자 밑 뿔은 못 본 걸로 하죠.」

## 그림 지시용 외형 묘사 (영어)

앞에 [RULES.md](RULES.md) 2.1 「필드 SD 공통 머리말」을 붙이고, 이 문단을 이어 붙인다. 무기는 따로 그린다(분리형).

```text
ROLO, small wandering peddler. A wide floppy brim hat tilted to hide one eye, faded mauve short cape over a cream shirt, brown trousers, small boots. Carries a TALL wooden backpack cabinet with many little drawers taller than the body, a small brass bell hanging from its corner. Holds a plain walking stick. Cheerful sly tiny grin. No weapons.
```

## 다른 캐릭터와 구별되는 점

- 등짐 서랍장이 짐꾼(지게)·덩크(배낭)와 다른 네모 실루엣이다.

## 메모 (결정과 부딪치는 것·열린 질문)

- 분류 「npc」는 지시서 분류 밖이라 새로 만들었다. 장물아비(뒷골목)는 화면 UI라 파일을 만들지 않았다.

## 그림 파일

> 11-16 밤 그림(후보, 사용자 확정 전). 머리 블록 칸에 못 넣는 상태 그림. 묶음 설명·슬롯 표는 `NGA\02_sprites\art1116\<묶음>\REPORT_KO.md`·`slots.json`.

- 대기(idle): NGA\02_sprites\art1116\E2_adventurers\chars\peddler_idle_SE.png
