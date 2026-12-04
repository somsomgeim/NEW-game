# C판 → B판 이관 대장 (2026-11-23, 설계 레인)

- 계기: Y-342 → 기획서 2판 2장 표 「설계 정비」 둘째 줄(C판 이관 대장). 관문 = **사용자 확인**. 구현 없음.
- **원칙**
  - 옛 C판 콘텐츠는 **글·그림·설정을 옮기고, 규칙은 B판에 맞게 다시 만든다. C판 코드는 읽기만**[Y-248].
  - **예전 판 좋은 것 먼저, 퇴보 금지**(사용자 11-22, 메모리 「예전 판 좋은 것 먼저」): 새 판에 없는데 예전 판에 있던 좋은 조작·그림·소리는 먼저 목록에 올리고 가져온다. 똑같이 베끼지 않아도 되지만 나빠지면 안 된다.
  - 결정으로 버린 것은 다시 넣지 않는다(기획서 2판 17절).
- **판 이름**
  - **C판** = 마지막 예전 시제품. worktree `C:/Users/JAEWAN/.t3/worktrees/new-game-lab/t3-6f16846b-7faadf8052cee4fe`, 브랜치 `prototype/q37-ankle`(`10c9517`). 아래 경로 `O:/…`는 이 worktree 뿌리다. 같은 줄기 앞선 판 `t3-f2dd6839…`(`prototype/day3-v1`)·`t3-1d587412…`(`prototype/q37-r2`)도 있으나 q37-ankle을 기준으로 본다.
  - **B판(지금 판)** = worktree `t3-d7bf35d6-7f376297d3180711`, 브랜치 `m0/overnight-impl`(`054add06`), `m0/sim`·`m0/web`. 아래 경로 `N:/…`는 이 worktree 뿌리다.
- 읽은 것: 11-22 읽기 전용 조사 `C:/ArcaneScratch/old-vs-m0-1122/INVENTORY.md`(가져올 것 15·애매한 것 11·버린 것 15, 이 대장의 바탕), 지금 판 `N:/m0/web/README.md`(B15·B20·B21·B23·C1~C10·E1~E8 되살리기 기록), 지금 판·예전 판 `assets` 목록, 예전 판 `docs/CAMPAIGN_10H.md`·`docs/text/T_FINAL/REVIEW_2026-11-16.md`, 기획서 2판, 결정 색인 Y-181·Y-248·Y-306·Y-319~Y-332.
- **확인 범위:** 파일 목록·README·grep으로 봤다. 두 판을 띄워 화면을 나란히 보지는 않았다(문서 레인, 서버 금지). 「가져옴(끝)」은 README·파일 존재로 판단했고 화면 품질 판정이 아니다.
- **열**: 무엇 / 어디 있나(C판 경로) / 지금 판 상태 / 가져오나 / 언제 / 근거.
  - 가져오나: **끝** = 이미 가져옴 · **가져옴** = 아직, 가져온다 · **글만** = 글·설정만, 규칙·코드는 B판으로 다시 · **버림** = 결정으로 뺌 · **⚠ 결정 필요**.
  - 언제: **M0** = 이미 들어감 · **M1-a** 기지 켜기 · **M1-b** 1장 상용 마감 · **M2**(1~3장) · **M3**(4~9장) · **M4**(출시) · **M5**(샌드박스).

---

## 0. 사용자가 정할 것 (큰 것 3)

1. **0장(튜토리얼 스테이지)을 되살리나** ⛔(Y-172 ↔ Y-39·Y-96)
   - C판에는 0장 「해 보며 배우는 튜토리얼 스테이지」와 스포트라이트 안내(`O:/src/mod/tutor.js`·`spotlight.js`)가 있었다[Y-39·Y-131]. 「0장부터 / 1장부터」 건너뛰기 갈래도 있었다[Y-96].
   - B판 M0은 0장을 건너뛰고 첫날 안내 3줄로 시작했다[Y-172]. 지금 판은 `tutorial.mjs`(한 번에 한 줄, 해 보면 다음 줄)와 `reveal.mjs`(기능 하나씩 보이기)로 1장 1일째 안에서 가르친다.
   - **추천: 0장을 따로 되살리지 않고, 1장 1~3일 안에서 가르친다.** 판이 끊기지 않는 지금 흐름(Y-292)을 지키고, C판 0장의 글·순서(무엇을 먼저 쥐여 주나)만 옮긴다. 그러면 Y-96 「튜토리얼 건너뛰기」는 「안내 끄기」로 바뀐다(지금 판 메뉴에 있음).
