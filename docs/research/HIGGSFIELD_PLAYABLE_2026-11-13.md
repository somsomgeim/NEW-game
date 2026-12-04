# Higgsfield 플레이어블·게임 기능 외부 조사 (2026-11-13)

조사 레인 산출물. 크레딧을 쓰는 호출·만들기·게시는 하지 않았다. 근거는 Higgsfield MCP 번들 문서(`website-builder-flow` 워크플로, 버전 `2026-07-25-cover-compose-v3-no-model-text`), 읽기 전용 MCP 호출 결과, Higgsfield 공개 웹페이지다. 공개 웹페이지 내용은 회사 자체 설명이고 독립 검증은 없다.

## 요약 5줄
1. Higgsfield 게임 기능은 세 갈래다. **Playable Games**(프롬프트로 모바일·브라우저 게임 생성, 모든 요금제), **Playable Ads**(게임 메커니즘을 광고용 HTML로, Enterprise 전용), **Supercomputer 게임**(`create_website type:"game"`, React 19 + TanStack Start + Cloudflare Worker + 실시간 방).
2. 게임 유형의 코드 구조는 「여섯 개의 순수 함수(`logic.js`) + 방 단위 웹소켓」이다. 고정 틱 실시간 물리를 위한 함수가 없어서, 우리 핵심(날아간 적이 벽·적에 부딪히는 실시간 시뮬레이션)은 결국 직접 짠 `client.js` 안에 들어간다. 그러면 플랫폼이 더해 주는 게 거의 없다.
3. **시제품 엔진으로는 쓰지 않는 게 맞다.** 배포가 곧 공개 라이브이고(미리보기 단계 없음), 작업은 Higgsfield 쪽 저장소·샌드박스에서 하며, AI가 짠 코드는 정수 좌표·접촉 프레임 판정·미끄러짐 금지 같은 우리 규칙을 보장하지 않는다.
4. **자산 생성 중에서는 효과음만 쓸 만하다.** 픽셀 스프라이트 파이프라인은 「HD 영상 → 프레임 추출 → 최근접 축소」 방식이라 진짜 픽셀 아트가 아니다. 문서 스스로도 작은 크기에서 픽셀이 떨린다고 인정한다. 한 방향만 만들고 좌우 반전하는 전제여서 탑다운 8방향과도 안 맞는다. 스프라이트는 pixellab이 낫다.
5. 커뮤니티 공개 게임은 MCP 도구로 둘러볼 수 없었다. 웹 갤러리도 브라우저 렌더링이라 WebFetch로는 안 보였다. 그래서 액션·난전·탑다운 장르의 실제 플레이 분석은 **하지 못했다**.

---

## 1. 기능별 정리

### 1.1 Playable Games (모든 요금제)
- 공개 블로그 기준 흐름: 생성 위치 선택(Higgsfield 화면 또는 Claude + Higgsfield MCP) → 목표·조작·장애물·끝 조건 설명 → 2D/3D 선택 → 장르 선택·참고 자료 추가 → 생성 후 테스트.
- 장르 태그: Shooter, Platformer, Novella, Hypercasual, Racing, Horror. 스타일 태그: Pixel Art, Minimalistic, ASCII, Voxel, Anime, 3D. 배경 태그: Medieval, Cyberpunk, Retro, Modern, Space, Fantasy. 세 태그를 자유롭게 조합한다.
- 단계형 빌드: 시각 자산 승인 → 오디오 승인 → 코드·로직 조립 순이다. 단계마다 크레딧이 빠진다.
- 멀티플레이는 켜고 끄는 방식이고 기본은 꺼짐이다. 나중에 추가하지 말고 생성 전에 켜라고 한다(로비, 실시간 상태 동기화, 링크 초대 방).
- 엔진 이름, 조작 방식, 모바일 터치 지원 범위는 공개 문서에 **나오지 않는다**. 예시는 「좌우 탭」, 「세 줄 러너」 수준이다.
- 비용(공개 블로그): **「게임 하나 평균 약 70크레딧(3.5달러)부터」**. 단계를 다시 생성할수록 늘어난다. Unlimited 요금제의 무제한은 Supercomputer에는 적용되지 않는다. 게시 수는 Apps·Websites와 합쳐 **월 상한**을 함께 쓴다(수치는 안 나옴). 다른 글에서는 예시 게임 3개에 총 68달러가 들었다고 한다.

