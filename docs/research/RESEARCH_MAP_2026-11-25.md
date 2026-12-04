# 조사 지도 — 12개 분야로 본 우리 조사 (11-25)

**계기**
- 사용자가 영상 「게임 개발 로그 #3 | 개발을 멈추고 AI 작업 방식부터 다시 짰습니다」(진하비, https://youtu.be/GjnFHoBgHyA)를 보내며 말했다. 「외부 레퍼런스 조사 표, 우리도 중요할 것 같은데 한번 봐 봐」
- 영상의 「조사 문서 12개 분야」 표를 틀로 삼아, 우리 `docs/research/` 55장이 어디를 덮고 어디가 비었는지 본다.
- 영상 자막은 받지 못했다. 설명란과 장 구분, 사용자가 준 화면만 봤다.

## 12개 분야 × 우리 문서

| # | 분야 | 우리 문서 | 상태 |
|---|---|---|---|
| 01 | 시장 비교 | TRENDING_GAMES · DEMON_CASTLE_GENRE | 채움 `MARKET_COMPARE_2026-11-26` — 비슷한 게임의 값·평가 수·찜 수·「무엇으로 팔렸나」·우리 차별점을 한 표로 둔 문서가 없다 |
| 02 | 초반 흐름 | FIRST30_PROGRESSION_REFS · ONBOARDING_REFS · TUTORIAL_REFS · review/TUTORIAL_UX_REVIEW | 있음 |
| 03 | 핵심 루프·성장 | GENRE_CORE_FUN · PRODUCTION_CHAIN_REFS · design/GAME_FUNDAMENTALS_REVIEW · PROGRESSION_SPINE | 있음(11-25 재검토로 새로 씀) |
| 04 | 마을(기지) 시뮬 | ECON_REFS · BASE_DEFENSE_EXPEDITION | 있음 |
| 05 | 맵·레벨 설계 | DUNGEON_MECHANICS · GRID_WALL_REF · DUNGEON_VIDEOS | 채움 `LEVEL_LAYOUT_REFS_2026-11-26` — 판 크기·입구 수·바위 속 자리(명당)·장마다 판이 어떻게 달라지나를 상용작에서 본 문서가 없다. 새 M1 ⑤ 명당·⑦ 2장 조각과 바로 이어진다 |
| 06 | 전투 | ENEMY_MONSTER_REFS · TACTICS_REFS · design/COMBAT_DEPTH_V2 | 있음 |
| 07 | 방어·공성 | DEFENSE_AUTOBATTLER · INVASION_RHYTHM · DEMON_CASTLE_STORY_TRAPS | 있음 |
| 08 | 아트 방향·가독성 | SD_STYLE_REFS · REF_LIBRARY · FX_REF · FX_SMALL_UNIT_AUDIT · VIEW_ANGLE | 있음 |
| 09 | UI·UX | KO_GAME_TEXT_STYLE · review/TUTORIAL_UX_REVIEW | 채움 `HUD_UX_REFS_2026-11-26` — 전투 중 화면 정보량(떠오르는 글·띠·카드가 겹침, 11-25 묶음 N 화면)을 같은 장르 모바일 SD 게임과 견준 HUD 조사가 없다 |
| 10 | 스토리·몰입 | DEMON_CASTLE_STORY_TRAPS · docs/characters/ | 얇음 — 「단골」·연대기(N6)처럼 플레이가 이야기를 만드는 장치를 다룬 조사가 없다 |
| 11 | 기술 | THREERT · RIG_AUDIT · WALL_V4 | 부분 — 200×200 판 성능(M2 관문)을 다룬 조사가 없다 |
| 12 | 제작 규모 | AI_GAMEDEV_PITFALLS | 채움 `PRODUCTION_SCOPE_2026-11-26` — 1인+AI로 9장·회차까지 만드는 데 드는 콘텐츠 양·기간을 비슷한 인디작과 견준 것이 없다 |

## 영상의 작업 방식과 우리 것

| 영상에서 겪은 일 → 고친 것 | 우리 |
|---|---|
| AI가 메인 지침이 아니라 인수인계 문서만 읽어 같은 실수를 되풀이함 → 확정 내용 문서 | DECISIONS.md(Y·K 결정 색인), GAME_ONE_PAGE |
| 실수 기록 | LESSON_CARDS.json(C01~C59) |
| 지침을 자동으로 붙이는 장치 | 훅: 세션 시작 진행 메모, 행동별 카드 최대 5장, recall |
| 역할별로 세션을 나눔 | PM·구현·설계·감사 레인 |
| 큰 기준만으로는 모자라 세부 기준을 하나하나 다시 알려 줌 | 우리도 같다(C57: 세부는 PM이 정함). 다만 세부 기준이 결정 색인 1,000줄에 흩어져 있다. 영상처럼 「분야별 기준 한 장」으로 모으면 레인이 덜 놓친다 → 위 12분야를 그 틀로 쓴다 |

## 할 일
1. 빈 분야 4곳(01 시장 비교 · 05 맵·레벨 · 09 UI·UX · 12 제작 규모)을 조사 레인 하나로 채운다.
2. 이 표를 `docs/HUB.md` 조사 칸과 ROADMAP 반영표에 연결한다. 레인 지시문에는 해당 분야 줄을 붙인다.