2. **M1-b에서 예전 그림(이펙트 46·방 장식 94 등)을 먼저 끼우나, 아트 디렉션으로 새로 맞추나**
   - Y-181·K-53: 있는 그림 다시 쓰기. Y-306: 미감·마감(이펙트 품질·UI 한 벌·빛)은 「재밌다」 판정 뒤 한 번에, `ART_DIRECTION_2026-11-22.md` 9장 묶음으로. Y-342 ③: M1-b 아트 레인은 M1-a와 병렬.
   - **추천: 있는 그림을 먼저 끼운다(퇴보 금지), 아트 레인은 그 위에 색·빛·질감 값을 입힌다.** 예전 이펙트 그림은 지금 코드 도형보다 낫고 새로 그리는 비용이 없다. 아트 디렉션과 맞지 않는 장은 그때 아트 레인이 바꾼다. 지금 판 UI 구조 정리(묶음 4, `45348e90`)로 그림·값을 한곳에서 바꿀 수 있다.
3. **C판에만 있던 시스템(장비·진화·합체·밤 사건·오늘의 변수·벨의 변덕·떼쓰기·게시판 의뢰 표 등)**
   - 9장 뼈대 표 0장 결정 2와 같은 질문이다. 한 번만 묻는다 → `CHAPTERS_9_SKELETON_2026-11-23.md` 0장 2번.
   - 이 대장에서는 이 시스템들을 「⚠ 결정 필요(M2 설계 때)」로만 적고 가져오지 않는다.

세부는 아래 표에 (시안)으로 적었다. 묻지 않는다.

---

## 1. 한눈에 — 남은 일만

| 언제 | 가져올 것 (아직) |
|---|---|
| **M1-a** | 일꾼 운반 몸짓(C판 `workercarry.js`·`rig.js` 운반 자세) — 자동화 운반이 보이게 |
| **M1-b** | 말풍선 한마디(586줄 + 감정 표식 연결) · 초상 표정 나머지(벨 3·라카즈엘 2·토비 2) · 신참 전사 조각·공격 그림(`rookie`) · 이펙트 그림 46 · 방 장식 94 · 알림함 · 소리 음량 막대·창 벗어나면 멈춤 · 제목 로고·로딩 팁 · 미믹 그림 · 도감 설명 글(1장 등장분) · 0장 안내 글·순서(결정 1) |
| **M2** | 2~3장 장 대사(T06~T08 해당 줄) · 그레타·그람몬 초상 · 궁수·공병·척후·독 슬라임·거미 그림·설정(9장 결정 2 답에 따라) · 원정·게시판 글 |
| **M3** | 4~9장 장 대사·보스 설정·그림 · 왕국군 편제 그림 · 엔딩 글 |
| **M4** | 키 바꾸기 화면 · 음악 약관 다시 확인 |

---

## 2. 그림