### 1.2 Playable Ads (Enterprise 전용)
- 게임 메커니즘을 광고로 체험하게 하는 도구다. 게임 설명이나 **게임플레이 영상(3~30초, 다른 글에는 3~60초)**에서 레벨 배치·조작·타이밍을 재구성한다.
- 장르 8개: Shooter, Runner, Adventure, Action, Strategy, Maze, Puzzle, Simulation. 차원: 2D / 3D / 3D Fast.
- 자산 업로드: 이미지 최대 40개, 영상 1개, 오디오 최대 20개, 기존 게임 HTML/ZIP 최대 3개.
- 모드: Manual(단계마다 승인) / Auto(한 번에 끝까지).
- 출력: **자급식 HTML 한 파일, 5MB 이하**. 도착 URL이 들어가고, MRAID, AppLovin, Unity Ads, Google, Meta, Moloco, Pangle, Mintegral, Liftoff 형식으로 내보낸다.
- 가격은 공개되지 않았다(영업팀 문의). 우리와는 관계없다. 광고를 만드는 단계가 아니고, Enterprise 요금제도 아니다.

### 1.3 Supercomputer 커뮤니티와 게시 도구
- Supercomputer는 Higgsfield의 에이전트형 빌더 공간이다(Apps / Websites / Games). 게시한 게임은 Games 마켓플레이스에 올라가고, 다른 사용자가 플레이하거나 **리믹스**할 수 있다.
- `publish_playable_game`(스키마만 읽음, 호출 안 함): 게임을 Supercomputer 커뮤니티에 올린다. 입력은 두 가지다.
  - `playable_id`: Playable Ads에서 만든 게임(광고 자체는 게시되지 않음).
  - `file_id`: **이 대화에서 만든 자급식 `.html` 한 파일(32MiB 이하)**을 `media_upload`·`media_confirm`으로 올린 것. `name`, `cover_url`이 필수이고 `game_type`(장르)이 커뮤니티 카테고리를 정한다.
  - 배포는 몇 분 걸리고 `pending`을 돌려준다. 그 뒤 `publish_website`로 목록에 올린다.
  - **의미:** 외부에서 직접 만든 HTML 게임도 커뮤니티에 올릴 수 있다. 나중에 웹 시제품을 남에게 보여 줄 공개 통로로는 쓸 수 있다(지금 단계에는 필요 없음).
- `get_playable_game_publication`: 게시 상태(pending/live/failed), 라이브 URL, 오류를 읽는다. `playable_id`나 `app_id`가 있어야 해서 이번에는 **호출할 대상이 없었다**.
- 앱 콘테스트(번들 `contest.md`): 총 상금 10만 달러였던 2026-07 회차 기록이다. 생성 기능을 쓰는 `type:"app"`이 대상이므로 우리와는 관계없다.

### 1.4 게임 유형(`create_website type:"game"`)의 기술 스택과 제약
번들 `SKILL.md`, `game-flow.md`, `runtime-and-infra.md` 기준이다.
- 웹사이트 하나 = **Cloudflare Worker 하나**. React 19 + TanStack Start, SSR이다. 빌드·실행은 `bun`이고 프로젝트는 `app/` 폴더에 있다. D1·R2·KV·Durable Objects를 쓸 수 있다.
- 게임 템플릿 구성:
  - `app/src/logic.js`: **게임 본체 = 순수 함수 6개**(`meta`, `setup`, `validateAction`, `applyAction`, `isGameOver`, `viewFor`). `bun run check:logic`가 import 금지, `Date.now()`·`Math.random()` 금지, JSON 직렬화 가능한 상태를 강제한다.
  - `app/public/index.html` + `client.js`: 화면과 입력. 직접 고친다.
  - `app/src/room.ts`: 소켓·상태·전파(Durable Object 방). `app/src/worker.ts`: `/ws/<room>` 라우팅.
  - 혼자 하는 게임도 된다(`minPlayers: 1, maxPlayers: 1`).
