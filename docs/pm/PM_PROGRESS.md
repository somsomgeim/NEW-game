# PM 진행 메모 (30줄 이하 — 새 PM 세션은 이것과 PM_STATE.json부터 읽는다)

## 어디 (12-04 오후 — `Y-464` 대표·맞춤 전술 AI + 투기장 지형 4종 + VS 전력 비교 + 드래그 배치도 완료 · `ARENA-F3~F5`)
- **지금 = 노트북 단독 워크스페이스(`C:\Users\zeros\projects\demon-arena-club`, 브랜치 `arena/core-1`, 포트 `4476`)에 `Y-462`(전투 AI)·`Y-463`(열기 감독 작전)·`Y-464`(대표/맞춤 전술·지형 4종·VS 전력·드래그 배치도) 전량 반영·검증·감사 수정 완료 → 사용자 재플레이 확인 대기.**
  - `Y-464`(전술·지형·배치): 15종 대표 전술(14직업별 3~4개 추천) + `customTactics` 다중 CRUD(최대 20개·공유 선수 자동 동기화) + 조건→행동 매크로 3줄 + 실전 AI(도발 어그로·밀집 광역 돌진·후열 우회·카이팅·위급 힐) + 투기장 지형 4종(`open`/`pillars`/`bridge`/`split`, 선분 투사체 차단) + 경기 탭 최상단 VS 전력·위협·지형 카드 + 포인터 드래그 앤 드롭 배치도(`C40`).
- **코드 & 서버:** `C:\Users\zeros\projects\demon-arena-club` 브랜치 `arena/core-1` · 포트 **4476** (`http://127.0.0.1:4476/web/arena.html?v=y464`).
- **검증 증거:**
  - Track A `Claude Opus 5.5 medium` + Track B `Gemini 4 Hydrogen high` 병렬 구현.
  - 단위+회귀 테스트 `m0/tests/arena-core.test.mjs` **56/56 통과** · `sim-run.mjs` 3시드×2시즌×4전략 SHA-256 **24/24 일치(오류 0건)**.
  - PM `ego lite` `390×844` 실플레이 5장 직접 검수(`C:\ArcaneScratch\arena-core-1\shots-y464\01~05`, 오류 0 · 실제 포인터 드래그 이동/고스트 0 · 짧은 탭 퀵 바 · 전술 AI 시트 · VS 카드 확인).
  - `Codex gpt-6.2-astra medium` 1·2차 독립 감사 지적 8건 및 2차 잔여 3건(구 세이브 상대 전력 5인 합산 복원 · `protectBackline`/`level` 손상 저장 거부 · `setUnitTactics` 수치 변경 시 `presetId` 해제 · 선분 기둥 차단 · 이스케이프 보강) 전량 수정 및 `Astra 회귀 6` 추가·56/56 재통과 완료(`C18`).
- **교훈 카드 추가:** `C39`(플레이 링크는 반드시 클릭 가능한 마크다운 하이퍼링크), `C40`(배치도 2단 클릭 금지 → 포인터 드래그 앤 드롭).
- **다음:** 사용자 재플레이(`http://127.0.0.1:4476/web/arena.html?v=y464`) 후 추가 피드백 수집.

## 그대로 둔 것
- `colony/core-1`(`4475`), `kings/core-1`(`4474`), 섬 V1/V2(`4472`/`4473`), 옛 마왕성(`4461`), `core1` 보관. 출시 사다리 · 멈춤 선 3곳(Y-393) 유지.