| 무엇 | 어디 있나 (C판) | 지금 판 상태 | 가져오나 | 언제 | 근거 |
|---|---|---|---|---|---|
| 집사·마왕님·고블린·임프·전사·도적·성직자 걷기 조각 | `O:/assets/game/chars/*` | `N:/m0/web/assets/walk/` 24장 | 끝 | M0 | Y-181·Y-183 |
| 박쥐·해골 병사(칼·방패·손)·마법사(지팡이) 그림 | `O:/assets/game/art/mon/bat_*`·`skel_*`, `art/adv/mage_*` | `assets/fig/` 13장(README C3) | 끝 | M0 | INVENTORY 1-3 |
| 공격 그림 묶음 — 전사·도적·고블린 | `O:/assets/game/chars/attack/{warrior,thief,goblin}.png` | `assets/attack/` 3장(C2) | 끝 | M0 | INVENTORY 1-2 |
| 공격 그림 묶음 — 신참(토비)·척후 | `O:/assets/game/chars/attack/{rookie,scout}.png` | 없음 | 가져옴 | 신참 M1-b · 척후 M2 | 1장 보스가 3인조[Y-260] |
| 신참 전사 몸 조각(몸·정강이·발) | `O:/assets/game/chars/rookie_*.png`·`rookie.json` | 없음(3인조는 직업 그림으로 그림) | 가져옴 | M1-b | ROADMAP G7 「신참 조각 7」, 1장 보스 |
| 일·잠 자세(고블린·슬라임 일/잠, 집사 곡괭이) | `O:/assets/game/art/r1/*_work_*·*_sleep_*`, `art/pose/rak_tool_pickaxe` | `assets/pose/` 5장(C2) | 끝 | M0 | INVENTORY 1-15 |
| 쓰러진 그림(down) | `O:/assets/game/art/*_down*` | `assets/*_down*.png` | 끝 | M0 | — |
| 함정 그림(가시·구덩이·미는 판·끈끈이·방벽·화살·불꽃) | `O:/assets/game/art/traps/*_v2`, `art/props/arrow_wall_*·flame_wall_*` | 있음 | 끝 | M0 | Y-181 |
| 함정 「다 씀(spent)」·「부서짐(broken)」 그림 | `art/traps/*_spent_*`, `*_broken_*` | 없음 | 버림 | — | Y-176·Y-281 ④ |
| 미믹 그림 | `characters/monster_mimic.md` 시트 △(C판 후보) | `chest_closed` + 코드 이빨 | ⚠ 그림 있으면 가져옴, 없으면 아트 레인 | M1-b | Y-242 |
| 밭 바닥·버섯 자람/익음·떨굼(골드·보석·음식) | `art/terrain/floor_farm_*`, `art/props/node_*·drop_*` | 있음(B15) | 끝 | M0 | Y-181 |
| 달빛무·그림자보리 그림 | C판에도 없음 | 코드 도형 | 새로 그림(아트 레인) | M1-b | Y-59, README B15 |
| 침대·자루·상자·선반·책상·제단·망원경·등불 | `art/props/*_normal`, `round3/furniture/*` | 있음(B15·B21·B23) | 끝 | M0 | Y-319·Y-321 |
| 방 바닥(판자·돌·양탄자) | `round2/floor/*` | 있음(B23) | 끝 | M0 | Y-321 |
| 방 장식 94장·방 뒤 구석 채우기 | `O:/assets/game/decor/*`, `src/mod/roomdress.js`·`src/decor.js`·`data_decor.js` | `props/decor_1~8` | 가져옴 | M1-b | 결정 2, INVENTORY 1-4 |
| 벽 A안(벽돌 벽·깃발·등불 벽)·방 종류별 바닥 v3 | `src/walls_a.js`, `art/terrain/floor_*_v3` | 없음(바위 벽) | 버림 | — | Y-185·Y-188·Y-189 |
| 이펙트 그림 46(베기·둔기·마법 타격, 충격파, 내려꽂기, 착지 먼지, 회복 파동, 연막 등) | `O:/assets/game/art/fx/fx_*.png`, `src/fx_art.js`·`src/mod/fx_art.js`·`src/fx_strip.js` | 코드 도형(`fx.mjs`) | 가져옴 | M1-b | 결정 2, INVENTORY 1-6 |
| 감정 표식(! ♪ 땀 분노 Zzz) | `art/fx/emote_*` | `assets/emote/` 5장(E3) | 끝 | M0 | Y-322 |
| 목표 아이콘(왕관·사냥·약탈·보물)·길 화살·칸 표시 | `art/fx/icon_goal_*·path_arrow_*·tele_cell·zone_cell` | 코드 표시 | 가져옴(시안) | M1-b | Y-173 머리 위 목표 |
| 자원 아이콘(골드·마력·음식) | `art/ui/res_*` | `assets/ui/` 3장(C5) | 끝 | M0 | — |
| 집기 손(펼침·쥠) | `art/traps/hand_open_v2·hand_grab_v2` | `assets/ui/hand_*`(C8) | 끝 | M0 | Y-162 ④ |
| 제목 로고·제목 배경 | `art/ui/logo_main·logo_mark·title_bg` | 글자 제목 | 가져옴 | M1-b | Y-322 「나중: 제목 로고·로딩 팁」 |
| 집사 뒷모습 윗몸·다리 | `N:/m0/web/assets/walk/rak_*_back.png`(B판에서 새로 그림) | 파일은 있음, 쓰지 않음 | 버림(파일은 남김) | — | Y-332 |
| 마왕님 납치·업기·포승줄 그림 | `art/pose/*_carry_*`, `src/bindfx.js` | 없음 | 버림(지금) — 납치는 M2에서 다시 봄 | M2에서 판정 | Y-178·Y-169 |
| 2~9장 보스·이름 있는 적·사천왕·직업 필드 그림 | `characters/*.md` 「그림 필드/조각」 칸(INDEX ○ 다수) | 없음 | 가져옴 | M2·M3 | 9장 뼈대 결정 2, Y-253 |
| 원화·컨셉 그림 | `C:/ArcaneScratch/concept-art-1113/` | 참고 | 참고만 | — | DECISIONS 2장 정본 그림 목록 |