- 테스트: vitest로 실제 workerd 런타임의 웹소켓을 돌린다(`bun run test`).
- 배포: `deploy_website`가 **바로 라이브 공개 사이트를 내보낸다**(미리보기 단계 없음). 주소는 `<subdomain>.higgsfield.app`이다. 표지 이미지와 `app-meta.json` 메타데이터는 필수 빌드 단계이고, 문서상 표지는 이미지 생성(크레딧)으로 만든다.
- 저장소 접근: 직접 모드(clone/push) 또는 중개 모드(E2B 샌드박스 + `sandbox_exec`, 15분 임대). 저장소는 320MiB 이하, 파일은 25MiB 이하.

**우리 요구로 본 통제 가능성**

| 항목 | 판단 | 이유 |
|---|---|---|
| 실시간 액션(고정 틱 물리, 넉백, 충돌 연쇄) | 사실상 직접 구현 | 6함수 모델은 「행동이 들어오면 상태가 바뀐다」 구조다. 틱 함수가 없다. 서버 권위로 돌리면 행동마다 네트워크 지연이 낀다. 결국 `client.js`에 시뮬레이션을 직접 짜게 된다. |
| 모바일 터치 | 직접 구현하면 가능 | 입력은 우리가 쓰는 `client.js`에 있다. AI 생성(Playable Games)은 조작 방식 문서가 없다. |
| 픽셀 정수 좌표·최근접 보간 | 직접 구현하면 가능, AI 생성은 보장 없음 | 캔버스 코드를 직접 쓰면 통제된다. 다만 그 경우 Higgsfield를 쓸 이유가 없어진다. |
| 「그려지는 위치 = 진짜 위치」, 접촉 프레임 판정 | AI 생성은 보장 없음 | 우리가 고정 규칙으로 둔 부분이다. 프롬프트 생성 코드로는 검증 비용이 더 크다. |
| 화면 확인 흐름 | 맞지 않음 | 확인하려면 공개 배포를 해야 한다. ego lite로 라이브 URL을 열 수는 있지만, 로컬 PID 통제, 브랜치 작업, 원래 속도 녹화 흐름보다 무겁다. |

### 1.5 게임 아트·오디오 파이프라인(번들 `game-*` 참조)
- **`game-design-system.md`**: 기획 → 빌드 → 전달 3단계. 고정 틱 + 시드 난수 결정론, 입력을 명령 객체로, 연출 수치(흔들림·히트 정지·이징)를 설정 데이터로, 플레이어 판정 상자를 그림보다 작게. 우리 CONCEPT.md 원칙과 대부분 겹친다. 점검표로만 참고할 만하다.
- **`game-stylization.md`**: 게임마다 STYLE FORMULA(60~90단어)를 하나 정하고, 모든 생성 프롬프트에 바이트 단위로 똑같이 넣는다. 탑다운 게임이면 모든 자산에 `top-down`을 쓴다. 투명 배경은 키 색(마젠타·초록·파랑)으로 생성한 뒤 빼낸다. 기본 모델은 `nano_banana_2`(1k), 게임당 10개 이하. 픽셀 아트는 NEAREST로 축소한다. **스타일 고정 방법론은 pixellab을 쓸 때도 참고할 만하다.**
- **`game-2d-animation.md`(스프라이트 시트)**: 키 포즈 이미지(`flux_2`) → 4초 720p 영상(`seedance_2_5`) → ffmpeg로 전 프레임 추출 → 균등 간격 선택 → **프레임마다 배경 제거** → 합집합 bbox로 시트 조립(파일 이름에 메타데이터).
  - 픽셀 아트 조건(문서 원문 요지): 720p로 만든 뒤 마지막에 최근접 축소(32/48/64px). 프레임 8~16개, fps 8~12. 「영상 프레임 사이의 서브픽셀 흔들림이 **눈에 보이는 픽셀 기어감**이 된다」. 손가락·표정 같은 세부 동작은 64px 아래에서 사라진다.
  - 방향: 「한 방향으로 만들고 엔진이 좌우 반전한다」가 전제다. 탑다운 4/8방향은 방향마다 영상을 따로 만들어야 하고, 문서에는 그 방법이 없다.
  - 비용 구조: 동작 하나 = 이미지 1 + 영상 1 + 배경 제거 N회(8~16). 단가는 문서에 없다(`get_cost` 금지로 확인 안 함).
