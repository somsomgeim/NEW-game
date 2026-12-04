# 목표 화면 생성 지시 v2 — 기능별 방 기지 전체, 게임 배율 (2026-11-17)

- 계기: 사용자 「새 목표 화면은 캐릭터가 너무 크고 화면도 확대된 상태라 이대로 만들면 지금 게임 틀을 완전히 바꿀 정도… 기지 육성에 밭도 엄청 크고 조리실도 따로 있고 각 기능별로 방이 있어서 공정이 돌아가야」 → 결정 **Y-64**.
- v1(`TARGET_PROMPT_2026-11-17.md`)이 틀린 이유(PM): ① 「방 4개 + 다리 3개」만 넣으라고 해서 모델이 크게 확대해 그림. ② 캐릭터 크기를 글로만 적고(「화면 높이 1/12」) 크기 기준 그림을 안 줌 — 참조 캐릭터 그림이 커서 모델이 크게 그림. ③ PM이 결과를 Y-56(배율 1.0에서 90px)과 재지 않고 「캐릭터가 크다」를 알면서 추천함.
- v2 원칙: **게임 배율 0.75(칸 96×48)로 기지 전체 8방이 한 화면**, 캐릭터 키 = 화면 높이의 약 1/16(68px @1080). 구도 참고도(블록 배치)를 첫 참조로 넣는다(게임 캡처 아님).

## 1. 참조 그림 (순서대로)
| # | 파일 | 쓰는 이유 |
|---|---|---|
| L | `C:\ArcaneScratch\target-screen-1117\v2_ref\layout_ref.png` | **구도·방 배치·캐릭터 크기 기준**(블록 그림, 글자는 따라 그리지 말 것) |
| R1 | `C:\ArcaneScratch\concept-art-1113\f4_rak27\rak27_a.png` | 화풍 + 라카즈엘 |
| R2 | `C:\ArcaneScratch\concept-art-1113\f7_lineup\bel.png` | 벨 |
| R3 | `C:\ArcaneScratch\concept-art-1113\f7_lineup\goblin.png` + `slime.png` | 일꾼 몬스터 |
| R4 | `C:\ArcaneScratch\concept-art-1113\f7_lineup\warrior.png` + `thief.png` | 모험가 |
(도구가 5장까지만 받으면 R3, R4를 각각 좌우로 붙여 1장씩으로. v1처럼.)

## 2. 구도 (참고도 L 그대로)
- 쿼터뷰 2:1, **아주 넓게 뺀 화면**: 방 8개가 좁은 돌다리로 이어진 기지 전체가 화면에 다 들어옴. 방 밖은 어둡고 평평한 암반.
- **캐릭터는 작게**: 키가 화면 높이의 약 1/16. 방 하나 안에 캐릭터가 여럿 들어가고도 바닥이 넓게 남음.
- 방(참고도 위치 그대로): 입구·함정 방 / **큰 밭 방**(기지에서 가장 큰 방, 버섯·달빛무·그림자보리 이랑이 줄무늬로 가득) / 창고(선반·자루·더미) / **조리실**(화덕·냄비·도마, 따로 있는 방) / 식당(배식대·긴 식탁·줄 선 몬스터) / 광산(광맥 바위·곡괭이 고블린) / 휴게실(침대들) / 옥좌 방(벨, 공물 상).
- **공정이 방 사이로 흐름**: 다리 위로 바구니·자루를 나르는 고블린과 슬라임이 여럿(밭 → 창고 → 조리실 → 식당 → 옥좌). 집사 라카즈엘은 밭에서 창고로 가는 다리 위, 등에 버섯 탑(작은 버섯 20개쯤, 키의 3배).
- 침입: 입구 방에 모험가 2~3명, 미는 판·가시 함정, 막는 몬스터. 화면의 작은 일부.
- 글자·HUD 없음.

## 3. 프롬프트 (영어 원문 — 그대로)
```
Use the first reference image ONLY as the layout and scale guide: copy its room positions, room sizes, bridges and the tiny character size marker; do not draw its labels, colors or lines. Use the other reference images for art style and character designs.

Cozy fantasy management game screenshot, zoomed far out, 2D hand-painted chibi illustration in the art style of the character references. True 2:1 isometric (dimetric) projection, floor grid at 26.57 degrees, vertical lines vertical, no perspective. 16:9.

A whole underground demon-castle base seen from far above: eight separate rooms, each one with its own job, connected by narrow stone bridges, surrounded by dark flat navy-gray bedrock (no sky, no void, no cliffs). Characters are TINY: each character is only about one sixteenth of the image height, so every room holds several small characters and still shows lots of floor.

Rooms (positions as in the layout guide): an entrance room with a gray rock arch, a push-plate trap and floor spikes where two small adventurers are being stopped by a goblin; a huge farm room, the biggest room of the base, filled with long striped crop rows of red mushrooms, white moon radishes with faint blue glowing leaves and dark purple shadow barley, with goblin farmers harvesting; a storeroom with wooden shelves, sacks and crop piles; a separate kitchen room with a brick oven, a bubbling pot and a chopping table; a dining room with a serving counter, a long table and a short queue of hungry monsters; a mine room with ore rocks and a goblin with a pickaxe; a rest room with small beds; and a throne room where a tiny silver-haired demon girl queen with a big gold crown sits on her throne next to a tribute table.

The production chain flows between rooms: small goblins and blue slimes carry baskets and sacks across the bridges from the farm to the storeroom, from the storeroom to the kitchen, and bowls from the kitchen to the dining room. The demon butler walks on the bridge from the farm to the storeroom with a tall wobbly stack of about twenty small red mushrooms on a backpack frame, three times his height.

Warm torchlight in every room, bright warm floors, strong contrast with the dark bedrock. Busy, dense, readable at a glance like a polished management sim. No text, no UI, no numbers, no letters.
```

## 4. 원화 레인 할 일
1. 참조 그림과 프롬프트를 그대로 넣어 8~10장 생성.
2. **캐릭터가 화면 높이의 1/10보다 큰 장, 방이 8개 미만인 장, 확대된 장은 버림.** 남은 장마다 격자 겹침 + 캐릭터 키(px) 한 줄.
3. `C:\ArcaneScratch\target-screen-1117\v2\` 에 저장, `REPORT_KO.md`에 장마다 캐릭터 키 px와 한 줄 메모.