## 3. 소리

| 무엇 | 어디 있나 (C판) | 지금 판 상태 | 가져오나 | 언제 | 근거 |
|---|---|---|---|---|---|
| 효과음 123개(키마다 3테이크, CC0) | `O:/assets/sound/s4/sfx/*`, `src/audio.js` `S4_SFX` | `N:/m0/web/assets/sfx/s4/` + `combat-sfx.mjs` 연결표(C1) | 끝 | M0 | INVENTORY 1-1 |
| 음악 5곡(제목·새벽·낮·밤·침공, intro → loop, 낮추기) | `O:/assets/sound/music/s4/*`(약 24MB, 저장소 밖 복사) | `assets/music/s4/` + `updateMusic`(C10) | 끝 | M0 | INVENTORY 1-10 |
| 음악 약관(ElevenLabs creator) | `O:/assets/sound/CREDITS.md` | 메모만 | 출시 전 다시 확인 | M4 | README C10 |
| 지금 판 `day.ogg`·`night.ogg` 출처 | — | 남아 있음(예비) | 출처 확인 못 함 | M1-b | INVENTORY 5 |
| 소리 설정(전체·효과음·음악·UI 음량 막대, 들어 보기) | `O:/src/mod/settings.js` 소리 탭 | 켬/끔(M)만 | 가져옴 | M1-b | INVENTORY 1-11 |

## 4. 글

| 무엇 | 어디 있나 (C판) | 지금 판 상태 | 가져오나 | 언제 | 근거 |
|---|---|---|---|---|---|
| 용어집 | `docs/text/GLOSSARY_2026-11-18.md`(메인 저장소에도 있음) | 기획서 13절이 따름 | 끝(정본) | — | K-41·K-42 |
| 주요 인물·몬스터·모험가 말풍선(T01~T04, 1,675줄 — C판 게임에 연결된 것은 `data_barks.js` 586줄) | `docs/text/T_FINAL/T01~T04.tsv`, `src/data_barks.js`, `src/mod/barks.js` | 3인조 말풍선 둘만(`dialog.mjs`) | 글만(상황 연결은 B판 사건으로 다시) | M1-b(1장 등장분) · M2~ 나머지 | Y-248, INVENTORY 1-9 |
| 도감·카드·편지(T05, 182줄) | `docs/text/T_FINAL/T05.tsv` | 없음 | 글만 | M1-b(몬스터·적 창 설명 한 줄, 1장 등장분) · M4(도감) | Y-248 |
| 장 대사·보스 기술 안내(T06~T08, 612줄) | `docs/text/T_FINAL/T06~T08.tsv`(`b6.ch1~ch9.*`, `b6.skill.*`) | 1장 대사 일부(`dialog.mjs`) | 글만 | M1-b(1장 나머지) · M2(2~3장) · M3(4~9장) | Y-253 |
| 9장 이야기·보스·대사 설계 | `O:/docs/CAMPAIGN_10H.md` 2장(메인 저장소에 없음) | 9장 뼈대 표가 옮김 | 글만(규칙·숫자는 다시) | M2·M3 | `CHAPTERS_9_SKELETON_2026-11-23.md` |
| 캐릭터 설정 정본 71 | `docs/characters/`(메인 저장소) | 정본 그대로 | 끝(정본) | — | HUB |
| 0장 튜토리얼 글·순서 | `O:/src/mod/tutor.js`·`info_tutor.js`·`spotlight.js` | `tutorial.mjs`(1장 안내 6줄) | 글만 | M1-b | 결정 1 |
| 로딩 팁 한 줄 | `O:/src/ui/loader.js` | 없음 | 가져옴 | M1-b | Y-322 |
| 대사 리라이트 기록(합쇼체·말풍선 18자) | `docs/text/T_FINAL/REVIEW_2026-11-16.md`, `PICK_LOG.tsv` | — | 규칙만(말투 정본) | M1-b | K-39·K-41 |

## 5. 초상 대화

