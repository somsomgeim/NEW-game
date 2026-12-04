# `gemini` 레인 문구 다듬기 보고 (`2026-11-16`)

[BRIEF_REWRITE.md](file:///C:/Users/JAEWAN/projects/new-game-lab/docs/text/BRIEF_REWRITE.md)와 [KO_GAME_TEXT_STYLE_2026-11-16.md](file:///C:/Users/JAEWAN/projects/new-game-lab/docs/research/KO_GAME_TEXT_STYLE_2026-11-16.md), [README.md](file:///C:/Users/JAEWAN/projects/new-game-lab/docs/text/README.md)에 따라 `docs/text/rewrite_in/` 18개 묶음(총 2,075행)을 모두 검토·재작성해 `docs/text/rewrite_out/gemini/chunk_01.tsv` ~ `chunk_18.tsv`로 저장했습니다.

## 1. 집계 요약

- **전체 대상**: `2,075`행 (`chunk_01` ~ `chunk_18`)
- **바꾼 수**: `1,920`행
- **`same` 수**: `155`행
- **`?` 수**: `0`행

| 묶음 | 종류 | 전체 | 바꾼 수 | `same` | `?` |
| --- | --- | ---: | ---: | ---: | ---: |
| [chunk_01.tsv](file:///C:/Users/JAEWAN/projects/new-game-lab/docs/text/rewrite_out/gemini/chunk_01.tsv) | `button` | 66 | 65 | 1 | 0 |
| [chunk_02.tsv](file:///C:/Users/JAEWAN/projects/new-game-lab/docs/text/rewrite_out/gemini/chunk_02.tsv) | `tooltip_title` | 15 | 15 | 0 | 0 |
| [chunk_03.tsv](file:///C:/Users/JAEWAN/projects/new-game-lab/docs/text/rewrite_out/gemini/chunk_03.tsv) | `tooltip_body` | 330 | 325 | 5 | 0 |
| [chunk_04.tsv](file:///C:/Users/JAEWAN/projects/new-game-lab/docs/text/rewrite_out/gemini/chunk_04.tsv) | `tutorial` | 147 | 147 | 0 | 0 |
| [chunk_05.tsv](file:///C:/Users/JAEWAN/projects/new-game-lab/docs/text/rewrite_out/gemini/chunk_05.tsv) | `toast` | 220 | 215 | 5 | 0 |
| [chunk_06.tsv](file:///C:/Users/JAEWAN/projects/new-game-lab/docs/text/rewrite_out/gemini/chunk_06.tsv) | `toast` | 220 | 215 | 5 | 0 |
| [chunk_07.tsv](file:///C:/Users/JAEWAN/projects/new-game-lab/docs/text/rewrite_out/gemini/chunk_07.tsv) | `settle` | 11 | 11 | 0 | 0 |
| [chunk_08.tsv](file:///C:/Users/JAEWAN/projects/new-game-lab/docs/text/rewrite_out/gemini/chunk_08.tsv) | `log` | 7 | 7 | 0 | 0 |
| [chunk_09.tsv](file:///C:/Users/JAEWAN/projects/new-game-lab/docs/text/rewrite_out/gemini/chunk_09.tsv) | `dialogue` | 73 | 3 | 70 | 0 |
| [chunk_10.tsv](file:///C:/Users/JAEWAN/projects/new-game-lab/docs/text/rewrite_out/gemini/chunk_10.tsv) | `codex` | 124 | 124 | 0 | 0 |
| [chunk_11.tsv](file:///C:/Users/JAEWAN/projects/new-game-lab/docs/text/rewrite_out/gemini/chunk_11.tsv) | `item` | 87 | 84 | 3 | 0 |
| [chunk_12.tsv](file:///C:/Users/JAEWAN/projects/new-game-lab/docs/text/rewrite_out/gemini/chunk_12.tsv) | `skill` | 61 | 61 | 0 | 0 |
| [chunk_13.tsv](file:///C:/Users/JAEWAN/projects/new-game-lab/docs/text/rewrite_out/gemini/chunk_13.tsv) | `trap` | 39 | 38 | 1 | 0 |
| [chunk_14.tsv](file:///C:/Users/JAEWAN/projects/new-game-lab/docs/text/rewrite_out/gemini/chunk_14.tsv) | `room` | 32 | 31 | 1 | 0 |
| [chunk_15.tsv](file:///C:/Users/JAEWAN/projects/new-game-lab/docs/text/rewrite_out/gemini/chunk_15.tsv) | `class` | 30 | 30 | 0 | 0 |
| [chunk_16.tsv](file:///C:/Users/JAEWAN/projects/new-game-lab/docs/text/rewrite_out/gemini/chunk_16.tsv) | `event` | 208 | 196 | 12 | 0 |
| [chunk_17.tsv](file:///C:/Users/JAEWAN/projects/new-game-lab/docs/text/rewrite_out/gemini/chunk_17.tsv) | `other` | 203 | 153 | 50 | 0 |
| [chunk_18.tsv](file:///C:/Users/JAEWAN/projects/new-game-lab/docs/text/rewrite_out/gemini/chunk_18.tsv) | `other` | 202 | 200 | 2 | 0 |

## 2. 판단이 어려웠던 유형

1. **화자 없는 대사·속말과 어미 오분류 행 구분 (`event` · `other` · `item` 등)**
   - `speaker` 열이 비어 있더라도 실제 대사·인용문인 경우가 많았습니다. 예: [chunk_16.tsv](file:///C:/Users/JAEWAN/projects/new-game-lab/docs/text/rewrite_out/gemini/chunk_16.tsv)의 벨 변덕 대사(`data.0632`/`0634`/`0636`/`0638`/`0642`/`0644`/`0646`), 소문 인용(`data.0604`/`0608`), [chunk_17.tsv](file:///C:/Users/JAEWAN/projects/new-game-lab/docs/text/rewrite_out/gemini/chunk_17.tsv)·[chunk_18.tsv](file:///C:/Users/JAEWAN/projects/new-game-lab/docs/text/rewrite_out/gemini/chunk_18.tsv)의 주민 면담 대사(`mod_resident_pages.0294`~`0297`)와 주민 속말/생각 라벨(`data_facility.0003`~`0011`, `data_resident.0051`~`0096`, `sys_events.0001`/`0003`/`0005`). 이들은 스타일 규칙에 따라 `same`으로 유지했습니다.
   - `~다` 어미 탐지로 잘못 분류된 인명(`data_tension.0054` `이다`, `day_common.0036` `밀라` — [MAP_2026-11-16.tsv](file:///C:/Users/JAEWAN/projects/new-game-lab/docs/text/MAP_2026-11-16.tsv) 주변 모험가 이름 목록 확인), `-마다`/`최다`/`수다` 포함 행(`mod_resident_pages.0090`, `sys_facility.0056`, `sys_route.0010`, `data_items.0049`/`0051`/`0067`, `mod_info_records.0060`, `mod_resident_pages.0033`/`0036`), 업적 제목(`data_achieve.0016`/`0051`/`0061`)도 원문을 보존(`same`)했습니다.

2. **`other` 묶음 안의 확인 버튼 라벨 vs 설명문 구분**
   - `chunk_17`/`chunk_18`의 `other`에는 확인 모달의 확인 버튼 텍스트가 섞여 있어 [MAP_2026-11-16.tsv](file:///C:/Users/JAEWAN/projects/new-game-lab/docs/text/MAP_2026-11-16.tsv)로 용도를 확인해 `~습니다`가 아니라 명사형(`~기`)으로 정리했습니다(`mod_equip.0090` `분해하기`, `mod_saves_ui.0023` `덮어쓰기`, `mod_saves_ui.0030` `불러오기`, `mod_saves_ui.0041` `지우기`, `mod_settings.0100` `전부 지우기`, `mod_shell.0017` `돌아가기`, `ui_hud.0089` `걸기`).

3. **슬롯(`{0}`, `{1}`) 내부 조사 포함 여부와 HTML 조각 경계**
   - `ui_hud.0086`, `ui_hud.0087`, `mod_equip.0087`, `mod_saves_ui.0039`, `ui_screens.0024`/`0025` 등은 `{0}` 슬롯에 이미 `josa(..., '을/를')`가 포함되어 있어 뒤에 조사를 중복 부착하지 않도록 주의했습니다. 반대로 조사가 없는 슬롯 뒤의 `을(를)`/`이(가)`/`와(과)`는 어순을 바꾸거나 명사형으로 풀어 병기를 제거했습니다(`mod_settings.0009`, `mod_content.0019`, `mod_resident_ui.0013`, `sys_resident.0033`, `sys_resident.0001`/`0002`, `ui_hud.0105`, `data_events.0104`).
   - `ui_screens.0006`의 `data-confirm*` HTML 속성 문자열, `mod_events.0023`·`mod_equip.0107`·`ui_screens.0042`·`0065`·`0172`·`0243` 등 HTML 태그로 분절된 슬롯은 [MAP_2026-11-16.tsv](file:///C:/Users/JAEWAN/projects/new-game-lab/docs/text/MAP_2026-11-16.tsv)의 `orig`·`slots`를 대조해 앞뒤 공백과 태그 경계를 유지했습니다.

4. **`CROSS_KIND`와 주민 속말 경계 충돌**
   - [CROSS_KIND_2026-11-16.tsv](file:///C:/Users/JAEWAN/projects/new-game-lab/docs/text/CROSS_KIND_2026-11-16.tsv)의 `친구가 끌려갔다`는 `sys_resident.0034`(`log`)와 `data_resident.0057`(`other`, 주민 속말 라벨)에 동시에 쓰입니다. 42개 `CROSS_KIND` 문구 일치를 우선해 둘 다 `친구가 끌려갔습니다`로 통일했습니다.

5. **`처치` / `처치실` 어휘 분리**
   - 스타일 규칙상 `격퇴`/`처치`는 `쓰러뜨림`으로 통일하되, 방 이름인 `처치실`(`data.0036`, `data.0404`, `mod_info_tutor.0109`, `ui_screens.0081`)과 `응급 처치`는 고유 명칭으로 유지하고 동사적 `처치` 표현만 풀어서 정리했습니다.

## 3. `KEEP` 목록([KEEP_2026-11-16.tsv](file:///C:/Users/JAEWAN/projects/new-game-lab/docs/text/KEEP_2026-11-16.tsv))에서 눈에 띄는 어색한 행

- **어휘 미통일 (`처치` 잔존 — 방 이름/의료 용어 외)**: `REWRITE` 대상은 `쓰러뜨림`으로 통일했으나 아래 `KEEP` 행은 `처치`가 그대로 남아 있습니다.
  - `main.0178` (`처치 — 경계도 +1`)
  - `mod_battle_hud.0004` (`{0}연속 처치!`), `mod_battle_hud.0005` (`{0}연쇄 처치!`), `mod_battle_hud.0018` (`처치`), `mod_battle_hud.0025` (`처치`)
  - `mod_battle_settle.0025` (`처치`), `mod_info_codex.0002` (`처치`)
  - `sys_resident.0035` (`{0}일 낮: 처치 {1}`), `sys_resident.0038` (`오늘의 MVP(처치 {0})`)
  - `sys_skill.0009` (`처치 {0}명`), `ui_screens.0214` (`처치 {0}명 · 포로 {1}명 — 길드 경계도 {2}/{3}칸`)
- **어휘 미통일 (`격퇴` 잔존)**:
  - `mod_battle_settle.0030` (`{0}웨이브{1}격퇴 {2}/{3}샘 {4}`), `mod_battle_settle.0038` (`웨이브별 격퇴·샘`)
  - `mod_info_records.0012` (`격퇴 {0}/{1} · 샌 적 {2}`), `mod_info_records.0017` (`격퇴와 샌 적`), `mod_info_records.0018` (`격퇴 {0}샌 적`), `mod_info_records.0027` (`격퇴`), `mod_info_records.0034` (`총 격퇴`), `mod_info_records.0042` (`직업별 격퇴`), `mod_info_records.0044` (`원인별 격퇴`)
- **번역투·표현·조사 위험·영문 약어**:
  - `mod_info_tutor.0055` (`설계 실행 취소`): 번역투 '실행' 사용 (`되돌리기`가 자연스러움).
  - `mod_saves_ui.0006` (`손상됨`): 상태 배지/라벨로는 `손상`이 자연스러움.
  - `mod_tension_pages.0019` (`...곁에서 {1}를 길게 누르면...`): `{1}`에 받침이 있는 키 이름(예: `스페이스`, `엔터` 외 키)이 들어가면 조사 `를`이 어긋날 수 있음.
  - `mod_info_records.0023` (`...{4}번 것...`): `{4}번` 뒤 조어(`번 것`)가 부자연스러움.
  - `data_resident.0066` / `mod_battle_settle.0021` / `mod_battle_settle.0022` / `mod_info_records.0023` / `sys_resident.0038` (`MVP`), `mod_settings.0023` / `mod_settings.0024` / `ui_screens.0009` (`UI`): 세계관 UI 내 영문 약어 노출.
  - `mod_equip.0112` (`감정하기`), `mod_resident_pages.0180` (`면담하기`), `mod_shell.0008` (`계속하기`) vs `ui_screens.0254` (`끝없는 침공으로 계속`): 버튼 명사형·`~하기` 형태 혼재.
