# PM 운영서 — 「마왕성 키우기」 (2026-11-19, 클로드2 → 클로드1 인계)

새 PM 세션은 이 문서 → `docs/COMPASS.md`(매 턴 훅이 붙임) → `docs/DECISIONS.md` 맨 앞 → `docs/design/FIRST30_ROUND2_2026-11-19.md` 순서로 읽는다. 사용자 취향·규칙은 메모리(`~/.claude*/projects/C--Users-JAEWAN-projects-new-game-lab/memory/`, 세 계정 같음, 바꾸면 `bash scripts/sync-memory.sh <원본 계정>`)에 있다.

## 1. 지금 어디인가
- 목표: **M1-a 「처음 30분(0장 + 1장 1~3일)이 상용 수준」**. 관문 = 8분야 독립 재감사 모두 4점↑ · PM 원래 속도 직접 플레이 막힘 0 · 독립 QA 치명·높음 0 · 사용자 30분 플레이.
- **K-73: 관문 통과까지 사용자에게 보고하지 않는다. 막힐 때(사용자만 줄 수 있는 결정·승인·결제·로그인)만 연락.**
- 1회차 관문 재감사: 불통과(평균 1.9 → 3.0, 최고 3.5, 막힘 0) — `review/GATE_AUDIT_M1A_2026-11-19.md`.
- 2회차 **통합 끝 `1b0f5de`**(클로드1: 소리 12키·음악 저음·그림 2b·QA 3건, check 101·봇 4경로 위반 0, 지문 e0c893f9→**1b8e0193**, 처음 30분 합성음 남은 키 19, 제목 화면 준비 약 0.9초는 모듈 묶기 필요 — 범위 밖, 벨 왼쪽 머리 가장자리 계단은 그림 줄). 이전: 2회차 코드 줄 커밋 `5b61fe6`(집사 주인공·0장 걸어가서 싸움·월드 글 2개·밤 빛 웅덩이·작은 고침). 남은 통합(소리 12키·음악 믹스·그림 2b·QA 3건)은 **클로드1 Opus 레인**이 진행 중(결과 `C:\ArcaneScratch\round2-int-1119\`, 기록 `docs/impl3/ROUND2_INT_2026-11-19.md`).
- 관문 통과 뒤: **Fable 전체 감수 1회**(`design/FABLE_REVIEW_PLAN_2026-11-19.md`).
- **지금 돌고 있는 것(11-19 저녁, 결과는 파일로 남음):** 8분야 재감사 → `C:\ArcaneScratch\gate-audit2-1119\AUDIT.md` · 묶음 QA → `C:\ArcaneScratch\qa-gate2-1119\QA.md` · 제목 벨 머리 가장자리 고침 → `C:\ArcaneScratch
ound2-art-1119\c\`. 새 PM은 이 파일들을 읽고 이어 간다.
- **3회차 진행 중(`design/FIRST30_ROUND3_2026-11-19.md`)** — 2차 재감사 평균 3.6(캐릭터·글 통과). 코드 클로드1 → `round3-code-1119`, 그림 → `round3-art-1119`, 소리 → `round3-sound-1119`, Claude 묶음 QA → `qa-gate2-1119/QA_claude.md`.
- 다음: **3회차 통합 → 3차 재감사 + QA** → 4점 미만 분야 3회차 → PM 원래 속도 플레이 → 사용자 30분 플레이(그때 처음으로 보고).

## 2. 코드·브랜치
- 게임 브랜치 `prototype/q37-ankle`, worktree `C:\Users\JAEWAN\.t3\worktrees\new-game-lab\t3-6f16846b-7faadf8052cee4fe`. 확인 서버 4352(사용자가 봄, 파일만 바뀌게). 4320은 옛 테스트 판 — 건드리지 않는다.
- 구현 기록은 그 브랜치 `docs/impl3/`·`docs/CODE_MAP.md`(이 브랜치엔 없음 — `git show prototype/q37-ankle:docs/impl3/<파일>`). 그쪽 DECISIONS에 레인이 넣은 결정은 이쪽으로 옮긴다.
- 시뮬 지문 기준 `e0c893f9`(바닥 장식이 보행 막음 이후). 14일 균형(놓침 7.2→14.5)은 M1-b(BACKLOG C4).
- main 합치기는 사용자가 말할 때만.

## 3. 레인 (누가 무엇)
| 레인 | 계정·모델 | 쓰임 |
|---|---|---|
| 코드 구현 | **클로드1 Opus**(11-19부터. **클로드3 계정은 버림, K-74**) | 게임 코드·통합. 같은 worktree에서 |
| 그림 | Codex `gpt-6.2-astra` high — 스레드 「2단계 그림 — 집기 손·방 가구·원화 3종」 | 원화·가구·이펙트·키아트. 결과 `C:\ArcaneScratch\round2-art-1119\` 등 |
| 동작(리깅) | Codex Astra — 스레드 「C2 걷기 넓히기」 | 걷기·공격 동작. 브랜치 `prototype/c2-walk` |
| 소리 | Codex Astra — 스레드 「4단계 소리」 | CC0 효과음·음악 처리. 음악 생성은 ElevenLabs(크레딧, 사용자 승인 필요) |
| 독립 감사 | Claude 서브에이전트(읽기 전용, 새 컨텍스트) | 그림·화면·관문 8분야 |
| 독립 QA | **Claude 서브에이전트**(읽기 전용, K-75 — Codex는 승인 창) | 묶음 QA |
- Codex 전역 설정(11-19): `approval_policy="never"`, `sandbox_mode="workspace-write"`, 쓰기 허용 `C:\ArcaneScratch`·`C:\Users\JAEWAN\.t3\worktrees`·`C:\Users\JAEWAN\projects`(백업 `C:\ArcaneScratch\codex-config-backup\`). **그래도 T3의 Codex는 브라우저·게임 실행 명령에서 승인 창을 띄운다(K-75) → Codex에는 그림 생성·파일 분석만, 플레이·캡처·QA·통합은 Claude 레인.**

## 4. 판단하는 법 (사용자가 반복해서 짚은 것)
1. **그림·동작은 원래 해상도와 4배로 직접 본다.** 작게 줄인 판·레인 수치 통과는 겉모습 통과가 아니다(C2 걷기: 전사가 둘로 겹침·발 잘림을 놓친 사고). 통과했던 원본·레퍼런스와 **나란히** 본다.
2. **레퍼런스:** 지형·벽 구조 = 마왕성 스토리 + 목표 화면 v3(`C:\ArcaneScratch\target-screen-1117\v3\t2_v3.png`, 떠 있는 섬 형식 F-03). 캐릭터·이펙트 겉모습 = 모바일 SD(트릭컬·쿠키런 킹덤 등, 서양 인디 금지 Y-142). 자료집 https://claude.ai/artifact/Cs2gQNhdFsbeJgJPjf7t5b
3. **동작 만드는 방식(Y-147):** 같은 구도 게임 영상 연구 → 우리 바닥·대각 이동 GIF 2~3안 → 독립 감사 → PM 확인 → (관문 뒤) 사용자. 걷기는 하반신만(Y-152).
4. **가구·소품:** 밑변이 2:1 마름모를 따르는지(검사를 받침판으로 속인 사고 있음), 상태 있는 설비를 가리지 않는지, 앞 가장자리 키 큰 것 금지, 방 외곽선은 바꾸지 않음.
5. **이펙트:** 평타는 닿는 자리 작은 섬광(키 20~24%, 80ms) — 크고 화려한 것 반려됨. 큰 기술만 크게. 번쩍임·공격자 가림 0.
6. **벽:** 앞쪽 벽면 없음·뒤쪽만 72px·돌 섬 두께·난간(Y-151·153·153b·153c). 가벽·튀어나온 벽 0.
7. **계획적으로:** 전체를 보고 단계마다 한 번에 끝까지. 중간 단계를 보여 주지 않는다. 묻지 않아도 될 것을 묻지 않는다(사용자 「왜 물어봐」).
8. 레인 보고를 받으면 그 턴에 COMPASS를 고치고 커밋(나침반 고치기 규칙). 결정은 DECISIONS에 그 턴에.

## 5. 사용자에게 보여 줄 때
- 보고 페이지 https://claude.ai/artifact/DTEsVScNphvgt22p4Afy9u (11-23 새 주소, 옛 6akmWy는 지워짐) (빌더 `C:\ArcaneScratch\gallery\report_build.py`, `report.json`). 지금 확인할 것만 ①②…, 비교판은 가로로 이어 붙이지 말고 `split`, 큰 GIF는 `asset`으로 별도 파일. 계정이 다르면 이 페이지를 못 고치니 사용자에게 편집 권한을 받거나 새 페이지.
- 매 보고 끝: M1 진행표 한 줄 + FIX_LIST 총합(지금 151개 — 고침 109 · 덜 고침 6 · 남음 36).