| 무엇 | 어디 있나 (C판) | 지금 판 상태 | 가져오나 | 언제 | 근거 |
|---|---|---|---|---|---|
| 초상 대화 창(멈춤·넘기기·대화 끄기) | `O:/src/mod/portrait.js`·`story.js` | `dialog.mjs`(묶음 3) | 끝 | M0 | P-01·P-02 |
| 벨 표정 8 | `O:/assets/game/portraits/bel_*.webp` | 5(laugh·pout·proud·smug·surprise) | 가져옴: cry·shy·worry | M1-b | DECISIONS 0장 5 |
| 라카즈엘 표정 6 | `rak_*.webp` | 4(calm·serious·sigh·smirk) | 가져옴: awkward·magic | M1-b | 같음 |
| 토비 표정 4 | `toby_*.webp` | 2(grin·panic) | 가져옴: cry·laugh | M1-b | 1장 보스 |
| 덩크·모모 초상 | C판에도 없음(INDEX 초상 –) | 없음 | 새로 그림(아트 레인, 초상 화풍 = s5·Z1) | M1-b | P-03~P-05 |
| 그람몬 표정 6 | `gram_*.webp` | 없음 | 가져옴 | M2(3장) | W-04 |
| 그레타 표정 4 | `greta_*.webp` | 없음 | 가져옴 | M2(2장) | W-09 |
| 1장 고비 대화(벨·라카즈엘 4줄) | C판 1장 8일 아침 | 없음 | 글만 | M1-b | Y-102 |

## 6. 튜토리얼·안내

| 무엇 | 어디 있나 (C판) | 지금 판 상태 | 가져오나 | 언제 | 근거 |
|---|---|---|---|---|---|
| 0장 튜토리얼 스테이지·스포트라이트·입력 잠금 | `src/mod/tutor.js`·`spotlight.js`·`guidance.js`·`guidefix.js` | 없음(1장 첫날 안내) | ⚠ 결정 1(추천: 글·순서만) | M1-b | Y-39·Y-131·Y-172 ⛔ |
| 날짜로 열리는 개방표 | `src/mod/unlock.js`·`unlock_fx.js`·`data_unlock` | `reveal.mjs`(쓸 수 있을 때 보임) | 버림(규칙) / 열림 반짝 연출은 참고 | — | Y-177 |
| 처음 쓸 때 한 줄 안내 | `src/mod/info_tutor.js` | `grow-ui.mjs`·`reveal.mjs` | 끝 | M0 | 기획서 15절 |
| 「설계 화면」 가르치는 동안 시간 멈춤 | `tutor.js` | 설계 화면은 늘 멈춤 | 끝 | M0 | Y-131·Y-62 |

## 7. 연출

| 무엇 | 어디 있나 (C판) | 지금 판 상태 | 가져오나 | 언제 | 근거 |
|---|---|---|---|---|---|
| 몸 동작(공격 3단·휘청·밀려남·착지·들림 버둥·쓰러짐) | `src/figure.js` `figPose`, `src/attack_anim.js`·`data_attack.js` | `poses.mjs`(C2) | 끝 | M0 | INVENTORY 1-2 |
| 히트스톱·히트랙 등급 | `src/app/dayfx.js`, `src/mod/slamhint.js` | `hitlag.mjs`(보통 60ms·큰 70·처치 90·원거리 40) + 판 멈춤은 연쇄·한꺼번만 | 끝(지금 판 방식) — 충격파·메인 파티·3인조 처치 등급은 M1-b 손맛 점검에서 대조 | M1-b 점검 | Y-110 |
| 전투 HUD(처치 로그·연속 처치·정예 띠) | `src/mod/battle_hud.js` | `battle-hud.mjs`(E1) | 끝 | M0 | Y-322 |
| 처치 자국·단서 바닥 표시 | `src/mod/killtrace.js`·`clues.js` | `floor-marks.mjs`(E4) | 끝 | M0 | Y-322 |
| 등짐 한 줄 탑(흔들림·MAX 알약) | `src/rig.js` `drawCargo`·`CARGO_GAP` | `cargo.mjs` | 끝 | M0 | Y-324 |
| 일꾼 운반 몸짓 | `src/mod/workercarry.js` | 몬스터 줍기·나르기는 있음, 운반 자세는 확인 못 함 | 가져옴(시안) | M1-a | Y-318·Y-342 ② |
| 메인 파티 이름표·컷인 | `src/mod/flowband.js`·`daybands.js` | 이름표·입장 뿔피리, 컷인은 확인 못 함 | 가져옴(컷인, 시안) | M1-b | Y-197 ③ |
| 카메라 연출(첫 적·큰 무리 입구 보여 주기, 싸움 넓혀 보기, 위기 엿보기) | `src/mod/camfollow.js`·`src/sys/camfollow.js`, `pausepeek.js` | `camdirector.mjs`·`camalert.mjs`·`camwindow.mjs` | 끝 | M0 | Y-320 |
| 마왕님 위협 표시·이탈 예고 | `src/mod/belthreat.js`·`belleave.js` | 없음 | 버림 | — | Y-162 ⑤·Y-178 |
| 낮/밤 장면 연출·밤 살림 | `src/night.js`·`life.js`·`src/mod/daynight.js` | 낮밤 강약 배율만 | 버림 | — | Y-61·Y-164·Y-284 |