- **`game-textures.md`**: `gpt_image_2_6`으로 이음매 없는 타일을 만들고 `scripts/pipeline.py`로 팔레트 복원, 이음매 수학 보정, PBR 맵(normal/roughness/height)을 만든다. 3D·HD용이라 픽셀 탑다운에는 과하다.
- **`game-3d-animation.md`**: 이미지 → 3D → 리깅 → 애니메이션(`generate_3d`). 문서 기준 **캐릭터당 38크레딧 + 추가 동작당 8크레딧**. 우리는 2D 픽셀이라 해당 없다.
- **`game-audio.md`**: 모두 `generate_audio` 하나로 만든다.
  - 음악 `sonilo_music`: `duration` 필수, 격렬하면 30초·잔잔하면 40초로 만들어 반복 재생. 게임당 2곡 이하.
  - 효과음 `mirelo_text_to_audio`: 소리 하나씩, `duration`은 동작 길이에 맞춤. 게임당 5개 이하를 권장(우선순위: 주 무기·상호작용 → 환경 → 동작 신호 → 주변음 → 작은 디테일).
  - 음성 `inworld_text_to_speech`.
  - 섞기 기준: 음성 −6, 효과음 −10~−12, 음악 −18~−20 dBFS, 최종 피크 −3 dBFS 이하.
  - `models_explore`로 확인한 결과 두 모델 모두 FAL 제공이고 「Game pipeline only」라고 적혀 있다. 단가는 나오지 않는다.

### 1.6 MCP 도구별 확인 결과(읽기 전용만)

| 도구 | 결과 |
|---|---|
| `get_workflow_instructions`(인자 없음) | 워크플로 목록. **Playable Ads·Playable Games 전용 워크플로는 없다.** 게임은 `website-builder-flow` 안에만 있다. |
| `list_websites` | 빈 목록(사용자가 만든 사이트·게임 없음) |
| `list_website_categories` | 사이트 분류 8개만 돌려준다(viral-trends ~ other). **`game-flow.md`가 말하는 게임 장르(`arcade`, `action`, `fighting` 등)는 목록에 없다.** 문서와 실제 응답이 어긋나고, 실제로 생성이 되는지는 확인하지 않았다. |
| `apps_search` | 「game」 검색 결과 0개. 전체 목록에도 앱이 1개(Match Cut + Tracelab, 영상 편집)뿐이다. 커뮤니티 게임 목록 도구가 아니다. |
| `get_presets` | 영상 효과 프리셋 갤러리. 게임과 관계없다. |
| `show_generations` | 사용자 본인의 생성 기록. 2026-10-27에 만든 **`mirelo_text_to_audio` 효과음 10개**가 있다(묵직한 타격 후 날아가 착지하는 소리, 착지 쿵, 치명타 타격 등). 이전 프로젝트 것으로 보인다. |
| `models_explore get` | `mirelo_text_to_audio`, `sonilo_music`의 인자만 확인했다(`duration` 필수). |

---

## 2. 둘러본 게임

**MCP 도구로도, 웹으로도 커뮤니티 게임 목록은 보지 못했다.**
- MCP에는 공개 게임을 나열하는 도구가 없다. `apps_search`는 Marketplace 앱용이고, `list_websites`는 본인 것만 보여 준다.
- `https://higgsfield.ai/supercomputer/gaming`은 「Explore / My games」 버튼과 필터만 보이고, 갤러리는 브라우저 렌더링이라 WebFetch로 읽히지 않았다.
- 개별 게임 주소(`*.higgsfield.app`)는 웹 검색에 나오지 않았다.

공개 블로그에 설명된 예시 3개를 메커니즘만 적는다(직접 플레이하지 않았다).

| 예시 | 메커니즘 | 우리 관점 |
|---|---|---|
| 해적선 1인칭 해전 | 배 조종 → 대포 사격 → 적선에 올라 칼싸움. 링크로 친구 참가, 상태 동기화 | 멀티플레이 방 시연용이다. 타격감 정보는 없다. |
| 블록 세계 팀 슈터 | 블록 설치·파괴 + 팀전. 저격총(느리지만 강함), 바주카(총알로 못 깨는 블록 파괴). 한 방에 최대 22명 | 「무기마다 다른 대상에 다르게 반응한다」는 강한 동사 설계의 예다. 하룻밤 플레이 약 4,000회, 리믹스 121회라고 한다. |
| 웹캠 과일 베기 | 손끝이 칼이 되는 손 추적 조작, 양손 지원 | 입력 방식 시연용이다. 우리와는 관계없다. |

