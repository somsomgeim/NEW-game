---
id: goblin
이름: 고블린
분류: monster
진영: 마왕군
등장 장: 1장~
코드 id: MONSTERS.goblin
역할 한 줄: 싸움꾼 겸 채굴 일꾼. 싸울 땐 칼, 일할 땐 곡괭이
체형/크기: 0.86 (코드). 2.2등신, 사람보다 조금 작다
실루엣 특징: 크게 옆으로 뻗은 뾰족 귀 + 갈색 덥수룩 머리 한 줌
색: #9fae6a 올리브 초록 피부(근사, f7 그림 확인) / #a56351 기운 갈색 옷(f7 추출) / #cbad7a 황토 띠(f7 추출) / #7a7a72 회색 반바지(근사)
무기/도구: 싸울 때 짧은 쇠칼, 일할 때 곡괭이(바꿔 끼우는 분리형, C-26·X-08)
성격: 까불 · 부지런 · 반짝이 좋아함
말투 예: 본문 참조
싸움 방식(필드 동작): 빠르게 다가가 연타(스킬 「연타」 세 번). 밤에는 광맥에서 곡괭이질
상태 그림 목록: 대기(칼 분리), 곡괭이질 자세(곡괭이 분리), 쓰러짐, 등짐 운반, 잠, 손 조각(f16 손 두 층), 걷기(코드 — 정강이 조각), 공격(코드), 맞음(코드)
그림 장수 추정: 전체 6 / 오늘 밤 1차 3
디자인 근거: CA\f7_lineup\goblin.png · CA\f16_parts_plus\goblin\(손·정강이·칼)
확정 범위: 무기(C-26), f7 그림(K-05 추천대로). 역할 세부는 C-27 보류
관련 결정: C-26, C-27, X-08, X-10, Y-13
상태: confirmed
기존 그림: 필드 CA\f7_lineup\goblin.png · 조각 CA\f16_parts_plus\goblin
그림 시트:
그림 필드: NGA\02_sprites\art1116\E1_monsters\chars\goblin_idle.png
그림 조각: NGA\02_sprites\art1116\E1_monsters\chars\goblin_weapon_sword.png · NGA\02_sprites\art1116\E1_monsters\chars\goblin_weapon_pickaxe.png
그림 초상:
---

# 고블린 (`goblin`)

> 형식·규칙: [RULES.md](RULES.md) · 색인: [INDEX.md](INDEX.md) · 허브: [../HUB.md](../HUB.md)

## 배경 스토리

- 동굴 토박이 마물
- 겸업의 대표: 낮엔 칼, 밤엔 곡괭이
- 홉고블린 → 고블린 대장으로 진화한다

### 이야기

<!-- 글: gemini·astra 초안을 PM 기준으로 엮음 11-16 -->
마왕님이 깨어나기 전부터 이 동굴에 살던 토박이다. 낮에는 짧은 칼로 재빠르게 찌르고, 밤에는 곡괭이를 들고 광맥을 캔다. 부지런하지만 늘 까불거린다. 반짝이는 돌만 보면 손이 두 배로 빨라진다. 힘을 쌓으면 더 크고 센 고블린이 된다.

## 말투 예

- 등장: 「히히! 반짝이 들고 왔냐?」
- 공격·일: 「쓱싹! 밤엔 캉캉!」
- 쓰러짐: 「끼엑! 내 반짝이!」
- 자유: 「집사 양반, 돌 하나만 주쇼!」

## 그림 지시용 외형 묘사 (영어)

앞에 [RULES.md](RULES.md) 2.1 「필드 SD 공통 머리말」을 붙이고, 이 문단을 이어 붙인다. 무기는 따로 그린다(분리형).

```text
Cute scrappy small GOBLIN WORKER, muted olive-green skin, moderately large pointed ears sticking out sideways, messy warm brown hair tuft, small dark amber bar eyes, cheerful small toothy mouth with one tiny tooth. Patched brown tunic, simple belt, gray short trousers, little brown boots. Scuffed working-monster feeling, not an armored hero. Holds a SHORT IRON SWORD firmly by the handle in the right hand near the hip, blade angled down and away from the body; work variant holds a small pickaxe the same way.
```

## 다른 캐릭터와 구별되는 점

- 고블린 계열(고블린·척후·홉·대장)은 머리 장구로 가른다: 맨머리 / 파란 두건 / 가죽 투구 조각 / 깃 달린 금빛 투구.

## 메모 (결정과 부딪치는 것·열린 질문)

- 없음

## 그림 파일

> 11-16 밤 그림(후보, 사용자 확정 전). 머리 블록 칸에 못 넣는 상태 그림. 묶음 설명·슬롯 표는 `NGA\02_sprites\art1116\<묶음>\REPORT_KO.md`·`slots.json`.

- 대기(idle): NGA\02_sprites\art1116\E1_monsters\chars\goblin_idle.png
- 무기·도구 조각: NGA\02_sprites\art1116\E1_monsters\chars\goblin_weapon_sword.png
- 무기·도구 조각: NGA\02_sprites\art1116\E1_monsters\chars\goblin_weapon_pickaxe.png
- 쓰러짐: NGA\02_sprites\art1116\E1_monsters\chars\goblin_down.png
- 손(뒤): NGA\02_sprites\art1116\E1_monsters\parts\goblin\game_hand_back.png
- 손(앞): NGA\02_sprites\art1116\E1_monsters\parts\goblin\game_hand_front.png

> E3 주인공 포즈(후보, 사용자 확정 전). 슬롯 표·조립 기준은 `NGA\02_sprites\art1116\E3_main_poses\slots.json`·`NGA\02_sprites\art1116\E3_main_poses\REPORT_KO.md`, 미리보기 `NGA\02_sprites\art1116\E3_main_poses\PREVIEW_mining.gif`·`NGA\02_sprites\art1116\E3_main_poses\PREVIEW_carried.gif`.
- 쓰러짐 정리판(E1 그림 재사용, 여백 2px·접점 통일): NGA\02_sprites\art1116\E3_main_poses\chars\goblin_down.png