## 8. 조작·UI

| 무엇 | 어디 있나 (C판) | 지금 판 상태 | 가져오나 | 언제 | 근거 |
|---|---|---|---|---|---|
| 카메라·마우스(끌어 이동·휠 커서 쪽 확대·집사 따라가기) | `src/view.js`·`main.js`·`camfollow.js` | B20 되살림 | 끝 | M0 | Y-320 |
| 설계 도구판(탭·카드·재고·잠긴 이유) | `src/ui/hud.js` 팔레트, `src/app/keys.js` | `design.mjs` `renderTools`(C7) | 끝 | M0 | INVENTORY 1-7 |
| 되돌리기(Ctrl+Z) | `src/mod/undo.js` | `undo-ui.mjs`(C7) | 끝 | M0 | INVENTORY 1-7 |
| 마우스 올림 툴팁·손 커서 | `src/app/input.js` `updateHover` | `unit-tip.mjs`(C8) | 끝 | M0 | INVENTORY 1-8 |
| 대시·돌격·집결 | `src/app/keys.js`, `sim.toggleRally` | `orders-ui.mjs`·`mouse-orders.mjs`(E8) | 끝 — 마우스 우선 점검은 M1-b | M0 | Y-322·Y-327 |
| 몬스터 개체 이름 | `src/data.js` `MON_NAMES` | `monster.name`(D4) | 끝 | M0 | Y-322 |
| 빠른 저장 F5·F9·저장 칸 여럿 | `src/mod/saves.js`·`saves_ui.js`·`daysave.js` | `slots.mjs`·`slots-ui.mjs`(D5·E7) | 끝 | M0 | Y-322 |
| 오류 안전망 | `src/mod/errguard.js` | `errguard-ui.mjs`(E5) | 끝 | M0 | Y-322 |
| F1 단축키 표 | `H.keyList()` | `keyhelp-ui.mjs`(E6) | 끝 | M0 | Y-322 |
| 키 바꾸기 화면 | 설정 「조작」 탭 | 없음 | 가져옴 | M4 | Y-322 「나중」 |
| 알림함(지난 알림 60개) | `src/mod/notify.js` | 없음(`notify.mjs`는 한 번에 하나) | 가져옴 | M1-b | Y-113, INVENTORY 1-13 |
| 창 벗어나면 소리 낮추기·멈추기, 깜박임 줄이기 | `src/mod/settings.js` | 확인 못 함(누른 키 풀기만 있었음, 11-22) | 가져옴 | M1-b | INVENTORY 1-11 |
| 오늘 목표 칩 | `src/data_daygoal.js` | `daygoal-ui.mjs`(E2), 꺼 둠 | 끝(꺼 둠) | — | Y-322 → Y-326 |
| 몬스터 머리 위 상태 표식 | `src/mod/resident.js` 일부 | `status-marks.mjs`(E3) | 끝 | M0 | Y-322 |
| 빈 시간 빨리 감기 ×3 | `src/mod/fastfwd.js` | 배속 1·2·3 + 다 잡으면 앞당김 | 버림 | — | Y-230·Y-323 |
| 벽 투명 4단계·벽 숨기기 | `settings.js` `hideWalls`, `behind.js` | 앞벽 불투명, O 키 55% | 버림 | — | Y-188·Y-192 |

## 9. 시스템 (규칙은 다시 만든다 — 대장은 「설정·글」만)

