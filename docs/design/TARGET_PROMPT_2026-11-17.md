# 목표 화면 생성 지시 — PM이 정한 완성 프롬프트 (2026-11-17)

- 사용자 11-17: 「뽑는 애(원화 레인) 보고 정하게 하지 말고, 우리가 구도나 이런 거 다 정해서 딱 줘야지. 코덱스는 배경도 모른다.」
- 그래서 **구도·배치·인물·빛·화풍을 PM이 전부 정한다.** 원화 레인은 아래 프롬프트와 참조 그림을 **그대로** 넣어 생성만 하고, 바꾸지 않는다(단어 하나도). 결과를 3장 뽑아 넘기면 PM이 고른다.
- 근거 결정: F-01·F-14(쿼터뷰 2:1, 방 섬 + 좁은 다리), Y-53(방 밖 암반), Y-46·Y-57(빛), Y-48·Y-59·Y-60(살림 사슬·작물 3종), Y-29(등짐 탑), Y-52(손으로 투입), Y-56(캐릭터 크기), Y-61(살림과 침입이 한 화면), Y-63(자유 생성), B20·B21 고칠 목록, 입구 v3.

## 1. 참조 그림 (이 순서로 넣는다)
| # | 파일 | 쓰는 이유 |
|---|---|---|
| R1 | `C:\ArcaneScratch\concept-art-1113\f4_rak27\rak27_a.png` | 화풍 기준 + 라카즈엘 얼굴·옷 |
| R2 | `C:\ArcaneScratch\concept-art-1113\f7_lineup\bel.png` | 벨(은발·검정 고딕·큰 금 왕관·빨간 작은 뿔) |
| R3 | `C:\ArcaneScratch\concept-art-1113\f7_lineup\goblin.png` | 고블린 일꾼 |
| R4 | `C:\ArcaneScratch\concept-art-1113\f7_lineup\slime.png` | 슬라임 |
| R5 | `C:\ArcaneScratch\concept-art-1113\f7_lineup\warrior.png`, `thief.png` | 모험가 |
| R6 | `C:\ArcaneScratch\entrance-1116\v3\final\entrance_y_open.png` | 입구 바위 아치 |
게임 캡처·이전 목표 화면·남의 게임 그림은 넣지 않는다.

## 2. 구도 (화면 16:9를 3×3 칸으로 나눠 정함)
- **카메라:** 쿼터뷰 2:1 아이소메트릭(바닥 격자선 26.57°, 소실점 없음, 세로선 수직). 방 4개 + 다리 3개가 화면 안에 다 들어오는 거리. 캐릭터 키는 화면 높이의 약 1/12.
- **왼쪽 위 칸:** 입구 방. 뒷벽에 바위 아치 입구(R6), 아치 안 어둠에서 따뜻한 빛줄. 모험가 3명(R5)이 막 들어와 앞의 1명이 **미는 판에 밀려 가시 함정으로** 날아가는 순간, 몬스터 2(고블린·슬라임)가 막아섬.
- **가운데 칸:** 부엌 겸 창고 방(가장 큼). 왼쪽부터 오른쪽으로 **선반(작물이 칸칸이 가득) → 재료대 → 화톳불 위 냄비(김) → 배식대(접시 탑)**가 한 줄로 놓이고, 배식대 앞에 배고픈 몬스터 4마리가 줄을 섬(머리 위에 작은 요리 그림 말풍선). 바닥에 밭에서 이어지는 밟힌 길.
- **가운데 칸 앞쪽:** **집사 라카즈엘(R1)**이 등 지게에 **밭 버섯 크기의 버섯 25개쯤을 자기 키의 3배 높이로** 한 줄로 쌓고 재료대 쪽으로 걸어감. 탑은 위로 갈수록 살짝 휨. 꼭대기에서 버섯 4개가 포물선으로 재료대에 빨려 들어감.
- **오른쪽 아래 칸:** 밭 방. 이랑 줄무늬: 앞줄 **빨간 버섯**, 가운데 줄 **달빛무(흰 뿌리, 끝이 푸르게 빛나는 잎)**, 뒷줄 **그림자보리(짙은 보라 줄기, 회청 이삭)**. 고블린 1이 달빛무를 **쑥 뽑아** 흙이 튐. 밭 가장자리 바구니. 다른 고블린이 작은 바구니를 이고 다리를 건너 부엌으로 감.
- **오른쪽 위 칸:** 옥좌 방. **벨(R2)**이 옥좌에 앉아 다리를 흔듦. 옆에 공물 상(꼬치 접시).
- **화면 위 가운데:** 반투명한 큰 손(옅은 보라빛, 가장자리 밝게)이 밭에서 고블린 하나를 집어 입구 방 쪽으로 옮기는 중. 고블린은 버둥거림.
- **다리:** 방들은 좁은 돌다리로 이어져 한 덩어리 던전으로 읽힘. 방과 다리 밖은 **어둡고 평평한 암반**(허공·절벽·섬 아랫면 없음).

