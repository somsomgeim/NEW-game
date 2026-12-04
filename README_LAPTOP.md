# 마계 투기장 구단 경영 (마계 에슬라봉) — 노트북 이관 독립본 (2026-12-04)

- **총 용량:** 약 75 MB (외부 npm 패키지 설치 0개, Node.js 22+만 있으면 즉시 실행!)
- **포함 내역:**
  1. `m0/arena/` · `web/arena.html` · `web/arena/` — 1차 회색 상자 전체 코드 (37/37 테스트 통과, `arena/core-1` `b8b9a8a6`)
  2. `m0/tests/arena-core.test.mjs` · `m0/tools/arena/{sim-run.mjs,server.mjs}` — 단위·회귀 테스트, 30주 시뮬러너, 로컬 서버
  3. `web/assets/` (63.2 MB) — 검증된 `sfx/s4/*.ogg` 효과음 + BGM + 기존 벨/라카즈엘 초상 및 캐릭터 SD 에셋 일체
  4. `docs/` — 정본 기획서(`ARENA_CLUB_GDD_2026-12-04.md`), API 계약서, 결정 색인(`DECISIONS.md`), 교훈 카드(`LESSON_CARDS.json`), `PM_PROGRESS.md`, `PM_STATE.json` + **에슬라봉 심층 연구 자료 6편**(`docs/research/eslabong_ref/`)
  5. `skills/game-craft-guard/` — 어제 세팅한 범용 게임 기획·에셋·후처리 스킬 + 무료 Python 스크립트 11종 (`~/.agents/skills/`에 복사해 노트북 에이전트에도 바로 연결 가능)
  6. `AGENTS.md`, `CLAUDE.md` — 프로젝트 공용 규칙

## 노트북에서 바로 실행하기
1. 이 폴더를 노트북 `C:\Users\<계정>\projects\demon-arena-club` 등으로 복사
2. **`start-arena.bat` 더블클릭** (또는 터미널에서 `node m0/tools/arena/server.mjs --port 4476`)
3. 브라우저에서 `http://127.0.0.1:4476/web/arena.html` 열기 (플레이로그는 이 폴더 안 `./playlogs`에 자동 저장)
4. 테스트 확인: `node --test m0/tests/arena-core.test.mjs`
5. 새 Git 저장소로 이어서 작업하려면 폴더 안에서 `git init && git add -A && git commit -m "init: demon arena club greybox 1"` 실행
