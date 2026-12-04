# 목표 화면 영상 프롬프트 — Seedance 2.5, 첫 프레임 = 목표 화면 v3 (2026-11-17)

- 계기: 사용자 「목표 화면 영상 만들어 볼게… 시댄스 2.5로… 어떻게 하면 잘 뽑을지 고민해서 프롬프트 완벽하게」. 사용자가 직접 생성한다.
- 근거: `research/VIDEO_HOWTO_2026-11-16.md` 1·3·4장, `research/GAME_VIDEO_CASES_2026-11-16.md` 2·3장(사례 G01·G22·G27·G32 등).
- 첫 프레임: `C:\ArcaneScratch\target-screen-1117\v3\t2_v3.png`(1672×941, 16:9, 글자·UI 없음).

## 1. 설정
| 항목 | 값 | 이유 |
|---|---|---|
| 모델 | Seedance 2.5 | 사용자 선택(11-16), 사례 다수 |
| 입력 | **첫 프레임 한 장만**(t2_v3.png). 끝 프레임 넣지 않음 | 같은 그림을 첫·끝에 넣으면 움직임이 약 1/10로 줄어 거의 정지(mer.vin 시험). 참조 이미지도 섞지 않음(역할 없는 참조는 조명·구도가 새어 듦) |
| 길이 | 12초(안 B는 8초) | 구간 3개 × 4초. 10초에 구간 4개 넘기면 지름길·건너뜀(G28) |
| 해상도 | 시안 480p 2번 → 고른 것만 720p | 크레딧 절약 |
| 비율 | 자동(입력 그림 따라 16:9) | Seedance 첫 프레임 작업은 입력 비율 고정 |
| 소리 | 끔 | 판정 방해. 우리 BGM·효과음이 따로 있음 |
| 다시 뽑기 | 안마다 최대 2번 | G19 「컷당 최대 2회」 |

## 2. 프롬프트 안 A (12초, 본안)
```
@image1 is the exact first frame. It is the single source of truth for the layout, the art style and every character design.

Gameplay screen recording of a cozy 2D isometric dungeon-management game. One continuous 12-second shot from a fixed 2:1 dimetric game camera that stays locked off from the first frame to the last: the camera does not pan, zoom, tilt, shake or cut. All eight rooms, the bridges, walls, furniture and the dark bedrock stay exactly where they are in @image1. Only the tiny characters, the items they carry and small effects move. Same hand-painted chibi game art, crisp outlines, warm torchlight; every character stays tiny with its exact proportions and outfit.

The base is already busy in the first frame and keeps working the whole time: farmer goblins in the big top-right farm pick mushrooms and radishes that pop up into their baskets; blue slimes hop along the bridges carrying baskets between rooms; the cook in the center-left kitchen stirs the bubbling pot as steam rises; monsters at the long table in the bottom dining room eat, and the short queue steps forward; the miner in the far-right mine swings his pickaxe at the glowing crystals; torch flames flicker.

0-4s: in the top entrance room, the charging adventurer and the spear goblin trade blows; a small spark flashes at each clash.
4-8s: the goblin knocks the adventurer back onto the floor spikes; he tumbles and lies dizzy, and a few coins and a small sack spill out and settle in a little pile right beside him.
8-12s: the demon butler with the tall wobbly mushroom stack walks from the farm bridge into the right storeroom and unloads the stack onto the shelf; on the bottom-left throne, the silver-haired queen bounces happily.

Clean game frame with unlettered surfaces: no text, no letters, no numbers, no UI, no health bars.
```
한국어 뜻:
- @image1이 첫 프레임이고 배치·화풍·캐릭터의 유일한 정답이다.
- 아늑한 2D 쿼터뷰 던전 경영 게임의 플레이 녹화. 12초 한 컷, 고정 2:1 게임 카메라(이동·확대·기울임·흔들림·컷 없음). 방 8개·다리·벽·가구·암반은 그대로, 작은 캐릭터·나르는 물건·작은 효과만 움직인다.
- 기지는 처음부터 바쁘다: 오른쪽 위 큰 밭의 고블린이 버섯·무를 따 바구니에 톡, 슬라임이 다리로 바구니를 나름, 가운데 왼쪽 조리실 요리사가 끓는 솥을 젓고 김이 오름, 아래 식당에서 먹고 줄이 한 칸씩 앞으로, 오른쪽 끝 광산에서 곡괭이질, 횃불이 흔들림.
- 0~4초: 위 입구 방에서 돌진한 모험가와 창 고블린이 맞붙고 부딪칠 때마다 불꽃.
- 4~8초: 고블린이 모험가를 가시 쪽으로 밀어내고, 모험가가 굴러 어지러워 누움. 동전 몇 개·작은 자루가 바로 옆에 쏟아져 작은 더미.
- 8~12초: 버섯 탑을 진 집사가 밭 다리에서 오른쪽 창고로 들어가 선반에 내려놓음. 왼쪽 아래 옥좌의 마왕님이 신나서 들썩.
- 글자·숫자·UI·체력 막대 없는 깨끗한 게임 화면.

## 3. 프롬프트 안 B (8초, 짧은 판 — 안 A가 카메라가 흔들리거나 녹아내릴 때)
```
@image1 is the exact first frame and the only reference. Gameplay screen recording of a cozy 2D isometric management game: one 8-second shot, fixed game camera locked off, every room, wall and prop stays exactly as in @image1; only the tiny characters and carried items move, keeping their exact designs. Throughout, goblins harvest in the farm, slimes carry baskets over the bridges, the cook stirs the steaming pot and torches flicker. 0-4s: in the top entrance room the adventurer and the spear goblin clash with small sparks. 4-8s: the adventurer is knocked onto the spikes and falls; coins spill into a small pile right beside him. No text, no UI.
```

## 4. 판정 (원래 속도로 보고)
1. 카메라가 처음부터 끝까지 안 움직였나(가장 중요).
2. 방·다리·가구가 녹거나 자리가 바뀌지 않았나.
3. 입구 싸움이 0.5초 안에 「싸운다」로 읽히나, 쓰러진 자리 옆에 동전이 쌓이나.
4. 기지 여기저기가 동시에 일하는 「살아 있는 느낌」이 있나.
- 캐릭터 모양이 조금 변하는 건 감점이 아니라 기록만(모양의 정본은 원화, Y-58).

## 5. 실패하면 하나씩만 바꿈
- 카메라가 움직임 → 안 B(짧게).
- 방·캐릭터가 녹음 → 길이를 8초로, 「The base is already busy…」 문단을 한 문장으로 줄임.
- 너무 정지해 보임 → 「opening mid-action, everyone is already moving in the first frame」를 첫 문단 끝에 추가.
- 화면에 글자가 생김 → 마지막 줄을 맨 앞으로 옮김.

## 6. 영상 뒤에
- 체력 막대·피해 숫자·적 경로·「×3」 같은 UI는 영상에 넣지 않고, 필요하면 `t2_v3_ui_b.png`처럼 나중에 얹는다(글자는 영상 모델에서 깨짐, K-53).
- 영상은 「AI 참고 영상, 규칙 아님」. 저장은 `C:\ArcaneScratch\target-video-1117\`.