## 3. 빛·색
- 방 바닥은 따뜻하고 밝은 돌 타일, 벽은 따뜻한 벽돌, 벽마다 횃불.
- 방 밖 암반은 어둡고 차가운 남색·회색. 방이 또렷이 떠오르는 대비.
- 화톳불·횃불 둘레에 따뜻한 빛 웅덩이. 원형 고리·발광 링 없음.
- 글자·HUD·숫자 없음.

## 4. 프롬프트 (영어 원문 — 그대로 넣는다)
```
Cozy fantasy game screenshot, 2D hand-painted chibi illustration in the exact art style of the reference images. True 2:1 isometric (dimetric) projection: floor grid lines at 26.57 degrees, all vertical lines perfectly vertical, no perspective, no vanishing point. 16:9.

A small underground demon-castle dungeon seen from above at an isometric angle: four rooms built like islands, connected by narrow stone bridges into one dungeon. Everything outside the rooms and bridges is dark, flat, cool navy-gray bedrock — no sky, no void, no cliffs, no floating rock undersides. Each room has warm brick back walls with wall torches and bright warm stone floor tiles, only the two back walls are drawn.

Top-left room: the dungeon entrance — a gray rock arch with open wooden doors in the back wall (reference), warm light spilling out of the dark arch. Three human adventurers (warrior and thief from the reference) just came in; the front one is being launched by a wooden push-plate trap into a bed of floor spikes, while a goblin and a blue slime block the others.

Center room, the biggest: a kitchen-storeroom. From left to right in one clear line: a tall wooden shelf packed with mushrooms, white radishes and dark barley bundles; a prep table with ingredients; a campfire with a black cooking pot and rising steam; a serving table with stacked plates and bowls of stew. Four hungry monsters (goblins, a slime, a small imp) wait in a short queue in front of the serving table, each with a tiny thought bubble showing a dish icon. A worn footpath crosses the floor from the bridge to the shelf.

In front of the kitchen: the demon butler Rakazuel (reference) walks toward the prep table carrying a backpack frame on his back with a single tall wobbly stack of about 25 small red mushrooms, the stack three times his height, gently curving at the top; four mushrooms from the top arc through the air into the prep table.

Bottom-right room: a striped crop field. Front row red mushrooms, middle row moon radishes with white roots and leaves glowing faint blue at the tips, back row shadow barley with dark purple stalks and blue-gray ears. A goblin yanks a moon radish out of the soil with a burst of dirt. A basket at the edge. Another goblin carries a small basket across the bridge toward the kitchen.

Top-right room: the throne room. Bel, the tiny demon girl queen (reference: silver hair, oversized gold crown, small red horns, black gothic dress), sits on the throne swinging her legs, a small tribute table with skewers beside her.

Above the field, a large translucent pale-violet magic hand lifts a struggling goblin and carries it toward the entrance room.

Lighting: warm torchlight and campfire pools on the room floors, strong contrast against the dark bedrock. Lively, dense, readable at a glance like a polished mobile management game. No text, no UI, no numbers, no letters.
```

## 5. 원화 레인이 할 일
1. 위 참조 그림과 프롬프트를 **고치지 말고** 넣어 3장 생성한다.
2. 장마다 2:1 격자를 겹친 그림을 만든다(판정 보조). 각도를 고치려고 그림을 변형하지 않는다.
3. `C:\ArcaneScratch\target-screen-1117\` 에 `t1~t3.png`, `t1~t3_grid.png`.
4. 고르지 말고 그대로 넘긴다. PM이 결정 대조로 고른다.