액션·난전·탑다운 장르 사례는 찾지 못했다. Playable Ads 소개 페이지의 갤러리 이름 7개는 메커니즘 설명이 없어서 기록하지 않는다.

---

## 3. 우리 프로젝트에 쓸모 판단

### 3.1 시제품 엔진으로: **쓰지 않음**
- 핵심 재미는 「실시간 넉백 시뮬레이션의 손맛」이다. 게임 유형의 6함수·방 모델은 실시간 물리를 담는 틀이 아니어서, 결국 `client.js`에 직접 짜게 된다. 그러면 CONCEPT.md의 웹(TypeScript + Vite + 캔버스) 제안과 똑같은 일을 더 무거운 환경에서 하는 셈이다.
- 프롬프트 생성(Playable Games)은 빠른 대신 손맛 규칙(히트스톱, 접촉 프레임 판정, 정수 좌표, 미끄러짐 금지)을 보장하지 않는다. 고치려면 생성된 코드를 읽고 고쳐야 해서 처음부터 짜는 것보다 낫지 않다.
- 배포가 곧 공개다. 화면을 확인하려면 공개 배포가 필요하고, 표지 이미지 생성도 필수 단계라 크레딧이 든다. 하루 시제품 → 원래 속도 영상 → 사용자 판정 흐름에 맞지 않는다.
- **예외적으로 쓸 수 있는 곳:** 아이디어 비교용 「70크레딧짜리 버리는 시안」 정도. 같은 프롬프트로 탑다운 넉백 난전이 어떻게 나오는지 한 번 보는 용도다. 사용자가 원할 때만 하고, 이 레인에서는 하지 않았다.

### 3.2 자산 생성으로
| 자산 | 판단 | 이유 |
|---|---|---|
| 효과음 (`mirelo_text_to_audio`) | **쓸 만함** | 한 소리씩, 길이를 정해 만든다. 사용자가 이미 써 본 도구이고 기록에 타격·착지 소리가 있다. 손맛 확인에 효과음이 필요하면 후보다. 단가는 확인 안 함. |
| 음악 (`sonilo_music`) | 나중에 | CONCEPT.md에서 이번 범위 밖이다. 반복 재생용 30~40초 트랙 방식은 쓸 만하다. |
| 픽셀 스프라이트·걷기 동작 | **쓰지 않음** | HD 영상을 축소하는 방식이라 픽셀 떨림을 문서 스스로 인정한다. 한 방향 + 반전 전제라 탑다운 8방향과 안 맞는다. 영상 속 「제자리 걷기」 속도와 실제 이동 속도를 맞추는 장치가 없어 미끄러짐 금지 규칙과 충돌할 위험이 있다. 동작마다 영상 1개 + 배경 제거 8~16회라 비용·단계가 많다. |
| 타일·바닥 | 쓰지 않음 | HD·PBR용이다. 픽셀 탑다운에는 과하다. |
| 3D | 해당 없음 | 2D 픽셀 게임이다. |
| 타격 이펙트 | 쓰지 않음 | 영상 기반이라 그러데이션·발광이 섞이기 쉽다. 사용자 취향(원형·발광 금지, 1배 픽셀)과 맞지 않는다. |
| 기획 점검표 | 참고만 | `game-design-system.md`, `game-stylization.md`의 STYLE FORMULA 방식은 어떤 도구를 쓰든 자산 통일에 도움이 된다. |

