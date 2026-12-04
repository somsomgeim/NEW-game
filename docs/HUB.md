# 허브 — 어디에 뭐가 있나 (2026-11-15 첫 판)

- **목적:** 프로젝트의 문서·그림·코드·보고가 어디 있는지 한 장으로 찾는다(K-33). 무엇을 새로 만들면 **4장 체크리스트**대로 여기와 관련 색인을 같이 고친다.
- **먼저 보는 순서:** `CLAUDE.md`(작업 규칙) → [DECISIONS.md](DECISIONS.md) 0장 10줄(결정) → 이 허브(위치) → `node scripts/recall.mjs "질문"`(예전 기록).
- 줄임: `CA\` = `C:\ArcaneScratch\concept-art-1113\`, `NGA\` = `C:\NewGameAssets\`, `WT\` = Fable worktree(5장).
- 모든 경로는 2026-11-15 밤에 실제로 있는지 확인했다. 없는 것은 「없음」으로 적었다.

---

## 1. 저장소 문서 (`C:\Users\JAEWAN\projects\new-game-lab`, 브랜치 `concept/first-pass`)

### 1.1 규칙·결정 — 가장 먼저
| 파일 | 무엇 | 정본 여부 |
|---|---|---|
| `CLAUDE.md` | 모든 세션의 작업 규칙(C 드라이브만, PID 종료, ego lite, 커밋 규칙) | 정본 |
| [DECISIONS.md](DECISIONS.md) | **결정 색인.** 0장 「일 시작 전 확인 10줄」, 영역별 결정 표(G·L·Y·W·C·A·F·S·M·X·P·K), 정본 그림 목록(2장), 열린 질문(3장), 부딪치는 기록(4장) | **정본 — 레인 지시 전 필수** |
| [HANDOFF.md](HANDOFF.md) | 아케인에서 새 게임으로 넘어온 인계. 2.3 게임 화면 확인(ego lite), 2.4 훅·recall 설명 | 참고(일부 옛 기록 표시 있음) |
| 이 파일 `HUB.md` | 위치 지도 + 등록 체크리스트 | 정본 |

### 1.2 기획
| 파일 | 무엇 | 정본 여부 |
|---|---|---|
| **[design/ARENA_CLUB_GDD_2026-12-04.md](design/ARENA_CLUB_GDD_2026-12-04.md)** | **모바일 세로형 「마계 투기장 구단 경영 × 오토배틀러」 v2 (12-04 Y-450~Y-460, 지금 정본)** — 1층: 에슬라봉 원작 30주 달력(5v5·W8~25 8v8·3v3 아카데미·W5/13/21 특별대회·컵·드래프트)·경제/성장/전술 비율 충실 이식 → 2층: 모바일 세로 9:16·마왕 벨/라카즈엘·14중립직업/5최종전직·원석 개조 전직·감독 작전 3버튼 | **정본(지금)** |
| [design/COLONY_CORE_SPEC_2026-12-03.md](design/COLONY_CORE_SPEC_2026-12-03.md) | 백지 신작 「망한 마왕성 콜로니 (Demon Castle Reborn)」 코어 명세서(12-03 Y-442, 마계 투기장 전환으로 보관) | 보관 |
| **[design/GAME_DESIGN_GUARD_2026-12-03.md](design/GAME_DESIGN_GUARD_2026-12-03.md)** | **게임 기획·감사·풀마감 5대 가드(12-03 Y-445)** — 경험 공식 · L2 죽은 메커닉 · 저항×동사 행렬 · 경제 싱크 · 풀마감 STYLE FORMULA/2D/타일/오디오 체크 | **정본(상시)** |
| [design/KINGS_CORE_SPEC_2026-12-03.md](design/KINGS_CORE_SPEC_2026-12-03.md) | 안2 「마왕님의 영지 (Demon 9 Kings)」 코어 명세서(12-03 Y-439, 콜로니 전환으로 보관) | 보관 |
| [design/ISLAND_GDD_2026-12-01.md](design/ISLAND_GDD_2026-12-01.md) | 「마왕님의 섬」 기획서(12-01~12-03, 안2 전환으로 보관) | 보관 |
| [design/ISLAND_ENEMY_TYPES_2026-12-02.md](design/ISLAND_ENEMY_TYPES_2026-12-02.md) | 섬 적 12종·몬스터 일·결속 확정(Y-435). 1절 표는 옛 초안 | 정본(머리말·4~6절) |
| [design/ISLAND_COMBAT_RANGE_2026-12-02.md](design/ISLAND_COMBAT_RANGE_2026-12-02.md) | 섬 전투 범위·판정 설계 | 정본 |
| [CONCEPT.md](CONCEPT.md) | 기획 2판(11-13). 게임 구성·하루 순환·던전·몬스터 | 정본(옛 줄에 「옛 기록 →」 표시) |
| [GAME_DESIGN.md](GAME_DESIGN.md) | 큰 기획(장 구조·납치·게시판·손·기분) | 정본(제안 줄은 표시) |
| [SYSTEMS.md](SYSTEMS.md) | 자원·육성·기능 방·몬스터 겸업 | 정본 |
| [WORLD.md](WORLD.md) | 세계관·이야기(사용자 원안 11개 + 제안) | 정본(진행표 2.5·2.11은 Q-28로 미정리) |
| [DESIGN_GAPS.md](DESIGN_GAPS.md) | 설계 빈 곳 제안(Fable 참고용, K-22) | 제안 |
| [FABLE_HANDOFF.md](FABLE_HANDOFF.md) · [FABLE_ASSET_INVENTORY.md](FABLE_ASSET_INVENTORY.md) | Fable 인계문, 넘길 에셋 목록 | 참고 |
| [design/M1_COMPLETE_PLAN_2026-11-17.md](design/M1_COMPLETE_PLAN_2026-11-17.md) · [design/GROWTH_DIFFICULTY_2026-11-17.md](design/GROWTH_DIFFICULTY_2026-11-17.md) | M1 완성 계획(K-56) · 성장·난이도 정본(Y-85) | 정본 |
| [design/ENDLESS_SANDBOX_2026-11-17.md](design/ENDLESS_SANDBOX_2026-11-17.md) | **장기 설계**: 엔딩 뒤 던전 샌드박스·왕국 침략·유저 던전 침략 경쟁(Y-80~89), 지금부터 지킬 바탕 B1~B15 | 정본(큰 결정 3개 사용자 대기) |
| 상용 구성·캠페인 설계 | **저장소 이 브랜치에는 없다.** `WT\docs\`에만 있다(5장) | — |

### 1.3 캐릭터
| 파일 | 무엇 | 정본 여부 |
|---|---|---|
| [characters/INDEX.md](characters/INDEX.md) | **캐릭터 등록부 색인 = 그림 진행판**(71명·종, 시트/필드/조각/초상 ○△–) | **정본** |
| [characters/RULES.md](characters/RULES.md) | 등록부 형식·화풍 머리말·실루엣/색 원칙·장비 단계·정예/세뇌 표시·직업 23개 표·새 파일 틀 | **정본** |
| `characters/<분류>_<id>.md` | 캐릭터 한 명(한 종)당 파일 하나. 머리 블록(외형·무기·상태 그림·근거·그림 경로) + 배경 사실 + 영어 외형 묘사 | **정본** |
| [CHARACTERS.md](CHARACTERS.md) | 11-13~14 캐릭터 기록(옛 시트 규칙·메인 상태표). 새 내용은 `characters/`에 | 기록(옮겨 적음) |

### 1.4 그림 규격·제작
| 파일 | 무엇 | 정본 여부 |
|---|---|---|
| [ART_SPEC.md](ART_SPEC.md) | **그림 규격 단 하나의 기준**(K-20). 0장 필드 일러스트 SD, 0.4 쿼터뷰, 1장 픽셀(보관), 4장 일러스트 | **정본** |
| [ART_MANIFEST_2026-11-16.md](ART_MANIFEST_2026-11-16.md) | 11-15 밤 진짜 그림 제작 목록표(묶음 A~G, 끼우는 규칙, 장수, 우선순위) + **맨 위 「제작 결과: 묶음별 정본 경로」(11-16 등록)** | 오늘 밤 작업 정본 |
| [ART_SCALABILITY_CHECK_2026-11-15.md](ART_SCALABILITY_CHECK_2026-11-15.md) | 이 화풍으로 게임이 커질 수 있나 점검표 | 참고 |
| [ASSET_PIPELINE.md](ASSET_PIPELINE.md) | 저장소 / 정본 폴더 / 임시 폴더 역할, manifest 규칙 | 정본 |
| [REFERENCE_BOARDS.md](REFERENCE_BOARDS.md) | 목업·레퍼런스 보드 B01~B04 설명 | 참고(옛 기준 표시) |
| [PIXEL_TABLE.md](PIXEL_TABLE.md) | 픽셀 시기 전체 표 | **보관**(A-05 픽셀 포기) |

### 1.5 조사 (`docs/research/`)
| 파일 | 한 줄 |
|---|---|
| `DEMON_CASTLE_GENRE_2026-11-13.md` | 「마왕성 키우기」 장르 외부 조사 |
| `DUNGEON_MECHANICS_2026-11-13.md` | 던전 게임 메커니즘 심층(설계 재료) |
| `DUNGEON_VIDEOS_2026-11-13.md` | 던전 게임 플레이 영상 관찰(모바일 세로 전제 — 옛 기록 표시) |
| `BASE_DEFENSE_EXPEDITION_2026-11-13.md` | 기지 경영·함정 디펜스·원정 겸비 게임 조사 |
| `REF_PLAYABLE_PRESETS_2026-11-13.md` | 사용자 레퍼런스 플레이어블 2개 분석 |
| `TRENDING_GAMES_2026-11-13.md` | 지금 뜨는 게임(옛 아레나 기획 기준) |
| `WORKFLOW_VIDEO_2026-11-13.md` | AI 게임 제작 작업 순서(유튜브) |
| `AIORIENTED_TOOLS_2026-11-13.md` | AI Oriented Insiders 자료실 조사 |
| `HIGGSFIELD_GALLERY/PLAYABLE/ULTRA_2026-11-13.md` | Higgsfield 갤러리·플레이어블·요금제 |
| `ARCANE_PIXEL_LESSONS_2026-11-13.md` · `PIXEL_STYLE_SURVEY_2026-11-13.md` · `PIXELLAB_DIRECTIONS_2026-11-14.md` | 픽셀 시기 교훈·스타일·방향 수(대부분 보관, 교훈은 유효) |
| `ILLUST_SPRITE_PIPELINE_2026-11-14.md` · `ILLUST_SPRITE_COMMUNITY_2026-11-14.md` | 일러스트 SD를 코드로 움직이는 법·실제 사례 |
| `SD_STYLE_REFS_2026-11-15.md` | 최신 SD 화풍 레퍼런스·크기 실측 |
| `LIGHT_MOTION_RECIPES_2026-11-15.md` · `MOTION_TEST_FINAL_2026-11-15.md` | 조명·동작 레시피와 PixiJS 시험 결과 |
| `WEAPON_GRIP_RIG_2026-11-15.md` | 무기 쥐는 손 구조(손 두 층) |
| `VIEW_ANGLE_2026-11-15.md` | 정면 3/4 vs 쿼터뷰 → F-14 쿼터뷰 |
| `SYSTEM_GAPS_MERGE_2026-11-15.md` | 시스템 빈 곳 3레인 종합(DESIGN_GAPS 근거) |
| `THREERT_2026-11-15.md` | ThreeRT 조사(공부용) |

### 1.6 리뷰·보관
| 파일 | 무엇 |
|---|---|
| `docs/review/REDTEAM_COMMERCIAL_1_2026-11-15.md` | Fable 상용 구성 1차 레드팀 리뷰(K-26) |
| `docs/archive/CONCEPT_ARENA_2026-11-13.md` | 폐기된 아레나 난전 기획(G-02) |

### 1.7 에셋 목록·도구
| 위치 | 무엇 |
|---|---|
| `assets/manifest.json` | **정본 폴더 파일 목록**(11-15 기준 112줄). `id`·`status`(confirmed/reference/candidate/rejected)·`master_path`(NGA 기준)·`decided`·`notes` |
| `assets/game/` | 이 브랜치에는 **없음.** 게임 최종본은 `WT\assets\game\`(chars·rooms·misc·SOURCES.md) |
| `scripts/recall.mjs` (+ `scripts/recall/lib.mjs`) | 예전 기록 찾기. 대상: CLAUDE.md, README.md, `docs/**/*.md`(등록부 포함), `.claude/skills`, `.cache/reports/*.md`, 프로젝트 메모리 |
| `.claude/settings.json`, `.claude/hooks/` | 훅: `guard.mjs`(가드 — 이름으로 프로세스 끄기·헤드리스 브라우저 막음, CLAUDE.md 고정 규칙), `recall-hook.mjs`(질문마다 관련 기록 띄움), `save-report.mjs`(레인 보고 저장으로 보임 — 내용은 열어 보지 않음). 자세한 설명은 HANDOFF 2.4 |
| `.cache/reports/` | **레인 보고 저장 위치**(`<날짜시각>_<에이전트>.md`, 훅이 자동 저장). recall 대상 |
| `.cache/recall.json` | recall 색인 캐시 |

---

## 2. 정본 그림 폴더 `C:\NewGameAssets\` (저장소 밖, 확정·참고·후보만)

```
00_boards/                 목업·레퍼런스 보드 B01~B04
01_concept/
  characters/              옛 캐릭터 원화(H·Q·V·Z 계열), demonlord_pair_CONFIRMED.png(원래 마왕 정본)
  sheets/                  캐릭터 시트(Z1 벨 정본, Y0b 라카즈엘, Y1~Y5 용사 파티, U1~U3 사천왕, Z3 마검, S1 신참 3인조·S2 그레타·S3·S4 몬스터 후보)
  portraits/               대화 초상(s5: 벨·라카즈엘·마검 나눈 판, 토비·그레타, 엑스트라)
  field_style/             rak27_a.png(필드 화풍 기준 사본)
  keyart/ story/ ui/ rooms/ screens/ references/ source_reports/
02_sprites/
  field_illust/            일러스트 SD 필드: bel/·rakazuel/·parts/(f16 조각)·grip_r4/·source/
  rooms_iso/               쿼터뷰 방 키트(f20)
  art1116/                 11-16 밤 그림 정본 후보(A 지형·B 함정·C 설비·D 장비 아이콘·E1 몬스터·E2 모험가/보스/이름 있는 적/사천왕/NPC·F 이펙트·G UI). 묶음마다 slots.json·REPORT_KO.md. E3 메인 포즈(채집 팔·곡괭이·업는 자세·업힌 벨·누운 그림 정리판) 포함
  hand/                    반투명 손
  tiles_v1/ tiles_v2/      옛 타일
  p1/ bel_p2~p4/ field_v1/ field_src_r27_r34/ girl_demonlord/   픽셀 시기 보관
03_vfx/light/              조명 시험(v8)
04_sound/                  비어 있음
05_ui/                     비어 있음
99_rejected/               비어 있음(버린 것은 지우지 않고 여기로)
```
- **11-16 밤 그림 정본:** `NGA\02_sprites\art1116\<묶음>\` (9개 묶음, E3_main_poses 포함, 후보·사용자 확정 전, manifest id `art1116.<묶음>`). 장수·경로 표는 [ART_MANIFEST_2026-11-16.md](ART_MANIFEST_2026-11-16.md) 맨 위 「제작 결과」. 캐릭터별 경로는 `docs/characters/` 파일의 `그림 필드/조각`과 본문 끝 `## 그림 파일`.
- 무엇이 확정인지는 폴더가 아니라 **`assets/manifest.json`의 `status`** 로 판단한다.
- 캐릭터별로 어떤 그림이 정본인지는 **`docs/characters/<파일>`의 `그림 …:` 칸**에 적는다.

---

## 3. 임시 작업 폴더 `C:\ArcaneScratch\` — 정본 아님, 고른 것만 NGA로 복사

| 폴더 | 무엇 |
|---|---|
| `concept-art-1113\` (`CA\`) | **원화 차수 전부.** `r2~r38`(원화 2~38차), `s1~s5`(시트·초상·키아트), `p1~p4`(픽셀 보관), `f1~f20`(필드 일러스트 시험), `refs\`(사용자 레퍼런스). 차수마다 `REPORT_KO.md`·프롬프트 |
| `CA\f4_rak27\` | 필드 화풍 기준 `rak27_a.png`(f4 A) |
| `CA\f7_lineup\` | f4 A 화풍 라인업 7명(벨·라카즈엘·고블린·슬라임·전사·도적·성직자) + 리그·GIF(`r2~r5`) |
| `CA\f8_cast\` | 같은 화풍 14명 시험(사천왕·신참 3인조·그레타) |
| `CA\f16_parts_plus\` | 주인공급 조각·자세(쓰러짐·앉기·운반·뻗은 팔) |
| `CA\f19_view_compare\plate_B.png` · `CA\f20_iso_room_kit\` | 쿼터뷰 각도 기준, 방 키트·좌표 계약 |
| `CA\r18\`, `CA\r22\`, `CA\r23\`, `CA\r24\` | 사천왕 시트 / 라카즈엘·용사 파티 시트 / 벨 시트 정본 / 마검 Z3 |
| `art-1116\` | **11-15 밤 그림 레인 출력**(묶음별 하위 폴더). 정본 확정 전 |
| `day-1115\` | 낮 계획 `PLAN.md`, 밤 그림 계획 `NIGHT_ART_PLAN.md` |
| `overnight-1115\` | 밤샘 계획 `PLAN.md` |
| `decisions-1115\` | 결정 색인 초안 `DECISIONS_DRAFT.md` |
| `gallery\` | 보고 페이지 원본 `report.json`(+ `report_full_backup_1115.json`), 갤러리 빌드 스크립트 |
| `proto-day3-1115\`, `proto-commercial-1115\`, `proto-commercial2-1115\`, `proto-release-1115\` | Fable 시제품 캡처·영상(1배속) |
| `motion-test-1115\` | 동작 시험 보고(v1~v8) |
| `research-view-angle-1115\`, `research-light-motion-1115\`, `research-legs-rooms-1115\`, `weapon-grip-research-1115\`, `sd-style-refs-1114(b)\`, `system-gap-1115\` | 조사 원본(그림판·자료). 정리본은 `docs/research/` |
| `pixel-1114\` | 픽셀 시기 결과(보관) |
| `_cl*`, `clash-*`, `r11x_*` 등 그 밖 | 옛 아케인 택틱스 작업물. **이 게임과 무관** |

---

## 4. 등록 체크리스트 — 무엇을 만들면 어디를 고치나

### 4.1 새 그림이 생겼을 때
1. 출력은 `C:\ArcaneScratch\<작업>-<날짜>\`에 둔다(저장소에 큰 미디어 금지).
2. PM이 원본과 나란히 직접 검수한다(K-06). 통과하면 → 정본 후보.
3. 정본으로 쓸 것만 `C:\NewGameAssets\<알맞은 하위 폴더>\`로 **복사**한다.
4. `assets/manifest.json`에 한 줄(`status: candidate`, 사용자 확정 뒤에만 `confirmed`).
5. 캐릭터 그림이면 `docs/characters/<분류>_<id>.md`의 `그림 시트/필드/조각/초상:` 칸에 NGA 경로.
6. `docs/characters/INDEX.md` 해당 칸을 ○로.
7. 기준 그림이 바뀌면 `docs/DECISIONS.md` 2장 정본 그림 목록에도 한 줄.

### 4.2 새 캐릭터(직업·몬스터·보스)가 생겼을 때
1. `docs/characters/RULES.md` 9장 틀로 `<분류>_<id>.md`를 만든다. 성격은 키워드, 말투·긴 배경 글은 「(글 레인 대기)」(K-35).
2. 모험가 직업이면 RULES 7.7 순서(역할 한 줄 → 머리 실루엣 → 직업색 → 장비 단계)를 지키고 RULES 7.1 표에 한 줄.
3. `INDEX.md` 해당 분류 표에 한 줄(그림 진행 –).
4. 코드 id가 생기면 파일의 `코드 id:` 칸.

### 4.3 새 결정이 생겼을 때 (사용자가 정한 것)
1. 그 턴 안에 `docs/DECISIONS.md` 해당 영역 표에 한 줄. 옛 결정은 지우지 말고 「폐기 → 새 ID」(K-14).
2. 그 결정이 캐릭터에 닿으면 해당 `characters/` 파일의 `확정 범위`·`관련 결정`·`상태`(사용자 확정이면 confirmed)를 고친다.
3. 기억할 작업 방식이면 메모리 폴더에 한 파일 + `MEMORY.md` 한 줄.

### 4.4 새 조사·리뷰·레인 보고
- 조사 정리본: `docs/research/<주제>_<날짜>.md`(원본 그림·자료는 ArcaneScratch, 첫 줄에 원본 위치). 이 허브 1.5 표에 한 줄.
- 리뷰: `docs/review/`. 허브 1.6에 한 줄.
- 레인 보고: `.cache/reports/`에 훅이 자동 저장. 따로 할 일 없음.

### 4.5 정비 주기
- 큰 묶음(그림 묶음·결정 묶음)이 끝날 때마다 이 허브의 경로가 맞는지 확인한다. 없어진 경로는 지우지 말고 「없음(날짜)」.
- 「마지막 정비」 줄을 고친다.

---

## 4.9 섬 판 코드 (12-02, 지금)

| 무엇 | 위치 |
|---|---|
| worktree · 브랜치 | `C:/Users/JAEWAN/.t3/worktrees/new-game-lab/api-impl-1124` · `island/greybox-1` (4472가 이 폴더를 직접 서빙) |
| 놀이 | `http://localhost:4472/web/island.html` (`&fresh=1`, `?start=1-4`, 꺼진 스위치 `?butler=1`·`?thrones=1`) |
| 시뮬·데이터 | `m0/sim/island/`(game·shop·battle·enemies·enemyfx·chapter1·chapter2·data·thronemove) |
| 화면 | `m0/web/island/`(main·hud·bondsui·aimui·i18n/ko·en·ja·zh) |
| 반복 확인 | `npm run island-rounds`(손 정책·짝 비교) · `npm run island-layout` · `verify-island --full` → `C:/ArcaneScratch/island-gb1-*` |
| 감사·캡처 | `C:/ArcaneScratch/island-13·14·15/`, PM 원속도 `C:/ArcaneScratch/island-pm-1202d/` |

## 5. 시제품 코드 (Fable)

| 무엇 | 위치 |
|---|---|
| Fable worktree (`WT\`) | `C:\Users\JAEWAN\.t3\worktrees\new-game-lab\t3-f2dd6839-b0d73871dbda15bb` |
| 브랜치 | `prototype/day3-v1` |
| 실행 | `WT\play.cmd` 더블클릭 → `node scripts\serve.mjs 4320` 띄우고 `http://127.0.0.1:4320/` 엶. 확인은 ego lite로만(K-18). 끌 때는 자기가 띄운 PID만 |
| 게임 데이터 표 | `WT\src\data.js`(몬스터·모험가·함정·방·연구·장·의뢰), `data_*.js`(정예·장비·사건·업적 등) |
| 코드 지도 | `WT\docs\CODE_MAP.md` |
| 캠페인 설계(10시간, 장별 적·보스·콘텐츠 표) | `WT\docs\CAMPAIGN_10H.md` — 캐릭터 등록부의 수치·등장 장 근거 |
| 상용 구성 1·2·3차 | `WT\docs\GAME_PLAN_COMMERCIAL.md`, `_2.md`, `_3.md` |
| 출시 설계(끝까지) | `WT\docs\RELEASE_DESIGN.md` |
| 3일 시제품 기록 | `WT\docs\PROTOTYPE_DAY3.md`, 구현 묶음 기록 `WT\docs\impl3\` |
| 게임 최종 그림 | `WT\assets\game\`(chars·rooms·misc, 출처 `SOURCES.md`), 목록 `WT\assets\manifest.json` |

- worktree는 Fable 레인 소유다. 다른 레인은 읽기만 한다.

---

## 6. 보고·기억

| 무엇 | 위치 |
|---|---|
| **사용자 보고 페이지**(최신이 맨 위, K-15) | https://claude.ai/artifact/6akmWyhQzXXL5PW7BeG6wc (원본 `C:\ArcaneScratch\gallery\report.json`) |
| 레인 보고 | `.cache/reports/` |
| 프로젝트 기억(메모리) | `C:\Users\JAEWAN\.claude-sub\projects\C--Users-JAEWAN-projects-new-game-lab\memory\` — 색인 `MEMORY.md`. 정본 계정은 `.claude-sub`(클로드2) |
| GitHub | `zeroslove-ai/new-game-lab`(비공개). 작업은 브랜치, main 합치기는 사용자가 말할 때만 |

---

- 마지막 정비: 2026-11-15 밤(첫 판, 클로드2 설정 레인).
