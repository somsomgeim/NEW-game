# 진짜 그림 제작 목록표 (2026-11-16 새벽 작성, 11-15 밤 제작용)

- 목적: 「마왕성 키우기」(가제) 시제품에 끼울 진짜 그림을 그림 레인(Codex)이 묶음별로 그리고, 다음 날 조립하는 데 쓰는 표. 근거 결정은 K-31(밤 그림 제작 PM 총괄).
- 읽은 곳(읽기 전용): 시제품 코드 `C:\Users\JAEWAN\.t3\worktrees\new-game-lab\t3-f2dd6839-b0d73871dbda15bb\`(브랜치 `prototype/day3-v1`, 최신 커밋 `737051f`) · 기획 저장소 `docs/DECISIONS.md` 0장·2장, `docs/ART_SPEC.md` 0.4절, `docs/CHARACTERS.md` · 디자인 근거 `C:\ArcaneScratch\concept-art-1113\`(f8_cast·r18·f7_lineup·f16_parts_plus·f20_iso_room_kit·f14·f11·r22·s3), `C:\NewGameAssets\01_concept\sheets\`.
- 줄임말: `CA\` = `C:\ArcaneScratch\concept-art-1113\`, `NGA\` = `C:\NewGameAssets\`. 「우선 1」= 코드 chapter 0~2(1~3장)에 나오거나 화면에 늘 보이는 것, 「2」= 4장 이후, 「3」= 설계만 있고 코드에 없음.
- **짐작한 값은 [추측]**. 크기 숫자 가운데 코드·계약 파일에서 직접 읽은 것은 그대로 적었고, 새로 정하는 캔버스 크기는 「제안」이다.
- 이 파일은 커밋하지 않는다. 그림은 아직 한 장도 그리지 않았다(목록표만).

---

## 0. 제작 결과: 묶음별 정본 경로 (2026-11-16 등록, 후보)

- 정본 위치: `NGA\02_sprites\art1116\<묶음>\` (원본 `C:\ArcaneScratch\art-1116\<묶음>\`는 그대로 둠). 묶음마다 `slots.json`(파일·앵커·크기)·`REPORT_KO.md`·`generation_sources.json` 동봉. 옛 버전·QA판·작업 스크립트·1024 원화(`masters/`·`source/`)는 복사하지 않았다.
- 상태는 전부 **candidate**(`assets/manifest.json` id `art1116.<묶음>`). 사용자 확정 전.
- E3 메인 포즈(`E3_main_poses`)는 11-16 추가 등록(후보). 벨·라카즈엘의 대기·걷기 등 기존 그림 교체는 없고 조각·팔·업기 포즈만 있다.
- 「목록표 장수」 = 아래 2장의 필수 PNG 수. 「만든 장수」 = 등록한 `slots.json` 파일 수(목록표 밖 추가분 포함).

| 묶음 | 정본 경로 | 목록표 장수 | 만든 장수 | 비고 |
|---|---|--:|--:|---|
| A 지형 | `NGA\02_sprites\art1116\A_terrain\` | 72 | 112 | 바닥 19종 ×4변형(v3, 76장)·다리 v2·벽·문·사다리·안쪽 모서리 v2. 목록표 필수 72 + 바닥 변형 확장 + 후순위 |
| B 함정·장치·몰이 도구 | `NGA\02_sprites\art1116\B_traps\` | 76 | 107 | `_v2`. 필수 76 + 후순위(spent·broken) 일부 등 31 |
| C 설비·장식 | `NGA\02_sprites\art1116\C_props\` | 72 | 72 | 72/72 |
| D 장비 아이콘 | `NGA\02_sprites\art1116\D_icons\` | 55 | 55 | `items/` 55개 |
| E1 몬스터 | `NGA\02_sprites\art1116\E1_monsters\` | E 전체 67에 합산 | 78 | 본체 idle/down 38 + 분리 무기 13 + turned 오버레이 2 + mimic 3 + 손 파생 22. mushroom은 필드 그림 대상 아님 |
| E2 모험가·이름 있는 적·보스·사천왕·NPC | `NGA\02_sprites\art1116\E2_adventurers\` | E 전체 67에 합산 | 140 | 논리 슬롯 126 + 추가 14(복수 무기 8·장비 본체 시험 4·오토/일마 대안 2). 머리 조각 포함. 1024 masters는 정본 폴더에 복사하지 않음(원본에만) |
| F 이펙트·머리 위 표시 | `NGA\02_sprites\art1116\F_effects\` | 46 | 46 | 46/46 (스트립 32×4프레임 + 칸 표시·화살표·머리 위 표시) |
| G UI | `NGA\02_sprites\art1116\G_ui\` | 13 | 13 | 13/13 + 로고 레이어(decor·text·SVG)·24/32 파생 |
| E3 주인공 포즈 | `NGA\02_sprites\art1116\E3_main_poses\` | 목록표 7.1 8항목 | 8 | 채집 팔 1 + 곡괭이 조각 1 + 업는 전사 상체 1 + 업힌 벨 1 + 누운 그림 정리판 4(E1/E2 재사용). 1024 masters는 복사하지 않음 |

- E 캐릭터는 목록표에서 E 전체 67장(다른 레인 분 포함)으로 세었고, 실제 제작은 캐릭터 등록부 기준으로 E1 78 + E2 140 = 218장이다(등록부 44명·몬스터 19종으로 범위가 넓어짐).

---

## 1. 끼우는 규칙 (맨 앞)

### 1.1 지금 코드가 그림을 읽는 방식(사실)

| 대상 | 폴더·방식 | 근거 |
|---|---|---|
| 캐릭터 6종(`rak bel goblin thief warrior cleric`) | `assets/game/chars/<id>.json`(리그 정의) + 조각 PNG. `main.js`가 이름 목록으로 json을 읽고 `rigUrls()`로 조각 PNG를 모아 `PIXI.Assets.load` | `src/main.js:44-52`, `src/rig.js:21-30` |
| 슬라임 | `assets/game/chars/slime.png` 한 장 + 코드 트윈. **파일 이름이 코드에 박혀 있음** | `src/main.js:48`, `src/view.js:145-149` |
| 방 바닥·옥좌·입구 아랫면 | `assets/game/rooms/` : `floor_tile_variant0~3_v2.png`, `corridor_end_x_under_v2.png`, `prop_{throne,crates,sacks}_normal.png`. 목록은 `stageUrls()` | `src/stage.js:23-32`, `:178-198`, `:239` |
| 그림자·손 | `assets/game/misc/shadow.png`, `hand.png`(444×222) | `src/main.js:48`, `src/view.js:110` |
| **벽·함정·장치·설비·장식·보물상자·광맥·버섯·수레·문틀·문·이정표·사다리·아랫길 바닥·이펙트·머리 위 아이콘 = 전부 PIXI Graphics 임시 도형** | `draw.js`·`draw2.js`·`draw_k1.js`·`draw_facility.js`·`stage.js`·`lower_view.js`·`fx.js` | 각 파일 머리 주석 「진짜 그림이 오면 같은 자리에서(함수 단위로) 바꿔 끼운다」 |
| UI 아이콘 | 인라인 SVG 191개(`src/ui/icons.js`, 24×24 `currentColor`) | `docs/impl3/UI_KIT.md` |
| 소리 | WebAudio 합성. 교체 자리 규칙은 `docs/impl3/M.md` 6장(이 표 범위 아님) | |

- 캐릭터 파일 규칙(이미 있음): 텍스처는 **표시 크기의 2배**로 미리 줄인 PNG, 스프라이트 `scale 0.5`로 그림(`rig.js`). 리그 json 항목 = `name, dispH(90), sDisp, layer[], parts{tex, anchor(0~1), pivot, box, z?}, whole, legs, grip`. 좌표는 **발(뿌리) 기준 화면 px**이고 `flip` 안에서 바라보는 쪽이 +x(`rig.js` 머리 주석). 캐릭터 리그는 `scripts/sync-assets.py`가 `C:/ArcaneScratch/motion-test-1115/site/assets/v8/` 파생본에서 복사해 만든다(`assets/game/SOURCES.md`).
- 격자↔화면: `iso(x,y,z) = [64(x−y), 32(x+y) − z]`(`stage.js:15`). 칸 = 128×64 마름모. 벽 높이 `WALL_H 92`, `WALL_LOW 26`. 아랫길 바닥 높이 `LOW_Z −68`(`lower_core.js:15`).
- 그림 교체 자리 **규칙은 아직 없다**(M.md의 소리 교체 자리 같은 문서가 그림에는 없음). 그래서 아래 1.2를 「제안」으로 둔다.

### 1.2 끼우기 규칙 (제안 — 코드에서 가장 쉽게 바꿔 끼우는 방식)

1. **형식:** PNG, 투명 배경(RGBA), 외곽 여백 없이 가장자리 1~2px만 둔다. 파일 이름은 **코드 id 그대로**(`TRAPS` 키·`ROOMS` 키·`MONSTERS` 키·`ADV` 키·`ITEMS` 키·`FEAT_NAMES`/`DECOR` 키), 소문자 영문·`_`만.
2. **이름 규칙:** `<폴더>/<id>_<상태>[_<방향>].png`
   - 폴더(신규): `assets/game/terrain/` `traps/` `props/` `items/` `fx/` `ui/`. 캐릭터는 기존 `chars/`, 방 키트는 기존 `rooms/`.
   - 변형이 있으면 `_0 _1 _2`(상태 앞). 예: `traps/arrow_idle_SE.png`, `props/vein_cracked.png`, `terrain/wall_ne_1.png`.
3. **납품 해상도:** 새 그림은 모두 **화면 크기의 2배**(캐릭터 규칙과 같음). 아래 표의 w×h는 「화면에서 보이는 크기(1배)」이고, 납품 PNG는 가로·세로를 2배로 만든다. 코드는 `scale 0.5`. (기존 `floor_tile_variant*_v2.png`·방 셸은 1배로 이미 있다 — 그대로 둔다.)
4. **슬롯 표 `assets/game/art_slots.json`(신규, 그림 레인이 만든다):** 한 줄 = 한 그림 `{ "id": "arrow_idle_SE", "file": "traps/arrow_idle_SE.png", "anchor": [128, 192], "foot": [1, 1] }`. `anchor`는 납품 PNG 안의 「바닥 기준점」 px, `foot`는 차지하는 칸(w, h). 앵커가 파일마다 다르므로 코드는 json의 값을 그대로 쓴다.
5. **코드 쪽(조립 때 Fable이 한다):** `src/art.js`(신규) 한 파일 — `art(id, state, dir)`이 슬롯 표에서 `Texture`를 찾아 `Sprite`(앵커·scale 0.5·좌우 반전)를 돌려주고, **없으면 `null`**. 기존 `draw*.js`는 함수 맨 앞에서 `const s = art(...)`; `if (s) { …Sprite로 교체; return; }` 하고 아니면 기존 Graphics를 그린다. → **그림이 오는 만큼만 바뀌고, 안 온 것은 임시 도형이 그대로** 남는다. 로드는 `stageUrls()` 같은 URL 목록에 슬롯 표의 파일을 합치는 한 줄. [추측: 이 방식으로 한 파일씩 끼워도 기존 코드가 안 깨진다 — Fable 확인]
6. **캐릭터는 슬롯 표 대신 기존 리그 json 방식**(`chars/<id>.json` + 조각 PNG)을 그대로 쓴다. 새 몬스터·직업·이름 있는 적은 json 한 개 + 부품 PNG를 만들어 `main.js:45`의 이름 목록·`view.js`의 `HEAD`(머리 높이)·`GAIT`(걸음) 표에 한 줄씩 더하면 된다. 한 장짜리(슬라임식)는 `view.js:145`처럼 한 장 + 트윈.

### 1.3 크기·앵커·발 기준점

| 항목 | 규칙 | 근거 |
|---|---|---|
| 칸 | **128×64** 마름모(넓이 = 64×64 칸), 가장자리 선 각도 26.565° | `ART_SPEC.md` 0.4절, F-14 |
| 캐릭터 키 | 화면 약 **90px**(2.2등신), 머리 폭 원본 유지. 납품 정본은 1024×1024 캔버스에 전신 높이 약 820, **발바닥 y≈922**(f8 방식) → 게임 크기 파생 때 90px(2배 = 180px)로 줄임 | S-06·S-07, `CA\f8_cast\REPORT_KO.md` |
| 큰 몬스터 | **2배(180px)** 추천. 코드 `scale`로 이미 1.2~2.0 사용 | S-08, `CA\f14_big_monster\REPORT_KO.md` |
| 캐릭터 발 기준 | 리그 `pivot`/`soleY` = 발(뿌리). 스프라이트 앵커는 발바닥 가운데(예 `goblin_whole` anchor [0.496, 0.996]). 화면 위치 = `iso(x, y, z)` 그대로(M-05 「그려지는 위치 = 진짜 위치」) | `assets/game/chars/goblin.json`, `view.js:482` |
| **1칸짜리 함정·설비·소품(제안)** | **캔버스 128×128(화면 기준), 앵커 (64, 96) = 칸 바닥 마름모 중심.** 마름모가 y 64~128에 들어가고 위로 96px까지 쓴다. 설비 높이 **≤60px**(S-16: 90px 캐릭터를 가리지 않게), 장치 ≤50px | 새 규칙. 기존 `makeProp`(`stage.js:401`)은 「앞 꼭짓점 발 앵커」를 차지 칸 가운데로 옮겨 쓰므로, 여러 칸 그림은 `props_meta.json`의 `foot_anchor_px` 방식을 유지 |
| 여러 칸 그림 | 앞 꼭짓점 (x+w, y+h)를 발로 본다. `CA\f20_iso_room_kit\props_meta.json`의 `footprint_tiles`·`foot_anchor_px`·`front_anchor_tile` 규약 그대로 | `ART_SPEC.md` 0.4절 겹침 3항 |
| 벽 한 변 | 변 길이 64(화면 x) × 낙차 32 + 높이 92 + 윗면 두께 → 약 **76×136**, 앵커 = 칸 꼭짓점 `iso(x,y)`의 벽 밑줄 끝점 [추측: 정확한 캔버스는 `geometry_kit_v2.json`과 대조] | `stage.js:334` drawWall |
| 바닥 타일 | 128×64, 안쪽 투명 픽셀 0, 이음새 없음(F-10), 변형 2~4개로 반복 방지 | 기존 `floor_tile_variant*_v2.png` |
| 이펙트 | 프레임 128×128(화면 기준) × 4~6 가로 시트. **원·둥근 고리·그러데이션 발광 금지**(M-07) | DECISIONS M-07 |
| 장비 아이콘 | 128×128 투명(표시 48~64px). 등급 테두리·색은 코드 | `UI_KIT.md` 등급 토큰 |

### 1.4 방향·상태 이름

- **방향 이름 = 코드 `DIRS`의 id**: `SE`(오른쪽 아래, +x) · `SW`(왼쪽 아래, +y) · `NW`(왼쪽 위) · `NE`(오른쪽 위) (`data.js:12`). 함정 `dir`은 0~3 = SE·SW·NW·NE.
- **그리는 방향은 `SE`와 `NE` 두 장만.** `SW`는 `SE`의 좌우 반전, `NW`는 `NE`의 좌우 반전(코드). 단, 빛 방향이 반전돼도 어색하지 않게(정면 위쪽 조명, 그림자 없이) 그린다.
- **캐릭터는 방향 1개**: 앞 3/4(화면 오른쪽 아래를 봄) + 좌우 반전. 위쪽 이동(NE·NW)도 앞 3/4 임시(S-15, 뒤 3/4는 **만들지 않는다**).
- **함정·장치 상태 이름:**
  - `idle` 장전(쏠 수 있음) · `fire` 작동 순간 정점 1컷 · `spent` 남은 횟수 0(닳음, GD 17) · `broken` 부서짐(장치만, 공병·마법사가 부술 때) · `open`(구덩이 열림).
  - 재장전 중(`cd>0`)·미리보기(`ghost`)·들춰짐(`revealed`)·불붙음(`burning`)·남은 횟수 눈금은 **그림이 아니라 코드**(색 어둡게·반투명·아이콘·눈금).
  - 표에서 「필수 장수」는 `idle`(+`fire`)만이고, `spent`·`broken`은 **후순위 (+n)** 로 따로 센다.
- **설비 상태:** `normal` · `broken`(약탈로 부서진 방, Y-11). 같은 캔버스·앵커·점유 칸.
- **캐릭터 상태(`st`)** `idle walk atk stag knock hop down work sleep …`는 조각 코드 트윈이라 상태별 그림은 필요 없다. 그림으로 필요한 것은 **정지 부품**과 **통그림 자세**(`down` 누움, `sit` 앉기, `carry` 운반)뿐이다(`view.js` poseMob/poseRak 참고).

### 1.5 캐릭터를 만드는 순서(K-04·M-08 기준)

1. 설정(역할·무기·실루엣 표식·대표색 2~3개) — **없으면 먼저 정한다**(아래 E 「설정부터」).
2. 정본 1024×1024 1장: 화풍 입력 `CA\f4_rak27\rak27_a.png` + 설계 시트를 넣고 **빈손**으로 1회 생성(f8_cast 방식). 새 자세는 정본 한 장에서만 만든다(M-03).
3. 무기는 따로 한 장(분리형, 손 두 층에 끼움 — X-10 보류 방식).
4. 부품 분리·게임 크기 파생·리그 json: `C:\ArcaneScratch\motion-test-1115\prep\prep_v8.py` 계열 스크립트(레인). 잡몹은 한 장(슬라임식), 사람형 몬스터·직업은 `Mob` 부품 6장(`whole, body, shin×2, foot×2`)이 기존 방식이다.
5. 검수: 어두운 바닥 위 180·120·90px에서 직접(K-06).

### 1.6 조립 때 확인할 것(이 목록표를 쓰는 Fable·PM)

- 코드 `scale`·`tint`는 그림 한 장을 재활용하면서 구별하려고 둔 임시값이다. 전용 그림이 오면 `sprite: '<id>'`로 바꾸고 `scale`을 1로, `tint`를 지우고 표의 「화면 높이」로 맞춘다. `scale`이 충돌·피격 판정에도 쓰이는지는 **확인 못 했다**.
- 정예 접두 14종·정예 크기(×1.15)·세뇌된 모험가(`turned`)는 직업 그림 + 코드 표식이라 **새 그림 0장**이다.
- 옥좌 앵커 `[73,182]`, 방 문 `door_*_v2.png` 앵커 `origin_px`는 f20 `geometry_kit_v2.json`이 정본이다.
- 설비가 1칸 점유가 아니라 f20 계약(2×1·2×2·3×2)이라면 C 표의 크기를 키워야 한다. 지금 코드의 `FEAT`는 칸 1개씩이다(`stage.js:229-236`).
- 방 크기별 통그림 셸(`shell_S/M/L_*`)은 **쓰지 않는다**(Y-34, 방 모양을 플레이어가 바꿈). 칸 조각 조립(A 묶음)이 정본이다.

---

## 2. 총괄 — 묶음별 장수와 하룻밤 순서

장수 = **필수 그림 PNG 수**(방향×상태 포함). 「후순위 (+n)」 = 닳음·부서짐·누운 그림처럼 뒤로 미뤄도 되는 상태. 캐릭터의 **파생 부품 PNG**(Mob 부품 6장 등)는 정본에서 스크립트로 만들어 장수에 넣지 않았다(각 행에 「파생부품 n」 표시).

| 묶음 | 우선순위 1 | 우선순위 2 | 우선순위 3 | 합계(필수) | 후순위 상태(+) |
|---|--:|--:|--:|--:|--:|
| A 지형 | 52 | 20 | 0 | 72 | 2 |
| B 함정·장치·몰이 도구 | 42 | 32 | 2 | 76 | 31 |
| C 설비·장식 | 49 | 23 | 0 | 72 | 0 |
| D 장비 아이콘 | 22 | 16 | 17 | 55 | 0 |
| E 캐릭터 | 29 | 23 | 15 | 67 | 34 |
| F 이펙트·머리 위 표시 | 34 | 12 | 0 | 46 | 0 |
| G UI | 0 | 12 | 1 | 13 | 0 |
| **합계** | **228** | **138** | **35** | **401** | **67** |

E 캐릭터 갈래별(K-04 — 설정 없이 원화를 반복하지 않는다):

| 갈래 | 우선 1 | 우선 2 | 우선 3 | 합계 | 후순위(+) |
|---|--:|--:|--:|--:|--:|
| 정본 있음 — 추가 포즈 | 8 | 0 | 0 | 8 | 0 |
| 시트·정본 있음 | 12 | 10 | 3 | 25 | 14 |
| 계열 변형(설정 한 줄) | 2 | 4 | 0 | 6 | 3 |
| 설정부터 | 7 | 9 | 12 | 28 | 17 |

### 2.1 하룻밤 순서 제안(우선순위 1 기준, 위에서부터 자른다)

화면에 가장 많이 나오고 다른 묶음의 인상을 결정하는 순서다. 하룻밤에 몇 장이 되는지는 레인 속도에 달려 있어 **모른다**(첫 묶음이 끝나는 시간으로 컷 라인을 정한다).

| 순서 | 묶음 | 내용 | 장수 | 누적 |
|:-:|:-:|---|--:|--:|
| 1 | A | 지형 우선 1(벽·다리·입구·문·바닥) | 52 | 52 |
| 2 | B | 함정·장치 우선 1 + 몰이 도구·손 | 42 | 94 |
| 3 | C | 설비·채집 대상·보물상자·수레 우선 1 | 49 | 143 |
| 4 | E | 캐릭터 우선 1(추가 포즈·시트 있는 몬스터·신참 3인·그레타·니나) | 29 | 172 |
| 5 | F | 이펙트·머리 위 표시 우선 1 | 34 | 206 |
| 6 | D | 장비 아이콘 우선 1 | 22 | 228 |

- 순서 이유: ① 벽·다리·입구·바닥이 바뀌면 화면 전체 인상이 바뀐다(모든 방·통로에 쓰임). ② 밤 배치의 주인공인 함정은 앵커·크기 규칙을 가장 엄격히 시험한다 — **함정 2~3종을 먼저 조립 검증한 뒤 나머지를 그린다.** ③ 설비·광맥·버섯·상자는 밤 채집·약탈 화면. ④ 캐릭터는 설정이 필요한 것이 많아 병행하되 「시트 있음」부터. ⑤ 이펙트·아이콘은 뒤.
- **먼저 한 묶음 시험 권장:** A에서 벽 6장 + 바닥 2장, B에서 `spike`·`arrow`·`pusher`를 그린 뒤 코드에 한 줄로 끼워 보고(1.2의 `art()`) 앵커·크기가 맞는지 확인한 다음 나머지를 진행한다.
- 우선순위 3(설계만)과 후순위 상태는 오늘 밤 범위 밖으로 두는 것을 권한다.

---

## 3. A 지형 — 벽·문틀·문·사다리·아랫길 바닥·방 바닥·다리

기존 자산: 바닥 타일 4(`floor_tile_variant0~3_v2.png`, 모든 방 공용 + 틴트), 칸 앞 아랫면 `corridor_end_x_under_v2.png`(129×132), 방 문 `door_SE/SW_v2.png`(84×136, 지금 코드는 안 씀). 셸 통그림은 안 쓴다. 벽·문틀은 전부 Graphics. 설계 근거: `CA\f19_view_compare\plate_B.png`(재질 품질 기준) + `CA\f20_iso_room_kit\`(셸·벽·바닥 재질 후보 — 레인 판정 NO, v2 재작업본).

| 코드 id | 한국어 이름 | 역할 | 칸·크기(w×h)·화면 높이 | 방향·상태 | 지금 코드의 임시 그림 | 디자인 근거 | 우선 | 끼울 파일 | 장수 |
|---|---|---|---|---|---|---|:-:|---|--:|
| `wall_ne_0~2` | 북동 벽 조각(3변형) | 방 북동 변 한 칸. 줄눈·돌 질감이 이어 붙여도 반복돼 보이지 않게 3변형 | 76×136 (벽 한 변 64 + 윗면 두께). 화면 높이 92(WALL_H) | 방향: 북동면 1(칸 변 iso(x,y)→iso(x+1,y)) · 상태 없음 | Graphics 평행사변형 + 줄눈 선(stage.js drawWall) | f20 `shell_M_backwalls_v2.png`의 벽 질감(분해 필요) + f19 `plate_B.png` 벽 캡 품질 기준 | 1 | `terrain/wall_ne_{0,1,2}.png` | 3 |
| `wall_nw_0~2` | 북서 벽 조각(3변형) | 방 북서 변 한 칸 | 76×136 (벽 한 변 64 + 윗면 두께). 화면 높이 92(WALL_H) | 방향: 북서면 1(좌우 반전 아님 — 빛 방향 다름) · 상태 없음 | 위와 같음(어두운 면) | 위와 같음 | 1 | `terrain/wall_nw_{0,1,2}.png` | 3 |
| `wall_ne_low · wall_nw_low` | 낮은 벽(가려진 자리) | 앞 방에 가려지는 자리의 낮은 벽(WALL_LOW 26px) | 76×70. 화면 높이 26 | 북동·북서 각 1 | 낮은 평행사변형(stage.js) | 벽 조각과 같은 재질 | 1 | `terrain/wall_{ne,nw}_low.png` | 2 |
| `wall_corner_n · wall_end_ne · wall_end_nw` | 벽 모서리·끝막음 | 뒤 모서리 기둥 캡, 벽이 끊기는 끝 처리. 자유 모양 방(Y-34)이라 끝이 자주 생김 | 모서리 40×140 / 끝막음 24×136 [추측] | 3종 × 상태 없음 | 없음(벽 조각이 끝까지 그냥 끊김) | 벽 조각과 같은 재질 | 1 | `terrain/wall_corner_n.png ...` | 3 |
| `wall_corner_in` | 안쪽 모서리 | ㄱ자 방의 안쪽 꺾임 | 40×140 [추측] | 1 | 없음 | 벽 조각과 같은 재질 | 2 | `terrain/wall_corner_in.png` | 1 |
| `wall_torch` | 벽 횃불 받침 | 북동 벽 가운데 횃불 대(불꽃은 F의 fx_flame 루프). 「횃불 끄기」(1장)용 꺼진 그림 포함 | 40×80. 앵커 = 벽 밑줄 위 62% 높이 | 켜짐 · 꺼짐 = 2 | 막대+삼각 불꽃 Graphics(stage.js addTorch) | 없음 — 벽 조각과 함께 설정 | 1 | `terrain/wall_torch_{on,off}.png` | 2 |
| `bridge_x_0~1 · bridge_y_0~1` | 다리 칸(방 밖 연결 칸) | 터 사이 틈 2칸. 방이 없는 바닥 칸. 이음새 안 보이게 x축·y축 각 2변형 | 128×64 + 가장자리 돌 테두리 → 128×80. 칸 윗면 마름모 | 축 x·y × 변형 2 = 4 | 바닥 타일 variant를 0xd8c8c0으로 틴트(stage.js:191) | f20 `corridor_repeat_{x,y}_floor_v2.png` + `corridor_*_under_v2.png`(좌표·재질 후보) | 1 | `terrain/bridge_{x,y}_{0,1}.png` | 4 |
| `bridge_secret` | 비밀 다리 덮개 | 우리 편만 지나는 비밀 다리(연구 `secret`, 3장) | 128×64 | 1(바닥 위 룬 문양 겹침) | 보라 틴트 0x9a86c8(stage.js:190) | 없음 — 설정부터(룬 문양 한 줄) | 1 | `terrain/bridge_secret.png` | 1 |
| `gate_y` | 던전 입구 문틀(정문·북문) | 정문(Y-21 입구) 문턱이 보이는 문틀. 북문은 같은 그림에 색 표식만 바꿈 | 160×150 [추측]. 앵커 = 문턱 바닥 중앙. 화면 높이 약 116 | 축 y 1 · 상태 없음(열림/닫힘은 코드) | 기둥 2 + 들보 Graphics(draw.js drawGate) | f20 `door_SE/SW_v2.png`(방 문 규격 후보)와 별개 — 없음 → 설정부터(문턱·들보 형식) | 1 | `terrain/gate_y.png` | 1 |
| `gate_x` | 던전 입구 문틀(동문) | 동문(4장). 축 x 문틀 | 160×150 [추측] | 축 x 1 | drawGateFrame(draw2.js) + 입구 색 | gate_y와 같은 설정 | 2 | `terrain/gate_x.png` | 1 |
| `door_x · door_y` | 다리 문(몰이 도구 `door`) | 다리에 다는 문. 닫힘·열림. 잠금은 닫힘 + 자물쇠 아이콘(코드). 신중·탐욕 파티는 돌아감, 돌격은 부숨 | 128×110 [추측]. 앵커 = 다리 칸 중심 | 축 x·y × (닫힘·열림) = 4. 부서짐 2는 후순위 | Graphics 문 + 잠금 아이콘(draw2.js drawDoor) | 없음 — 설정부터 | 1 | `terrain/door_{x,y}_{closed,open,broken}.png` | 4 (+2) |
| `ladder_a · ladder_b` | 사다리(아랫길) | 구덩이에서 떨어진 적이 올라오는 곳. 섬 앞면 두 방향(−x면 = 오른쪽 아래 면, −y면 = 왼쪽 아래 면) | 64×110. 화면 높이 88(LOW_Z −68 → 20). 앵커 = 윗머리 걸이 | 방향 2(반전 아님) · 상태 없음(첫 사다리 표식은 코드) | 막대 2 + 가로대 + 쇠고리 Graphics(lower_view.js drawLadder) | 없음 — 설정부터(재질 목재+쇠) | 1 | `terrain/ladder_{a,b}.png` | 2 |
| `low_floor_0~2` | 아랫길 바닥 | 섬 밑 한 층 아래의 어두운 돌 바닥(틈·둘레). 3변형 | 128×64. 어둡게(LOW_Z −68, 섬 바닥보다 어둡고 채도 낮게) | 변형 3 | Graphics 마름모 + 금·자갈(stage.js drawLowFloor) | f20 `floor_tile_variant*_v2.png` 재질을 어둡게 변형(후보) | 1 | `terrain/low_floor_{0,1,2}.png` | 3 |
| `low_edge_se · low_edge_sw` | 아랫길 바깥 둘레 두께 | 앞쪽 허공 쪽 두께(30px) | 128×94. 앵커 = 칸 앞 꼭짓점 | 방향 2 | Graphics 어두운 평행사변형 | 위와 같음 | 1 | `terrain/low_edge_{se,sw}.png` | 2 |
| `low_shade_ne · low_shade_nw` | 섬 아랫단 그늘 | 뒤쪽 섬 벽 밑 그림자(반투명 검정) | 128×64 | 방향 2 | 반투명 검정 평행사변형 | 없음 — 코드로 유지 가능 | 2 | `terrain/low_shade_{ne,nw}.png` | 2 |
| `floor_guard_0~1` | 방 바닥 — 경비실 | 경비실 바닥 재질(붉은 흙벽돌 + 칼자국). 같은 칸 반복 방지 2변형. 방 구분이 바닥색만으로 되던 것을 질감으로 | 128×64 (이음새 없음 F-10) | 변형 2 | `floor_tile_variant0~3_v2.png`를 방 종류별 틴트(ROOMS.tint)로 칠함 | f20 `floor_tile_variant*_v2.png`(재질 기준) + 위 질감 힌트. 방 종류 설정은 `data.js ROOMS` | 1 | `terrain/floor_guard_{0,1}.png` | 2 |
| `floor_vault_0~1` | 방 바닥 — 보물 창고 | 보물 창고 바닥 재질(금테 두른 석판). 같은 칸 반복 방지 2변형. 방 구분이 바닥색만으로 되던 것을 질감으로 | 128×64 (이음새 없음 F-10) | 변형 2 | `floor_tile_variant0~3_v2.png`를 방 종류별 틴트(ROOMS.tint)로 칠함 | f20 `floor_tile_variant*_v2.png`(재질 기준) + 위 질감 힌트. 방 종류 설정은 `data.js ROOMS` | 1 | `terrain/floor_vault_{0,1}.png` | 2 |
| `floor_workshop_0~1` | 방 바닥 — 함정 공방 | 함정 공방 바닥 재질(철판·리벳). 같은 칸 반복 방지 2변형. 방 구분이 바닥색만으로 되던 것을 질감으로 | 128×64 (이음새 없음 F-10) | 변형 2 | `floor_tile_variant0~3_v2.png`를 방 종류별 틴트(ROOMS.tint)로 칠함 | f20 `floor_tile_variant*_v2.png`(재질 기준) + 위 질감 힌트. 방 종류 설정은 `data.js ROOMS` | 1 | `terrain/floor_workshop_{0,1}.png` | 2 |
| `floor_kill_0~1` | 방 바닥 — 처치실 | 처치실 바닥 재질(붉은 얼룩 석판). 같은 칸 반복 방지 2변형. 방 구분이 바닥색만으로 되던 것을 질감으로 | 128×64 (이음새 없음 F-10) | 변형 2 | `floor_tile_variant0~3_v2.png`를 방 종류별 틴트(ROOMS.tint)로 칠함 | f20 `floor_tile_variant*_v2.png`(재질 기준) + 위 질감 힌트. 방 종류 설정은 `data.js ROOMS` | 2 | `terrain/floor_kill_{0,1}.png` | 2 |
| `floor_brain_0~1` | 방 바닥 — 세뇌실 | 세뇌실 바닥 재질(보라 룬 새김). 같은 칸 반복 방지 2변형. 방 구분이 바닥색만으로 되던 것을 질감으로 | 128×64 (이음새 없음 F-10) | 변형 2 | `floor_tile_variant0~3_v2.png`를 방 종류별 틴트(ROOMS.tint)로 칠함 | f20 `floor_tile_variant*_v2.png`(재질 기준) + 위 질감 힌트. 방 종류 설정은 `data.js ROOMS` | 2 | `terrain/floor_brain_{0,1}.png` | 2 |
| `floor_farm_0~1` | 방 바닥 — 버섯밭 | 버섯밭 바닥 재질(검은 흙 + 이끼). 같은 칸 반복 방지 2변형. 방 구분이 바닥색만으로 되던 것을 질감으로 | 128×64 (이음새 없음 F-10) | 변형 2 | `floor_tile_variant0~3_v2.png`를 방 종류별 틴트(ROOMS.tint)로 칠함 | f20 `floor_tile_variant*_v2.png`(재질 기준) + 위 질감 힌트. 방 종류 설정은 `data.js ROOMS` | 1 | `terrain/floor_farm_{0,1}.png` | 2 |
| `floor_rest_0~1` | 방 바닥 — 휴게실 | 휴게실 바닥 재질(나무판 + 깔개 느낌). 같은 칸 반복 방지 2변형. 방 구분이 바닥색만으로 되던 것을 질감으로 | 128×64 (이음새 없음 F-10) | 변형 2 | `floor_tile_variant0~3_v2.png`를 방 종류별 틴트(ROOMS.tint)로 칠함 | f20 `floor_tile_variant*_v2.png`(재질 기준) + 위 질감 힌트. 방 종류 설정은 `data.js ROOMS` | 1 | `terrain/floor_rest_{0,1}.png` | 2 |
| `floor_mine_0~1` | 방 바닥 — 광맥 굴 | 광맥 굴 바닥 재질(자갈·광맥 조각). 같은 칸 반복 방지 2변형. 방 구분이 바닥색만으로 되던 것을 질감으로 | 128×64 (이음새 없음 F-10) | 변형 2 | `floor_tile_variant0~3_v2.png`를 방 종류별 틴트(ROOMS.tint)로 칠함 | f20 `floor_tile_variant*_v2.png`(재질 기준) + 위 질감 힌트. 방 종류 설정은 `data.js ROOMS` | 1 | `terrain/floor_mine_{0,1}.png` | 2 |
| `floor_forge_0~1` | 방 바닥 — 대장간 | 대장간 바닥 재질(그을린 검은 돌 + 재). 같은 칸 반복 방지 2변형. 방 구분이 바닥색만으로 되던 것을 질감으로 | 128×64 (이음새 없음 F-10) | 변형 2 | `floor_tile_variant0~3_v2.png`를 방 종류별 틴트(ROOMS.tint)로 칠함 | f20 `floor_tile_variant*_v2.png`(재질 기준) + 위 질감 힌트. 방 종류 설정은 `data.js ROOMS` | 1 | `terrain/floor_forge_{0,1}.png` | 2 |
| `floor_lab_0~1` | 방 바닥 — 연구실 | 연구실 바닥 재질(푸른 룬 타일). 같은 칸 반복 방지 2변형. 방 구분이 바닥색만으로 되던 것을 질감으로 | 128×64 (이음새 없음 F-10) | 변형 2 | `floor_tile_variant0~3_v2.png`를 방 종류별 틴트(ROOMS.tint)로 칠함 | f20 `floor_tile_variant*_v2.png`(재질 기준) + 위 질감 힌트. 방 종류 설정은 `data.js ROOMS` | 1 | `terrain/floor_lab_{0,1}.png` | 2 |
| `floor_storage_0~1` | 방 바닥 — 창고 | 창고 바닥 재질(거친 나무판). 같은 칸 반복 방지 2변형. 방 구분이 바닥색만으로 되던 것을 질감으로 | 128×64 (이음새 없음 F-10) | 변형 2 | `floor_tile_variant0~3_v2.png`를 방 종류별 틴트(ROOMS.tint)로 칠함 | f20 `floor_tile_variant*_v2.png`(재질 기준) + 위 질감 힌트. 방 종류 설정은 `data.js ROOMS` | 1 | `terrain/floor_storage_{0,1}.png` | 2 |
| `floor_kitchen_0~1` | 방 바닥 — 주방 | 주방 바닥 재질(밝은 타일). 같은 칸 반복 방지 2변형. 방 구분이 바닥색만으로 되던 것을 질감으로 | 128×64 (이음새 없음 F-10) | 변형 2 | `floor_tile_variant0~3_v2.png`를 방 종류별 틴트(ROOMS.tint)로 칠함 | f20 `floor_tile_variant*_v2.png`(재질 기준) + 위 질감 힌트. 방 종류 설정은 `data.js ROOMS` | 1 | `terrain/floor_kitchen_{0,1}.png` | 2 |
| `floor_nursery_0~1` | 방 바닥 — 보육실 | 보육실 바닥 재질(이끼·둥지). 같은 칸 반복 방지 2변형. 방 구분이 바닥색만으로 되던 것을 질감으로 | 128×64 (이음새 없음 F-10) | 변형 2 | `floor_tile_variant0~3_v2.png`를 방 종류별 틴트(ROOMS.tint)로 칠함 | f20 `floor_tile_variant*_v2.png`(재질 기준) + 위 질감 힌트. 방 종류 설정은 `data.js ROOMS` | 2 | `terrain/floor_nursery_{0,1}.png` | 2 |
| `floor_dining_0~1` | 방 바닥 — 식당 | 식당 바닥 재질(원목 마루). 같은 칸 반복 방지 2변형. 방 구분이 바닥색만으로 되던 것을 질감으로 | 128×64 (이음새 없음 F-10) | 변형 2 | `floor_tile_variant0~3_v2.png`를 방 종류별 틴트(ROOMS.tint)로 칠함 | f20 `floor_tile_variant*_v2.png`(재질 기준) + 위 질감 힌트. 방 종류 설정은 `data.js ROOMS` | 1 | `terrain/floor_dining_{0,1}.png` | 2 |
| `floor_drill_0~1` | 방 바닥 — 훈련장 | 훈련장 바닥 재질(모래 섞인 흙). 같은 칸 반복 방지 2변형. 방 구분이 바닥색만으로 되던 것을 질감으로 | 128×64 (이음새 없음 F-10) | 변형 2 | `floor_tile_variant0~3_v2.png`를 방 종류별 틴트(ROOMS.tint)로 칠함 | f20 `floor_tile_variant*_v2.png`(재질 기준) + 위 질감 힌트. 방 종류 설정은 `data.js ROOMS` | 2 | `terrain/floor_drill_{0,1}.png` | 2 |
| `floor_infirm_0~1` | 방 바닥 — 의무실 | 의무실 바닥 재질(밝은 흰 타일). 같은 칸 반복 방지 2변형. 방 구분이 바닥색만으로 되던 것을 질감으로 | 128×64 (이음새 없음 F-10) | 변형 2 | `floor_tile_variant0~3_v2.png`를 방 종류별 틴트(ROOMS.tint)로 칠함 | f20 `floor_tile_variant*_v2.png`(재질 기준) + 위 질감 힌트. 방 종류 설정은 `data.js ROOMS` | 2 | `terrain/floor_infirm_{0,1}.png` | 2 |
| `floor_brew_0~1` | 방 바닥 — 양조장 | 양조장 바닥 재질(나무판 + 얼룩). 같은 칸 반복 방지 2변형. 방 구분이 바닥색만으로 되던 것을 질감으로 | 128×64 (이음새 없음 F-10) | 변형 2 | `floor_tile_variant0~3_v2.png`를 방 종류별 틴트(ROOMS.tint)로 칠함 | f20 `floor_tile_variant*_v2.png`(재질 기준) + 위 질감 힌트. 방 종류 설정은 `data.js ROOMS` | 2 | `terrain/floor_brew_{0,1}.png` | 2 |
| `floor_altar_0~1` | 방 바닥 — 제단 | 제단 바닥 재질(보라 문양 석판). 같은 칸 반복 방지 2변형. 방 구분이 바닥색만으로 되던 것을 질감으로 | 128×64 (이음새 없음 F-10) | 변형 2 | `floor_tile_variant0~3_v2.png`를 방 종류별 틴트(ROOMS.tint)로 칠함 | f20 `floor_tile_variant*_v2.png`(재질 기준) + 위 질감 힌트. 방 종류 설정은 `data.js ROOMS` | 2 | `terrain/floor_altar_{0,1}.png` | 2 |
| `floor_watch_0~1` | 방 바닥 — 망루 | 망루 바닥 재질(마른 돌판). 같은 칸 반복 방지 2변형. 방 구분이 바닥색만으로 되던 것을 질감으로 | 128×64 (이음새 없음 F-10) | 변형 2 | `floor_tile_variant0~3_v2.png`를 방 종류별 틴트(ROOMS.tint)로 칠함 | f20 `floor_tile_variant*_v2.png`(재질 기준) + 위 질감 힌트. 방 종류 설정은 `data.js ROOMS` | 2 | `terrain/floor_watch_{0,1}.png` | 2 |

---

## 4. B 함정·장치·몰이 도구·손

기존 자산: 없음(전부 Graphics). 함정 23종(처음부터 6 + 연구로 17), 방향 있음 8종(바닥 pusher·spring, 장치 arrow·hook·flame·wind·dart·lever). 방향은 `SE`·`NE` 두 장씩(1.4). **`arrow·spike·pusher`를 첫 시험으로.**

| 코드 id | 한국어 이름 | 역할 | 칸·크기(w×h)·화면 높이 | 방향·상태 | 지금 코드의 임시 그림 | 디자인 근거 | 우선 | 끼울 파일 | 장수 |
|---|---|---|---|---|---|---|:-:|---|--:|
| `spike` | 가시 바닥 | 바닥 함정. 연구 없음(처음부터) 해금(코드 chapter 0 → 1장) | 128×128 캔버스, 앵커 (64,96) = 칸 바닥 마름모 중심. 판 높이 ≤8px, 작동 시 최대 30px 솟음 | 방향 없음 · idle · fire / 후순위 spent | 회색 마름모 판 + 검은 구멍 5 / 작동: 흰 가시 5개 30px 솟음 | `CA\s3\I2_traps_sheet.png`(9종 18컷 — 대기·작동 구성만 참고, 정면·다른 화풍이라 쿼터뷰로 재구성) | 1 | `traps/spike_{state}.png` | 2 (+1) |
| `pusher` | 미는 판 | 바닥 함정. 연구 없음(처음부터) 해금(코드 chapter 0 → 1장) | 128×128 캔버스, 앵커 (64,96) = 칸 바닥 마름모 중심. 판 높이 ≤8px, 작동 시 최대 30px 솟음 | 방향 4(SE·NE 두 장 + SW·NW는 좌우 반전) · idle · fire / 후순위 spent | 갈색 판 + 노란 갈매기 화살표 2개 / 작동: 뒤쪽이 들리는 판 | `CA\s3\I2_traps_sheet.png`(9종 18컷 — 대기·작동 구성만 참고, 정면·다른 화풍이라 쿼터뷰로 재구성) | 1 | `traps/pusher_{state}_{SE,NE}.png` | 4 (+2) |
| `pit` | 구덩이 | 바닥 함정. 연구 없음(처음부터) 해금(코드 chapter 0 → 1장) | 128×128 캔버스, 앵커 (64,96) = 칸 바닥 마름모 중심. 판 높이 ≤8px, 작동 시 최대 30px 솟음 | 방향 없음 · idle(덮개) · open(열림) / 후순위 spent | 갈색 마름모 + X 줄 / 열림: 검은 마름모 | `CA\s3\I2_traps_sheet.png`(9종 18컷 — 대기·작동 구성만 참고, 정면·다른 화풍이라 쿼터뷰로 재구성) | 1 | `traps/pit_{state}.png` | 2 (+1) |
| `tar` | 끈끈이 | 바닥 함정. 연구 없음(처음부터) 해금(코드 chapter 0 → 1장) | 128×128 캔버스, 앵커 (64,96) = 칸 바닥 마름모 중심. 판 높이 ≤8px, 작동 시 최대 30px 솟음 | 방향 없음 · idle · fire / 후순위 spent | 보라 삐죽 얼룩 | `CA\s3\I2_traps_sheet.png`(9종 18컷 — 대기·작동 구성만 참고, 정면·다른 화풍이라 쿼터뷰로 재구성) | 1 | `traps/tar_{state}.png` | 2 (+1) |
| `block` | 칸막이 | 장치(칸 점유). 연구 없음(처음부터) 해금(코드 chapter 0 → 1장) | 128×128, 앵커 (64,96). 높이 30px | 방향 없음 · idle / 후순위 broken | 회갈색 낮은 상자(30px) | 없음 — 설정부터(`data.js` TRAPS desc가 역할, 모양 한 줄 필요) | 1 | `traps/block_{state}.png` | 1 (+1) |
| `arrow` | 화살 발사대 | 장치(칸 점유). 연구 없음(처음부터) 해금(코드 chapter 0 → 1장) | 128×128 캔버스, 앵커 (64,96) = 칸 바닥 마름모 중심. 장치 높이 30~50px(캐릭터 90px 안 가림) | 방향 4(SE·NE 두 장 + SW·NW는 좌우 반전) · idle · fire / 후순위 broken | 녹회색 상자 36px + 윗면 화살 쐐기(방향) | `CA\s3\I2_traps_sheet.png`(9종 18컷 — 대기·작동 구성만 참고, 정면·다른 화풍이라 쿼터뷰로 재구성) | 1 | `traps/arrow_{state}_{SE,NE}.png` | 4 (+2) |
| `hook` | 갈고리 | 장치(칸 점유). 연구 hook 해금(코드 chapter 1 → 2장) | 128×128 캔버스, 앵커 (64,96) = 칸 바닥 마름모 중심. 장치 높이 30~50px(캐릭터 90px 안 가림) | 방향 4(SE·NE 두 장 + SW·NW는 좌우 반전) · idle · fire / 후순위 broken | 청회색 상자 36px + 쐐기 | 없음 — 설정부터(`data.js` TRAPS desc가 역할, 모양 한 줄 필요) | 1 | `traps/hook_{state}_{SE,NE}.png` | 4 (+2) |
| `flame` | 화염 분사구 | 장치(칸 점유). 연구 flame 해금(코드 chapter 2 → 3장) | 128×128 캔버스, 앵커 (64,96) = 칸 바닥 마름모 중심. 장치 높이 30~50px(캐릭터 90px 안 가림) | 방향 4(SE·NE 두 장 + SW·NW는 좌우 반전) · idle · fire / 후순위 broken | 적갈색 상자 36px + 주황 쐐기 | `CA\s3\I2_traps_sheet.png`(9종 18컷 — 대기·작동 구성만 참고, 정면·다른 화풍이라 쿼터뷰로 재구성) | 1 | `traps/flame_{state}_{SE,NE}.png` | 4 (+2) |
| `frost` | 냉기 룬 | 바닥 함정. 연구 frost 해금(코드 chapter 2 → 3장) | 128×128 캔버스, 앵커 (64,96) = 칸 바닥 마름모 중심. 판 높이 ≤8px, 작동 시 최대 30px 솟음 | 방향 없음 · idle · fire / 후순위 spent | 파란 마름모 + 눈꽃 선 3개 | `CA\s3\I2_traps_sheet.png`(9종 18컷 — 대기·작동 구성만 참고, 정면·다른 화풍이라 쿼터뷰로 재구성) | 1 | `traps/frost_{state}.png` | 2 (+1) |
| `wind` | 바람 구멍 | 장치(칸 점유). 연구 wind 해금(코드 chapter 3 → 4장) | 128×128 캔버스, 앵커 (64,96) = 칸 바닥 마름모 중심. 장치 높이 30~50px(캐릭터 90px 안 가림) | 방향 4(SE·NE 두 장 + SW·NW는 좌우 반전) · idle · fire / 후순위 broken | 청록 상자 36px + 쐐기 | 없음 — 설정부터(`data.js` TRAPS desc가 역할, 모양 한 줄 필요) | 2 | `traps/wind_{state}_{SE,NE}.png` | 4 (+2) |
| `mimic` | 미믹 상자 | 장치(칸 점유). 연구 mimic 해금(코드 chapter 3 → 4장) | 128×128 캔버스, 앵커 (64,96) = 칸 바닥 마름모 중심. 장치 높이 30~50px(캐릭터 90px 안 가림) | 방향 없음 · idle · fire / 후순위 broken | 상자 모양 + 흰 이빨 + 빨간 혀(마름모 위에 서 있음) | `NGA\01_concept\sheets\S4_monsters_sheet_b.png` 미믹(상자+혀+이빨, 옛 애니풍 — 디자인만) | 2 | `traps/mimic_{state}.png` | 2 (+1) |
| `spring` | 용수철 판 | 바닥 함정. 연구 spring 해금(코드 chapter 1 → 2장) | 128×128 캔버스, 앵커 (64,96) = 칸 바닥 마름모 중심. 판 높이 ≤8px, 작동 시 최대 30px 솟음 | 방향 4(SE·NE 두 장 + SW·NW는 좌우 반전) · idle · fire / 후순위 spent | 마름모 판 + 도형 기호(draw_k1.js) | 없음 — 설정부터(`data.js` TRAPS desc가 역할, 모양 한 줄 필요) | 1 | `traps/spring_{state}_{SE,NE}.png` | 4 (+2) |
| `noose` | 올가미 | 바닥 함정. 연구 noose 해금(코드 chapter 2 → 3장) | 128×128 캔버스, 앵커 (64,96) = 칸 바닥 마름모 중심. 판 높이 ≤8px, 작동 시 최대 30px 솟음 | 방향 없음 · idle · fire / 후순위 spent | 마름모 판 + 도형 기호(draw_k1.js) | 없음 — 설정부터(`data.js` TRAPS desc가 역할, 모양 한 줄 필요) | 1 | `traps/noose_{state}.png` | 2 (+1) |
| `dart` | 독침 발사대 | 장치(칸 점유). 연구 dart 해금(코드 chapter 3 → 4장) | 128×128 캔버스, 앵커 (64,96) = 칸 바닥 마름모 중심. 장치 높이 30~50px(캐릭터 90px 안 가림) | 방향 4(SE·NE 두 장 + SW·NW는 좌우 반전) · idle · fire / 후순위 broken | 보라 상자 36px + 쐐기 | 없음 — 설정부터(`data.js` TRAPS desc가 역할, 모양 한 줄 필요) | 2 | `traps/dart_{state}_{SE,NE}.png` | 4 (+2) |
| `shock` | 전기 룬 | 바닥 함정. 연구 shock 해금(코드 chapter 4 → 5장) | 128×128 캔버스, 앵커 (64,96) = 칸 바닥 마름모 중심. 판 높이 ≤8px, 작동 시 최대 30px 솟음 | 방향 없음 · idle · fire / 후순위 spent | 마름모 판 + 도형 기호(draw_k1.js) | 없음 — 설정부터(`data.js` TRAPS desc가 역할, 모양 한 줄 필요) | 2 | `traps/shock_{state}.png` | 2 (+1) |
| `lever` | 레버 창살 | 장치(칸 점유). 연구 lever 해금(코드 chapter 4 → 5장) | 128×128 캔버스, 앵커 (64,96) = 칸 바닥 마름모 중심. 장치 높이 30~50px(캐릭터 90px 안 가림) | 방향 4(SE·NE 두 장 + SW·NW는 좌우 반전) · idle · fire / 후순위 broken | 금갈색 상자 30px + 쐐기 | 없음 — 설정부터(`data.js` TRAPS desc가 역할, 모양 한 줄 필요) | 2 | `traps/lever_{state}_{SE,NE}.png` | 4 (+2) |
| `alarm` | 경보 종 | 장치(칸 점유). 연구 alarm 해금(코드 chapter 4 → 5장) | 128×128 캔버스, 앵커 (64,96) = 칸 바닥 마름모 중심. 장치 높이 30~50px(캐릭터 90px 안 가림) | 방향 없음 · idle · fire / 후순위 broken | 회색 상자 22px | 없음 — 설정부터(`data.js` TRAPS desc가 역할, 모양 한 줄 필요) | 2 | `traps/alarm_{state}.png` | 2 (+1) |
| `rockfall` | 낙석 | 바닥 함정. 연구 rockfall 해금(코드 chapter 5 → 6장) | 128×128 캔버스, 앵커 (64,96) = 칸 바닥 마름모 중심. 판 높이 ≤8px, 작동 시 최대 30px 솟음 | 방향 없음 · idle · fire(낙하 순간) / 후순위 spent=돌무더기 판 | 마름모 판 + 도형 기호(draw_k1.js) | I2 시트 「무너지는 천장」 + 돌무더기는 C의 rubble과 같은 그림 | 2 | `traps/rockfall_{state}.png` | 2 (+1) |
| `blade` | 회전 칼날 | 장치(칸 점유). 연구 blade 해금(코드 chapter 5 → 6장) | 128×128 캔버스, 앵커 (64,96) = 칸 바닥 마름모 중심. 장치 높이 30~50px(캐릭터 90px 안 가림) | 방향 없음 · idle · fire / 후순위 broken | 철색 낮은 상자 16px(칼날 8칸 회전은 코드) | 없음 — 설정부터(`data.js` TRAPS desc가 역할, 모양 한 줄 필요) | 2 | `traps/blade_{state}.png` | 2 (+1) |
| `turret` | 마력 포탑 | 장치(칸 점유). 연구 turret 해금(코드 chapter 6 → 7장) | 128×128 캔버스, 앵커 (64,96) = 칸 바닥 마름모 중심. 장치 높이 30~50px(캐릭터 90px 안 가림) | 방향 없음 · idle · fire / 후순위 broken | 남보라 상자 34px | 없음 — 설정부터(`data.js` TRAPS desc가 역할, 모양 한 줄 필요) | 2 | `traps/turret_{state}.png` | 2 (+1) |
| `curse` | 저주 룬 | 바닥 함정. 연구 curse 해금(코드 chapter 6 → 7장) | 128×128 캔버스, 앵커 (64,96) = 칸 바닥 마름모 중심. 판 높이 ≤8px, 작동 시 최대 30px 솟음 | 방향 없음 · idle · fire / 후순위 spent | 마름모 판 + 도형 기호(draw_k1.js) | 없음 — 설정부터(`data.js` TRAPS desc가 역할, 모양 한 줄 필요) | 2 | `traps/curse_{state}.png` | 2 (+1) |
| `seal` | 봉인 룬 | 바닥 함정. 연구 seal 해금(코드 chapter 7 → 8장) | 128×128 캔버스, 앵커 (64,96) = 칸 바닥 마름모 중심. 판 높이 ≤8px, 작동 시 최대 30px 솟음 | 방향 없음 · idle · fire / 후순위 spent | 마름모 판 + 도형 기호(draw_k1.js) | 없음 — 설정부터(`data.js` TRAPS desc가 역할, 모양 한 줄 필요) | 2 | `traps/seal_{state}.png` | 2 (+1) |
| `portal` | 전이 문 | 바닥 함정. 연구 restore5 해금(코드 chapter 8 → 9장) | 128×128 캔버스, 앵커 (64,96) = 칸 바닥 마름모 중심. 판 높이 ≤8px, 작동 시 최대 30px 솟음 | 방향 없음 · idle · fire / 후순위 spent | 마름모 판 + 도형 기호(draw_k1.js), 두 개가 한 쌍 | 없음 — 설정부터(`data.js` TRAPS desc가 역할, 모양 한 줄 필요) | 2 | `traps/portal_{state}.png` | 2 (+1) |
| `bait` | 미끼 더미 | 보물 사냥꾼(탐욕)을 끄는 미끼. 8~10칸 유혹 | 128×128, 앵커 (64,96). 높이 ≤40 | 상태 1(먹힘은 코드) | Graphics 더미(draw2.js drawBait) | 없음 — 설정부터(금화 더미와 구분되게) | 1 | `props/bait.png` | 1 |
| `sign_x · sign_y` | 이정표(가짜 표지) | 「옥좌 →」 가짜 표지. 다리에 선다. 신뢰가 0이면 가짜가 들통(fake) | 96×110 [추측], 앵커 = 다리 칸 중심 | 축 x·y × (진짜 · 가짜 들통) = 4 | Graphics 막대 + 판(draw2.js drawSign) | 없음 — 설정부터 | 1 | `props/sign_{x,y}_{real,fake}.png` | 4 |
| `scarecrow` | 허수아비 함정 | 값싼 가짜 함정. 신중 파티가 위험 4로 보고 피함(2장 4일부터) | 128×128, 앵커 (64,96). 높이 ≤64 | 상태 1(미리보기는 코드 반투명) | Graphics(draw2.js drawScarecrow) | 없음 — 설정부터 | 1 | `props/scarecrow.png` | 1 |
| `rockpile` | 다리 막은 바위 더미 | 첫 이틀 낙석에 막힌 A–D 다리(MAP.rockLink). 공병이 뚫음 | 128×110, 다리 칸 가운데 | 상태 1(뚫린 뒤는 코드로 제거) | Graphics(draw2.js drawRockPile) | 없음 — 설정부터 | 1 | `props/rockpile.png` | 1 |
| `rubble` | 돌무더기 판(낙석·굴 파기 잔해) | 바닥에 남는 돌무더기. 낙석 함정 `spent` 상태와 같은 그림 | 128×64 바닥 판 + 돌 높이 ≤24 | 상태 1(변형 2 권장) | Graphics 회갈색 판(draw2.js drawRubble) | 없음 — 설정부터 | 1 | `props/rubble_{0,1}.png` | 2 |
| `grave` | 묘비 | 쓰러진 몬스터를 기리는 묘비(이름 글씨는 코드) | 128×128, 높이 ≤50 | 상태 1 | Graphics(draw2.js drawGrave) | 없음 — 설정부터 | 2 | `props/grave.png` | 1 |
| `flag` | 순찰 깃발 | 몬스터 순찰 자리 표시(Y-35) | 128×128, 높이 ≤70 | 색은 코드 틴트 · 상태 1 | Graphics(draw2.js drawFlag) | 없음 — 설정부터 | 2 | `props/flag.png` | 1 |
| `hand_open · hand_grab` | 손(낮의 개입 도구) | 낮에 급할 때만 반투명 손(Y-30). 펼침·쥠 | 펼침 444×222 → 신규 2× = 888×444, 앵커 (0.2, 0.82). 화면 폭 약 190 | 상태 2(펼침 · 쥠). 지금 1장을 알파로 구분 | `assets/game/misc/hand.png` 444×222 1장(view.js:110) | `CA\f19_view_compare\hand_generated.png`(1774×887, 후보) | 1 | `misc/hand_{open,grab}.png` | 2 |
| `lure_keg` | 술통 미끼 | 양조장 술로 전사를 끄는 미끼(설계만 ○) | 128×128, 높이 ≤46 | 1 | 없음(구현 안 됨) | 없음 — 설정부터 | 3 | `props/lure_keg.png` | 1 |
| `lure_doll` | 봉제 인형 | 몰이 도구(설계만 ○) | 128×128 | 1 | 없음(구현 안 됨) | 없음 — 설정부터 | 3 | `props/lure_doll.png` | 1 |

---

## 5. C 설비·장식·채집 대상·보물상자

기존 자산: `prop_throne_normal.png`, `prop_crates_normal.png`, `prop_sacks_normal.png`(`stageUrls()`가 불러오지만 `makeProp` 호출은 옥좌뿐 — 나머지 둘은 현재 안 쓰임). f20 후보 `prop_{bench,crates,royal_bed,sacks,straw_bed,table,throne}_{normal,broken}.png`는 2×1·2×2·3×2 점유 기준이라 **1칸 점유로 재작업**이 필요하다(S-16). 설정은 방 설명(`data.js ROOMS`)과 이 표 「지금 임시 그림」이 모양의 근거다.

| 코드 id | 한국어 이름 | 역할 | 칸·크기(w×h)·화면 높이 | 방향·상태 | 지금 코드의 임시 그림 | 디자인 근거 | 우선 | 끼울 파일 | 장수 |
|---|---|---|---|---|---|---|:-:|---|--:|
| `bed` | 침대 | 휴게실 잠자리 (휴게실 방, 1장) | 128×128 캔버스, 앵커 (64,96) = 칸 중심, 1칸 점유, 높이 ≤60(S-16). 정상·부서짐 같은 캔버스·앵커 | 정상 · 부서짐(약탈로 부서진 방) = 2 | 마름모 위 갈색 침대+베개(draw2.js drawDeco) | `CA\f20_iso_room_kit\prop_straw_bed_{normal,broken}.png`(후보, 레인 판정 NO — 점유 칸·크기를 1칸으로 줄여 재작업) | 1 | `props/bed_{normal,broken}.png` | 2 |
| `rack` | 무기대 | 경비실 무기 걸이(칼 3자루 걸림) (경비실 방, 1장) | 128×128 캔버스, 앵커 (64,96) = 칸 중심, 1칸 점유, 높이 ≤60(S-16). 정상·부서짐 같은 캔버스·앵커 | 정상 · 부서짐(약탈로 부서진 방) = 2 | 나무 틀 + 칼 3자루 Graphics | 없음 — 설정부터(모양 한 줄 = 이 표 「지금 임시」 + 방 설명) | 1 | `props/rack_{normal,broken}.png` | 2 |
| `pile` | 금화 더미 | 보물 창고 금화·보물 더미 (보물 창고 방, 2장) | 128×128 캔버스, 앵커 (64,96) = 칸 중심, 1칸 점유, 높이 ≤60(S-16). 정상·부서짐 같은 캔버스·앵커 | 정상 · 부서짐(약탈로 부서진 방) = 2 | 황금 다각형 더미 | 없음 — 설정부터(모양 한 줄 = 이 표 「지금 임시」 + 방 설명) | 1 | `props/pile_{normal,broken}.png` | 2 |
| `gear` | 작업대 | 함정 공방 톱니바퀴 작업대 (함정 공방 방, 3장) | 128×128 캔버스, 앵커 (64,96) = 칸 중심, 1칸 점유, 높이 ≤60(S-16). 정상·부서짐 같은 캔버스·앵커 | 정상 · 부서짐(약탈로 부서진 방) = 2 | 청회색 상자 + 톱니 육각 | 없음 — 설정부터(모양 한 줄 = 이 표 「지금 임시」 + 방 설명) | 1 | `props/gear_{normal,broken}.png` | 2 |
| `anvil` | 모루 | 대장간 모루 (대장간 방, 2장) | 128×128 캔버스, 앵커 (64,96) = 칸 중심, 1칸 점유, 높이 ≤60(S-16). 정상·부서짐 같은 캔버스·앵커 | 정상 · 부서짐(약탈로 부서진 방) = 2 | 회색 모루 Graphics | 없음 — 설정부터(모양 한 줄 = 이 표 「지금 임시」 + 방 설명) | 1 | `props/anvil_{normal,broken}.png` | 2 |
| `furnace` | 용광로 | 대장간 화로(주황 불구멍) (대장간 방, 2장) | 128×128 캔버스, 앵커 (64,96) = 칸 중심, 1칸 점유, 높이 ≤60(S-16). 정상·부서짐 같은 캔버스·앵커 | 정상 · 부서짐(약탈로 부서진 방) = 2 | 상자 + 주황 불구멍 | 없음 — 설정부터(모양 한 줄 = 이 표 「지금 임시」 + 방 설명) | 1 | `props/furnace_{normal,broken}.png` | 2 |
| `desk` | 연구 책상 | 연구실 책상+종이+보라 마력병 (연구실 방, 2장) | 128×128 캔버스, 앵커 (64,96) = 칸 중심, 1칸 점유, 높이 ≤60(S-16). 정상·부서짐 같은 캔버스·앵커 | 정상 · 부서짐(약탈로 부서진 방) = 2 | 상자 + 종이 + 보라 병 | 없음 — 설정부터(모양 한 줄 = 이 표 「지금 임시」 + 방 설명) | 1 | `props/desk_{normal,broken}.png` | 2 |
| `shelf` | 서가 | 연구실 선반(책 3색) (연구실 방, 2장) | 128×128 캔버스, 앵커 (64,96) = 칸 중심, 1칸 점유, 높이 ≤60(S-16). 정상·부서짐 같은 캔버스·앵커 | 정상 · 부서짐(약탈로 부서진 방) = 2 | 상자 + 3색 책 | 없음 — 설정부터(모양 한 줄 = 이 표 「지금 임시」 + 방 설명) | 1 | `props/shelf_{normal,broken}.png` | 2 |
| `crates` | 나무 상자 | 창고 상자 (창고 방, 2장) | 128×128 캔버스, 앵커 (64,96) = 칸 중심, 1칸 점유, 높이 ≤60(S-16). 정상·부서짐 같은 캔버스·앵커 | 정상 · 부서짐(약탈로 부서진 방) = 2 | 갈색 상자 Graphics(파일 `prop_crates_normal.png` 231×258은 로드만 되고 안 쓰임 — `makeProp` 호출은 옥좌뿐, stage.js:239) | `CA\f20_iso_room_kit\prop_crates_{normal,broken}.png`(후보, 레인 판정 NO — 점유 칸·크기를 1칸으로 줄여 재작업) | 1 | `props/crates_{normal,broken}.png` | 2 |
| `sacks` | 자루 | 창고 자루 (창고 방, 2장) | 128×128 캔버스, 앵커 (64,96) = 칸 중심, 1칸 점유, 높이 ≤60(S-16). 정상·부서짐 같은 캔버스·앵커 | 정상 · 부서짐(약탈로 부서진 방) = 2 | 베이지 상자 Graphics(파일 `prop_sacks_normal.png` 124×117은 로드만 됨) | `CA\f20_iso_room_kit\prop_sacks_{normal,broken}.png`(후보, 레인 판정 NO — 점유 칸·크기를 1칸으로 줄여 재작업) | 1 | `props/sacks_{normal,broken}.png` | 2 |
| `stove` | 화덕 | 주방 화덕 (주방 방, 3장) | 128×128 캔버스, 앵커 (64,96) = 칸 중심, 1칸 점유, 높이 ≤60(S-16). 정상·부서짐 같은 캔버스·앵커 | 정상 · 부서짐(약탈로 부서진 방) = 2 | 회갈색 상자 + 주황 불구멍 + 솥 | 없음 — 설정부터(모양 한 줄 = 이 표 「지금 임시」 + 방 설명) | 1 | `props/stove_{normal,broken}.png` | 2 |
| `table` | 식탁 | 식당 식탁 (식당 방, 3장) | 128×128 캔버스, 앵커 (64,96) = 칸 중심, 1칸 점유, 높이 ≤60(S-16). 정상·부서짐 같은 캔버스·앵커 | 정상 · 부서짐(약탈로 부서진 방) = 2 | draw_facility.js table | `CA\f20_iso_room_kit\prop_table_{normal,broken}.png`(후보, 레인 판정 NO — 점유 칸·크기를 1칸으로 줄여 재작업) | 1 | `props/table_{normal,broken}.png` | 2 |
| `press` | 압착기 | 처치실 압착기 (처치실 방, 4장) | 128×128 캔버스, 앵커 (64,96) = 칸 중심, 1칸 점유, 높이 ≤60(S-16). 정상·부서짐 같은 캔버스·앵커 | 정상 · 부서짐(약탈로 부서진 방) = 2 | 상자 + 철판 + 붉은 띠 | 없음 — 설정부터(모양 한 줄 = 이 표 「지금 임시」 + 방 설명) | 2 | `props/press_{normal,broken}.png` | 2 |
| `chair` | 의자 | 세뇌실 보라 의자 (세뇌실 방, 4장) | 128×128 캔버스, 앵커 (64,96) = 칸 중심, 1칸 점유, 높이 ≤60(S-16). 정상·부서짐 같은 캔버스·앵커 | 정상 · 부서짐(약탈로 부서진 방) = 2 | 보라 상자 + 등받이 | 없음 — 설정부터(모양 한 줄 = 이 표 「지금 임시」 + 방 설명) | 2 | `props/chair_{normal,broken}.png` | 2 |
| `egg` | 알 | 보육실 알(청록) (보육실 방, 4장) | 128×128 캔버스, 앵커 (64,96) = 칸 중심, 1칸 점유, 높이 ≤60(S-16). 정상·부서짐 같은 캔버스·앵커 | 정상 · 부서짐(약탈로 부서진 방) = 2 | 둥지 + 청록 알 | 없음 — 설정부터(모양 한 줄 = 이 표 「지금 임시」 + 방 설명) | 2 | `props/egg_{normal,broken}.png` | 2 |
| `dummy` | 훈련 허수아비 | 훈련장 과녁 허수아비 (훈련장 방, 4장) | 128×128 캔버스, 앵커 (64,96) = 칸 중심, 1칸 점유, 높이 ≤60(S-16). 정상·부서짐 같은 캔버스·앵커 | 정상 · 부서짐(약탈로 부서진 방) = 2 | draw_facility.js dummy | 없음 — 설정부터(모양 한 줄 = 이 표 「지금 임시」 + 방 설명) | 2 | `props/dummy_{normal,broken}.png` | 2 |
| `weaprack` | 훈련 무기 걸이 | 훈련장 무기 걸이 (훈련장 방, 4장) | 128×128 캔버스, 앵커 (64,96) = 칸 중심, 1칸 점유, 높이 ≤60(S-16). 정상·부서짐 같은 캔버스·앵커 | 정상 · 부서짐(약탈로 부서진 방) = 2 | draw_facility.js weaprack | 없음 — 설정부터(모양 한 줄 = 이 표 「지금 임시」 + 방 설명) | 2 | `props/weaprack_{normal,broken}.png` | 2 |
| `sickbed` | 침상 | 의무실 환자 침상 (의무실 방, 4장) | 128×128 캔버스, 앵커 (64,96) = 칸 중심, 1칸 점유, 높이 ≤60(S-16). 정상·부서짐 같은 캔버스·앵커 | 정상 · 부서짐(약탈로 부서진 방) = 2 | draw_facility.js sickbed | 없음 — 설정부터(모양 한 줄 = 이 표 「지금 임시」 + 방 설명) | 2 | `props/sickbed_{normal,broken}.png` | 2 |
| `cabinet` | 약장 | 의무실 약장 (의무실 방, 4장) | 128×128 캔버스, 앵커 (64,96) = 칸 중심, 1칸 점유, 높이 ≤60(S-16). 정상·부서짐 같은 캔버스·앵커 | 정상 · 부서짐(약탈로 부서진 방) = 2 | draw_facility.js cabinet | 없음 — 설정부터(모양 한 줄 = 이 표 「지금 임시」 + 방 설명) | 2 | `props/cabinet_{normal,broken}.png` | 2 |
| `vat` | 술통 | 양조장 술통 (양조장 방, 5장) | 128×128 캔버스, 앵커 (64,96) = 칸 중심, 1칸 점유, 높이 ≤60(S-16). 정상·부서짐 같은 캔버스·앵커 | 정상 · 부서짐(약탈로 부서진 방) = 2 | draw_facility.js vat | 없음 — 설정부터(모양 한 줄 = 이 표 「지금 임시」 + 방 설명) | 2 | `props/vat_{normal,broken}.png` | 2 |
| `still` | 증류기 | 양조장 증류기 (양조장 방, 5장) | 128×128 캔버스, 앵커 (64,96) = 칸 중심, 1칸 점유, 높이 ≤60(S-16). 정상·부서짐 같은 캔버스·앵커 | 정상 · 부서짐(약탈로 부서진 방) = 2 | draw_facility.js still | 없음 — 설정부터(모양 한 줄 = 이 표 「지금 임시」 + 방 설명) | 2 | `props/still_{normal,broken}.png` | 2 |
| `altar` | 제단 | 제단(마력 가호) (제단 방, 8장) | 128×128 캔버스, 앵커 (64,96) = 칸 중심, 1칸 점유, 높이 ≤60(S-16). 정상·부서짐 같은 캔버스·앵커 | 정상 · 부서짐(약탈로 부서진 방) = 2 | draw_facility.js altar | 없음 — 설정부터(모양 한 줄 = 이 표 「지금 임시」 + 방 설명) | 2 | `props/altar_{normal,broken}.png` | 2 |
| `scope` | 망원경 | 망루 망원경 (망루 방, 5장) | 128×128 캔버스, 앵커 (64,96) = 칸 중심, 1칸 점유, 높이 ≤60(S-16). 정상·부서짐 같은 캔버스·앵커 | 정상 · 부서짐(약탈로 부서진 방) = 2 | draw_facility.js scope | 없음 — 설정부터(모양 한 줄 = 이 표 「지금 임시」 + 방 설명) | 2 | `props/scope_{normal,broken}.png` | 2 |
| `throne` | 옥좌 | 마왕님 방 중심 설비. 정상 그림은 이미 게임 폴더에 있음(124×190, scale 0.68). 부서진 그림이 없음 | 기존 124×190, 앵커 (73,182) | 정상(있음) · 부서짐(없음) = 추가 1 | `assets/game/rooms/prop_throne_normal.png` | `CA\f20_iso_room_kit\prop_throne_broken.png`(후보) | 1 | `props/throne_broken.png` | 1 |
| `node` | 버섯(버섯밭) | 밤마다 자라는 버섯 한 포기(채집 대상). 자람 단계 | 128×128 캔버스(바닥 마름모 + 버섯 높이 ≤40), 앵커 (64,96) | sprout(자람) · ripe(다 자람) = 2. 빈 땅은 코드 | Graphics 갈색 마름모 + 버섯(draw2.js drawNode) | `CA\s3\E3_rooms_c.png`(버섯밭 구성 참고, 다른 화풍) + `S4_monsters_sheet_b` 버섯 갓 색(옛 애니풍) | 1 | `props/node_{sprout,ripe}.png` | 2 |
| `vein` | 광맥 바위(광맥 굴) | 밤 채집 대상. 캘수록 줄어듦 + 맞을 때 떨림(코드) | 128×128 캔버스, 바위 높이 18~52, 앵커 (64,96) | full(멀쩡) · cracked(금 감) · depleted(다 캠) = 3 | Graphics 바위 + 철광석 조각 5(draw.js drawVein, k 단계 6) | `CA\s3\E3_rooms_c.png`·`E1_rooms_a.png`(광맥 굴 구성 참고) | 1 | `props/vein_{full,cracked,depleted}.png` | 3 |
| `chest` | 보물상자 | 보물 사냥꾼의 목적지(MAP.defaults.chest). 상태: 닫힘 · 열림(금화) · 열림(빔) | 128×128, 높이 ≤46 | closed · open_full · open_empty = 3 | Graphics 상자 + 열림 시 금색 면(draw.js drawChest) | `S4_monsters_sheet_b` 미믹 상자의 닫힌 모습(상자 디자인) | 1 | `props/chest_{closed,open_full,open_empty}.png` | 3 |
| `cart` | 광석 수레 | 채집물을 쌓는 수레(MAP.cart). 쌓인 양에 따라 3단계 | 128×128, 높이 ≤50 | empty · half · full = 3 (지금 0~5개 코드) | Graphics 수레 + 광석 0~5(draw.js drawCart) | 없음 — 설정부터 | 1 | `props/cart_{empty,half,full}.png` | 3 |
| `drop_ore` | 철광석 덩이 — 떨어진 것·등짐 한 칸 | 채집·약탈 때 튀어나오는 자원 한 개, 등짐·수레에 쌓이는 한 칸(DG-22) | 64×64 (표시 약 28px), 앵커 = 바닥 중심 | 상태 1 | Graphics(draw2.js drawRes · draw.js drawOre/drawSack) | I1 자원 아이콘 시트 `CA\s3\I1_resource_icons.png`(11종, 불투명 배경 → 투명으로 다시) | 1 | `props/drop_ore.png` | 1 |
| `drop_stone` | 돌 — 떨어진 것·등짐 한 칸 | 채집·약탈 때 튀어나오는 자원 한 개, 등짐·수레에 쌓이는 한 칸(DG-22) | 64×64 (표시 약 28px), 앵커 = 바닥 중심 | 상태 1 | Graphics(draw2.js drawRes · draw.js drawOre/drawSack) | I1 자원 아이콘 시트 `CA\s3\I1_resource_icons.png`(11종, 불투명 배경 → 투명으로 다시) | 1 | `props/drop_stone.png` | 1 |
| `drop_food` | 버섯(수확물) — 떨어진 것·등짐 한 칸 | 채집·약탈 때 튀어나오는 자원 한 개, 등짐·수레에 쌓이는 한 칸(DG-22) | 64×64 (표시 약 28px), 앵커 = 바닥 중심 | 상태 1 | Graphics(draw2.js drawRes · draw.js drawOre/drawSack) | I1 자원 아이콘 시트 `CA\s3\I1_resource_icons.png`(11종, 불투명 배경 → 투명으로 다시) | 1 | `props/drop_food.png` | 1 |
| `drop_gem` | 마석 — 떨어진 것·등짐 한 칸 | 채집·약탈 때 튀어나오는 자원 한 개, 등짐·수레에 쌓이는 한 칸(DG-22) | 64×64 (표시 약 28px), 앵커 = 바닥 중심 | 상태 1 | Graphics(draw2.js drawRes · draw.js drawOre/drawSack) | I1 자원 아이콘 시트 `CA\s3\I1_resource_icons.png`(11종, 불투명 배경 → 투명으로 다시) | 1 | `props/drop_gem.png` | 1 |
| `drop_gold` | 금화 — 떨어진 것·등짐 한 칸 | 채집·약탈 때 튀어나오는 자원 한 개, 등짐·수레에 쌓이는 한 칸(DG-22) | 64×64 (표시 약 28px), 앵커 = 바닥 중심 | 상태 1 | Graphics(draw2.js drawRes · draw.js drawOre/drawSack) | I1 자원 아이콘 시트 `CA\s3\I1_resource_icons.png`(11종, 불투명 배경 → 투명으로 다시) | 1 | `props/drop_gold.png` | 1 |
| `drop_loot` | 전리품 꾸러미 — 떨어진 것·등짐 한 칸 | 채집·약탈 때 튀어나오는 자원 한 개, 등짐·수레에 쌓이는 한 칸(DG-22) | 64×64 (표시 약 28px), 앵커 = 바닥 중심 | 상태 1 | Graphics(draw2.js drawRes · draw.js drawOre/drawSack) | I1 자원 아이콘 시트 `CA\s3\I1_resource_icons.png`(11종, 불투명 배경 → 투명으로 다시) | 1 | `props/drop_loot.png` | 1 |
| `rug` | 깔개 | 장식(안락함). 붉은 깔개(바닥에 평평히). 방 단계+2칸까지 | 128×128 캔버스, 앵커 (64,96) = 칸 중심, 1칸 점유, 높이 ≤60(S-16). 상태 1 | 상태 1(방이 부서지면 같이 사라짐) | draw_facility.js 각진 Graphics | 벨 초상화는 `CA\r23\Z1_bel_sheet.png` 얼굴 기준. 나머지 없음 — 설정부터 | 1 | `props/rug.png` | 1 |
| `banner` | 깃발 | 장식(안락함). 깃발(세운 막대). 방 단계+2칸까지 | 128×128 캔버스, 앵커 (64,96) = 칸 중심, 1칸 점유, 높이 ≤60(S-16). 상태 1 | 상태 1(방이 부서지면 같이 사라짐) | draw_facility.js 각진 Graphics | 벨 초상화는 `CA\r23\Z1_bel_sheet.png` 얼굴 기준. 나머지 없음 — 설정부터 | 1 | `props/banner.png` | 1 |
| `lamp` | 등불 | 장식(안락함). 서 있는 등불. 방 단계+2칸까지 | 128×128 캔버스, 앵커 (64,96) = 칸 중심, 1칸 점유, 높이 ≤60(S-16). 상태 1 | 상태 1(방이 부서지면 같이 사라짐) | draw_facility.js 각진 Graphics | 벨 초상화는 `CA\r23\Z1_bel_sheet.png` 얼굴 기준. 나머지 없음 — 설정부터 | 1 | `props/lamp.png` | 1 |
| `plant` | 화분 | 장식(안락함). 화분. 방 단계+2칸까지 | 128×128 캔버스, 앵커 (64,96) = 칸 중심, 1칸 점유, 높이 ≤60(S-16). 상태 1 | 상태 1(방이 부서지면 같이 사라짐) | draw_facility.js 각진 Graphics | 벨 초상화는 `CA\r23\Z1_bel_sheet.png` 얼굴 기준. 나머지 없음 — 설정부터 | 1 | `props/plant.png` | 1 |
| `cushion` | 푹신한 방석 | 장식(안락함). 푹신한 방석(낮게). 방 단계+2칸까지 | 128×128 캔버스, 앵커 (64,96) = 칸 중심, 1칸 점유, 높이 ≤60(S-16). 상태 1 | 상태 1(방이 부서지면 같이 사라짐) | draw_facility.js 각진 Graphics | 벨 초상화는 `CA\r23\Z1_bel_sheet.png` 얼굴 기준. 나머지 없음 — 설정부터 | 1 | `props/cushion.png` | 1 |
| `tapestry` | 벽걸이 | 장식(안락함). 벽걸이(세운 천). 방 단계+2칸까지 | 128×128 캔버스, 앵커 (64,96) = 칸 중심, 1칸 점유, 높이 ≤60(S-16). 상태 1 | 상태 1(방이 부서지면 같이 사라짐) | draw_facility.js 각진 Graphics | 벨 초상화는 `CA\r23\Z1_bel_sheet.png` 얼굴 기준. 나머지 없음 — 설정부터 | 1 | `props/tapestry.png` | 1 |
| `portrait` | 마왕님 초상화 | 장식(안락함). 마왕님 초상화(세운 액자 — 얼굴은 벨 시트 Z1 기준). 방 단계+2칸까지 | 128×128 캔버스, 앵커 (64,96) = 칸 중심, 1칸 점유, 높이 ≤60(S-16). 상태 1 | 상태 1(방이 부서지면 같이 사라짐) | draw_facility.js 각진 Graphics | 벨 초상화는 `CA\r23\Z1_bel_sheet.png` 얼굴 기준. 나머지 없음 — 설정부터 | 2 | `props/portrait.png` | 1 |
| `trophy` | 승급전 트로피 | 장식(안락함). 승급전 트로피. 방 단계+2칸까지 | 128×128 캔버스, 앵커 (64,96) = 칸 중심, 1칸 점유, 높이 ≤60(S-16). 상태 1 | 상태 1(방이 부서지면 같이 사라짐) | draw_facility.js 각진 Graphics | 벨 초상화는 `CA\r23\Z1_bel_sheet.png` 얼굴 기준. 나머지 없음 — 설정부터 | 1 | `props/trophy.png` | 1 |

---

## 6. D 장비 아이콘 55개

지금은 칸 종류 SVG 아이콘 5개를 공유한다. 우선순위는 장비 화면 해금 장(`chapter`, 1부터)이 3 이하면 1, 4 이상이면 2, 효과가 설계만이라 드롭에서 빠진 것(`off`) 및 구현 안 된 적의 고유품은 3. 모양은 이름·효과 글이 근거(설정 한 줄 = 이름·효과·「설정부터」 칸).

| 코드 id | 한국어 이름 | 역할 | 칸·크기(w×h)·화면 높이 | 방향·상태 | 지금 코드의 임시 그림 | 디자인 근거 | 우선 | 끼울 파일 | 장수 |
|---|---|---|---|---|---|---|:-:|---|--:|
| `wand_wood` | 나무 지팡이 | 집사 지팡이 · 평범 (장비 화면 2장부터) | 128×128 투명(표시 48~64px). 등급 테두리·색은 코드 | 상태 1(강화 +n 표시·잠금은 코드) | 칸 종류 SVG 아이콘 5종(eq-weapon·armor·trinket·staff·cloak) 공유, 개별 그림 없음 | `CA\f7_lineup\cleric_staff.png`(지팡이 형상) | 1 | `items/wand_wood.png` | 1 |
| `wand_crystal` | 수정 지팡이 | 집사 지팡이 · 좋은 (장비 화면 2장부터) | 128×128 투명(표시 48~64px). 등급 테두리·색은 코드 | 상태 1(강화 +n 표시·잠금은 코드) | 칸 종류 SVG 아이콘 5종(eq-weapon·armor·trinket·staff·cloak) 공유, 개별 그림 없음 | 없음 — 이름·효과(`data_items.js`)가 설정. 모양 한 줄 필요 | 1 | `items/wand_crystal.png` | 1 |
| `wand_thorn` | 가시나무 지팡이 | 집사 지팡이 · 좋은 (장비 화면 3장부터) | 128×128 투명(표시 48~64px). 등급 테두리·색은 코드 | 상태 1(강화 +n 표시·잠금은 코드) | 칸 종류 SVG 아이콘 5종(eq-weapon·armor·trinket·staff·cloak) 공유, 개별 그림 없음 | 없음 — 이름·효과(`data_items.js`)가 설정. 모양 한 줄 필요 | 1 | `items/wand_thorn.png` | 1 |
| `wand_storm` | 폭풍의 지팡이 | 집사 지팡이 · 희귀 (장비 화면 4장부터) | 128×128 투명(표시 48~64px). 등급 테두리·색은 코드 | 상태 1(강화 +n 표시·잠금은 코드) | 칸 종류 SVG 아이콘 5종(eq-weapon·armor·trinket·staff·cloak) 공유, 개별 그림 없음 | 없음 — 이름·효과(`data_items.js`)가 설정. 모양 한 줄 필요 | 2 | `items/wand_storm.png` | 1 |
| `wand_scholar` | 학회장의 지팡이 | 집사 지팡이 · 희귀 (장비 화면 4장부터) | 128×128 투명(표시 48~64px). 등급 테두리·색은 코드 | 상태 1(강화 +n 표시·잠금은 코드) | 칸 종류 SVG 아이콘 5종(eq-weapon·armor·trinket·staff·cloak) 공유, 개별 그림 없음 | 없음 — 이름·효과(`data_items.js`)가 설정. 모양 한 줄 필요 | 2 | `items/wand_scholar.png` | 1 |
| `wand_abyss` | 심연의 지팡이 | 집사 지팡이 · 전설 (장비 화면 8장부터) | 128×128 투명(표시 48~64px). 등급 테두리·색은 코드 | 상태 1(강화 +n 표시·잠금은 코드) | 칸 종류 SVG 아이콘 5종(eq-weapon·armor·trinket·staff·cloak) 공유, 개별 그림 없음 | 없음 — 이름·효과(`data_items.js`)가 설정. 모양 한 줄 필요 | 2 | `items/wand_abyss.png` | 1 |
| `coat_old` | 낡은 연미복 | 집사 외투 · 평범 (장비 화면 2장부터) | 128×128 투명(표시 48~64px). 등급 테두리·색은 코드 | 상태 1(강화 +n 표시·잠금은 코드) | 칸 종류 SVG 아이콘 5종(eq-weapon·armor·trinket·staff·cloak) 공유, 개별 그림 없음 | 없음 — 이름·효과(`data_items.js`)가 설정. 모양 한 줄 필요 | 1 | `items/coat_old.png` | 1 |
| `coat_apron` | 일꾼의 앞치마 | 집사 외투 · 좋은 (장비 화면 2장부터) | 128×128 투명(표시 48~64px). 등급 테두리·색은 코드 | 상태 1(강화 +n 표시·잠금은 코드) | 칸 종류 SVG 아이콘 5종(eq-weapon·armor·trinket·staff·cloak) 공유, 개별 그림 없음 | 없음 — 이름·효과(`data_items.js`)가 설정. 모양 한 줄 필요 | 1 | `items/coat_apron.png` | 1 |
| `coat_shadow` | 그림자 외투 | 집사 외투 · 좋은 (장비 화면 3장부터) | 128×128 투명(표시 48~64px). 등급 테두리·색은 코드 | 상태 1(강화 +n 표시·잠금은 코드) | 칸 종류 SVG 아이콘 5종(eq-weapon·armor·trinket·staff·cloak) 공유, 개별 그림 없음 | 없음 — 이름·효과(`data_items.js`)가 설정. 모양 한 줄 필요 | 1 | `items/coat_shadow.png` | 1 |
| `coat_steel` | 강철 안감 외투 | 집사 외투 · 희귀 (장비 화면 5장부터) | 128×128 투명(표시 48~64px). 등급 테두리·색은 코드 | 상태 1(강화 +n 표시·잠금은 코드) | 칸 종류 SVG 아이콘 5종(eq-weapon·armor·trinket·staff·cloak) 공유, 개별 그림 없음 | 없음 — 이름·효과(`data_items.js`)가 설정. 모양 한 줄 필요 | 2 | `items/coat_steel.png` | 1 |
| `coat_staff` | 참모의 예복 | 집사 외투 · 전설 · 효과가 설계만이라 드롭에서 빠져 있음(off) (장비 화면 7장부터) | 128×128 투명(표시 48~64px). 등급 테두리·색은 코드 | 상태 1(강화 +n 표시·잠금은 코드) | 칸 종류 SVG 아이콘 5종(eq-weapon·armor·trinket·staff·cloak) 공유, 개별 그림 없음 | 없음 — 이름·효과(`data_items.js`)가 설정. 모양 한 줄 필요 | 3 | `items/coat_staff.png` | 1 |
| `watch_copper` | 구리 회중시계 | 집사 장신구 · 평범 (장비 화면 2장부터) | 128×128 투명(표시 48~64px). 등급 테두리·색은 코드 | 상태 1(강화 +n 표시·잠금은 코드) | 칸 종류 SVG 아이콘 5종(eq-weapon·armor·trinket·staff·cloak) 공유, 개별 그림 없음 | 없음 — 이름·효과(`data_items.js`)가 설정. 모양 한 줄 필요 | 1 | `items/watch_copper.png` | 1 |
| `sling` | 짐꾼의 멜빵 | 집사 장신구 · 평범 (장비 화면 2장부터) | 128×128 투명(표시 48~64px). 등급 테두리·색은 코드 | 상태 1(강화 +n 표시·잠금은 코드) | 칸 종류 SVG 아이콘 5종(eq-weapon·armor·trinket·staff·cloak) 공유, 개별 그림 없음 | 없음 — 이름·효과(`data_items.js`)가 설정. 모양 한 줄 필요 | 1 | `items/sling.png` | 1 |
| `glove_white` | 흰 장갑 | 집사 장신구 · 좋은 (장비 화면 3장부터) | 128×128 투명(표시 48~64px). 등급 테두리·색은 코드 | 상태 1(강화 +n 표시·잠금은 코드) | 칸 종류 SVG 아이콘 5종(eq-weapon·armor·trinket·staff·cloak) 공유, 개별 그림 없음 | 없음 — 이름·효과(`data_items.js`)가 설정. 모양 한 줄 필요 | 1 | `items/glove_white.png` | 1 |
| `keyring` | 무거운 열쇠고리 | 집사 장신구 · 좋은 · 효과가 설계만이라 드롭에서 빠져 있음(off) (장비 화면 3장부터) | 128×128 투명(표시 48~64px). 등급 테두리·색은 코드 | 상태 1(강화 +n 표시·잠금은 코드) | 칸 종류 SVG 아이콘 5종(eq-weapon·armor·trinket·staff·cloak) 공유, 개별 그림 없음 | 없음 — 이름·효과(`data_items.js`)가 설정. 모양 한 줄 필요 | 3 | `items/keyring.png` | 1 |
| `notebook` | 수첩과 깃펜 | 집사 장신구 · 좋은 (장비 화면 4장부터) | 128×128 투명(표시 48~64px). 등급 테두리·색은 코드 | 상태 1(강화 +n 표시·잠금은 코드) | 칸 종류 SVG 아이콘 5종(eq-weapon·armor·trinket·staff·cloak) 공유, 개별 그림 없음 | 없음 — 이름·효과(`data_items.js`)가 설정. 모양 한 줄 필요 | 2 | `items/notebook.png` | 1 |
| `watch_silver` | 은 회중시계 | 집사 장신구 · 희귀 (장비 화면 5장부터) | 128×128 투명(표시 48~64px). 등급 테두리·색은 코드 | 상태 1(강화 +n 표시·잠금은 코드) | 칸 종류 SVG 아이콘 5종(eq-weapon·armor·trinket·staff·cloak) 공유, 개별 그림 없음 | 없음 — 이름·효과(`data_items.js`)가 설정. 모양 한 줄 필요 | 2 | `items/watch_silver.png` | 1 |
| `ring_mana` | 마력 반지 | 집사 장신구 · 희귀 · 효과가 설계만이라 드롭에서 빠져 있음(off) (장비 화면 5장부터) | 128×128 투명(표시 48~64px). 등급 테두리·색은 코드 | 상태 1(강화 +n 표시·잠금은 코드) | 칸 종류 SVG 아이콘 5종(eq-weapon·armor·trinket·staff·cloak) 공유, 개별 그림 없음 | 없음 — 이름·효과(`data_items.js`)가 설정. 모양 한 줄 필요 | 3 | `items/ring_mana.png` | 1 |
| `hat_horn` | 뿔 가리개 모자 | 집사 장신구 · 희귀 · 효과가 설계만이라 드롭에서 빠져 있음(off) (장비 화면 5장부터) | 128×128 투명(표시 48~64px). 등급 테두리·색은 코드 | 상태 1(강화 +n 표시·잠금은 코드) | 칸 종류 SVG 아이콘 5종(eq-weapon·armor·trinket·staff·cloak) 공유, 개별 그림 없음 | 없음 — 이름·효과(`data_items.js`)가 설정. 모양 한 줄 필요 | 3 | `items/hat_horn.png` | 1 |
| `sword_rust` | 녹슨 칼 | 몬스터 무기 · 평범 (장비 화면 2장부터) | 128×128 투명(표시 48~64px). 등급 테두리·색은 코드 | 상태 1(강화 +n 표시·잠금은 코드) | 칸 종류 SVG 아이콘 5종(eq-weapon·armor·trinket·staff·cloak) 공유, 개별 그림 없음 | `CA\f11_weapons\sword.png`(칼 형상) | 1 | `items/sword_rust.png` | 1 |
| `pickaxe` | 곡괭이 | 몬스터 무기 · 평범 (장비 화면 2장부터) | 128×128 투명(표시 48~64px). 등급 테두리·색은 코드 | 상태 1(강화 +n 표시·잠금은 코드) | 칸 종류 SVG 아이콘 5종(eq-weapon·armor·trinket·staff·cloak) 공유, 개별 그림 없음 | `S3_monsters_sheet_a.png` 곡괭이(고블린 도구, 옛 애니풍) | 1 | `items/pickaxe.png` | 1 |
| `club_thorn` | 가시 몽둥이 | 몬스터 무기 · 좋은 (장비 화면 2장부터) | 128×128 투명(표시 48~64px). 등급 테두리·색은 코드 | 상태 1(강화 +n 표시·잠금은 코드) | 칸 종류 SVG 아이콘 5종(eq-weapon·armor·trinket·staff·cloak) 공유, 개별 그림 없음 | `CA\f11_weapons\mace.png`(철퇴 형상) | 1 | `items/club_thorn.png` | 1 |
| `dagger_poison` | 독 바른 단검 | 몬스터 무기 · 좋은 (장비 화면 3장부터) | 128×128 투명(표시 48~64px). 등급 테두리·색은 코드 | 상태 1(강화 +n 표시·잠금은 코드) | 칸 종류 SVG 아이콘 5종(eq-weapon·armor·trinket·staff·cloak) 공유, 개별 그림 없음 | `CA\f7_lineup\thief_dagger.png`(단검 형상) | 1 | `items/dagger_poison.png` | 1 |
| `spear_long` | 긴 창 | 몬스터 무기 · 좋은 (장비 화면 3장부터) | 128×128 투명(표시 48~64px). 등급 테두리·색은 코드 | 상태 1(강화 +n 표시·잠금은 코드) | 칸 종류 SVG 아이콘 5종(eq-weapon·armor·trinket·staff·cloak) 공유, 개별 그림 없음 | `CA\f11_weapons\spear.png` | 1 | `items/spear_long.png` | 1 |
| `axe_steel` | 강철 도끼 | 몬스터 무기 · 희귀 (장비 화면 4장부터) | 128×128 투명(표시 48~64px). 등급 테두리·색은 코드 | 상태 1(강화 +n 표시·잠금은 코드) | 칸 종류 SVG 아이콘 5종(eq-weapon·armor·trinket·staff·cloak) 공유, 개별 그림 없음 | `CA\f11_weapons\axe.png` | 2 | `items/axe_steel.png` | 1 |
| `bow_hunt` | 사냥 활 | 몬스터 무기 · 희귀 (장비 화면 4장부터) | 128×128 투명(표시 48~64px). 등급 테두리·색은 코드 | 상태 1(강화 +n 표시·잠금은 코드) | 칸 종류 SVG 아이콘 5종(eq-weapon·armor·trinket·staff·cloak) 공유, 개별 그림 없음 | 없음 — 이름·효과(`data_items.js`)가 설정. 모양 한 줄 필요 | 2 | `items/bow_hunt.png` | 1 |
| `chain_hook` | 갈고리 사슬 | 몬스터 무기 · 희귀 · 효과가 설계만이라 드롭에서 빠져 있음(off) (장비 화면 5장부터) | 128×128 투명(표시 48~64px). 등급 테두리·색은 코드 | 상태 1(강화 +n 표시·잠금은 코드) | 칸 종류 SVG 아이콘 5종(eq-weapon·armor·trinket·staff·cloak) 공유, 개별 그림 없음 | 없음 — 이름·효과(`data_items.js`)가 설정. 모양 한 줄 필요 | 3 | `items/chain_hook.png` | 1 |
| `sword_mana` | 마석 박힌 검 | 몬스터 무기 · 희귀 · 효과가 설계만이라 드롭에서 빠져 있음(off) (장비 화면 6장부터) | 128×128 투명(표시 48~64px). 등급 테두리·색은 코드 | 상태 1(강화 +n 표시·잠금은 코드) | 칸 종류 SVG 아이콘 5종(eq-weapon·armor·trinket·staff·cloak) 공유, 개별 그림 없음 | 없음 — 이름·효과(`data_items.js`)가 설정. 모양 한 줄 필요 | 3 | `items/sword_mana.png` | 1 |
| `fang_abyss` | 심연의 송곳니 | 몬스터 무기 · 전설 (장비 화면 8장부터) | 128×128 투명(표시 48~64px). 등급 테두리·색은 코드 | 상태 1(강화 +n 표시·잠금은 코드) | 칸 종류 SVG 아이콘 5종(eq-weapon·armor·trinket·staff·cloak) 공유, 개별 그림 없음 | 없음 — 이름·효과(`data_items.js`)가 설정. 모양 한 줄 필요 | 2 | `items/fang_abyss.png` | 1 |
| `vest_leather` | 가죽 조끼 | 몬스터 방어구 · 평범 (장비 화면 2장부터) | 128×128 투명(표시 48~64px). 등급 테두리·색은 코드 | 상태 1(강화 +n 표시·잠금은 코드) | 칸 종류 SVG 아이콘 5종(eq-weapon·armor·trinket·staff·cloak) 공유, 개별 그림 없음 | 없음 — 이름·효과(`data_items.js`)가 설정. 모양 한 줄 필요 | 1 | `items/vest_leather.png` | 1 |
| `pot_lid` | 냄비 뚜껑 | 몬스터 방어구 · 평범 (장비 화면 2장부터) | 128×128 투명(표시 48~64px). 등급 테두리·색은 코드 | 상태 1(강화 +n 표시·잠금은 코드) | 칸 종류 SVG 아이콘 5종(eq-weapon·armor·trinket·staff·cloak) 공유, 개별 그림 없음 | `CA\f8_cast\toby.png` 냄비 뚜껑 방패 설정 | 1 | `items/pot_lid.png` | 1 |
| `vest_chain` | 사슬 조끼 | 몬스터 방어구 · 좋은 (장비 화면 3장부터) | 128×128 투명(표시 48~64px). 등급 테두리·색은 코드 | 상태 1(강화 +n 표시·잠금은 코드) | 칸 종류 SVG 아이콘 5종(eq-weapon·armor·trinket·staff·cloak) 공유, 개별 그림 없음 | 없음 — 이름·효과(`data_items.js`)가 설정. 모양 한 줄 필요 | 1 | `items/vest_chain.png` | 1 |
| `pelt_thick` | 두꺼운 털가죽 | 몬스터 방어구 · 좋은 (장비 화면 3장부터) | 128×128 투명(표시 48~64px). 등급 테두리·색은 코드 | 상태 1(강화 +n 표시·잠금은 코드) | 칸 종류 SVG 아이콘 5종(eq-weapon·armor·trinket·staff·cloak) 공유, 개별 그림 없음 | 없음 — 이름·효과(`data_items.js`)가 설정. 모양 한 줄 필요 | 1 | `items/pelt_thick.png` | 1 |
| `shield_steel` | 강철 방패 | 몬스터 방어구 · 희귀 (장비 화면 4장부터) | 128×128 투명(표시 48~64px). 등급 테두리·색은 코드 | 상태 1(강화 +n 표시·잠금은 코드) | 칸 종류 SVG 아이콘 5종(eq-weapon·armor·trinket·staff·cloak) 공유, 개별 그림 없음 | 없음 — 이름·효과(`data_items.js`)가 설정. 모양 한 줄 필요 | 2 | `items/shield_steel.png` | 1 |
| `armor_thorn` | 가시 갑옷 | 몬스터 방어구 · 희귀 (장비 화면 5장부터) | 128×128 투명(표시 48~64px). 등급 테두리·색은 코드 | 상태 1(강화 +n 표시·잠금은 코드) | 칸 종류 SVG 아이콘 5종(eq-weapon·armor·trinket·staff·cloak) 공유, 개별 그림 없음 | 없음 — 이름·효과(`data_items.js`)가 설정. 모양 한 줄 필요 | 2 | `items/armor_thorn.png` | 1 |
| `cloak_shadow` | 그림자 망토 | 몬스터 방어구 · 희귀 · 효과가 설계만이라 드롭에서 빠져 있음(off) (장비 화면 5장부터) | 128×128 투명(표시 48~64px). 등급 테두리·색은 코드 | 상태 1(강화 +n 표시·잠금은 코드) | 칸 종류 SVG 아이콘 5종(eq-weapon·armor·trinket·staff·cloak) 공유, 개별 그림 없음 | 없음 — 이름·효과(`data_items.js`)가 설정. 모양 한 줄 필요 | 3 | `items/cloak_shadow.png` | 1 |
| `armor_blackiron` | 흑철 갑주 | 몬스터 방어구 · 전설 (장비 화면 7장부터) | 128×128 투명(표시 48~64px). 등급 테두리·색은 코드 | 상태 1(강화 +n 표시·잠금은 코드) | 칸 종류 SVG 아이콘 5종(eq-weapon·armor·trinket·staff·cloak) 공유, 개별 그림 없음 | 없음 — 이름·효과(`data_items.js`)가 설정. 모양 한 줄 필요 | 2 | `items/armor_blackiron.png` | 1 |
| `lunch` | 버섯 도시락 | 몬스터 장신구 · 평범 · 효과가 설계만이라 드롭에서 빠져 있음(off) (장비 화면 2장부터) | 128×128 투명(표시 48~64px). 등급 테두리·색은 코드 | 상태 1(강화 +n 표시·잠금은 코드) | 칸 종류 SVG 아이콘 5종(eq-weapon·armor·trinket·staff·cloak) 공유, 개별 그림 없음 | 없음 — 이름·효과(`data_items.js`)가 설정. 모양 한 줄 필요 | 3 | `items/lunch.png` | 1 |
| `pebble` | 행운의 조약돌 | 몬스터 장신구 · 평범 · 효과가 설계만이라 드롭에서 빠져 있음(off) (장비 화면 2장부터) | 128×128 투명(표시 48~64px). 등급 테두리·색은 코드 | 상태 1(강화 +n 표시·잠금은 코드) | 칸 종류 SVG 아이콘 5종(eq-weapon·armor·trinket·staff·cloak) 공유, 개별 그림 없음 | 없음 — 이름·효과(`data_items.js`)가 설정. 모양 한 줄 필요 | 3 | `items/pebble.png` | 1 |
| `headband_red` | 붉은 머리띠 | 몬스터 장신구 · 좋은 · 효과가 설계만이라 드롭에서 빠져 있음(off) (장비 화면 3장부터) | 128×128 투명(표시 48~64px). 등급 테두리·색은 코드 | 상태 1(강화 +n 표시·잠금은 코드) | 칸 종류 SVG 아이콘 5종(eq-weapon·armor·trinket·staff·cloak) 공유, 개별 그림 없음 | 없음 — 이름·효과(`data_items.js`)가 설정. 모양 한 줄 필요 | 3 | `items/headband_red.png` | 1 |
| `gloves_work` | 일꾼의 장갑 | 몬스터 장신구 · 좋은 (장비 화면 3장부터) | 128×128 투명(표시 48~64px). 등급 테두리·색은 코드 | 상태 1(강화 +n 표시·잠금은 코드) | 칸 종류 SVG 아이콘 5종(eq-weapon·armor·trinket·staff·cloak) 공유, 개별 그림 없음 | 없음 — 이름·효과(`data_items.js`)가 설정. 모양 한 줄 필요 | 1 | `items/gloves_work.png` | 1 |
| `bracelet_friend` | 우정 팔찌 | 몬스터 장신구 · 좋은 · 효과가 설계만이라 드롭에서 빠져 있음(off) (장비 화면 3장부터) | 128×128 투명(표시 48~64px). 등급 테두리·색은 코드 | 상태 1(강화 +n 표시·잠금은 코드) | 칸 종류 SVG 아이콘 5종(eq-weapon·armor·trinket·staff·cloak) 공유, 개별 그림 없음 | 없음 — 이름·효과(`data_items.js`)가 설정. 모양 한 줄 필요 | 3 | `items/bracelet_friend.png` | 1 |
| `bell` | 방울 | 몬스터 장신구 · 좋은 · 효과가 설계만이라 드롭에서 빠져 있음(off) (장비 화면 4장부터) | 128×128 투명(표시 48~64px). 등급 테두리·색은 코드 | 상태 1(강화 +n 표시·잠금은 코드) | 칸 종류 SVG 아이콘 5종(eq-weapon·armor·trinket·staff·cloak) 공유, 개별 그림 없음 | 없음 — 이름·효과(`data_items.js`)가 설정. 모양 한 줄 필요 | 3 | `items/bell.png` | 1 |
| `shoes_light` | 가벼운 신발 | 몬스터 장신구 · 희귀 (장비 화면 5장부터) | 128×128 투명(표시 48~64px). 등급 테두리·색은 코드 | 상태 1(강화 +n 표시·잠금은 코드) | 칸 종류 SVG 아이콘 5종(eq-weapon·armor·trinket·staff·cloak) 공유, 개별 그림 없음 | 없음 — 이름·효과(`data_items.js`)가 설정. 모양 한 줄 필요 | 2 | `items/shoes_light.png` | 1 |
| `necklace_mana` | 마석 목걸이 | 몬스터 장신구 · 희귀 · 효과가 설계만이라 드롭에서 빠져 있음(off) (장비 화면 6장부터) | 128×128 투명(표시 48~64px). 등급 테두리·색은 코드 | 상태 1(강화 +n 표시·잠금은 코드) | 칸 종류 SVG 아이콘 5종(eq-weapon·armor·trinket·staff·cloak) 공유, 개별 그림 없음 | 없음 — 이름·효과(`data_items.js`)가 설정. 모양 한 줄 필요 | 3 | `items/necklace_mana.png` | 1 |
| `seal_king` | 왕의 인장 | 몬스터 장신구 · 전설 · 효과가 설계만이라 드롭에서 빠져 있음(off) (장비 화면 9장부터) | 128×128 투명(표시 48~64px). 등급 테두리·색은 코드 | 상태 1(강화 +n 표시·잠금은 코드) | 칸 종류 SVG 아이콘 5종(eq-weapon·armor·trinket·staff·cloak) 공유, 개별 그림 없음 | 없음 — 이름·효과(`data_items.js`)가 설정. 모양 한 줄 필요 | 3 | `items/seal_king.png` | 1 |
| `pot_toby` | 토비의 냄비 방패 | 몬스터 방어구 · 좋은 · 보스 고유품 (장비 화면 1장부터) | 128×128 투명(표시 48~64px). 등급 테두리·색은 코드 | 상태 1(강화 +n 표시·잠금은 코드) | 칸 종류 SVG 아이콘 5종(eq-weapon·armor·trinket·staff·cloak) 공유, 개별 그림 없음 | `CA\f8_cast\toby.png` + `S1_rookie_trio_sheet.png` | 1 | `items/pot_toby.png` | 1 |
| `crossbow_greta` | 그레타의 그물 석궁 | 몬스터 무기 · 희귀 · 보스 고유품 (장비 화면 2장부터) | 128×128 투명(표시 48~64px). 등급 테두리·색은 코드 | 상태 1(강화 +n 표시·잠금은 코드) | 칸 종류 SVG 아이콘 5종(eq-weapon·armor·trinket·staff·cloak) 공유, 개별 그림 없음 | `CA\f8_cast\greta.png` + `S2_bounty_greta_sheet.png` | 1 | `items/crossbow_greta.png` | 1 |
| `boots_nina` | 니나의 그림자 장화 | 몬스터 장신구 · 희귀 · 보스 고유품 (장비 화면 3장부터) | 128×128 투명(표시 48~64px). 등급 테두리·색은 코드 | 상태 1(강화 +n 표시·잠금은 코드) | 칸 종류 SVG 아이콘 5종(eq-weapon·armor·trinket·staff·cloak) 공유, 개별 그림 없음 | `CA\r22\Y5_nina_sheet.png` | 1 | `items/boots_nina.png` | 1 |
| `hat_ortia` | 오르티아의 고깔모자 | 집사 장신구 · 희귀 · 보스 고유품 (장비 화면 4장부터) | 128×128 투명(표시 48~64px). 등급 테두리·색은 코드 | 상태 1(강화 +n 표시·잠금은 코드) | 칸 종류 SVG 아이콘 5종(eq-weapon·armor·trinket·staff·cloak) 공유, 개별 그림 없음 | `CA\r22\Y3_ortia_sheet.png` | 2 | `items/hat_ortia.png` | 1 |
| `ledger` | 감찰의 장부 | 집사 장신구 · 희귀 · 보스 고유품 (장비 화면 5장부터) | 128×128 투명(표시 48~64px). 등급 테두리·색은 코드 | 상태 1(강화 +n 표시·잠금은 코드) | 칸 종류 SVG 아이콘 5종(eq-weapon·armor·trinket·staff·cloak) 공유, 개별 그림 없음 | 없음 — 헤스터 설정부터(설계만) | 3 | `items/ledger.png` | 1 |
| `axe_dorgan` | 도르간의 대도끼 | 몬스터 무기 · 전설 · 보스 고유품 (장비 화면 6장부터) | 128×128 투명(표시 48~64px). 등급 테두리·색은 코드 | 상태 1(강화 +n 표시·잠금은 코드) | 칸 종류 SVG 아이콘 5종(eq-weapon·armor·trinket·staff·cloak) 공유, 개별 그림 없음 | 없음 — 도르간 설정부터(설계만) | 3 | `items/axe_dorgan.png` | 1 |
| `shard_holy` | 성검의 파편 | 집사 지팡이 · 전설 · 보스 고유품 (장비 화면 7장부터) | 128×128 투명(표시 48~64px). 등급 테두리·색은 코드 | 상태 1(강화 +n 표시·잠금은 코드) | 칸 종류 SVG 아이콘 5종(eq-weapon·armor·trinket·staff·cloak) 공유, 개별 그림 없음 | `CA\r22\Y1_arto_sheet.png`(성검) | 2 | `items/shard_holy.png` | 1 |
| `rosary` | 성녀의 묵주 | 몬스터 장신구 · 전설 · 보스 고유품 (장비 화면 8장부터) | 128×128 투명(표시 48~64px). 등급 테두리·색은 코드 | 상태 1(강화 +n 표시·잠금은 코드) | 칸 종류 SVG 아이콘 5종(eq-weapon·armor·trinket·staff·cloak) 공유, 개별 그림 없음 | `CA\r22\Y2_seraphina_sheet.png` | 2 | `items/rosary.png` | 1 |
| `banner` | 왕국 연합의 군기 | 집사 장신구 · 전설 · 보스 고유품 (장비 화면 9장부터) | 128×128 투명(표시 48~64px). 등급 테두리·색은 코드 | 상태 1(강화 +n 표시·잠금은 코드) | 칸 종류 SVG 아이콘 5종(eq-weapon·armor·trinket·staff·cloak) 공유, 개별 그림 없음 | 없음 — 왕국 연합 설정부터(설계만) | 3 | `items/banner.png` | 1 |

---

## 7. E 캐릭터 — 설정·정본 유무로 나눔

공통(모든 캐릭터 행): 방향 1(앞 3/4 SE 정본 + SW 좌우 반전, 위쪽 임시 — S-15) · 납품 = 1024² 정본 1장(+무기 분리 장수) · 부품·리그 json은 레인 스크립트로 파생 · 상태는 조각 코드 트윈(통그림은 down 정도)

### 7.1 정본이 있고 게임 폴더에도 있음 — 추가 포즈만 필요(설정 불필요)

이미 `assets/game/chars/`에 있는 것: 라카즈엘·벨(조각 11~12 + 얼굴 3 + 운반·누움·앉기), 고블린·도적·전사·성직자(Mob 부품 + `whole`), 슬라임(`slime.png` 104×81 한 장). 새로 필요한 포즈만 적는다.

| 코드 id | 한국어 이름 | 역할 | 칸·크기(w×h)·화면 높이 | 방향·상태 | 지금 코드의 임시 그림 | 디자인 근거 | 우선 | 끼울 파일 | 장수 |
|---|---|---|---|---|---|---|:-:|---|--:|
| `rak (추가)` | 라카즈엘 — 채집 동작 | 밤 채집(곡괭이질). 지금은 팔 휘두르기 + Graphics 곡괭이 | 팔 조각·도구는 기존 2× 규격(rak_arm_*.png 계열), 도구 한 장 ≈ 60×90 | 추가 2: `rak_arm_pick`(곡괭이 든 팔) · `rak_tool_pickaxe`(도구) | Graphics 곡괭이(draw.js drawPick)를 팔에 붙임 | 정본 `CA\f4_rak27\rak27_a.png` + `CA\f16_parts_plus\rak\`(조각·pivots.json). 동작 수치 `docs/research/LIGHT_MOTION_RECIPES_2026-11-15.md` 2.3 | 1 | `chars/rak_arm_pick.png · rak_tool_pickaxe.png` | 2 |
| `bel (추가)` | 벨 — 업혀 가는 자세(납치) | 납치범 등에 업힌 벨. 지금은 벨 조각을 등 위에 코드로 얹음 | 통그림 ≈ 180×140(rak_down 187×124급, 2×) | 추가 2: `bel_carried`(업힌 벨) · `warrior_carry_bel`(벨을 업은 전사 상체) | bel 조각 코드 합성 | 정본 `CA\f7_lineup\bel.png`·`CA\f16_parts_plus\bel\` | 1 | `chars/bel_carried.png · warrior_carry_bel.png` | 2 |
| `goblin_down` | 고블린 — 누운 그림 | 쓰러짐. 지금은 몸을 −86° 눕히는 코드(입간판 문제) | 통그림 ≈ 190×125(2×), 앵커 = 바닥 중심 | 추가 1(통그림) | `spin = -86` 코드 회전(view.js poseMob) | 정본 `CA\f7_lineup\goblin.png` 기준 | 1 | `chars/goblin_down.png` | 1 |
| `thief_down` | 도적 — 누운 그림 | 쓰러짐. 지금은 몸을 −86° 눕히는 코드(입간판 문제) | 통그림 ≈ 190×125(2×), 앵커 = 바닥 중심 | 추가 1(통그림) | `spin = -86` 코드 회전(view.js poseMob) | 정본 `CA\f7_lineup\thief.png` 기준 | 1 | `chars/thief_down.png` | 1 |
| `warrior_down` | 전사 — 누운 그림 | 쓰러짐. 지금은 몸을 −86° 눕히는 코드(입간판 문제) | 통그림 ≈ 190×125(2×), 앵커 = 바닥 중심 | 추가 1(통그림) | `spin = -86` 코드 회전(view.js poseMob) | 정본 `CA\f7_lineup\warrior.png` 기준 | 1 | `chars/warrior_down.png` | 1 |
| `cleric_down` | 성직자 — 누운 그림 | 쓰러짐. 지금은 몸을 −86° 눕히는 코드(입간판 문제) | 통그림 ≈ 190×125(2×), 앵커 = 바닥 중심 | 추가 1(통그림) | `spin = -86` 코드 회전(view.js poseMob) | 정본 `CA\f7_lineup\cleric.png` 기준 | 1 | `chars/cleric_down.png` | 1 |

### 7.2 디자인 시트·화풍 시험본이 있음 — 필드 정본으로 만들기만 하면 됨

필드 화풍 시험본(f8_cast: 토비·모모·덩크·그레타·시즈카·브론가르·미라주 7명)과 디자인 시트(r22 Y1~Y5, S3·S4 몬스터, r18 사천왕)가 있다. 시트는 옛 애니풍 일러스트라 **디자인(옷·색·표식)만 따르고, 필드 화풍은 `rak27_a.png`·`f7_lineup` 기준**이다(DECISIONS 2.1 「디자인」). f8_cast는 빈손 1회 생성 시험본이라 부품 분리·무기 분리가 남았다.

| 코드 id | 한국어 이름 | 역할 | 칸·크기(w×h)·화면 높이 | 방향·상태 | 지금 코드의 임시 그림 | 디자인 근거 | 우선 | 끼울 파일 | 장수 |
|---|---|---|---|---|---|---|:-:|---|--:|
| `bat` | 박쥐 | 정찰 지원. 어두운 터에서도 봄. 날개 폭이 몸보다 큼. 구인/획득 2장부터 | 화면 높이 54 (90 × 코드 scale 0.60) | 방향 1(SE 정본, SW 반전, 위쪽 SE 임시 S-15). 정지 부품만(idle·walk은 코드) / 만들 것: 한 장(날개 펼침 + 접힘 2자세) | 도적 그림 + 보라 틴트, scale 0.6 | `NGA\01_concept\sheets\S4_monsters_sheet_b.png` 박쥐(큰 귀·털뭉치, 옛 애니풍 — 디자인만) + 화풍은 f4 A/f7 | 1 | `chars/bat_*.png + bat.json` | 1 · 파생부품 1 |
| `imp` | 임프 | 사수. 불장난(보라 피부·뿔·작은 날개·불꽃). 구인/획득 2장부터 | 화면 높이 63 (90 × 코드 scale 0.70) | 방향 1(SE 정본, SW 반전, 위쪽 SE 임시 S-15). 정지 부품만(idle·walk은 코드) / 만들 것: Mob 부품 6 · 후순위 down(누운 그림) | 고블린 그림 + 붉은 틴트, scale 0.7 | `S3_monsters_sheet_a.png` 임프(옛 애니풍 — 디자인만) + 화풍은 f4 A/f7 | 1 | `chars/imp_*.png + imp.json` | 1 (+1) · 파생부품 6 |
| `skel` | 해골 병사 | 되살리기. 먹지도 자지도 않는 방패 — 녹슨 투구·칼·방패. 구인/획득 4장부터 | 화면 높이 81 (90 × 코드 scale 0.90) | 방향 1(SE 정본, SW 반전, 위쪽 SE 임시 S-15). 정지 부품만(idle·walk은 코드) / 만들 것: Mob 부품 6 + 칼·방패 분리 · 후순위 down(누운 그림) | 전사 그림 + 상아색 틴트, scale 0.9 | `S4_monsters_sheet_b.png` 해골 병사(옛 애니풍 — 디자인만) | 2 | `chars/skel_*.png + skel.json` | 2 (+1) · 파생부품 6 |
| `toby` | 토비 | 단골 신참 3인조 리더(1장 승급전). 소년 검사 + 냄비 뚜껑 방패 + 큰 깃털 모자. 붕대 국면 | 화면 높이 약 86 (f8 배치값 0.95 기준 [추측]) | 방향 1(SE 정본, SW 반전, 위쪽 SE 임시 S-15). 정지 부품만(idle·walk은 코드) / 이름 있는 적 = 정본 + 무기 분리(검·냄비 방패) + 후순위 down | 도적·전사·성직자 그림 + 틴트(정예 크기 ×1.15는 코드) | `CA\f8_cast\toby.png`(필드 화풍 시험본) + `NGA\01_concept\sheets\S1_rookie_trio_sheet.png` | 1 | `chars/toby_*.png + toby.json` | 2 (+1) · 파생부품 6 |
| `momo` | 모모 | 3인조 견습 마법사. 큰 안경·보라 모자 로브, 마법서(필드에서는 뺌) | 화면 높이 약 83 (f8 배치값 0.92 기준 [추측]) | 방향 1(SE 정본, SW 반전, 위쪽 SE 임시 S-15). 정지 부품만(idle·walk은 코드) / 이름 있는 적 = 정본 + 무기 분리(마법서) + 후순위 down | 도적·전사·성직자 그림 + 틴트(정예 크기 ×1.15는 코드) | `CA\f8_cast\momo.png` + S1 시트 | 1 | `chars/momo_*.png + momo.json` | 2 (+1) · 파생부품 6 |
| `dunk` | 덩크 | 3인조 짐꾼. 큰 배낭·나무 도끼. 보물만 보면 눈이 반짝 | 화면 높이 약 99 (f8 배치값 1.10 기준 [추측]) | 방향 1(SE 정본, SW 반전, 위쪽 SE 임시 S-15). 정지 부품만(idle·walk은 코드) / 이름 있는 적 = 정본 + 무기 분리(나무 도끼·배낭) + 후순위 down | 도적·전사·성직자 그림 + 틴트(정예 크기 ×1.15는 코드) | `CA\f8_cast\dunk.png` + S1 시트 | 1 | `chars/dunk_*.png + dunk.json` | 2 (+1) · 파생부품 6 |
| `greta` | 그레타 | 2장 현상금 사냥꾼. 석궁·그물, 허리에 수배서 | 화면 높이 약 90 (f8 배치값 1.00 기준 [추측]) | 방향 1(SE 정본, SW 반전, 위쪽 SE 임시 S-15). 정지 부품만(idle·walk은 코드) / 이름 있는 적 = 정본 + 무기 분리(석궁) + 후순위 down | 도적·전사·성직자 그림 + 틴트(정예 크기 ×1.15는 코드) | `CA\f8_cast\greta.png` + `NGA\01_concept\sheets\S2_bounty_greta_sheet.png`. 그레타 귀·표식은 Q-17 확인 | 1 | `chars/greta_*.png + greta.json` | 2 (+1) · 파생부품 6 |
| `nina` | 니나 | 3장 도적(여자). 도약·분신, 마검 그람몬을 허리에 참 | 화면 높이 약 90 (f8 배치값 1.00 기준 [추측]) | 방향 1(SE 정본, SW 반전, 위쪽 SE 임시 S-15). 정지 부품만(idle·walk은 코드) / 이름 있는 적 = 정본 + 무기 분리(단검) + 후순위 down | 도적·전사·성직자 그림 + 틴트(정예 크기 ×1.15는 코드) | `CA\r22\Y5_nina_sheet.png`(시트만, 필드 시험본 없음) | 1 | `chars/nina_*.png + nina.json` | 2 (+1) · 파생부품 6 |
| `garet` | 가렛 | 4장 전사. 돌진·칸막이 부숨, 밀리지 않음 | 화면 높이 약 99 (f8 배치값 1.10 기준 [추측]) | 방향 1(SE 정본, SW 반전, 위쪽 SE 임시 S-15). 정지 부품만(idle·walk은 코드) / 이름 있는 적 = 정본 + 무기 분리(방패·칼) + 후순위 down | 도적·전사·성직자 그림 + 틴트(정예 크기 ×1.15는 코드) | `CA\r22\Y4_garet_sheet.png`(시트만) | 2 | `chars/garet_*.png + garet.json` | 2 (+1) · 파생부품 6 |
| `ortia` | 오르티아 | 4장 마법사. 운석으로 장치·무리를 침 | 화면 높이 약 81 (f8 배치값 0.90 기준 [추측]) | 방향 1(SE 정본, SW 반전, 위쪽 SE 임시 S-15). 정지 부품만(idle·walk은 코드) / 이름 있는 적 = 정본 + 무기 분리(지팡이) + 후순위 down | 도적·전사·성직자 그림 + 틴트(정예 크기 ×1.15는 코드) | `CA\r22\Y3_ortia_sheet.png`(시트만) | 2 | `chars/ortia_*.png + ortia.json` | 2 (+1) · 파생부품 6 |
| `arto` | 아르토 | 용사(5~6장). 둘레 베기·성검 일섬 | 화면 높이 약 99 (f8 배치값 1.10 기준 [추측]) | 방향 1(SE 정본, SW 반전, 위쪽 SE 임시 S-15). 정지 부품만(idle·walk은 코드) / 이름 있는 적 = 정본 + 무기 분리(큰 성검) + 후순위 down | 도적·전사·성직자 그림 + 틴트(정예 크기 ×1.15는 코드) | `CA\r22\Y1_arto_sheet.png`(시트만) | 2 | `chars/arto_*.png + arto.json` | 2 (+1) · 파생부품 6 |
| `seraphina` | 세라피나 | 성녀. 성역을 깔고 쓰러진 용사를 한 번 일으킴 | 화면 높이 약 90 (f8 배치값 1.00 기준 [추측]) | 방향 1(SE 정본, SW 반전, 위쪽 SE 임시 S-15). 정지 부품만(idle·walk은 코드) / 이름 있는 적 = 정본 + 무기 분리(지팡이) + 후순위 down | 도적·전사·성직자 그림 + 틴트(정예 크기 ×1.15는 코드) | `CA\r22\Y2_seraphina_sheet.png`(시트만) | 2 | `chars/seraphina_*.png + seraphina.json` | 2 (+1) · 파생부품 6 |
| `shizuka` | 시즈카 | 사천왕. 선택 설계(결투 방·소식). 검은 포니테일·부러진 뿔·남색 하오리 | 화면 높이 약 90~104 [추측] | 방향 1(SE 정본, SW 반전, 위쪽 SE 임시 S-15). 정지 부품만(idle·walk은 코드) / 정본 + 후순위 down | 없음(구현 안 됨, 설계만 ○) | `CA\f8_cast\shizuka.png` + `CA\r18\U1_shizuka_sheet.png`(C-21 통과) | 3 | `chars/shizuka_*.png` | 1 (+1) · 파생부품 6 |
| `brongar` | 브론가르 | 사천왕. 선택 설계. 주황 머리·양뿔·철 어깨갑 | 화면 높이 약 90~104 [추측] | 방향 1(SE 정본, SW 반전, 위쪽 SE 임시 S-15). 정지 부품만(idle·walk은 코드) / 정본 + 후순위 down | 없음(구현 안 됨, 설계만 ○) | `CA\f8_cast\brongar.png` + `U2_brongar_sheet.png` | 3 | `chars/brongar_*.png` | 1 (+1) · 파생부품 6 |
| `mirage` | 미라주 | 사천왕. 선택 설계. 반가면·연보라 머리·이마 녹색 뿔 | 화면 높이 약 90~104 [추측] | 방향 1(SE 정본, SW 반전, 위쪽 SE 임시 S-15). 정지 부품만(idle·walk은 코드) / 정본 + 후순위 down | 없음(구현 안 됨, 설계만 ○) | `CA\f8_cast\mirage.png` + `U3_mirage_sheet.png` | 3 | `chars/mirage_*.png` | 1 (+1) · 파생부품 6 |

### 7.3 계열 변형 — 정본은 있으나 변형 설정 한 줄이 필요함

같은 종의 진화·변종이다. 기존 정본(고블린·슬라임)을 화풍 입력으로 쓰고 **변형 점(색·장신구·크기) 설정 한 줄을 먼저 정하면** 바로 그릴 수 있다. 설정 없이 임시 틴트 그림으로 반복하지 않는다(K-04).

| 코드 id | 한국어 이름 | 역할 | 칸·크기(w×h)·화면 높이 | 방향·상태 | 지금 코드의 임시 그림 | 디자인 근거 | 우선 | 끼울 파일 | 장수 |
|---|---|---|---|---|---|---|:-:|---|--:|
| `scout` | 고블린 척후 | 고블린 변형(빠름·뒤로 돌아 침). 파란 두건·가벼운 차림 [추측: 설정 한 줄 필요]. 구인/획득 2장부터 | 화면 높이 70 (90 × 코드 scale 0.78) | 방향 1(SE 정본, SW 반전, 위쪽 SE 임시 S-15). 정지 부품만(idle·walk은 코드) / 만들 것: Mob 부품 6 · 후순위 down(누운 그림) | 고블린 그림 + 파란 틴트, scale 0.78 | 정본 `CA\f7_lineup\goblin.png`(계열 기준) | 1 | `chars/scout_*.png + scout.json` | 1 (+1) · 파생부품 6 |
| `pslime` | 독 슬라임 | 슬라임 변형(초록 + 독 방울). 구인/획득 3장부터 | 화면 높이 90 (90 × 코드 scale 1.00) | 방향 1(SE 정본, SW 반전, 위쪽 SE 임시 S-15). 정지 부품만(idle·walk은 코드) / 만들 것: 한 장 | 슬라임 그림 + 초록 틴트 | 정본 `CA\f7_lineup\slime.png`(계열 기준) | 1 | `chars/pslime_*.png + pslime.json` | 1 · 파생부품 1 |
| `bigslime` | 큰 슬라임 | 슬라임 진화(Lv3 + 마석 1). 2배 크기. 진화·탄생으로 얻음(연구 진화·알 품기) | 화면 높이 135 (90 × 코드 scale 1.50) [S-08 큰 몬스터] | 방향 1(SE 정본, SW 반전, 위쪽 SE 임시 S-15). 정지 부품만(idle·walk은 코드) / 만들 것: 한 장 | 슬라임 scale 1.5 | 정본 `CA\f7_lineup\slime.png` + 크기 `CA\f14_big_monster\scale_board.png`(2배=180px 추천) | 2 | `chars/bigslime_*.png + bigslime.json` | 1 · 파생부품 1 |
| `hob` | 홉고블린 | 고블린 진화. 센 싸움꾼. 진화·탄생으로 얻음(연구 진화·알 품기) | 화면 높이 92 (90 × 코드 scale 1.02) | 방향 1(SE 정본, SW 반전, 위쪽 SE 임시 S-15). 정지 부품만(idle·walk은 코드) / 만들 것: Mob 부품 6 · 후순위 down(누운 그림) | 고블린 + 살구 틴트, scale 1.02 | 정본 `CA\f7_lineup\goblin.png` | 2 | `chars/hob_*.png + hob.json` | 1 (+1) · 파생부품 6 |
| `kingslime` | 킹 슬라임 | 상위 진화. 큰 맷집, 셋을 삼킴. 2배. 구인/획득 6장부터 | 화면 높이 180 (90 × 코드 scale 2.00) [S-08 큰 몬스터] | 방향 1(SE 정본, SW 반전, 위쪽 SE 임시 S-15). 정지 부품만(idle·walk은 코드) / 만들 것: 한 장 | 슬라임 + 금색 틴트, scale 2.0 | 정본 `slime.png` + `f14_big_monster\scale_board.png` | 2 | `chars/kingslime_*.png + kingslime.json` | 1 · 파생부품 1 |
| `gobcap` | 고블린 대장 | 상위 진화. 나팔로 무리를 몰아침. 구인/획득 6장부터 | 화면 높이 106 (90 × 코드 scale 1.18) | 방향 1(SE 정본, SW 반전, 위쪽 SE 임시 S-15). 정지 부품만(idle·walk은 코드) / 만들 것: Mob 부품 6 · 후순위 down(누운 그림) | 고블린 + 금 틴트, scale 1.18 | 정본 `goblin.png` | 2 | `chars/gobcap_*.png + gobcap.json` | 1 (+1) · 파생부품 6 |

### 7.4 설정(디자인)부터 정해야 함 — 시트도 정본도 없음

CHARACTERS.md·시트 폴더에 설정이 없는 것들이다. **그림 전에 설정(한 문장·역할·무기·실루엣 표식·대표색)부터** 정한다. 새 직업 7종·헤스터·도르간·왕국 연합은 코드에 아직 없어 우선순위 3이다.

| 코드 id | 한국어 이름 | 역할 | 칸·크기(w×h)·화면 높이 | 방향·상태 | 지금 코드의 임시 그림 | 디자인 근거 | 우선 | 끼울 파일 | 장수 |
|---|---|---|---|---|---|---|:-:|---|--:|
| `spider` | 거미 | 지원. 거미줄로 줄을 묶고 벽을 탐. 구인/획득 3장부터 | 화면 높이 67 (90 × 코드 scale 0.74) | 방향 1(SE 정본, SW 반전, 위쪽 SE 임시 S-15). 정지 부품만(idle·walk은 코드) / 만들 것: 한 장 | 슬라임 그림 + 회색 틴트, scale 0.74 | 없음 — 설정부터 | 1 | `chars/spider_*.png + spider.json` | 1 · 파생부품 1 |
| `swolf` | 그림자 늑대 | 탄생(시체 2·마석 1). 물어 끌어오는 추격자. 구인/획득 5장부터 | 화면 높이 88 (90 × 코드 scale 0.98) | 방향 1(SE 정본, SW 반전, 위쪽 SE 임시 S-15). 정지 부품만(idle·walk은 코드) / 만들 것: 한 장 | 도적 그림 + 남색 틴트 | 없음 — 설정부터 | 2 | `chars/swolf_*.png + swolf.json` | 1 · 파생부품 1 |
| `gargoyle` | 가고일 | 제작. 석상처럼 서 있다 급강하. 구인/획득 6장부터 | 화면 높이 110 (90 × 코드 scale 1.22) | 방향 1(SE 정본, SW 반전, 위쪽 SE 임시 S-15). 정지 부품만(idle·walk은 코드) / 만들 것: 한 장 | 전사 그림 + 회색 틴트, scale 1.22 | 없음 — 설정부터 | 2 | `chars/gargoyle_*.png + gargoyle.json` | 1 · 파생부품 1 |
| `ogre` | 동굴 오우거 | 보육실 탄생. 큰 한 방. 진화·탄생으로 얻음(연구 진화·알 품기) | 화면 높이 119 (90 × 코드 scale 1.32) [S-08 큰 몬스터] | 방향 1(SE 정본, SW 반전, 위쪽 SE 임시 S-15). 정지 부품만(idle·walk은 코드) / 만들 것: Mob 부품 6 · 후순위 down(누운 그림) | 고블린 + 연두 틴트, scale 1.32 | 없음 — 설정부터(크기 시험만 `CA\f14_big_monster\golem.png`) | 2 | `chars/ogre_*.png + ogre.json` | 1 (+1) · 파생부품 6 |
| `wraith` | 그림자 | 탄생(고블린 척후 진화). 뒤치기 2배. 진화·탄생으로 얻음(연구 진화·알 품기) | 화면 높이 83 (90 × 코드 scale 0.92) | 방향 1(SE 정본, SW 반전, 위쪽 SE 임시 S-15). 정지 부품만(idle·walk은 코드) / 만들 것: 한 장 | 슬라임 + 보라 틴트 | 없음 — 설정부터 | 2 | `chars/wraith_*.png + wraith.json` | 1 · 파생부품 1 |
| `mino` | 미노타우로스 | 구인 320골드(7장). 돌진·줄 안의 적을 한꺼번에 밂. 큰 몬스터. 구인/획득 7장부터 | 화면 높이 126 (90 × 코드 scale 1.40) [S-08 큰 몬스터] | 방향 1(SE 정본, SW 반전, 위쪽 SE 임시 S-15). 정지 부품만(idle·walk은 코드) / 만들 것: Mob 부품 6 · 후순위 down(누운 그림) | 전사 + 갈색 틴트, scale 1.4 | 없음 — 설정부터 | 2 | `chars/mino_*.png + mino.json` | 1 (+1) · 파생부품 6 |
| `fallen` | 타락 기사 | 탄생·승급. 동료의 피해를 대신 받음. 구인/획득 7장부터 | 화면 높이 101 (90 × 코드 scale 1.12) | 방향 1(SE 정본, SW 반전, 위쪽 SE 임시 S-15). 정지 부품만(idle·walk은 코드) / 만들 것: Mob 부품 6 · 후순위 down(누운 그림) | 전사 + 보라 틴트, scale 1.12 | 없음 — 설정부터 | 2 | `chars/fallen_*.png + fallen.json` | 1 (+1) · 파생부품 6 |
| `lich` | 리치 | 탄생. 망자를 일으킴. 사수. 구인/획득 8장부터 | 화면 높이 94 (90 × 코드 scale 1.05) | 방향 1(SE 정본, SW 반전, 위쪽 SE 임시 S-15). 정지 부품만(idle·walk은 코드) / 만들 것: Mob 부품 6 · 후순위 down(누운 그림) | 성직자 + 청록 틴트, scale 1.05 | 없음 — 설정부터 | 2 | `chars/lich_*.png + lich.json` | 1 (+1) · 파생부품 6 |
| `mage` | 마법사 | 보이는 장치를 멀리서 부수고 뭉친 무리에 광역 마법(지팡이). 학회 파티 | 화면 높이 87 (90 × 코드 scale 0.97) | 방향 1(SE 정본, SW 반전, 위쪽 SE 임시 S-15). 정지 부품만(idle·walk은 코드) / Mob 부품 6 + 지팡이 분리 | 성직자 그림 + 보라 틴트 | 없음 — 설정부터(CHARACTERS: 마법사는 아직 그리지 않음). 이름 있는 오르티아 시트 `CA\r22\Y3_ortia_sheet.png`와 구분되게 | 1 | `chars/mage_*.png + mage.json` | 2 (+1) · 파생부품 6 |
| `sapper` | 공병 | 칸막이·장치를 부수고 바위를 뚫음(곡괭이·화약) | 화면 높이 88 (90 × 코드 scale 0.98) | 방향 1(SE 정본, SW 반전, 위쪽 SE 임시 S-15). 정지 부품만(idle·walk은 코드) / Mob 부품 6 + 곡괭이 분리 | 전사 그림 + 황토 틴트 | 없음 — 설정부터 | 1 | `chars/sapper_*.png + sapper.json` | 2 (+1) · 파생부품 6 |
| `archer` | 궁수 | 멀리서 몬스터를 쏘고 물러남(활) | 화면 높이 86 (90 × 코드 scale 0.95) | 방향 1(SE 정본, SW 반전, 위쪽 SE 임시 S-15). 정지 부품만(idle·walk은 코드) / Mob 부품 6 + 활 분리 | 도적 그림 + 연두 틴트 | 없음 — 설정부터. 그레타(석궁) 시트 `CA\s2` 계열과 구분 | 1 | `chars/archer_*.png + archer.json` | 2 (+1) · 파생부품 6 |
| `hero` | 용사(일반 지망생) | 휘둘러 여럿을 벰. 큰 성검, 방패 없음(X-01). 아르토와 별개 일반 직업 용사 | 화면 높이 99 (90 × 코드 scale 1.10) | 방향 1(SE 정본, SW 반전, 위쪽 SE 임시 S-15). 정지 부품만(idle·walk은 코드) / Mob 부품 6 + 성검 분리 | 전사 그림 + 금색 틴트, scale 1.1 | 아르토 시트 `CA\r22\Y1_arto_sheet.png`에서 파생할지 [추측 — 사용자·PM 결정 필요]. 일반 용사 설정은 없음 | 2 | `chars/hero_*.png + hero.json` | 2 (+1) · 파생부품 6 |
| `job_암살자` | 암살자 | 새 직업 7종 중 하나(RELEASE_DESIGN 4장: 코드에는 아직 없음 — 설계만 ○) | 화면 높이 약 90 | 방향 1(SE 정본, SW 반전, 위쪽 SE 임시 S-15). 정지 부품만(idle·walk은 코드) | 없음(구현 안 됨) | 없음 — 설정부터 | 3 | `chars/<id>_*.png` | 1 (+1) · 파생부품 6 |
| `job_연금술사` | 연금술사 | 새 직업 7종 중 하나(RELEASE_DESIGN 4장: 코드에는 아직 없음 — 설계만 ○) | 화면 높이 약 90 | 방향 1(SE 정본, SW 반전, 위쪽 SE 임시 S-15). 정지 부품만(idle·walk은 코드) | 없음(구현 안 됨) | 없음 — 설정부터 | 3 | `chars/<id>_*.png` | 1 (+1) · 파생부품 6 |
| `job_파성추조` | 파성추조 | 새 직업 7종 중 하나(RELEASE_DESIGN 4장: 코드에는 아직 없음 — 설계만 ○) | 화면 높이 약 90 | 방향 1(SE 정본, SW 반전, 위쪽 SE 임시 S-15). 정지 부품만(idle·walk은 코드) | 없음(구현 안 됨) | 없음 — 설정부터 | 3 | `chars/<id>_*.png` | 1 (+1) · 파생부품 6 |
| `job_음유시인` | 음유시인 | 새 직업 7종 중 하나(RELEASE_DESIGN 4장: 코드에는 아직 없음 — 설계만 ○) | 화면 높이 약 90 | 방향 1(SE 정본, SW 반전, 위쪽 SE 임시 S-15). 정지 부품만(idle·walk은 코드) | 없음(구현 안 됨) | 없음 — 설정부터 | 3 | `chars/<id>_*.png` | 1 (+1) · 파생부품 6 |
| `job_성기사` | 성기사 | 새 직업 7종 중 하나(RELEASE_DESIGN 4장: 코드에는 아직 없음 — 설계만 ○) | 화면 높이 약 90 | 방향 1(SE 정본, SW 반전, 위쪽 SE 임시 S-15). 정지 부품만(idle·walk은 코드) | 없음(구현 안 됨) | 없음 — 설정부터 | 3 | `chars/<id>_*.png` | 1 (+1) · 파생부품 6 |
| `job_심문관` | 심문관 | 새 직업 7종 중 하나(RELEASE_DESIGN 4장: 코드에는 아직 없음 — 설계만 ○) | 화면 높이 약 90 | 방향 1(SE 정본, SW 반전, 위쪽 SE 임시 S-15). 정지 부품만(idle·walk은 코드) | 없음(구현 안 됨) | 없음 — 설정부터 | 3 | `chars/<id>_*.png` | 1 (+1) · 파생부품 6 |
| `job_사냥개 조련사` | 사냥개 조련사 | 새 직업 7종 중 하나(RELEASE_DESIGN 4장: 코드에는 아직 없음 — 설계만 ○) | 화면 높이 약 90 | 방향 1(SE 정본, SW 반전, 위쪽 SE 임시 S-15). 정지 부품만(idle·walk은 코드) | 없음(구현 안 됨) | 없음 — 설정부터 | 3 | `chars/<id>_*.png` | 1 (+1) · 파생부품 6 |
| `hester` | 헤스터 | 5장 길드 총마스터(궁수). 표적 지시·지도 공개·증원 호출 — 설계만 ○ | 화면 높이 약 90 (f8 배치값 1.00 기준 [추측]) | 방향 1(SE 정본, SW 반전, 위쪽 SE 임시 S-15). 정지 부품만(idle·walk은 코드) / 이름 있는 적 = 정본 + 무기 분리(활) + 후순위 down | 없음(구현 안 됨) | 없음 — 설정부터 | 3 | `chars/hester_*.png + hester.json` | 2 (+1) · 파생부품 6 |
| `dorgan` | 도르간 | 6장 용병왕(전사). 파성 돌격·웃돈 — 설계만 ○ | 화면 높이 약 103 (f8 배치값 1.15 기준 [추측]) | 방향 1(SE 정본, SW 반전, 위쪽 SE 임시 S-15). 정지 부품만(idle·walk은 코드) / 이름 있는 적 = 정본 + 무기 분리(대도끼) + 후순위 down | 없음(구현 안 됨) | 없음 — 설정부터 | 3 | `chars/dorgan_*.png + dorgan.json` | 2 (+1) · 파생부품 6 |
| `kingdom_final` | 왕국 연합(9장 최종전 3국면) | 최종전 적. 설계만 ○ | 미정 | 미정 | 없음 | 없음 — 설정부터(9장 최종전 설계 확정 후) | 3 | `chars/…` | 1 |

---

## 8. F 이펙트·머리 위 표시

기존 자산: 그림자 `misc/shadow.png`(160×64) 외 없음. 소리와 달리 이펙트 구조가 코드(`fx.js`)에 이미 있어 **그림은 스프라이트 시트만 끼운다.** 예고 칸 위의 「차오르는 마름모」·피해 숫자·체력 막대는 코드로 유지한다.

| 코드 id | 한국어 이름 | 역할 | 칸·크기(w×h)·화면 높이 | 방향·상태 | 지금 코드의 임시 그림 | 디자인 근거 | 우선 | 끼울 파일 | 장수 |
|---|---|---|---|---|---|---|:-:|---|--:|
| `fx_charge` | 합동 돌격 (스킬) | 토비: 줄 4칸 돌격 먼지줄 | 정사각 프레임 시트: 프레임 128×128 × 4~6 가로 이어 붙임(2× 납품 시 256×256 프레임). 원·고리·그러데이션 발광 금지(M-07), 각진 파편·줄·흰색+어두운 외곽+강조색 하나 | 시전 전(예고는 코드) · 발동 = 시트 1장에 모음(프레임 4~6) | Graphics 줄·마름모(draw_k1.js drawFxK1 · fx.js) + 예고 칸 코드 | 없음 — 설정부터(연출 한 줄은 이 표). 스킬 수치·모양 `data.js SKILLS` | 1 | `fx/fx_charge.png` | 1 |
| `fx_bandage` | 응급 붕대 (스킬) | 토비: 붕대 감기 아이콘+흰 줄 | 정사각 프레임 시트: 프레임 128×128 × 4~6 가로 이어 붙임(2× 납품 시 256×256 프레임). 원·고리·그러데이션 발광 금지(M-07), 각진 파편·줄·흰색+어두운 외곽+강조색 하나 | 시전 전(예고는 코드) · 발동 = 시트 1장에 모음(프레임 4~6) | Graphics 줄·마름모(draw_k1.js drawFxK1 · fx.js) + 예고 칸 코드 | 없음 — 설정부터(연출 한 줄은 이 표). 스킬 수치·모양 `data.js SKILLS` | 1 | `fx/fx_bandage.png` | 1 |
| `fx_smoke` | 연막 (스킬) | 그레타·니나·도적 정예: 회색 연기 덩어리(원 금지: 각진 구름) | 정사각 프레임 시트: 프레임 128×128 × 4~6 가로 이어 붙임(2× 납품 시 256×256 프레임). 원·고리·그러데이션 발광 금지(M-07), 각진 파편·줄·흰색+어두운 외곽+강조색 하나 | 시전 전(예고는 코드) · 발동 = 시트 1장에 모음(프레임 4~6) | Graphics 줄·마름모(draw_k1.js drawFxK1 · fx.js) + 예고 칸 코드 | 없음 — 설정부터(연출 한 줄은 이 표). 스킬 수치·모양 `data.js SKILLS` | 1 | `fx/fx_smoke.png` | 1 |
| `fx_jamwave` | 무력화 파동 (스킬) | 그레타: 함정 멈춤 파동(원형 금지 — 부채꼴·줄) | 정사각 프레임 시트: 프레임 128×128 × 4~6 가로 이어 붙임(2× 납품 시 256×256 프레임). 원·고리·그러데이션 발광 금지(M-07), 각진 파편·줄·흰색+어두운 외곽+강조색 하나 | 시전 전(예고는 코드) · 발동 = 시트 1장에 모음(프레임 4~6) | Graphics 줄·마름모(draw_k1.js drawFxK1 · fx.js) + 예고 칸 코드 | 없음 — 설정부터(연출 한 줄은 이 표). 스킬 수치·모양 `data.js SKILLS` | 1 | `fx/fx_jamwave.png` | 1 |
| `fx_snare` | 올가미 덫 (스킬) | 그레타: 바닥 덫 + 줄 | 정사각 프레임 시트: 프레임 128×128 × 4~6 가로 이어 붙임(2× 납품 시 256×256 프레임). 원·고리·그러데이션 발광 금지(M-07), 각진 파편·줄·흰색+어두운 외곽+강조색 하나 | 시전 전(예고는 코드) · 발동 = 시트 1장에 모음(프레임 4~6) | Graphics 줄·마름모(draw_k1.js drawFxK1 · fx.js) + 예고 칸 코드 | 없음 — 설정부터(연출 한 줄은 이 표). 스킬 수치·모양 `data.js SKILLS` | 1 | `fx/fx_snare.png` | 1 |
| `fx_leap` | 그림자 도약 (스킬) | 니나: 도약 궤적 줄 + 착지 먼지 | 정사각 프레임 시트: 프레임 128×128 × 4~6 가로 이어 붙임(2× 납품 시 256×256 프레임). 원·고리·그러데이션 발광 금지(M-07), 각진 파편·줄·흰색+어두운 외곽+강조색 하나 | 시전 전(예고는 코드) · 발동 = 시트 1장에 모음(프레임 4~6) | Graphics 줄·마름모(draw_k1.js drawFxK1 · fx.js) + 예고 칸 코드 | 없음 — 설정부터(연출 한 줄은 이 표). 스킬 수치·모양 `data.js SKILLS` | 1 | `fx/fx_leap.png` | 1 |
| `fx_decoy` | 분신 (스킬) | 니나: 분신 흰 잔상 | 정사각 프레임 시트: 프레임 128×128 × 4~6 가로 이어 붙임(2× 납품 시 256×256 프레임). 원·고리·그러데이션 발광 금지(M-07), 각진 파편·줄·흰색+어두운 외곽+강조색 하나 | 시전 전(예고는 코드) · 발동 = 시트 1장에 모음(프레임 4~6) | Graphics 줄·마름모(draw_k1.js drawFxK1 · fx.js) + 예고 칸 코드 | 없음 — 설정부터(연출 한 줄은 이 표). 스킬 수치·모양 `data.js SKILLS` | 1 | `fx/fx_decoy.png` | 1 |
| `fx_bash` | 방패 돌진 (스킬) | 가렛: 줄 5칸 충돌 줄·파편 | 정사각 프레임 시트: 프레임 128×128 × 4~6 가로 이어 붙임(2× 납품 시 256×256 프레임). 원·고리·그러데이션 발광 금지(M-07), 각진 파편·줄·흰색+어두운 외곽+강조색 하나 | 시전 전(예고는 코드) · 발동 = 시트 1장에 모음(프레임 4~6) | Graphics 줄·마름모(draw_k1.js drawFxK1 · fx.js) + 예고 칸 코드 | 없음 — 설정부터(연출 한 줄은 이 표). 스킬 수치·모양 `data.js SKILLS` | 2 | `fx/fx_bash.png` | 1 |
| `fx_meteor` | 운석 (스킬) | 오르티아: 낙하 운석 + 충돌 파편 3×3 | 정사각 프레임 시트: 프레임 128×128 × 4~6 가로 이어 붙임(2× 납품 시 256×256 프레임). 원·고리·그러데이션 발광 금지(M-07), 각진 파편·줄·흰색+어두운 외곽+강조색 하나 | 시전 전(예고는 코드) · 발동 = 시트 1장에 모음(프레임 4~6) | Graphics 줄·마름모(draw_k1.js drawFxK1 · fx.js) + 예고 칸 코드 | 없음 — 설정부터(연출 한 줄은 이 표). 스킬 수치·모양 `data.js SKILLS` | 2 | `fx/fx_meteor.png` | 1 |
| `fx_whirl` | 회전 베기 (스킬) | 가렛·아르토: 둘레 베기 호(원 금지 — 칼날 선 4) | 정사각 프레임 시트: 프레임 128×128 × 4~6 가로 이어 붙임(2× 납품 시 256×256 프레임). 원·고리·그러데이션 발광 금지(M-07), 각진 파편·줄·흰색+어두운 외곽+강조색 하나 | 시전 전(예고는 코드) · 발동 = 시트 1장에 모음(프레임 4~6) | Graphics 줄·마름모(draw_k1.js drawFxK1 · fx.js) + 예고 칸 코드 | 없음 — 설정부터(연출 한 줄은 이 표). 스킬 수치·모양 `data.js SKILLS` | 2 | `fx/fx_whirl.png` | 1 |
| `fx_sanctuary` | 성역 (스킬) | 세라피나: 바닥 성역 문양(마름모 문양, 원 금지) | 정사각 프레임 시트: 프레임 128×128 × 4~6 가로 이어 붙임(2× 납품 시 256×256 프레임). 원·고리·그러데이션 발광 금지(M-07), 각진 파편·줄·흰색+어두운 외곽+강조색 하나 | 시전 전(예고는 코드) · 발동 = 시트 1장에 모음(프레임 4~6) | Graphics 줄·마름모(draw_k1.js drawFxK1 · fx.js) + 예고 칸 코드 | 없음 — 설정부터(연출 한 줄은 이 표). 스킬 수치·모양 `data.js SKILLS` | 2 | `fx/fx_sanctuary.png` | 1 |
| `fx_blast` | 화염구 (스킬) | 마법사·정예: 화염구 + 폭발 파편 | 정사각 프레임 시트: 프레임 128×128 × 4~6 가로 이어 붙임(2× 납품 시 256×256 프레임). 원·고리·그러데이션 발광 금지(M-07), 각진 파편·줄·흰색+어두운 외곽+강조색 하나 | 시전 전(예고는 코드) · 발동 = 시트 1장에 모음(프레임 4~6) | Graphics 줄·마름모(draw_k1.js drawFxK1 · fx.js) + 예고 칸 코드 | 없음 — 설정부터(연출 한 줄은 이 표). 스킬 수치·모양 `data.js SKILLS` | 1 | `fx/fx_blast.png` | 1 |
| `fx_beam` | 성검 일섬 (스킬) | 아르토: 줄 6칸 빛 베기 | 정사각 프레임 시트: 프레임 128×128 × 4~6 가로 이어 붙임(2× 납품 시 256×256 프레임). 원·고리·그러데이션 발광 금지(M-07), 각진 파편·줄·흰색+어두운 외곽+강조색 하나 | 시전 전(예고는 코드) · 발동 = 시트 1장에 모음(프레임 4~6) | Graphics 줄·마름모(draw_k1.js drawFxK1 · fx.js) + 예고 칸 코드 | 없음 — 설정부터(연출 한 줄은 이 표). 스킬 수치·모양 `data.js SKILLS` | 2 | `fx/fx_beam.png` | 1 |
| `fx_shieldup` | 방패 올리기 (스킬) | 전사 정예: 방패 막기 번쩍 | 정사각 프레임 시트: 프레임 128×128 × 4~6 가로 이어 붙임(2× 납품 시 256×256 프레임). 원·고리·그러데이션 발광 금지(M-07), 각진 파편·줄·흰색+어두운 외곽+강조색 하나 | 시전 전(예고는 코드) · 발동 = 시트 1장에 모음(프레임 4~6) | Graphics 줄·마름모(draw_k1.js drawFxK1 · fx.js) + 예고 칸 코드 | 없음 — 설정부터(연출 한 줄은 이 표). 스킬 수치·모양 `data.js SKILLS` | 1 | `fx/fx_shieldup.png` | 1 |
| `fx_healpulse` | 치유 파동 (스킬) | 성직자 정예: 치유 십자 파편(원 금지) | 정사각 프레임 시트: 프레임 128×128 × 4~6 가로 이어 붙임(2× 납품 시 256×256 프레임). 원·고리·그러데이션 발광 금지(M-07), 각진 파편·줄·흰색+어두운 외곽+강조색 하나 | 시전 전(예고는 코드) · 발동 = 시트 1장에 모음(프레임 4~6) | Graphics 줄·마름모(draw_k1.js drawFxK1 · fx.js) + 예고 칸 코드 | 없음 — 설정부터(연출 한 줄은 이 표). 스킬 수치·모양 `data.js SKILLS` | 1 | `fx/fx_healpulse.png` | 1 |
| `fx_aimshot` | 저격 (스킬) | 궁수 정예: 줄 5칸 예고선 + 화살 | 정사각 프레임 시트: 프레임 128×128 × 4~6 가로 이어 붙임(2× 납품 시 256×256 프레임). 원·고리·그러데이션 발광 금지(M-07), 각진 파편·줄·흰색+어두운 외곽+강조색 하나 | 시전 전(예고는 코드) · 발동 = 시트 1장에 모음(프레임 4~6) | Graphics 줄·마름모(draw_k1.js drawFxK1 · fx.js) + 예고 칸 코드 | 없음 — 설정부터(연출 한 줄은 이 표). 스킬 수치·모양 `data.js SKILLS` | 1 | `fx/fx_aimshot.png` | 1 |
| `fx_volley` | 연사 (스킬) | 궁수 정예: 연속 화살 줄 4칸 | 정사각 프레임 시트: 프레임 128×128 × 4~6 가로 이어 붙임(2× 납품 시 256×256 프레임). 원·고리·그러데이션 발광 금지(M-07), 각진 파편·줄·흰색+어두운 외곽+강조색 하나 | 시전 전(예고는 코드) · 발동 = 시트 1장에 모음(프레임 4~6) | Graphics 줄·마름모(draw_k1.js drawFxK1 · fx.js) + 예고 칸 코드 | 없음 — 설정부터(연출 한 줄은 이 표). 스킬 수치·모양 `data.js SKILLS` | 1 | `fx/fx_volley.png` | 1 |
| `fx_keg` | 화약통 (스킬) | 공병 정예: 화약통 + 3×3 폭발 파편 | 정사각 프레임 시트: 프레임 128×128 × 4~6 가로 이어 붙임(2× 납품 시 256×256 프레임). 원·고리·그러데이션 발광 금지(M-07), 각진 파편·줄·흰색+어두운 외곽+강조색 하나 | 시전 전(예고는 코드) · 발동 = 시트 1장에 모음(프레임 4~6) | Graphics 줄·마름모(draw_k1.js drawFxK1 · fx.js) + 예고 칸 코드 | 없음 — 설정부터(연출 한 줄은 이 표). 스킬 수치·모양 `data.js SKILLS` | 2 | `fx/fx_keg.png` | 1 |
| `fx_frostseal` | 서리 봉쇄 (스킬) | 마법사 정예: 함정 위 서리 결정 | 정사각 프레임 시트: 프레임 128×128 × 4~6 가로 이어 붙임(2× 납품 시 256×256 프레임). 원·고리·그러데이션 발광 금지(M-07), 각진 파편·줄·흰색+어두운 외곽+강조색 하나 | 시전 전(예고는 코드) · 발동 = 시트 1장에 모음(프레임 4~6) | Graphics 줄·마름모(draw_k1.js drawFxK1 · fx.js) + 예고 칸 코드 | 없음 — 설정부터(연출 한 줄은 이 표). 스킬 수치·모양 `data.js SKILLS` | 2 | `fx/fx_frostseal.png` | 1 |
| `fx_flash` | 작은 일섬 (스킬) | 용사 정예: 줄 4칸 베기 | 정사각 프레임 시트: 프레임 128×128 × 4~6 가로 이어 붙임(2× 납품 시 256×256 프레임). 원·고리·그러데이션 발광 금지(M-07), 각진 파편·줄·흰색+어두운 외곽+강조색 하나 | 시전 전(예고는 코드) · 발동 = 시트 1장에 모음(프레임 4~6) | Graphics 줄·마름모(draw_k1.js drawFxK1 · fx.js) + 예고 칸 코드 | 없음 — 설정부터(연출 한 줄은 이 표). 스킬 수치·모양 `data.js SKILLS` | 2 | `fx/fx_flash.png` | 1 |
| `fx_hit_slash` | 타격 — 베기 | 칼 타격 스파크(선 방사) | 정사각 프레임 시트: 프레임 128×128 × 4~6 가로 이어 붙임(2× 납품 시 256×256 프레임). 원·고리·그러데이션 발광 금지(M-07), 각진 파편·줄·흰색+어두운 외곽+강조색 하나 | 시트 1장(프레임 4~6) | Graphics 도형(fx.js·draw2.js drawIce/drawFlame) | 없음 — 설정부터(M-07 이펙트 취향 `docs/DECISIONS.md` M-07) | 1 | `fx/fx_hit_slash.png` | 1 |
| `fx_hit_blunt` | 타격 — 둔기 | 둔기 타격 충격 파편 | 정사각 프레임 시트: 프레임 128×128 × 4~6 가로 이어 붙임(2× 납품 시 256×256 프레임). 원·고리·그러데이션 발광 금지(M-07), 각진 파편·줄·흰색+어두운 외곽+강조색 하나 | 시트 1장(프레임 4~6) | Graphics 도형(fx.js·draw2.js drawIce/drawFlame) | 없음 — 설정부터(M-07 이펙트 취향 `docs/DECISIONS.md` M-07) | 1 | `fx/fx_hit_blunt.png` | 1 |
| `fx_hit_magic` | 타격 — 마법 | 마법 타격 각진 불꽃 | 정사각 프레임 시트: 프레임 128×128 × 4~6 가로 이어 붙임(2× 납품 시 256×256 프레임). 원·고리·그러데이션 발광 금지(M-07), 각진 파편·줄·흰색+어두운 외곽+강조색 하나 | 시트 1장(프레임 4~6) | Graphics 도형(fx.js·draw2.js drawIce/drawFlame) | 없음 — 설정부터(M-07 이펙트 취향 `docs/DECISIONS.md` M-07) | 1 | `fx/fx_hit_magic.png` | 1 |
| `fx_dust_land` | 착지 먼지 | 착지·돌진 먼지(원형 금지, 납작한 덩어리) | 정사각 프레임 시트: 프레임 128×128 × 4~6 가로 이어 붙임(2× 납품 시 256×256 프레임). 원·고리·그러데이션 발광 금지(M-07), 각진 파편·줄·흰색+어두운 외곽+강조색 하나 | 시트 1장(프레임 4~6) | Graphics 도형(fx.js·draw2.js drawIce/drawFlame) | 없음 — 설정부터(M-07 이펙트 취향 `docs/DECISIONS.md` M-07) | 1 | `fx/fx_dust_land.png` | 1 |
| `fx_ore_shard` | 채집 파편 | 광맥 파편 4~6개 + 흙먼지(Y-12) | 정사각 프레임 시트: 프레임 128×128 × 4~6 가로 이어 붙임(2× 납품 시 256×256 프레임). 원·고리·그러데이션 발광 금지(M-07), 각진 파편·줄·흰색+어두운 외곽+강조색 하나 | 시트 1장(프레임 4~6) | Graphics 도형(fx.js·draw2.js drawIce/drawFlame) | 없음 — 설정부터(M-07 이펙트 취향 `docs/DECISIONS.md` M-07) | 1 | `fx/fx_ore_shard.png` | 1 |
| `fx_flame` | 불꽃 루프 | 횃불·화염 분사·불붙음 공통 루프 4프레임 | 정사각 프레임 시트: 프레임 128×128 × 4~6 가로 이어 붙임(2× 납품 시 256×256 프레임). 원·고리·그러데이션 발광 금지(M-07), 각진 파편·줄·흰색+어두운 외곽+강조색 하나 | 시트 1장(프레임 4~6) | Graphics 도형(fx.js·draw2.js drawIce/drawFlame) | 없음 — 설정부터(M-07 이펙트 취향 `docs/DECISIONS.md` M-07) | 1 | `fx/fx_flame.png` | 1 |
| `fx_bolt` | 마법 탄 | 라카즈엘 탄(뾰족 마름모 + 꼬리, 방향 회전은 코드) | 정사각 프레임 시트: 프레임 128×128 × 4~6 가로 이어 붙임(2× 납품 시 256×256 프레임). 원·고리·그러데이션 발광 금지(M-07), 각진 파편·줄·흰색+어두운 외곽+강조색 하나 | 시트 1장(프레임 4~6) | Graphics 도형(fx.js·draw2.js drawIce/drawFlame) | 없음 — 설정부터(M-07 이펙트 취향 `docs/DECISIONS.md` M-07) | 1 | `fx/fx_bolt.png` | 1 |
| `fx_shock` | 충격파 | 둥근 고리 금지(M-07). 줄·파편형 방향 충격 | 정사각 프레임 시트: 프레임 128×128 × 4~6 가로 이어 붙임(2× 납품 시 256×256 프레임). 원·고리·그러데이션 발광 금지(M-07), 각진 파편·줄·흰색+어두운 외곽+강조색 하나 | 시트 1장(프레임 4~6) | Graphics 도형(fx.js·draw2.js drawIce/drawFlame) | 없음 — 설정부터(M-07 이펙트 취향 `docs/DECISIONS.md` M-07) | 1 | `fx/fx_shock.png` | 1 |
| `fx_hand_slam` | 손 내려꽂기 | 손이 내려찍는 충격 파편 | 정사각 프레임 시트: 프레임 128×128 × 4~6 가로 이어 붙임(2× 납품 시 256×256 프레임). 원·고리·그러데이션 발광 금지(M-07), 각진 파편·줄·흰색+어두운 외곽+강조색 하나 | 시트 1장(프레임 4~6) | Graphics 도형(fx.js·draw2.js drawIce/drawFlame) | 없음 — 설정부터(M-07 이펙트 취향 `docs/DECISIONS.md` M-07) | 2 | `fx/fx_hand_slam.png` | 1 |
| `fx_ice` | 얼음 상태 겹침 | 얼음 결정 덮개(투명) | 정사각 프레임 시트: 프레임 128×128 × 4~6 가로 이어 붙임(2× 납품 시 256×256 프레임). 원·고리·그러데이션 발광 금지(M-07), 각진 파편·줄·흰색+어두운 외곽+강조색 하나 | 시트 1장(프레임 4~6) | Graphics 도형(fx.js·draw2.js drawIce/drawFlame) | 없음 — 설정부터(M-07 이펙트 취향 `docs/DECISIONS.md` M-07) | 1 | `fx/fx_ice.png` | 1 |
| `fx_poison` | 독 상태 | 독 방울·초록 연기 | 정사각 프레임 시트: 프레임 128×128 × 4~6 가로 이어 붙임(2× 납품 시 256×256 프레임). 원·고리·그러데이션 발광 금지(M-07), 각진 파편·줄·흰색+어두운 외곽+강조색 하나 | 시트 1장(프레임 4~6) | Graphics 도형(fx.js·draw2.js drawIce/drawFlame) | 없음 — 설정부터(M-07 이펙트 취향 `docs/DECISIONS.md` M-07) | 2 | `fx/fx_poison.png` | 1 |
| `fx_burn` | 불붙음 상태 | 몸에 붙은 불(fx_flame 재사용 가능) | 정사각 프레임 시트: 프레임 128×128 × 4~6 가로 이어 붙임(2× 납품 시 256×256 프레임). 원·고리·그러데이션 발광 금지(M-07), 각진 파편·줄·흰색+어두운 외곽+강조색 하나 | 시트 1장(프레임 4~6) | Graphics 도형(fx.js·draw2.js drawIce/drawFlame) | 없음 — 설정부터(M-07 이펙트 취향 `docs/DECISIONS.md` M-07) | 2 | `fx/fx_burn.png` | 1 |
| `tele_cell` | 예고 칸 — 위험 | 적 기술이 칠 칸(빨강 마름모). 차오르는 안쪽 마름모는 코드 | 256×128(2×) 마름모 문양 1장, 틴트·알파는 코드 | 상태 1(진행도 = 코드) | 빨간 반투명 마름모 + 흰 외곽(view.js drawDanger) | 없음 — 설정부터 | 1 | `fx/tele_cell.png` | 1 |
| `zone_cell` | 치유 지대 칸 | 세라피나 성역 등 지대(초록) | 256×128 | 상태 1 | 초록 반투명 마름모 | 없음 — 설정부터 | 2 | `fx/zone_cell.png` | 1 |
| `path_arrow` | 이동 경로 화살표 | 모험가 이동 경로(Y-36). 페이드 인·아웃은 코드. 성향별 색 = 코드 틴트 | 128×64, 앵커 = 칸 중심 | 방향 4(SE·NE + 반전) | 선 Graphics(경로 표시) | 없음 — 설정부터 | 1 | `fx/path_arrow_{SE,NE}.png` | 2 |
| `icon_goal_treasure` | 머리 위 목적 아이콘 — 보물 | 모험가 머리 위 목적 표시(판정 질문 4). 금화·보석 | 96×96(2×), 표시 약 36px | 상태 1 | Graphics 보석·왕관(draw2.js drawGoalIcon) | 없음 — 설정부터 | 1 | `ui/icon_goal_treasure.png` | 1 |
| `icon_goal_hunt` | 머리 위 목적 아이콘 — 사냥 | 모험가 머리 위 목적 표시(판정 질문 4). 칼가죽·이빨 | 96×96(2×), 표시 약 36px | 상태 1 | Graphics 보석·왕관(draw2.js drawGoalIcon) | 없음 — 설정부터 | 1 | `ui/icon_goal_hunt.png` | 1 |
| `icon_goal_raid` | 머리 위 목적 아이콘 — 약탈 | 모험가 머리 위 목적 표시(판정 질문 4). 자루·손 | 96×96(2×), 표시 약 36px | 상태 1 | Graphics 보석·왕관(draw2.js drawGoalIcon) | 없음 — 설정부터 | 1 | `ui/icon_goal_raid.png` | 1 |
| `icon_goal_crown` | 머리 위 목적 아이콘 — 마왕 | 모험가 머리 위 목적 표시(판정 질문 4). 왕관(붉은색) | 96×96(2×), 표시 약 36px | 상태 1 | Graphics 보석·왕관(draw2.js drawGoalIcon) | 없음 — 설정부터 | 1 | `ui/icon_goal_crown.png` | 1 |
| `icon_sack` | 머리 위 훔친 자루 | 훔친 뒤 달아나는 표시 | 96×96 | 상태 1 | Graphics 자루(draw.js drawSack) | 없음 — 설정부터 | 1 | `ui/icon_sack.png` | 1 |
| `emote_alert` | 감정 표시 — 느낌표 ! | 90px에서 얼굴 대신 읽히는 표시(M-09). 말풍선 위 팝업 | 64×64(2×), 표시 약 28px | 상태 1 | Graphics 도형(draw2.js drawZzz 등) | `S3`/`S4` 시트의 감정 기호(옛 애니풍 — 모양만) | 1 | `ui/emote_alert.png` | 1 |
| `emote_sweat` | 감정 표시 — 땀방울 | 90px에서 얼굴 대신 읽히는 표시(M-09). 말풍선 위 팝업 | 64×64(2×), 표시 약 28px | 상태 1 | Graphics 도형(draw2.js drawZzz 등) | `S3`/`S4` 시트의 감정 기호(옛 애니풍 — 모양만) | 1 | `ui/emote_sweat.png` | 1 |
| `emote_note` | 감정 표시 — 음표 ♪ | 90px에서 얼굴 대신 읽히는 표시(M-09). 말풍선 위 팝업 | 64×64(2×), 표시 약 28px | 상태 1 | Graphics 도형(draw2.js drawZzz 등) | `S3`/`S4` 시트의 감정 기호(옛 애니풍 — 모양만) | 1 | `ui/emote_note.png` | 1 |
| `emote_zzz` | 감정 표시 — 졸음 Zzz | 90px에서 얼굴 대신 읽히는 표시(M-09). 말풍선 위 팝업 | 64×64(2×), 표시 약 28px | 상태 1 | Graphics 도형(draw2.js drawZzz 등) | `S3`/`S4` 시트의 감정 기호(옛 애니풍 — 모양만) | 1 | `ui/emote_zzz.png` | 1 |
| `emote_anger` | 감정 표시 — 화남 표시 | 90px에서 얼굴 대신 읽히는 표시(M-09). 말풍선 위 팝업 | 64×64(2×), 표시 약 28px | 상태 1 | Graphics 도형(draw2.js drawZzz 등) | `S3`/`S4` 시트의 감정 기호(옛 애니풍 — 모양만) | 1 | `ui/emote_anger.png` | 1 |

---

## 9. G UI — 로고와 주요 아이콘(우선순위 낮음)

UI 아이콘 191개는 SVG로 이미 동작한다. 함정·방·직업 아이콘은 B·A·E 그림을 줄여 자동 파생하는 것을 권한다. 피해 숫자 글꼴·한글 글꼴은 그림이 아니라 라이선스 확인 문제(FABLE_ASSET_INVENTORY 8·11장)라 이 표에서 뺀다.

| 코드 id | 한국어 이름 | 역할 | 칸·크기(w×h)·화면 높이 | 방향·상태 | 지금 코드의 임시 그림 | 디자인 근거 | 우선 | 끼울 파일 | 장수 |
|---|---|---|---|---|---|---|:-:|---|--:|
| `logo_main` | 게임 로고(타이틀) | 「마왕성 키우기」(가제 — 이름 변경 시 다시). 가로형 | 1024×384 투명 (표시 약 640 폭) [추측] | 1 | 글자(CSS/Graphics) | 없음 — 이름(Q-08 가제) 확정 후 | 2 | `ui/logo_main.png` | 1 |
| `logo_mark` | 로고 마크(작은 아이콘) | 파비콘·로딩·창 모서리 | 256×256 | 1 | 없음 | 없음 — 로고와 함께 | 2 | `ui/logo_mark.png` | 1 |
| `title_bg` | 타이틀 배경 | 타이틀 키아트 | 1920×1080 | 1 | 코드 배경 | `CA\s1\K1_keyart_throne.png`(옛 애니풍, 구도만) | 3 | `ui/title_bg.png` | 1 |
| `icons_res` | 자원 아이콘 세트(10) | 마력·골드·버섯·돌·철광석·마석·전리품·시체·요리·술. 지금은 SVG 24×24 — 최종 그림으로 교체 가능 | 64×64 ×10 (표시 20~28px) | 10장 세트 | `src/ui/icons.js` SVG(191개 중) | I1 `CA\s3\I1_resource_icons.png`(11종, 불투명 → 투명 재작업) | 2 | `ui/res_{mana,gold,food,stone,ore,gem,loot,corpse,dish,ale}.png` | 10 |
| `icons_derived` | 함정·방·직업 아이콘(파생) | 함정 23·방 20·직업 14 아이콘은 B·A·E 그림을 줄여 자동 생성 — 별도 그림 필요 없음 | — | 자동 파생 | SVG 아이콘 191개 | B·A·E 완성본 | 3 | `ui/*.png(스크립트)` | 0 |

---

## 10. 못 한 것 · 확인하지 않은 것 · 그림 전에 정할 것

- **그림을 한 장도 보지 않았다:** 이 표는 코드·md·시트 파일 구조와 몇 장의 이미지(`f8_cast\cast_lineup_preview.png`, `S3·S4_monsters_sheet`)를 보고 만들었다. 설비·함정 시트(`s3\I2_traps_sheet.png`)와 r22 용사 시트는 열어 보지 않고 문서의 설명만 따랐다.
- **캔버스 크기 중 [추측]은 조립 시험으로 확정한다**(벽 76×136, 문틀 160×150, 문 128×110 등).
- **우선순위의 장 기준**은 코드 `chapter`(0부터)·연구 `chapter`·장비 `chapter`(1부터)다. 직업(마법사·공병·궁수)이 몇 장부터 파티에 나오는지는 `CAMPAIGN_10H.md` 웨이브 표를 끝까지 읽지 못해 **[추측] 1~3장으로 둠.**
- 몬스터 「버섯 정령」(`S4` 시트)은 코드 `MONSTERS`에 없어 이 표에서 뺐다. 미믹은 함정 `mimic`에 들어 있다.
- 사천왕·헤스터·도르간·왕국 연합은 「선택 설계·설계만(○)」이라 우선 3이다(RELEASE_DESIGN 4장).
- **사용자 판정이 필요한 것(이 표가 정할 수 없음):** 화풍 확정(Q-01)·큰 몬스터 2배(Q-02)·잡몹 한 장 vs 부품(M-08 보류)·벨 귀·케이프 색(Q-17). 지금 표는 **추천(시험 기준)대로** 썼다.
- 정본 폴더 규칙(K-21): 완성본은 `C:\NewGameAssets\`에 두고 `assets/manifest.json`에 한 줄씩 적은 뒤 `scripts/sync-assets.py`로 `assets/game/`에 옮긴다. 임시 폴더에만 두지 않는다. 저장소에 큰 원본을 넣지 않는다.
