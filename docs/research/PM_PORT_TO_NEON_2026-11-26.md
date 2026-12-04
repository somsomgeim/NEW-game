# PM 규율 장치를 Neon(Antigravity) PM으로 옮길 수 있나 — 검토 (2026-11-26)

- 요청: 사용자 11-26 「클로드 훅이나 json 관리 등등 (Neon PM으로) 넘길 수 있는 방법이 있는지 검토해 줘」
- 범위: 조사와 문서만 썼다. 설정·훅·코드·git은 바꾸지 않았고 Neon/Antigravity 세션도 열지 않았다(사용자: 「새로 여는 건 검토를 충분히 한 뒤 시점을 정해서」).
- 배경 문서: `C:/Users/JAEWAN/.t3/userdata/attachments/mcp-launch-…-md.md`(T3 × Gemini 4 Neon 총괄 PM 도입 검토서)
- 표기: **[확인]** = 공식 문서·T3 공개 소스/이슈·이 PC 파일로 확인함. **[미확인]** = 추측이거나 이 PC에서 실측하지 않음.

## 0. 한눈에

1. **Antigravity(agy)에도 훅이 있다 [확인].** 이벤트는 `SessionStart`·`PreToolUse`·`PostToolUse`·`PreInvocation`·`PostInvocation`·`Stop` 여섯 개다. 형식은 `hooks.json` 하나이고, `PreToolUse`에서 `deny`로 막을 수 있다. 위치는 프로젝트 `.agents/hooks.json` 또는 프로필 쪽이다. T3의 ACP 경로에서도 hooks.json을 읽고 `SessionStart`·`PreInvocation`이 실제로 돈 기록이 있다(T3 #40284 댓글).
2. **Claude 훅과 짝이 안 맞는 곳이 있다 [확인].** `UserPromptSubmit`이 없어서 `PreInvocation`(모델 부를 때마다 돎)으로 대신해야 한다. `SubagentStop`도 없다. `PreToolUse`는 문맥을 덧붙이는 출력이 없고 허용·막기·인자 바꾸기만 된다. 도구 이름과 인자 키도 다르다(`run_command`/`CommandLine` 등).
3. **문맥 주입(`injectSteps`)이 T3 ACP 경로에서 먹는지는 미확인이다.** 예전 ACP 런타임은 로그에 "injectSteps is not supported by the SDK yet"를 남겼다(T3 #28704 본문). 지금 이 PC의 런타임 1.5.14에서 되는지는 시험해야 안다. 세션 시작 요약·노스스타·교훈 카드 자동 주입이 전부 여기에 걸려 있다.
4. **프로젝트 `AGENTS.md`는 T3 ACP 경로에서도 읽힌다 [확인: agy 1.5.12, T3 main 11-20].** 다만 전역 `~/.gemini/AGENTS.md`는 T3가 따로 만든 개인 프로필 때문에 무시되다가 11-20 이후 판에서 고쳐졌다. 이 PC의 T3 서버는 `0.1.11-nightly.20261118`이라 그 수정 전 판이다.
5. **hooks.json이 있으면 세션이 깨지는 버그가 있었다(T3 #31352).** 11-23에 일부만 고쳐졌다(#23654). 이 PC의 T3 서버는 그보다 오래된 판이다. **Neon 쪽 훅을 붙이기 전에 T3를 v0.1.12 이상으로 올리는 것이 먼저다.**
6. **자체 MCP 서버로 PM 도구를 주는 길은 지금 T3+Antigravity에서 불안하다 [확인: T3 #40284 열림].** T3는 세션에 `t3-code` MCP만 넘긴다. 프로필 설정에 적은 MCP 서버는 첫 턴을 놓치거나, agy 1.5.16에서는 아예 안 붙는다. 그래서 공급자에 무관한 층은 **MCP보다 「명령 하나로 도는 node 스크립트 + git 훅 + 파일」이 더 튼튼하다.**
7. **Claude 자동 메모리(`MEMORY.md` 자동 첨부)에 해당하는 기능은 Antigravity 공식 문서에서 못 찾았다.** `/learn`(교정을 규칙·스킬로 바꾸는 명령)이 가장 가깝다[미확인: 본문 안 읽음]. 메모 색인은 `AGENTS.md`(항상 적용 규칙)로 옮겨야 한다.
8. **결론:** 「막기」 가드(D 드라이브·playwright·커밋 꼬리말·main 푸시)는 Antigravity `PreToolUse` deny와 git 훅으로 **자동 강제를 거의 그대로 옮길 수 있다**. 「붙이기」 장치(이어받기 요약·노스스타·카드·회상·한국어 정지)는 `injectSteps` 시험 결과에 달렸다. 안 되면 **AGENTS.md에 매번 다시 만드는 요약 파일을 끼워 넣는 방식**(규칙은 매 턴 전문이 들어감)으로 대신한다. 레인 보고 저장(`SubagentStop`)과 claude.ai 보고 페이지(Artifact)는 옮길 길이 약하다.

## 1. 지금 장치 목록과 옮기는 방법

열 뜻: **지금** = 지금 하는 일. **Neon에서** = 같은 효과를 내는 방법. **강제** = 자동 강제인지 「모델이 읽고 지키기」인지. **근거**는 아래 6절 번호.

### 1.1 프로젝트 훅 (`.claude/settings.json` → `.claude/hooks/pm-hook.mjs` + `hook_rules.json`)

| 장치 | 지금 | Neon에서 | 강제 | 근거 | 확인 |
|---|---|---|---|---|---|
| 진입 파일 `pm-hook.mjs` + `hook_rules.json` | 모든 이벤트를 받아 부품을 부르고, guard의 deny만 그대로 넘긴다 | `.agents/hooks.json`에 같은 진입 파일을 걸고, **어댑터 하나**(`pm-hook-agy.mjs` 같은 것)를 둔다. 어댑터는 agy 입력(camelCase: `hookEventName`·`toolCall.name`·`toolCall.args`·`lastUserInput`·`cwd`)을 지금 부품이 읽는 Claude 형식(`hook_event_name`·`tool_name`·`tool_input`·`prompt`)으로 바꾸고, 출력을 agy 형식(`decision`·`injectSteps`)으로 되돌린다. 그러면 부품 9개는 그대로 쓴다 | 자동(훅) | A1, A2, T5 | hooks.json 형식 [확인]. T3에서 workspace `.agents` 읽음 [확인]. Windows에서 `cmd /c` 실행 [확인: 문서]. 1.5.14에서 실제 동작 [미확인] |
| SessionStart `session-start-hook.mjs` + 노스스타 전문 | 새 세션·압축 뒤에 PM_PROGRESS 2,400자, PM_STATE 요약, NORTH_STAR 1,500자를 붙인다 | (가) agy `SessionStart`의 `injectSteps`→`systemMessage`. (나) 안 되면 「요약 파일 끼우기」: 스크립트가 `docs/pm/BRIEF.md`를 만들고, `AGENTS.md`가 `@[brief](docs/pm/BRIEF.md)`로 끼운다. 규칙은 매 턴 전문이 들어가므로 사실상 자동이 된다. BRIEF는 git `post-commit`·`post-checkout` 훅이나 PM 스크립트가 다시 만든다 | (가) 자동, (나) 반자동(파일이 늦게 갱신될 수 있음) | A1, A2, A3, T2 | `injectSteps`가 ACP에서 먹는지 [미확인]. 예전 런타임은 "not supported" 로그를 남김 [확인]. `@[]()` 끼우기가 ACP에서 되는지, 매 턴 다시 읽는지 [미확인]. 압축 뒤 다시 붙는지 [미확인] |
| UserPromptSubmit `owner-log.mjs` | 사용자 말 원문을 `docs/pm/owner_inputs/날짜.jsonl`에 쌓는다 | agy `PreInvocation`의 `lastUserInput`을 쓴다. 다만 이 이벤트는 **모델을 부를 때마다**(한 턴에 여러 번) 돌기 때문에 `conversationId`+글 해시로 같은 말은 한 번만 적어야 한다. 대안: T3 서버가 스레드 기록을 갖고 있으므로 T3 쪽에서 사용자 말만 뽑는 스크립트 | 자동(훅). 대안도 자동(주기 실행) | A1 | `lastUserInput`이 사람 말만 담는지(알림·레인 결과도 들어오는지) [미확인]. T3 CLI로 메시지를 내보내는 명령 [미확인] |
| UserPromptSubmit 노스스타 한 줄 | 매 턴 「지금 마일스톤」 한 줄 | `AGENTS.md` 맨 위에 직접 적는다. 항상 적용 규칙이라 매 턴 들어간다. 마일스톤이 바뀌면 BRIEF처럼 스크립트가 다시 만든다 | 자동(규칙 파일) | A3 | AGENTS.md를 T3 경로에서 읽음 [확인: 1.5.12]. 이 PC [미확인] |
| UserPromptSubmit `cards-hook.mjs` | 이번 말에 맞는 교훈 카드 최대 5장(600자). 지적으로 보이면 「카드 추가」 한 줄 | (가) `PreInvocation`의 `injectSteps`로 첫 호출에만 붙인다. **주의:** `systemMessage`는 「대화 기록에 남아 턴을 넘어 쌓인다」고 문서에 적혀 있다. 매 호출마다 붙이면 문맥이 계속 불어난다. (나) 안 되면 카드 전체를 `.agents/rules/lesson-cards.md`(`trigger: model_decision`, 설명만 먼저 주입)로 두고, `node scripts/pm/cards.mjs "말"` 명령을 규칙에 적는다 | (가) 자동, (나) 모델이 읽고 지키기 | A1, A3 | `invocationNum`이 턴마다 0부터 다시 세는지 [미확인]. `injectSteps` [미확인] |
| UserPromptSubmit `recall-hook.mjs` | 관련 문서 최대 3줄(900자) | 카드와 같은 길. `scripts/recall.mjs`는 그대로 쓸 수 있다. **고칠 점:** `scripts/recall/lib.mjs`의 `memoryDir()`가 `CLAUDE_CONFIG_DIR`을 보고, 없으면 `~/.claude`로 간다. Neon 세션에는 이 변수가 없으니 실제 메모 폴더 `~/.claude-sub/...`를 못 찾는다. 경로를 명시해야 한다 | 자동(훅) 또는 모델이 부르기 | 이 PC 코드 | 코드 확인 [확인]. 고치기는 하지 않음 |
| PreToolUse `guard.mjs` (D 드라이브·playwright·커밋 꼬리말·main 푸시) | 실행 전에 deny | agy `PreToolUse` + `"decision":"deny"`. 어댑터가 `run_command`→`Bash`, `args.CommandLine`→`command`로 바꾸고, 파일 도구 `write_file`/`edit_file`(또는 `write_to_file`)의 경로 키를 `file_path`로 바꾼다. **같은 규칙을 git 훅으로 이중화**하면 공급자와 무관하게 막힌다: `commit-msg`(꼬리말), `pre-push`(main 푸시). D 드라이브·playwright는 git 훅으로 못 막는다 | 자동(훅 deny + git 훅) | A1, A2, T3, T6 | deny 형식 [확인]. 파일 도구 이름·경로 키 [미확인: 내장 문서에 `write_file`·`write_to_file`·`TargetFile`·`AbsolutePath`가 섞여 나옴]. 훅의 allow와 권한 deny의 우선순위 [미확인] |
| PreToolUse `lane-check-hook.mjs` | 레인 보내기(`t3_thread_send`·`delegate_task`·`t3_thread_launch`) 직전에 카드·관련 기록을 붙임(막지는 않음) | agy에서는 MCP 호출이 `call_mcp_tool` 같은 도구 하나로 들어오는 것으로 보인다(T3 #36172). agy `PreToolUse` 출력에는 **문맥을 덧붙이는 칸이 없다.** 쓸 수 있는 길은 셋이다. ① 처음 한 번은 `deny`하고 `reason`에 카드를 담는다. 같은 지시가 다시 오면 통과시킨다(턴 하나 낭비). ② `overwrite`로 지시문 끝에 카드를 붙인다. 레인이 받는 글이 바뀌므로 비추천. ③ 규칙 파일 체크리스트로 바꿔 모델이 지키게 한다 | ① 자동(거칠다), ③ 모델 지키기 | A1, T6 | MCP 도구 이름·인자 형식 [미확인] |
| SubagentStop `save-report.mjs` | Claude 내장 서브에이전트의 마지막 보고를 `.cache/reports/`에 저장해 회상 검색에 넣는다 | agy에는 이 이벤트가 없다. `PostToolUse`(matcher `invoke_subagent`)는 입력에 결과가 없다(`toolCall`·`error`만 옴). 대안: (가) T3 위임 결과를 T3 스레드 기록에서 뽑는 주기 스크립트, (나) 규칙에 「레인 결과를 받으면 `node scripts/pm/save-report.mjs` 실행」 | (가) 자동(주기), (나) 모델 지키기 | A1 | `transcriptPath`(jsonl) 안에 서브에이전트 결과가 있는지 [미확인] |

### 1.2 사용자 전역 훅 (`~/.claude-sub/settings.json`, `~/.claude/hooks/`)

| 장치 | 지금 | Neon에서 | 강제 | 근거 | 확인 |
|---|---|---|---|---|---|
| `scope_guard.py` | cwd가 정규식에 맞을 때만 원래 훅을 돌린다 | 같은 파이썬을 agy 훅에서도 쓸 수 있다. 다만 agy 입력의 `cwd`는 「에이전트 작업 폴더」이고, 훅 프로세스는 hooks.json이 있는 폴더에서 돈다. 지금 코드는 `cwd`를 먼저 읽으므로 그대로 맞는다 | 자동 | A1 | [확인: 문서·코드] |
| **이름으로 프로세스 끄기 금지·키 유출·SharedAccess 등 전역 가드** (`arcane-tactics-lab/scripts/hooks/guard.mjs`) | `scope_guard.py "arcane"`로 감싸 있다 | **발견: 이 가드는 지금 new-game-lab 세션에서도 안 돈다.** `C:/Users/JAEWAN/projects/new-game-lab`과 `.t3/worktrees/new-game-lab/...`에는 `arcane`이 들어 있지 않다. 프로젝트 CLAUDE.md는 「이름으로 끄기 금지 — 전역 가드 훅이 막는다」고 적었지만 실제로는 모델이 지키는 상태다. 옮길 때는 이 규칙을 new-game-lab 어댑터 쪽 guard에 넣어야 자동이 된다 | 지금도 모델 지키기 | 이 PC 설정 | [확인: 설정 파일 읽음]. 실제 차단 시험은 안 함 |
| `korean_only_stop.py` (Stop) | 마지막 답이 영어 위주면 `block` → 한국어로 다시 쓰게 한다 | agy `Stop` + `"decision":"continue"`, `reason`=「한국어로 다시」. 무한 반복은 `continuationActive`로 막는다. agy Stop 입력에는 마지막 답 글이 없으므로 `transcriptPath`를 읽어야 한다 | 자동(훅) | A1 | agy transcript 형식 [미확인]. ACP에서 Stop 훅이 도는지 [미확인]. T3가 Stop 뒤의 이어 쓰기를 어떻게 보여 주는지 [미확인] |
| 아케인 UserPromptSubmit·PostToolUse·SubagentStop | 아케인 프로젝트 전용 | 옮길 대상 아님 | — | — | — |

### 1.3 상태 파일

| 장치 | 지금 | Neon에서 | 강제 | 확인 |
|---|---|---|---|---|
| `docs/pm/PM_STATE.json` (19.6KB) | 상태 정본. 통과는 기준+증거 있을 때만 | 파일은 그대로 공용이다. 「통과는 증거 있을 때만」을 **검사 스크립트**(`node scripts/pm/state-check.mjs`)로 만들어 `pre-commit`에 걸면 공급자와 무관하게 강제된다(`status:"통과"`인데 `evidence`가 비면 커밋 거부) | 자동(git 훅) | 지금 검사 스크립트 없음 [확인] |
| `docs/pm/PM_PROGRESS.md` (7KB, 30줄 규칙) | 진행 메모 | 그대로 공용이다. 30줄 넘으면 `pre-commit` 경고 | 자동(경고) | — |
| `docs/pm/LESSON_CARDS.json` (49장, 33.8KB) | 훅이 행동에 맞는 카드만 골라 붙임 | 1.1의 cards 줄과 같다. 통째로 always_on에 넣으면 24KB 상한을 넘으니 안 된다 | 위 참고 | 24KB 상한 [확인: A3] |
| `docs/pm/NORTH_STAR.md` (1.9KB) | 세션마다 전문, 턴마다 한 줄 | `AGENTS.md`에서 `@[]()`로 끼운다 | 자동(규칙) | 끼우기 [미확인] |
| `docs/DECISIONS.md` (309KB) | 레인 보내기 전에 읽는 결정 색인 | 크기 때문에 규칙에 못 넣는다. 맨 앞 「일 시작 전 확인 10줄」만 따로 뽑아 AGENTS.md에 끼우고, 나머지는 회상 검색으로 찾는다 | 앞 10줄은 자동, 나머지는 모델 지키기 | — |
| `docs/pm/owner_inputs/*.jsonl` | 사용자 말 원장 | 1.1의 owner-log 줄과 같다 | — | — |
| `scripts/recall.mjs` | 예전 기록 찾기 | 그대로 공용이다(node 명령). 메모 경로 고치기는 1.1 참고 | 모델이 부르기 | — |

### 1.4 Claude Code 자동 메모리 (`~/.claude-sub/projects/C--Users-JAEWAN-projects-new-game-lab/memory/`)

| 장치 | 지금 | Neon에서 | 강제 | 확인 |
|---|---|---|---|---|
| `MEMORY.md` 색인(10.3KB) 자동 첨부 | 세션마다 시스템 문맥에 붙는다 | `AGENTS.md`(또는 `.agents/rules/pm-memory.md`, `trigger: always_on`)에서 끼운다. 10KB라 24KB 안이다. 끼우기가 저장소 밖 경로를 못 읽으면 **복사본을 저장소 안에 두는 동기화 스크립트**가 필요하다 | 자동(규칙) | 저장소 밖 경로 끼우기 [미확인]. 규칙 합계 2만 토큰 예산 안에 들어가는지(CLAUDE.md 4.9KB + 전역 3.6KB + MEMORY 10KB + BRIEF) [미확인] |
| 메모 65장(308KB) | 필요할 때 Read | 파일 읽기 도구로 그대로 읽힌다(T3 Antigravity는 작업 폴더 밖 읽기도 권한 모드에 따름) | 모델 지키기 | — |
| 메모 쓰기(교정 받으면 그 턴에 기록) | Claude가 규칙에 따라 씀 | Neon도 같은 폴더에 쓰게 규칙으로 정한다. Antigravity 고유 메모리는 공식 목차에 없다. `/learn`은 규칙·스킬로 저장한다고만 나온다 | 모델 지키기 | Knowledge 기능 [미확인: 이 PC `~/.gemini/antigravity/knowledge`에는 잠금 파일뿐] |

### 1.5 지시 파일

| 장치 | 지금 | Neon에서 | 강제 | 확인 |
|---|---|---|---|---|
| 프로젝트 `CLAUDE.md`(4.9KB) | Claude가 자동으로 읽음 | `AGENTS.md`를 새로 만들고 `@[claude](CLAUDE.md)`로 끼운다(**정본은 하나**, 복사 안 함). 「Bash 도구」「Agent 도구」처럼 Claude에만 맞는 말은 공용 말로 바꾼다 | 자동(규칙) | 프로젝트 AGENTS.md를 T3 경로에서 읽음 [확인: agy 1.5.12]. 이 PC [미확인] |
| 전역 `~/.claude-sub/CLAUDE.md`(3.6KB, 한국어만 등) | Claude가 자동으로 읽음 | 전역 `~/.gemini/AGENTS.md`는 T3 개인 프로필로 연결되는데, 11-20 이후 T3 판부터다. 지금 PC 판에서는 안 읽힌다. 확실한 길은 프로젝트 AGENTS.md에 같이 끼우는 것이다 | 자동(규칙) | [확인: T3 #28704 11-20 댓글] |
| 스킬(`ego-browser`, `work-handoff` 등) | Claude 스킬 | `ego-browser`는 이미 `~/.gemini/config/skills`에 있고, T3 Antigravity 프로필이 그 폴더를 링크하고 있다[확인: 이 PC]. 나머지는 `.agents/skills/`에 넣으면 T3가 읽는다 | 모델이 부르기 | [확인: T1, 이 PC] |

### 1.6 Claude에만 있는 도구 (PM이 쓰던 것)

| 도구 | 쓰던 곳 | Neon에서 |
|---|---|---|
| claude.ai Artifact(보고 페이지 `DTEsVS…`) | 그림 있는 보고는 그 페이지에 절을 더함(메모 「보고는 아티팩트 페이지로」) | **Neon에는 없다.** T3 `html_preview`/`html_render`(T3 도구라 공급자 무관 [미확인: Antigravity에 노출되는지]), 또는 보고 페이지 갱신만 Claude 레인에 맡긴다 |
| Agent(내장 서브에이전트)·SendMessage·Monitor·ScheduleWakeup | 조사·대기 | Antigravity 자체 서브에이전트가 있다. 다만 T3에서는 읽기 전용으로 보인다. 레인 일은 원래 T3 `delegate_task`를 쓴다 |
| `delegate_task`·`t3_thread_send` | 레인 지시 | Antigravity 부모에서 이 도구가 안 보이던 버그(#36172)는 11-13에 닫혔다. 접미 모델 ID 거절(#39298)은 11-19에 닫혔다. 이 PC 서버(11-18 판)는 #39298 수정 전이다 |

## 2. 옮길 수 없거나 약해지는 것과 그 위험

| 무엇 | 왜 약해지나 | 위험 | 줄이는 법 |
|---|---|---|---|
| 세션 시작 요약·카드·회상 자동 주입 | `injectSteps`가 ACP에서 안 될 수 있다 | 새 Neon 세션이 진행 메모·교훈 없이 시작해 예전 실수를 되풀이한다(사용자가 가장 싫어하는 「예전 결정 잊기」) | BRIEF 끼우기 방식. 「첫 행동 = `node scripts/pm/brief.mjs`」 규칙 |
| 카드 주입 위치 | `PreInvocation`은 모델 호출마다 돌고, `systemMessage`는 대화에 남아 쌓인다 | 문맥이 불어나 5시간·주간 한도를 빨리 쓴다(배경 문서 6절: Pro 한도) | 턴 첫 호출에만, 600자 상한 유지 |
| 레인 보내기 전 카드 | `PreToolUse`에 문맥 칸이 없다 | 레인 지시에 결정 ID·정본 그림이 빠진다 | deny-한 번 방식, 또는 체크리스트 규칙 |
| 레인 보고 저장 | `SubagentStop`이 없다 | 회상 검색에 레인 보고가 안 쌓여 같은 조사를 되풀이한다 | T3 스레드 기록을 뽑는 주기 스크립트 |
| 한국어만 쓰기 | Stop 훅이 transcript를 읽어야 하는데 형식이 미확인이다 | 영어 보고가 섞인다(오너 장부 464·467) | 실측 뒤 붙임. 그 전까지는 규칙으로 |
| claude.ai 보고 페이지 | Neon에 Artifact 도구가 없다 | 보고 형식이 바뀌어 사용자가 찾기 어렵다 | 보고 페이지 갱신만 Claude 레인에 맡기기 |
| 자동 메모리 | Antigravity에 같은 기능이 없다(문서 목차 기준) | 교정이 다음 세션에 안 넘어간다 | 메모 폴더를 공용 정본으로 쓰고 색인을 규칙에 끼움 |
| hooks.json 자체 | T3 #31352: hooks.json이 있으면 하네스 오류 뒤 세션이 깨짐. 11-23에 일부만 고침 | PM 세션이 갑자기 멈추고 다음 지시가 모두 실패 | T3 v0.1.12 이상으로 올린 뒤 붙임. 처음엔 시험 스레드에서만 |
| 자체 MCP 서버 | T3 #40284(열림): 프로필 MCP가 첫 턴을 놓치거나 아예 안 붙음 | PM 도구를 믿고 쓰다가 조용히 빠짐 | MCP 대신 node 명령 스크립트를 1순위로 둠 |
| 이름으로 프로세스 끄기 금지 | **지금도** new-game-lab에서 자동 강제가 아니다(scope `arcane`) | 사용자 판 서버를 이름으로 꺼 버리는 사고 | Neon 어댑터 guard에 넣는다. Claude 쪽도 같이 고칠지는 사용자 결정 |
| 커밋 꼬리말 | 지금 규칙은 `Claude Opus 5.5` 고정이다 | Neon이 쓴 커밋에 Claude 이름이 붙는다 | **규칙 결정이 필요하다(사용자 몫):** 공급자별 꼬리말을 허용할지 |
| D 드라이브·playwright 금지 | git 훅으로는 못 막는다. OS 차원(D에 쓰기 거부 ACL)은 사용자 본인 작업도 막는다 | agy 훅이 깨지면 무방비 | agy PreToolUse deny를 1순위로 둠. OS 차원은 비추천 |
| Antigravity 앱 전역 설정 | 이 PC `~/.gemini/config/config.json`에 `permissionPreset: TURBO`, `autoExecutionPolicy: EAGER`, 터미널 샌드박스 꺼짐이 있다. **다른 프로젝트 비밀키 하나가 허용 명령 목록 안에 평문으로 남아 있다**(값은 이 문서에 적지 않음) | 키 유출. 앱 쪽에서 무엇이든 자동 실행 | 사용자에게 알리고 그 키를 교체할지 정함. T3 ACP는 T3 권한 모드를 따르므로 이 설정과는 따로다 [확인: T3 #42403 답변] |

## 3. 단계별 이전안 (공급자 무관 층 먼저 → Neon 전용)

**원칙:** 정본 파일은 하나다(CLAUDE.md·메모·카드·상태). 공급자별로는 얇은 어댑터만 둔다(배경 문서 9.2절과 같은 방향).

### 0단계 — 바탕 정리 (Neon 세션 없이)
- T3를 `v0.1.12`(11-25 정식) 이상으로 올린다. 이유: #39298(모델 ID 거절)·#23654(하네스 실패 복구)·#39822(T3 도구 자동 승인)·#28704(전역 규칙 링크) 수정이 이 PC 판(11-18)에 없다.
- Antigravity 런타임이 1.5.12 이상인지 확인한다(지금 1.5.14 [확인]).
- Antigravity 앱 설정에 남은 비밀키를 사용자에게 알린다.
- **시험:** T3 설정 화면의 공급자 상태에서 버전을 읽는다. 끝.

### 1단계 — 공급자 무관 층 (Claude PM은 그대로, 영향 없음)
1. **PM 명령 묶음** `scripts/pm/`
   - `brief.mjs`: 진행 메모 + 상태 요약 + 노스스타 → `docs/pm/BRIEF.md`와 표준 출력
   - `cards.mjs "글" [--lane]`: 지금 `cards-lib.mjs`를 그대로 씀
   - `recall`: 메모 경로를 명시하도록 고침
   - `owner-log.mjs`: 입력 글 → jsonl, 중복 제거 포함
   - `save-report.mjs`: 글이나 파일을 받아 `.cache/reports/`에 저장
   - `state-check.mjs`: 통과=증거 검사, 진행 3개 이하, PROGRESS 30줄
   - 지금 훅 부품은 이 명령을 부르는 얇은 껍데기로 바꾼다.
2. **git 훅** (`core.hooksPath` = 저장소 안 `.githooks/`, 사용자 판 worktree에도 같은 브랜치 내용이 있어야 함)
   - `commit-msg`: 꼬리말
   - `pre-push`: main 막기(`NEWGAME_MAIN_OK=1` 우회 유지)
   - `pre-commit`: `state-check`, 큰 미디어 막기
3. **AGENTS.md** 새로 만듦
   - 노스스타 한 줄 + `@[](CLAUDE.md)` + `@[](docs/pm/BRIEF.md)` + DECISIONS 앞 10줄 + 메모 색인 사본
   - Claude는 AGENTS.md를 안 읽으니 Claude 쪽에는 영향이 없다[미확인: Claude Code가 AGENTS.md를 읽는지 이 PC 판에서 확인 필요]
4. **시험** (명령 하나로 묶음, `npm run pm-check` 같은 것)
   - 같은 입력에 지금 훅과 새 명령의 출력이 글자 단위로 같은지 비교
   - git 훅: 꼬리말 없는 커밋, main 푸시, `evidence` 빈 「통과」를 **임시 저장소에서** 시도해 막히는지 확인
   - Claude PM 한 턴에서 SessionStart·카드 출력이 이전과 같은지 확인

### 2단계 — Neon 전용 어댑터 (시험 스레드에서만)
1. `.agents/hooks.json` + `pm-hook-agy.mjs`(입출력 번역)를 둔다. 처음엔 **기록만 하는 모드**로 시작한다: 모든 이벤트의 입력을 `.cache/agy-hook-log/`에 저장하고, 막지도 붙이지도 않는다. 이걸로 미확인 항목 다섯 개를 한 번에 실측한다.
   - 도구 이름·인자 키
   - `lastUserInput`에 무엇이 들어오는지
   - `invocationNum`이 턴마다 어떻게 세지는지
   - Stop이 도는지
   - transcript 형식
2. 실측이 끝나면 guard deny를 켠다. 시험은 「D 드라이브 쓰기」「playwright 명령」「꼬리말 없는 커밋」「main 푸시」「이름으로 프로세스 끄기」를 차례로 시켜서 다섯 개 모두 막히는지 본다(실제 해는 없는 가짜 경로·가짜 저장소로).
3. `injectSteps` 시험: SessionStart에 표지 낱말 하나를 넣고, 새 세션에서 도구 없이 그 낱말을 말하게 한다(T3 #28704가 쓴 방법). 되면 카드·회상을 PreInvocation 첫 호출에 붙인다. 안 되면 BRIEF 끼우기로 간다.
4. 한국어 Stop: 영어로 답하라고 일부러 시켜 「계속」이 걸리는지, 한 번만 걸리는지 본다.
5. 레인 보내기 전 카드: deny-한 번 방식을 시험 스레드에서 실제 `delegate_task`로 본다.

### 3단계 — 나란히 운영
- Neon은 **M2 기획 문서 하나처럼 범위가 좁은 PM 일**부터 맡는다. Claude PM은 실행 지휘를 계속한다(배경 문서 8.4절 대안 E와 같음).
- 판정 기준:
  - 같은 일에서 교훈 카드 위반 수
  - 「예전 결정 잊기」 횟수
  - 사용자 개입 수
  - hooks.json 때문에 세션이 깨진 횟수
- 두 주 안팎 뒤 사용자가 정한다.

## 4. 시점 제안 (결정은 사용자 몫)

- **지금(새 M1 관문 앞)은 0단계만 권한다.** T3 업데이트는 설정 변경이라 사용자 허락 뒤에 한다. 지금 PM은 묶음 R·S·T를 Claude 레인으로 돌리는 중이고, 사용자 플레이 판정을 기다리고 있다. 이 사이에 PM 훅을 바꾸면 규칙 누락 사고가 났을 때 원인을 가리기 어렵다.
- **1단계는 새 M1 관문 판정(「승급 뒤에도 계속하고 싶다」)이 나온 뒤, M2 묶음 A 시작 전 한 묶음으로 권한다.** 공급자 무관 층은 Claude PM에도 이득이다. 이름으로 끄기 가드 공백, 통과 증거 검사, git 꼬리말 이중화가 그렇다. 그래서 Neon을 안 쓰기로 해도 버릴 일이 아니다.
- **2단계(Neon 시험 스레드)는 1단계 확인이 끝나고, T3 v0.1.12 이상에서 #40284·#31352 상태를 다시 본 뒤에 권한다.** 이르면 M2 초반 기획 묶음(회색 상자 구현 전)이다.
- **3단계 전환 판단은 M2 1막 기능이 회색 상자로 돈 뒤가 자연스럽다.** 그 전에는 비교할 일감이 적다.

## 5. 남은 미확인 목록 (2단계 기록 모드로 한 번에 잴 것)

1. agy 1.5.14 ACP에서 `SessionStart`/`PreInvocation`의 `injectSteps`가 모델에 닿는지
2. `PreInvocation`이 한 턴에 몇 번 도는지, `invocationNum`이 턴마다 다시 세는지, `lastUserInput`에 알림·레인 결과도 들어오는지
3. 파일 쓰기·고치기 도구 이름과 경로 키, MCP 호출 도구 이름과 인자
4. `Stop` 훅이 ACP에서 도는지, `transcriptPath` 형식
5. AGENTS.md의 `@[label](path)` 끼우기가 ACP에서 되는지, 저장소 밖 경로가 되는지, 매 턴 다시 읽는지, 압축 뒤에도 남는지
6. 규칙 합계 2만 토큰 예산 안에 CLAUDE.md+전역+MEMORY+BRIEF가 들어가는지
7. 권한 설정 deny와 훅 allow 중 무엇이 이기는지(T3 #42403도 미답)
8. 워크스페이스 `.agents/mcp_config.json`이 T3 경로에서 모델에 닿는지(#40284는 프로필·전역만 시험함)
9. Claude Code가 AGENTS.md를 읽는지(1단계에서 Claude 쪽에 영향이 없는지)
10. Antigravity `/learn`과 Knowledge 기능의 실제 동작

## 6. 근거

- **A1** Antigravity 훅 문서(이 PC 내장 사본): `C:/Users/JAEWAN/.gemini/antigravity-cli/builtin/skills/agy-customizations/docs/hooks.md`
  - 공개판: https://antigravity.google/docs/hooks
  - 이벤트 6개, 입출력 camelCase, PreToolUse `decision: allow|deny|ask|force_ask`, `overwrite`, `injectSteps`(systemMessage는 대화에 남음), Stop `decision: continue`, 제한: command만, 동기 실행
- **A2** 커스터마이즈 개요(내장): `.../agy-customizations/SKILL.md`
  - `.agents/` 탐색, 우선순위, 전역 `~/.gemini/config/`
- **A3** 규칙: https://antigravity.google/docs/rules (`rules-workflows`에서 넘어감), 내장 `.../docs/rules.md`
  - `AGENTS.md`/`GEMINI.md`는 항상 적용
  - `.agents/rules/*.md` trigger: `always_on`·`model_decision`·`glob`·`manual`
  - 파일당 24,000바이트, 합계 20,000토큰, `@[label](path)` 끼우기
  - workflows는 폐지 예정, skills로 이전
- **A4** 설정 이전 스킬(내장): `.../migrate-agent-settings/SKILL.md`
  - 「Claude Code `hooks`·`permissions`는 도구 이름과 문법이 달라 변환하지 않는다」
- **A5** 권한: https://antigravity.google/docs/permissions
  - `action(target)` 문법, Deny > Ask > Allow. 파일 위치는 요약만 확인했다
- **A6** MCP: https://antigravity.google/docs/mcp
  - 전역·워크스페이스 `.agents/mcp_config.json`·플러그인
- **T1** T3 Antigravity 문서: https://github.com/pingdotgg/t3code/blob/main/docs/user/providers-antigravity.md
  - 런타임 1.5 이상 필요, 1.5.12 권장, 스킬 경로, 서브에이전트 읽기 전용
- **T2** T3 #28704 (닫힘 11-20) 규칙 무시: https://github.com/pingdotgg/t3code/issues/28704
  - 프로젝트 AGENTS.md는 1.5.12에서 읽힘. 전역은 프로필 링크로 고침
  - 예전 런타임의 "injectSteps is not supported" 로그
- **T3** T3 #31352 (11-23 일부 고침) hooks.json 있을 때 세션 깨짐: https://github.com/pingdotgg/t3code/issues/31352
- **T4** T3 #39273 / #38905 (1.5 미만 런타임은 훅을 셸 없이 돌림): https://github.com/pingdotgg/t3code/issues/39273
- **T5** T3 #40284 (열림) 프로필 MCP가 모델에 안 닿음, hooks.json은 ACP에서 읽히고 SessionStart·PreInvocation이 돎: https://github.com/pingdotgg/t3code/issues/40284
- **T6** T3 #42403 (열림) ACP 권한 파일 위치: https://github.com/pingdotgg/t3code/issues/42403
  - T3는 `agy acp --gemini-dir <프로필>`로 띄움
  - 읽는 파일: `<프로필>/antigravity-acp/hooks.json`, `<프로젝트>/.agents`
  - 스킬·AGENTS.md·GEMINI.md만 사용자 `~/.gemini`에서 링크됨
- **T7** T3 #36172 (닫힘 11-13) Antigravity 부모의 위임 도구 누락, `call_mcp_tool` 경유: https://github.com/pingdotgg/t3code/issues/36172
  - T3 #39298 (닫힘 11-19) 모델 ID 거절
  - 릴리스: v0.1.12 (11-25)
- **T8** T3 권한 모드: https://github.com/pingdotgg/t3code/blob/main/docs/user/permission-modes.md
  - Antigravity 도구 승인은 T3 모드를 따름. PR 도구의 `pre-push` 훅은 먼저 물음
- **G1** Gemini CLI 훅(참고, agy와 다른 제품): https://github.com/google-gemini/gemini-cli/tree/main/docs/hooks
  - `.gemini/settings.json`의 `BeforeTool`·`BeforeAgent` 등. T3는 Antigravity를 `agy`로 띄우므로 이 훅은 적용되지 않는다[확인: T6 실행 명령]
- **이 PC**
  - T3 서버 `0.1.11-nightly.20261118.4890`(`~/.t3/userdata/server-runtime.json`)
  - 관리 런타임 agy `1.5.14`(`~/.t3/tools/antigravity-acp/win32-x64/active.json`)
  - T3 Antigravity 프로필 `~/.t3/userdata/providers/antigravity/ac0a3d…/`(hooks.json 없음, `config/skills` → `~/.gemini/config/skills` 링크)
  - 저장소에 `AGENTS.md`·`.agents/`·git 훅 없음
  - 전역 Claude 훅은 `scope_guard.py "arcane"`로 감싸 있음