### 3.3 pixellab과 비교(아는 범위)
- **pixellab 장점:** 처음부터 픽셀 아트로 생성한다. 탑다운 4/8방향 캐릭터(`create_character`)와 방향별 동작(`animate_character`), 탑다운 타일셋, 효과음·음악도 있다. `pixelart_workbench`·`vfx_workbench`로 직접 찍고 고칠 수 있다(구독자 무료). `search_help` 기준 가격: 8방향 캐릭터 표준 모드 1생성, 동작은 작은 크기에서 방향당 약 1생성, 효과음 1.6초 이하 1생성(30초면 19), 음악 10생성(2개 시안).
- **pixellab 확인 안 된 점:** 출력이 정수 격자를 정확히 지키는지는 도움말에 없었다. 달러 단가도 없었다.
- **Higgsfield 장점:** 효과음·음악·음성을 한 도구로 만든다. 영상 모델로 한 캐릭터의 일관성을 지키는 동작을 만든다(HD 스프라이트라면 유리하다). 게임 호스팅·멀티플레이 방·커뮤니티 게시까지 한곳에서 된다.
- **결론:** 그림(캐릭터·동작·타일·이펙트)은 pixellab과 손작업, 효과음은 Higgsfield와 pixellab 중 들어 보고 고른다. 엔진은 CONCEPT.md 제안대로 직접 짠다.

### 3.4 문서에 나온 비용 모음
| 항목 | 비용 | 출처 |
|---|---|---|
| Playable Games 게임 1개 | 평균 약 70크레딧(3.5달러)부터, 단계별 차감 | Higgsfield 블로그 |
| 블로그 예시 게임 3개 합계 | 68달러 | Higgsfield 블로그 |
| 3D 캐릭터(이미지 → 3D → 리깅 + 동작 1개) | 38크레딧, 추가 동작 8크레딧 | 번들 `game-3d-animation.md` |
| Playable Ads | 비공개(Enterprise 계약) | playable-intro 페이지 |
| 효과음·음악·스프라이트 파이프라인 단가 | 문서에 없음 | `get_cost` 금지로 확인 안 함 |
| Supercomputer 게시 | 월 게시 상한(수치 없음), Unlimited 무제한 적용 안 됨 | Higgsfield 블로그 |

---

## 4. 확인하지 못한 것
- **커뮤니티·마켓플레이스의 실제 게임 플레이.** 목록 도구가 없고, 웹 갤러리는 브라우저가 필요하다. 사용자 규칙상 헤드리스·playwright는 금지라서 열지 않았다. 사람이 ego lite나 자기 브라우저로 `https://higgsfield.ai/supercomputer/gaming`에서 Action 장르를 직접 보는 게 다음 방법이다.
- Playable Games가 어떤 엔진·렌더러로 만드는지, 모바일 터치를 어디까지 지원하는지(공개 문서에 없음).
- 효과음·음악·영상·배경 제거의 크레딧 단가(`get_cost` 금지).
- `create_website type:"game"`에 게임 장르 `category`가 실제로 받아들여지는지. 문서에는 된다고 하지만 `list_website_categories` 응답에는 게임 장르가 없다.
- Playable Ads 영상 길이 제한이 30초인지 60초인지(공개 페이지끼리 다름).
- 이전 프로젝트에서 만든 mirelo 효과음 10개를 이 프로젝트에서 써도 되는지(Higgsfield 생성물 이용 조건을 읽지 않음).
- pixellab 출력이 정수 격자를 정확히 지키는지, 달러 단가.

## 출처
- Higgsfield MCP `get_workflow_instructions` / `get_workflow_bundle_file`: `website-builder-flow`의 `SKILL.md`, `references/game-flow.md`, `game-design-system.md`, `game-stylization.md`, `game-2d-animation.md`, `game-textures.md`, `game-3d-animation.md`, `game-audio.md`, `runtime-and-infra.md`, `contest.md`
- [Higgsfield Playable Ads and Games (블로그)](https://higgsfield.ai/blog/higgsfield-playable-ads-and-games)
- [Higgsfield Playable 소개](https://higgsfield.ai/playable-intro)
- [Higgsfield AI Games (블로그)](https://higgsfield.ai/blog/higgsfield-ai-games)
- [Higgsfield Games 소개](https://higgsfield.ai/games-intro)
- [Higgsfield Games 예시 블로그](https://higgsfield.ai/blog/Higgsfield-Games)
- [Supercomputer 게임 페이지](https://higgsfield.ai/supercomputer/gaming) (갤러리 미표시)
- [aitoolsrecap 기사](https://aitoolsrecap.com/Blog/higgsfield-playable-prompt-to-mobile-game-2026)
- [Summer vs Higgsfield (경쟁사 비교 페이지)](https://www.summerengine.com/ja/summer-vs-higgsfield)