| 무엇 | 어디 있나 (C판) | 지금 판 상태 | 가져오나 | 언제 | 근거 |
|---|---|---|---|---|---|
| 하루 끝 보상 고르기 화면 | `src/mod/rewardpick.js` | 모듈 있음, 꺼 둠 | 끝(꺼 둠) | 밸런스 뒤 | Y-286 |
| 주민 시스템(월급·졸기·파업·가출·면담·근무표) | `src/mod/resident*.js` | 없음 | 버림 | — | Y-281 ③·Y-52 |
| 기능 방 틀(옛 방 13) | `src/data_base.js`·`baserooms.js` | 방 설비 3(창고·연구실·휴게실) | 버림(설비 3 말고는) | — | Y-179·Y-321·Y-325 |
| 돌·광맥·채광 | `art/props/vein_*`, 채광 방 | 없음 | 버림 — 「파서 나오는 것」으로 대신 | M1-a | Y-229·Y-238 |
| 장비 55·유물 | `src/mod/equip.js`, CAMPAIGN 3.11·3.17 | 없음 | ⚠ 결정 3 | M2 설계 때 | — |
| 진화·합체 | CAMPAIGN 2.6 | 없음 | ⚠ 결정 3 | M2 설계 때 | Y-104·Y-105(변형·레어)와 겹침 |
| 밤 사건·오늘의 변수·벨의 변덕·떼쓰기 | `src/mod/events.js`·`whim.js`·`tonight.js` | 없음 | ⚠ 결정 3(낮/밤 나누기 금지 안에서만) | M2 설계 때 | Y-61·Y-164 |
| 게시판·의뢰·소문 | `src/mod/` 게시판 쪽, CAMPAIGN 3.15 | 없음 | 글만 — 규칙은 M2 설계 | M2 | L-07·Y-206·L-08 |
| 원정·습격 결과 카드 | `src/mod/raid.js`, `data_raid.js` | 없음 | 글만(원정 이름·결과 글) | M2 | L-13 |
| 끝없는 침공·조항 12·새 게임+ | `src/mod/endless.js`·`ngplus.js`, `docs/impl3/G16_DESIGN.md` | 없음 | 글만 | M4·M5 | Y-275·ENDLESS 개정 |
| 세뇌·처치실 | CAMPAIGN 2.4·2.5 | 없음 | 글만 | M2(3장 시안) | Y-263 |
| 플레이 기록 | `src/playlog_core.js` | 있음(지금 판 기록·재생) | 끝(B판 방식) | M0 | K-44 |

---

## 10. 충돌 목록

| # | 무엇과 무엇 | 내용 | 한 것 |
|---|---|---|---|
| 1 | Y-172(M0 0장 건너뜀) ↔ Y-39(극초반 튜토리얼 스테이지)·Y-96(0장/1장 건너뛰기 갈래) | M1-b에서 0장을 되살리나 | 0장 결정 1로 올림 |
| 2 | 대장 「몬스터 운반 몸짓 M1-a」 ↔ Y-306(마감은 「재밌다」 뒤 한 번에) | 운반이 「보여야」 M1-a 판정이 되는데, 몸짓 그림은 마감 쪽 | 시안으로 M1-a에 둠(그림 새로 안 그리고 예전 것만), 확인 필요 |

## 11. 확인하지 못한 것
- 두 판을 띄워 같은 장면을 나란히 보지 않았다(문서 레인). 「끝」은 화면 품질 판정이 아니다 — M1-b PM 직접 플레이에서 예전 영상(`C:/ArcaneScratch/round2-int-1119/r2int_5min_sound.mp4`)과 나란히 본다.
- 컷인·운반 자세·창 벗어날 때 멈춤은 지금 판 코드에서 찾지 못했다(없는지, 이름이 다른지 모름).
- C판 미믹 그림 정본 여부(`monster_mimic.md` 시트 △)는 파일을 열어 보지 않았다.
- 말풍선 586줄 가운데 B판에서 없어진 상황(밤 업무·주민 요구 등)에 붙은 줄 수는 세지 않았다.

## 12. 반영 (PM이 옮길 것)
- 사용자 확인 뒤 `BACKLOG.md` M1-a·M1-b 행에 1장 「한눈에」 표 줄을 넣는다(아트 레인·레인 2 몫 나눔).
- 결정 1·2 답을 결정 색인에 한 줄, 기획서 2판 2장 M1-b 줄에 녹인다.
- ROADMAP 5장 반영표에 이 문서 한 줄.
