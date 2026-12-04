# AI Oriented Insiders 자료실 전체 조사 (2026-11-13)

**범위: `club.aioriented.dev` 자료실 전체 32개(게임 개발 25 + AI 도구·앱 7), Videos, Saved.** 처음 요청은 tools 컬렉션(7개)이었으나 사용자가 전체 수집으로 넓혔다. 파일명은 처음 이름(`AIORIENTED_TOOLS`)을 유지한다.

- 수집 방법: ego lite(작업 공간 9)로 로그인한 탭에서 목록 25+7개와 상세 페이지 32개를 읽고, 상세가 가리키는 **공개 GitHub 레포 24개**(자료실 22 + 무료 안내 페이지 2)의 파일 목록과 문서(`.md`·`.txt`)를 받았다. 큰 아카이브·이미지·영상은 받지 않았다(레포 파일 목록만 기록).
- 저장 위치(저장소 밖): `C:\ArcaneScratch\aioriented-1113\` — `detail/`(상세 32쪽 텍스트·HTML·링크·캡처), `repos/<이름>/_TREE.txt`(전체 파일 목록)와 `files/`(받은 문서), `extra/`(Videos·Saved·목표별 목록·VibeGameDev·Spriterrific), `resources.json`(32개 정리 데이터), `scripts/`.
- 로그인·좋아요·저장·댓글·가입·구매·설정 변경·로그아웃은 하지 않았다. 목록을 펼치는 「Show more resources」와 탭 전환만 눌렀다.
- 이 채널 운영자(Chong-U)는 자기 유료 상품(VibeGameDev $349, Spriterrific, BuilderPack)을 함께 홍보한다. 홍보 문구와 실제 공개 내용을 구분해 적었다.
- 기존 조사 `WORKFLOW_VIDEO_2026-11-13.md`와 겹치는 부분은 「이미 조사함」이라고 표시하고 새로 알게 된 것만 더했다.

## 1. 요약 5줄
1. 자료실은 영상마다 따라오는 **무료 공개 레포·가이드 모음**이다(32개 중 레포 24개). 게임 개발 25개 중 **17개**는 공개 레포나 무료 가이드가 있어 문서를 읽을 수 있고, **8개**(Backyard Rascals, Tidebreaker, Haiku Harbour, Closing Time, Pressure Wash Panic, Robo Tennis, ToonShooter, Party Minigame)는 플레이 데모와 영상 링크뿐이다.
2. 우리에게 가장 쓸모 있는 것은 **스프라이트 후처리 파이프라인**(`Game-ready pixel sprites`, MIT): 프롬프트 규율(작은 네이티브 격자 96×96 vs 170×168), 프레임 복구(격자 자르기 금지), **발 기준선 고정 + 256 칸 5×2 시트 + manifest.json 사양**. PixelLab이 하는 부분(진짜 픽셀 변환·8방향)과 겹치므로 **통째 도입이 아니라 QA 규칙과 매니페스트 사양만 가져오는 것**이 맞다.
3. `Isometric sprite skills`의 **8방향 높이 정규화 교훈**(대각이 16~30px 짧고 떠 있음 → 공통 높이·공통 바닥 기준으로 정규화)은 우리 PixelLab 8방향 결과에 그대로 적용해 볼 검사 항목이다.
4. `Streets of Vibes`(fx·combat 문서)와 `Steampunk platformer`(프롬프트 템플릿 11개)가 **타격감 FX 제작 구조**(크로마 아틀라스 → 6프레임 스트립 24fps 원샷 + 히트스톱)와 **캐릭터 짐·`index.json` 등록·디버그 겹침 4색** 템플릿을 준다. Fable 레인 인계 꾸러미에 바로 쓸 수 있다. 이전 조사에서 비공개라 못 본 **목업 프롬프트 원문과 킥오프 짐 문서**도 `Scrappy Yard` 레포에서 확인했다.
5. **라이선스 주의:** 코드·프롬프트·스킬은 MIT가 많지만 `Scrappy Yard`·`Bramblekeep`의 **모델·소리·UI 그림·설계 문서는 CC BY-NC 4.0(비상업)**이라 Steam 상업 출시에 쓸 수 없고, `Streets of Vibes`·`Hero Quest`·`Steampunk platformer`는 **라이선스 파일이 없어** 권리가 불명이다. 아이디어와 구조만 참고하고 에셋은 쓰지 않는다. **Steam·Electron·Tauri 내용은 자료실 전체에 없다**(배포는 Vercel·Wavedash·CrazyGames).

## 2. 사이트 구조
도메인 `club.aioriented.dev`, 이름 「Insiders — by AI Oriented」, 운영자 Chong-U. 로그인은 뉴스레터 가입 이메일로 받는 로그인 링크·6자리 코드 방식(무료 뉴스레터).

| 구역 | 주소 | 한 줄 설명 | 수집 |
|---|---|---|---|
| Resource library / Explore | `/` | 자료 탐색 첫 화면. 「LESS STARTING FROM SCRATCH. MORE MAKING THINGS.」 | 전체 |
| └ Game development (25) | `/?collection=gamedev` | 「YOUR NEXT GAME. A HEAD START, RIGHT HERE.」 게임 프로젝트·스프라이트 워크플로·에이전트 스킬 | **25개 전부** |
| └ AI tools & apps (7) | `/?collection=tools` | 「PROJECTS, ASSETS & WORKFLOWS / AI TOOLS & APPS」 에이전트·도구 자료 | **7개 전부** |
| └ All resources (32) | `/` | 위 둘의 합 | — |
| 형식 필터 | 목록 상단 | Skills, Prompts, Starter kit, Source code, Guide, Playable demo | — |
| 도구 필터(게임) | 목록 상단 | Blender, Claude Code, Codex, Colyseus, Cursor, ElevenLabs, GPT Images, Gemini, Grok Bot, Love2D, Nano Banana, Phaser, Playwright, Retro Diffusion, Spriterrific, Three.js, Tripo, Unity, Unreal Engine 5.9, WebGPU, iOS (21개) | — |
| 도구 필터(AI 도구) | 목록 상단 | Claude, Claude Code, Codex, Cursor, Nano Banana, Oz, Warp (7개) | — |
| 정렬 | 목록 상단 | Newest first / Recommended / A–Z | — |
| Videos | `/videos` | 「THE VIDEO ARCHIVE」 53개 영상의 날짜·제목, 일부는 「1 resource」로 자료실 항목에 연결, 나머지는 「Watch the walkthrough」(자료 없음) | 이름만 |
| Saved resources | `/saved` | 「YOUR PERSONAL SHORTLIST」 이 브라우저에 저장하는 개인 목록. 현재 **0개** | 이름만 |
| 목표별 보기 | `/?goal=Build a game` / `Create assets` / `Ship an app` / `Level up your agent` | 같은 32개를 목적별로 묶은 필터 4개 | 확인 |
| Help & feedback | `mailto:support@aioriented.dev` | 문의 | — |
| 하단 배너 | VibeGameDev 링크 | 「Ready to build the whole game?」 유료 상품 홍보 | — |

상세 페이지 구조(공통): 「Back to the library」, 형식, 「WORKS WITH」 태그, 목표 / 형식 경로, 제목, 설명, 「WHAT'S INSIDE」(GitHub repo / Playable demo / Video / Free guide 중 해당), 행동 버튼(Get the skill 등), 「SEE IT IN ACTION」(영상 제목·유튜브 게시일), 「MAKE IT YOURS」 한두 문장, 「Keep the momentum going」 추천 3개, 「Save for later」 버튼(누르지 않음). **자료실 항목 자체에는 따로 본문이나 파일 뷰어가 없고, 파일 내용은 외부 GitHub 레포에 있다.** 카드에 보이는 파일 목록(예: SKILL.md 이름)은 그 레포의 일부다. 날짜는 자료실 날짜가 따로 없어 **연결된 영상의 유튜브 게시일**을 썼다.

### 외부 연관 사이트 (공개 페이지만 읽음)
- `vibegamedev.com` — 유료 상품 「VibeGameDev」: **$349 일회성 평생 이용**, 에이전트 스킬 26개, 소스 포함 게임 20개, 엔진·프레임워크 6종, 튜토리얼 3·플레이북 4, 비공개 디스코드 150+명, Spriterrific 2,500 크레딧, 30일 환불. 무료 시작 묶음(Vibe Jam starter pack)과 무료 리소스 팩이 따로 있다. 「30일 출시 코호트(aigamedev.school)」 대기자 명단도 운영한다. **구매하지 않았다.**
- `spriterrific.com` — 「AI GAME SPRITE GENERATOR」 프롬프트→스프라이트시트. **500 무료 크레딧**(카드 없이), 월 $10(1,500)·$24(4,000)·$66(12,000) 구독(연 결제 시 $120·$290·$790) 또는 $10부터 충전, 새 캐릭터 시작 앵커 60크레딧(내 이미지)/90(글), 이후 애니메이션 하나 100크레딧, 상업 권리 포함, 실패 단계 자동 환불. **가입·사용하지 않았다.**

## 3. 자료 전체 목록 (32개)

무료/유료 열: 「무료」는 Insiders(무료 뉴스레터) 로그인으로 열리는 항목과 그 공개 레포를 뜻한다. 괄호는 일부 유료 구간이다. 관련도는 우리 프로젝트(2D 픽셀 던전 경영·함정 디펜스, 웹, Steam) 기준이다.

| # | 이름 | 구분 | 형식 | 설명 | 도구 태그 | 영상 게시일 | 링크 | 공개 레포 | 무료/유료 | 관련도 |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Unreal Engine 5.9 agent skill | 게임 | Skills | Field lessons for building an Unreal Engine 5.9 game with a coding agent, written while Claude Fable 5.2 took Rooftop Rally, a rooftop pickleball game, from a greybox to Mac, iPhone and web builds. Play the game too. | Unreal Engine 5.9, Claude Code, Codex | 12 Nov 2026 | [상세](https://club.aioriented.dev/resources/resource-unreal-5-9-skill) | [unreal-5.9-skill](https://github.com/chongdashu/unreal-5.9-skill) | 무료 | 낮음 |
| 2 | Scrappy Yard | 게임 | Playable demo | Play the raccoon-vs-junk-mech scrapyard runner made with Grok Bot, then get its full source code, the key prompts and the build notes. | Grok Bot, WebGPU, Blender, Tripo, ElevenLabs | 6 Nov 2026 | [상세](https://club.aioriented.dev/resources/resource-scrappy-yard) | [scrappy-yard](https://github.com/chongdashu/scrappy-yard) | 무료 | 높음(프로세스 문서) |
| 3 | Bramblekeep | 게임 | Playable demo | Play the multiplayer castle-assault game from the GPT 6.1 Terra video, then get its full source code, every prompt and 15 lessons from the build. | Codex, WebGPU, Colyseus, Blender | 30 Oct 2026 | [상세](https://club.aioriented.dev/resources/resource-bramblekeep) | [bramblekeep](https://github.com/chongdashu/bramblekeep) | 무료 | 중간 |
| 4 | Retro del Sol | 게임 | Playable demo | Play the island parcel-delivery game from the Retro Diffusion 3D video, then get the prompts behind it, the 37 models it ships and 16 lessons from the build. | Retro Diffusion, Blender, WebGPU, Codex, Claude Code, Colyseus | 21 Oct 2026 | [상세](https://club.aioriented.dev/resources/resource-ND8c5OmZjPk) | [retro-del-sol-resources](https://github.com/chongdashu/retro-del-sol-resources) | 무료 | 중간 |
| 5 | Backyard Rascals | 게임 | Playable demo | Play the online multiplayer backyard battle from the Gemini 4 Argon video. | Gemini, Blender, Tripo, Colyseus | 15 Oct 2026 | [상세](https://club.aioriented.dev/resources/resource-sRxBt6uDeLQ) | — | 무료 | 낮음 |
| 6 | Tidebreaker | 게임 | Playable demo | Play the 2.5D platformer with the titan boss chase from the Opus 5.5 video. | WebGPU, Spriterrific, Blender, Claude Code | 13 Oct 2026 | [상세](https://club.aioriented.dev/resources/resource-w3Y7X20CTIg) | — | 무료 | 중간(영상은 이미 조사함) |
| 7 | Haiku Harbour | 게임 | Playable demo | Play the multiplayer harbour town from the Claude Haiku 5.5 and GPT 6.1 Sol video. | WebGPU, Claude Code | 9 Oct 2026 | [상세](https://club.aioriented.dev/resources/resource-6Elt8eqP0ts) | — | 무료 | 낮음 |
| 8 | Closing Time | 게임 | Playable demo | Play the first-person bouncer game from the Sonnet 5.5 full-workflow video. | WebGPU, Blender, Claude Code | 2 Oct 2026 | [상세](https://club.aioriented.dev/resources/resource-bWV0Sc3Oi70) | — | 무료 | 낮음 |
| 9 | Pressure Wash Panic | 게임 | Playable demo | Play the 3D game from the Opus 5.5 build-and-ship walkthrough. | WebGPU, Blender, Claude Code | 25 Sept 2026 | [상세](https://club.aioriented.dev/resources/resource-3QwU8TM7Rag) | — | 무료 | 낮음 |
| 10 | Robo Tennis | 게임 | Playable demo | Try the browser game featured in the Fable 5.1 workflow. | Unity, Blender | 4 Sept 2026 | [상세](https://club.aioriented.dev/resources/resource-DQfL_l5lRpk) | — | 무료 | 낮음 |
| 11 | Streets of Vibes | 게임 | Source code | A complete beat ’em up to explore, remix, and make your own. | Phaser, Claude Code, Codex | 26 Jun 2026 | [상세](https://club.aioriented.dev/resources/vgd-streets-of-vibes) | [streets-of-vibes](https://github.com/chongdashu/streets-of-vibes) | 무료(일부 유료) | 높음(FX·전투 문서) |
| 12 | Vibe Fighter | 게임 | Guide | Explore the fighting-game project and tutorial on VibeGameDev. | Phaser, Cursor | 5 Jun 2026 | [상세](https://club.aioriented.dev/resources/vgd-vibe-fighter) | [vibe-fighter](https://github.com/chongdashu/vibe-fighter) | 무료(일부 유료) | 낮음 |
| 13 | Hero Quest starter | 게임 | Starter kit | Take a 2D platformer from browser to iPhone. | Phaser, iOS | 29 May 2026 | [상세](https://club.aioriented.dev/resources/vgd-hero-quest-iphone-game) | [hero-quest](https://github.com/chongdashu/hero-quest) | 무료 | 중간 |
| 14 | Steampunk platformer | 게임 | Source code | Start with a working world of animated characters and enemies. | Phaser, Codex | 22 May 2026 | [상세](https://club.aioriented.dev/resources/vgd-steampunk-platformer) | [steampunk-platformer](https://github.com/chongdashu/steampunk-platformer) | 무료(일부 유료) | 높음(프롬프트 템플릿) |
| 15 | Pirate beat ’em up | 게임 | Guide | Explore the complete game tutorial on VibeGameDev. | Phaser, Codex | 15 May 2026 | [상세](https://club.aioriented.dev/resources/vgd-pirate-beat-em-up) | [pirate-survival-beatemup](https://github.com/chongdashu/pirate-survival-beatemup) | 무료(일부 유료) | 낮음(Phaser 스킬은 참고) |
| 16 | Game-ready pixel sprites | 게임 | Skills | Turn AI-generated art into clean, aligned spritesheets. | Claude Code, Codex, Phaser | 8 May 2026 | [상세](https://club.aioriented.dev/resources/vgd-ai-pixel-snapped-sprites) | [ai-pixel-snapped-game-sprites](https://github.com/chongdashu/ai-pixel-snapped-game-sprites) | 무료 | 높음 |
| 17 | AI character spritesheets | 게임 | Source code | Explore the character design and animation workflow. | GPT Images, Nano Banana | 1 May 2026 | [상세](https://club.aioriented.dev/resources/vgd-2d-game-characters-ai) | [ai-game-spritesheets](https://github.com/chongdashu/ai-game-spritesheets) | 무료 | 중간 |
| 18 | Vibe Jam starter pack | 게임 | Starter kit | A working starting point for your next game jam. | Phaser, Claude Code, Codex | 10 Apr 2026 | [상세](https://club.aioriented.dev/resources/vgd-vibe-jam-35k) | [vibejam-starter-pack](https://github.com/chongdashu/vibejam-starter-pack) | 무료 | 중간 |
| 19 | Isometric sprite skills & prompts | 게임 | Skills | Create consistent characters in eight directions. | Nano Banana, Codex, Claude Code | 27 Mar 2026 | [상세](https://club.aioriented.dev/resources/vgd-isometric-sprites-fft) | [vibe-isometric-sprites](https://github.com/chongdashu/vibe-isometric-sprites) | 무료 | 높음(8방향 정규화 교훈) |
| 20 | Three.js → iPhone starter | 게임 | Starter kit | Explore a 3D game project built for web and iOS. | Three.js, iOS, Claude Code | 13 Feb 2026 | [상세](https://club.aioriented.dev/resources/cc-ditch-unity-3d-games) | [threejs-capacitor-ios-game](https://github.com/chongdashu/threejs-capacitor-ios-game) | 무료 | 낮음 |
| 21 | Pocket Bomber for iOS | 게임 | Source code | Build on a Love2D game and its iPhone workflow. | Love2D, iOS, Claude Code | 30 Jan 2026 | [상세](https://club.aioriented.dev/resources/cc-skills-love2d-ios) | [love2d-pocket-bomber-game](https://github.com/chongdashu/love2d-pocket-bomber-game) | 무료 | 낮음 |
| 22 | Oakwoods game starter | 게임 | Starter kit | A Phaser project to explore alongside the full walkthrough. | Phaser, Claude Code, Playwright | 23 Jan 2026 | [상세](https://club.aioriented.dev/resources/cc-skills-phaserjs-games) | [phaserjs-oakwoods](https://github.com/chongdashu/phaserjs-oakwoods) | 무료 | 낮음 |
| 23 | ToonShooter | 게임 | Playable demo | Explore two games built with Claude Code skills. | Three.js, Claude Code | 9 Jan 2026 | [상세](https://club.aioriented.dev/resources/cc-skills-threejs-games-1) | — | 무료 | 낮음 |
| 24 | Party Minigame | 게임 | Playable demo | Explore two games built with Claude Code skills. | Three.js, Claude Code | 9 Jan 2026 | [상세](https://club.aioriented.dev/resources/cc-skills-threejs-games-2) | — | 무료 | 낮음 |
| 25 | Gemini game experiments | 게임 | Source code | Study the demo code and prompts behind the tests. | Gemini | 19 Dec 2025 | [상세](https://club.aioriented.dev/resources/gemini-3-flash-fails) | [gemini-3-flash-gamedev](https://github.com/chongdashu/gemini-3-flash-gamedev) | 무료 | 낮음 |
| 26 | Oz cloud-agent skills | AI도구 | Skills | Explore the free agent skills linked in the Oz orchestration tutorial. | Warp, Oz | 18 Feb 2026 | [상세](https://club.aioriented.dev/resources/resource-BM5rDHLuKY4) | [warp-oz-agent-skills](https://github.com/chongdashu/warp-oz-agent-skills) | 무료 | 낮음 |
| 27 | Nano Banana app skills | AI도구 | Skills | Reusable skills, prompts, and app examples for image workflows. | Nano Banana, Claude Code | 19 Dec 2025 | [상세](https://club.aioriented.dev/resources/cc-skills-nanobananapro) | [cc-skills-nanobananapro](https://github.com/chongdashu/cc-skills-nanobananapro) | 무료 | 낮음 |
| 28 | Cursor & Codex test projects | AI도구 | Prompts | Compare the same app-building tasks across two coding agents. | Cursor, Codex | 12 Dec 2025 | [상세](https://club.aioriented.dev/resources/gpt-5.2-cursor-codex) | [gpt-5.2-demos](https://github.com/chongdashu/gpt-5.2-demos) | 무료 | 낮음 |
| 29 | Claude Code skills collection | AI도구 | Skills | Explore the reusable skills shown in the walkthrough. | Claude Code | 5 Dec 2025 | [상세](https://club.aioriented.dev/resources/claude-code-skills-that-work) | [cc-skills](https://github.com/chongdashu/cc-skills) | 무료 | 낮음 |
| 30 | Opus app experiments | AI도구 | Prompts | The prompts and code linked from the Opus 4.5 first-look video. | Claude, Cursor | 24 Nov 2025 | [상세](https://club.aioriented.dev/resources/resource-RSDgBpe4pzA) | [cursor-opus-4.5-demos](https://github.com/chongdashu/cursor-opus-4.5-demos) | 무료 | 낮음 |
| 31 | AI face-follow app | AI도구 | Source code | Build an interactive portrait using depth maps and generated gaze directions. | Cursor, Claude Code | 19 Nov 2025 | [상세](https://club.aioriented.dev/resources/resource-jXc9zL2GPUI) | [ai-face-follow-cursor](https://github.com/chongdashu/ai-face-follow-cursor) | 무료 | 낮음 |
| 32 | Codex CLI extensions | AI도구 | Skills | Explore the CLI extension and statusline linked in the testing walkthrough. | Codex, Claude Code | 19 Sept 2025 | [상세](https://club.aioriented.dev/resources/resource-ecDV-MQl2N4) | [codex-extensions](https://github.com/chongdashu/codex-extensions) | 무료 | 낮음 |

## 4. 상세 정리 (항목별)

각 블록: 형식·분야·태그·날짜·설명은 자료실 상세 페이지에서, 파일 목록은 카드와 GitHub 파일 트리에서, 「핵심」은 받은 문서 본문을 읽고 정리한 것이다. 문서 본문은 `repos/<이름>/files/`에 있다.

### 1. Unreal Engine 5.9 agent skill
- 자료실: https://club.aioriented.dev/resources/resource-unreal-5-9-skill
- 형식: Skills / 분야: 게임 만들기 / 구분: 게임 개발
- 도구 태그: Unreal Engine 5.9, Claude Code, Codex
- 영상: Making Games With Claude Fable 5.2 & Unreal Engine 5.9 Is... UNREAL (Steal My Skill!) (12 Nov 2026)
- 설명: Field lessons for building an Unreal Engine 5.9 game with a coding agent, written while Claude Fable 5.2 took Rooftop Rally, a rooftop pickleball game, from a greybox to Mac, iPhone and web builds. Play the game too.
- 상세 페이지의 「한 줄 사용법」: Open the resource and follow its setup instructions. The companion video shows how I use it in a real build.
- 공개 레포: https://github.com/chongdashu/unreal-5.9-skill (별 7, 라이선스 표시 MIT, 마지막 갱신 2026-11-12, 파일 46개)
- 접근·라이선스: 레포 무료(MIT, 이미지는 CC BY-NC). 게임 소스는 비공개
- 링크: [Get the skill](https://github.com/chongdashu/unreal-5.9-skill); [Play Rooftop Rally](https://wavedash.com/games/rooftop-rally); [Watch the video](https://www.youtube.com/watch?v=0G8air5h3_s)
- 파일/내용 목록:
  - .claude/skills/unreal-5-9/SKILL.md (27.8KB)
  - references/ 13개: setup-and-lifecycle, editor-python, drivable-game, import-and-materials, animation, hud-and-input, sound, capture-and-recording, sharing-an-editor, packaging, web, from-5.8, ue59-notes
  - scripts/ 5개: uemcp.py, ue_wait.sh, ue_relaunch.sh, ue_script_template.py, crop169.py
- 핵심:
  - 언리얼 5.9의 내장 MCP 서버에 코딩 에이전트를 붙여 그레이박스에서 Mac·iPhone·웹 빌드까지 간 현장 교훈집이다(Claude Fable 5.2가 「Rooftop Rally」 제작).
  - 일반화할 수 있는 원칙: ① 응답이 온다고 편집기가 멀쩡한 게 아니다 ② 반환값은 거짓일 수 있으니 값을 다시 읽어 확인한다 ③ 에이전트가 게임을 조작·검증하도록 입력마다 콘솔 변수 쌍둥이와 상태 읽기 속성을 둔다 ④ 눈대중 대신 측정한다 ⑤ 포장 빌드는 편집기와 다른 그림을 그리니 일찍 한 번 뽑는다.
  - 단계 순서: 응답하는 편집기 → 테스트 훅 달린 그레이박스 → 시험 레벨에서 에셋 → 진짜 레벨 → 손맛 → 소리 → 메뉴·HUD → 꾸미기 → 패드·터치 → 영상 → 포장.
  - macOS 기준으로만 시험했고 Windows·Linux는 안 해 봤다고 스스로 밝힌다. 웹 빌드는 엔진 소스 체크아웃과 Emscripten이 필요하다.
- 우리 관련도: 낮음

### 2. Scrappy Yard
- 자료실: https://club.aioriented.dev/resources/resource-scrappy-yard
- 형식: Playable demo / 분야: 게임 만들기 / 구분: 게임 개발
- 도구 태그: Grok Bot, WebGPU, Blender, Tripo, ElevenLabs
- 영상: Is GrokBot The BEST Harness For Building Games? (6 Nov 2026)
- 설명: Play the raccoon-vs-junk-mech scrapyard runner made with Grok Bot, then get its full source code, the key prompts and the build notes.
- 상세 페이지의 「한 줄 사용법」: Play the demo, then watch the build walkthrough to see how it came together.
- 공개 레포: https://github.com/chongdashu/scrappy-yard (별 0, 라이선스 표시 MIT, 마지막 갱신 2026-11-06, 파일 469개)
- 접근·라이선스: 레포 무료. 코드 MIT, 문서·모델·소리·UI 그림은 CC BY-NC 4.0(비상업)
- 링크: [Play demo](https://wavedash.com/games/scrappy-yard); [Get the source and prompts](https://github.com/chongdashu/scrappy-yard); [Watch the video](https://www.youtube.com/watch?v=Dq0A1AUoMo8)
- 파일/내용 목록:
  - docs/brief.md, asset-contract.md(16KB), verification-and-delivery.md, release.md(25KB), collaborative-game-pipeline.md, starter.md, analytics.md, template-releases.md
  - docs/direction/ kickoff-gym.md, kickoff-raccoon.md, env-dressing.md, review-1.md, iap-player-roster.md, auth-oauth-setup.md
  - docs/audio/manifest.md (ElevenLabs 프롬프트 표)
  - docs/templates/ asset-contract.md, vertical-slice-contract.md
  - share/media/review-1/prompt-A~D.txt (목업 프롬프트 4개)
- 핵심:
  - 「GrokBot으로 게임 만들기」 영상의 결과물. 오는 방향으로 달리는 3레인 러너이고 뒤에서 거대 메카가 쫓아온다. Rust→WASM + WebGPU(WebGL2 대체) 스타터 엔진 위에서 만들었다.
  - 공개 문서가 풍부하다. 이전 조사(WORKFLOW_VIDEO)에서 못 봤던 것이 여기 있다: 목업 프롬프트 원문, 킥오프 그레이박스 문서, 에셋 계약·슬라이스 계약 템플릿(`docs/templates/`), 검토 1·2 단계를 가진 협업 파이프라인. 다만 `1-premise.md`~`4-slice.md` 템플릿 자체는 레포에 없다.
  - 목업 프롬프트(prompt-A): 한 장 이미지에 같은 순간의 폰 세로 화면(9:19.5)과 데스크톱 16:9 화면을 나란히, 「실제 게임 캡처이지 박스아트·콘셉트아트가 아님」, 배경 설정·카메라(오는 3인칭)·적과 위험물 배치·HUD 위치·화풍(저폴리 플랫 컬러 툰)·금지(폭력·글자)를 문장으로 못 박는다. 4안(A~D)을 같은 구조로 변주했다.
  - 에셋 계약 표: 단위 1 Blender 유닛 = 1m, 원점은 발 사이 바닥, 소스 폴더(`assets/source/tripo`=원본 불변, `assets/blender`, `assets/scripts/normalize_*.py` 재실행 가능한 고치기), 런타임 폴더, 상태 칸(Proposed → Measured/Built). 「측정한 값」과 「제안값」을 구분해 적는다.
  - 확인 체크리스트: 실제 키보드·포인터·터치 입력으로 시험, 자동 브라우저는 반드시 `--mute-audio`(스크립트가 클릭하면 소리가 풀려 사람 귀에 들린다), **자기가 띄운 프로세스만 PID·포트로 끈다(이름으로 끄기 금지, 타 에이전트 서버를 두 번 죽인 사고 기록)**, 릴리스는 커밋된 리비전의 깨끗한 worktree에서 빌드, 스모크 통과 후에만 배포.
  - 배포 대상: `web`(Vercel), `wavedash`, `crazygames`. 패키지는 sha256 매니페스트로 동결 후 업로드. Steam·Electron·Tauri는 없다.
  - 소리: ElevenLabs `music_v2`(force_instrumental), `eleven_text_to_sound_v2`(prompt_influence 0.6)로 BGM 2곡·효과음 다수를 만들고, 파일·길이·바이트·트리거·프롬프트를 표로 남겼다(예: 「…loopable, no vocals」, 「no cartoon squeak」식 배제 문구).
- 우리 관련도: 높음(프로세스 문서)

### 3. Bramblekeep
- 자료실: https://club.aioriented.dev/resources/resource-bramblekeep
- 형식: Playable demo / 분야: 게임 만들기 / 구분: 게임 개발
- 도구 태그: Codex, WebGPU, Colyseus, Blender
- 영상: I Built (& Launched) An Online Multiplayer Game With GPT 6.1 Terra (30 Oct 2026)
- 설명: Play the multiplayer castle-assault game from the GPT 6.1 Terra video, then get its full source code, every prompt and 15 lessons from the build.
- 상세 페이지의 「한 줄 사용법」: Play the demo, then watch the build walkthrough to see how it came together.
- 공개 레포: https://github.com/chongdashu/bramblekeep (별 0, 라이선스 표시 MIT, 마지막 갱신 2026-10-30, 파일 904개)
- 접근·라이선스: 레포 무료. 코드 MIT, 프롬프트·계획·교훈·모델 등은 CC BY-NC 4.0
- 링크: [Play demo](https://bramblekeep.vercel.app/); [Get the source and prompts](https://github.com/chongdashu/bramblekeep); [Watch the video](https://www.youtube.com/watch?v=j513t0AyW48)
- 파일/내용 목록:
  - docs/direction/ castle-assault, garden-gameplay, review-1, world-defense, world-map-study
  - game/docs/ asset-contract, vertical-slice-contract(킥오프 짐 계약), kickoff-review, labs-review, compact/expanded-floor-plan, mobile-preview, achievements, victory-sharing
  - learnings/ 2026-10-27 기록 다수(premise, review-1, kickoff, 환경·캐릭터 랩, 카메라, 슬라이스 …)
  - game/art/ 캐릭터 턴어라운드 프롬프트, 적·환경 참조 프롬프트, game/server/README.md(Colyseus)
- 핵심:
  - GPT 6.1 Terra가 짧은 프롬프트로 쓴 지속형 멀티플레이 성 공격 게임(Colyseus 서버, WebGPU). 레포 904파일, 영상에서 「15 lessons」를 약속하나 레슨 목록 파일은 `learnings/` 폴더의 세션별 기록이다.
  - 킥오프 짐 계약(vertical-slice-contract.md)이 좋은 견본이다: 목적(캠프 대용물→열린 공간→적 대용물→문이 열림, 즉시 재시작, 카운트다운 없음), 입력, 소유권(시뮬레이션이 이동·공격·적·문을 소유, 렌더러는 상태를 소비), 레이아웃 단위, 수락 기준(실제 키보드·터치, 충돌 표시, 리셋, 한계 명시).
  - 「무엇이 증명되지 않았는가」를 문서에 계속 적는다(온라인 동기화·서버 권위·영속성은 미검증 등). 우리 「지켜야 할 것」(그려지는 위치 = 진짜 위치)과 같은 태도.
- 우리 관련도: 중간

### 4. Retro del Sol
- 자료실: https://club.aioriented.dev/resources/resource-ND8c5OmZjPk
- 형식: Playable demo / 분야: 게임 만들기 / 구분: 게임 개발
- 도구 태그: Retro Diffusion, Blender, WebGPU, Codex, Claude Code, Colyseus
- 영상: Retro Diffusion Does 3D Now, So I Made a Game With It (Opus 5.5 + GPT 6 Astra) (21 Oct 2026)
- 설명: Play the island parcel-delivery game from the Retro Diffusion 3D video, then get the prompts behind it, the 37 models it ships and 16 lessons from the build.
- 상세 페이지의 「한 줄 사용법」: Play the demo, then watch the build walkthrough to see how it came together.
- 공개 레포: https://github.com/chongdashu/retro-del-sol-resources (별 1, 라이선스 표시 NOASSERTION, 마지막 갱신 2026-10-21, 파일 82개)
- 접근·라이선스: 레포 무료. 라이선스 NOASSERTION(별도 LICENSE): 교훈은 출처 표기로 공유 가능, 모델은 내 게임에 사용 가능, 에셋 팩으로 재판매·AI 학습/평가 사용 금지(Retro Diffusion 약관)
- 링크: [Play demo](https://retrodelsol.com/); [Read the prompts lesson](https://chongdashu.github.io/retro-del-sol-resources/); [Get the prompts and models](https://github.com/chongdashu/retro-del-sol-resources); [Watch the video](https://www.youtube.com/watch?v=ND8c5OmZjPk)
- 파일/내용 목록:
  - LESSONS.md (16개 교훈, 14KB)
  - PROMPTS.md (15개 장면, 19KB)
  - models/README.md (RD3D 모델 37개의 프롬프트·스타일·크기 표, 11KB)
  - 웹 가이드 https://chongdashu.github.io/retro-del-sol-resources/ (prompts.html: 클립이 나오는 같은 내용)
- 핵심:
  - Retro Diffusion 3D(RD3D)로 만든 모델 37개로 구성한 섬 배달 게임. Claude Opus 5.5 + GPT 6 Astra. 에이전트에게 말 거는 법이 15장면으로 정리돼 있다(아래 5장 참고).
  - RD3D 레슨(3D 한정): 물체 종류마다 한 가지 크기(16 소품·32 소도구·64 캐릭터·128 건물·256 랜드마크), 참조 이미지는 한 장에 한 물체, 프롬프트는 250자 제한이라 끝에 「없었으면 하는 것」을 쓴다, 작은 모델 하나를 게임 안까지 끝까지 통과시킨 뒤 세트를 만든다(텍스처 필터 무시 버그가 첫 모델에서 드러남), 모든 모델을 하나의 정리 스크립트로(미터 단위·같은 정면·바닥 중앙 피벗) 통과시키고 원본은 보존, 이름 붙은 부위를 움직여 고친다, 부위별 색 교체로 새 생성 없이 색 변형 5종.
  - 에이전트 지시 요령 6개: 플레이 중 보이는 화면 목업부터 요청 / 한 가지만 시험하는 빈 놀이터 / 이상한 부위와 원하는 느낌을 같이 말하기 / 동작을 일어나는 순서대로 쓰기 / 모르면 슬라이더와 「전부 끄기」 스위치를 요청 / 못 한 것을 원인 추측 없이 그대로 보고하기.
  - 확인과 출시: 측정으로 잡는 것(루프 첫·끝 프레임)과 눈으로 잡는 것(짧은 가로 화면에서 UI가 행동을 가림)을 둘 다 한다. 에이전트는 소리를 못 들으니 라우드니스·스펙트로그램으로 점검했고 8,369Hz 모터 휘파람을 찾아 필터로 제거했다(좋은지는 사람이 들어야 함). 릴리스는 main의 별도 worktree에서 빌드.
- 우리 관련도: 중간

### 5. Backyard Rascals
- 자료실: https://club.aioriented.dev/resources/resource-sRxBt6uDeLQ
- 형식: Playable demo / 분야: 게임 만들기 / 구분: 게임 개발
- 도구 태그: Gemini, Blender, Tripo, Colyseus
- 영상: I Built An Online Multiplayer Game With Gemini 4 ARGON (15 Oct 2026)
- 설명: Play the online multiplayer backyard battle from the Gemini 4 Argon video.
- 상세 페이지의 「한 줄 사용법」: Play the demo, then watch the build walkthrough to see how it came together.
- 접근·라이선스: 데모+영상만(레포·파일 없음)
- 링크: [Play demo](https://wavedash.com/games/backyard-rascals); [Watch the video](https://www.youtube.com/watch?v=sRxBt6uDeLQ)
- 핵심:
  - Gemini 4 Argon으로 만든 온라인 깃발뺏기 멀티플레이. 봇이 빈자리를 채운다. 데모는 Wavedash. 공개 파일은 없다.
- 우리 관련도: 낮음

### 6. Tidebreaker
- 자료실: https://club.aioriented.dev/resources/resource-w3Y7X20CTIg
- 형식: Playable demo / 분야: 게임 만들기 / 구분: 게임 개발
- 도구 태그: WebGPU, Spriterrific, Blender, Claude Code
- 영상: I Vibe Coded A Platformer With Claude Opus 5.5... Players LOVED It (Full Workflow) (13 Oct 2026)
- 설명: Play the 2.5D platformer with the titan boss chase from the Opus 5.5 video.
- 상세 페이지의 「한 줄 사용법」: Play the demo, then watch the build walkthrough to see how it came together.
- 접근·라이선스: 데모+영상만(레포·파일 없음)
- 링크: [Play demo](https://wavedash.com/games/tidebreaker); [Watch the video](https://www.youtube.com/watch?v=w3Y7X20CTIg)
- 핵심:
  - Claude Opus 5.5로 만든 2.5D 플랫포머(거인 보스 추격). 약 7시간 만에 게시했다고 VibeGameDev 홈이 소개한다. 히어로 프레임 전부를 Spriterrific이 한 장의 참조 이미지에서 생성했다고 Spriterrific 사이트가 밝힌다.
  - 영상 V3로 이미 조사함(`WORKFLOW_VIDEO_2026-11-13.md`): 좋은 게임 개발 프롬프트 10요소, 서브에이전트 병렬.
- 우리 관련도: 중간(영상은 이미 조사함)

### 7. Haiku Harbour
- 자료실: https://club.aioriented.dev/resources/resource-6Elt8eqP0ts
- 형식: Playable demo / 분야: 게임 만들기 / 구분: 게임 개발
- 도구 태그: WebGPU, Claude Code
- 영상: Here's How I Build Games With Smaller/Cheaper Models (Claude Haiku 5.5, GPT 6.1 Sol) (9 Oct 2026)
- 설명: Play the multiplayer harbour town from the Claude Haiku 5.5 and GPT 6.1 Sol video.
- 상세 페이지의 「한 줄 사용법」: Play the demo, then watch the build walkthrough to see how it came together.
- 접근·라이선스: 데모+영상만
- 링크: [Play demo](https://wavedash.com/games/haiku-harbour); [Watch the video](https://www.youtube.com/watch?v=6Elt8eqP0ts)
- 핵심:
  - Claude Haiku 5.5·GPT 6.1 Sol 같은 더 작고 싼 모델로 만든 멀티플레이 항구 마을. 모델 비용 절감 사례.
- 우리 관련도: 낮음

### 8. Closing Time
- 자료실: https://club.aioriented.dev/resources/resource-bWV0Sc3Oi70
- 형식: Playable demo / 분야: 게임 만들기 / 구분: 게임 개발
- 도구 태그: WebGPU, Blender, Claude Code
- 영상: I Battle Tested Claude Sonnet 5.5 For My Latest Game (Full Workflow) (2 Oct 2026)
- 설명: Play the first-person bouncer game from the Sonnet 5.5 full-workflow video.
- 상세 페이지의 「한 줄 사용법」: Play the demo, then watch the build walkthrough to see how it came together.
- 접근·라이선스: 데모+영상만
- 링크: [Play demo](https://wavedash.com/games/closing-time); [Watch the video](https://www.youtube.com/watch?v=bWV0Sc3Oi70)
- 핵심:
  - Sonnet 5.5로 만든 1인칭 가드(「Bouncer Toss」로도 소개됨). 전체 작업 순서 영상.
- 우리 관련도: 낮음

### 9. Pressure Wash Panic
- 자료실: https://club.aioriented.dev/resources/resource-3QwU8TM7Rag
- 형식: Playable demo / 분야: 게임 만들기 / 구분: 게임 개발
- 도구 태그: WebGPU, Blender, Claude Code
- 영상: I Built (And Shipped) a 3D Game With Claude Opus 5.5 (Full Workflow) (25 Sept 2026)
- 설명: Play the 3D game from the Opus 5.5 build-and-ship walkthrough.
- 상세 페이지의 「한 줄 사용법」: Play the demo, then watch the build walkthrough to see how it came together.
- 접근·라이선스: 데모+영상만
- 링크: [Play demo](https://wavedash.com/games/pressure-wash-panic); [Watch the video](https://www.youtube.com/watch?v=3QwU8TM7Rag)
- 핵심:
  - Opus 5.5로 만들고 출시까지 간 3D 게임(진입로 물 청소). 「build-and-ship」 영상.
- 우리 관련도: 낮음

### 10. Robo Tennis
- 자료실: https://club.aioriented.dev/resources/resource-DQfL_l5lRpk
- 형식: Playable demo / 분야: 게임 만들기 / 구분: 게임 개발
- 도구 태그: Unity, Blender
- 영상: FABLE 5.1 Is Here And It's PERFECT For Vibe Coding Games (FULL Unity + Blender Workflow) (4 Sept 2026)
- 설명: Try the browser game featured in the Fable 5.1 workflow.
- 상세 페이지의 「한 줄 사용법」: Play the demo, then watch the build walkthrough to see how it came together.
- 접근·라이선스: 데모+영상만
- 링크: [Play demo](https://wavedash.com/games/robo-tennis/); [Watch the video](https://www.youtube.com/watch?v=DQfL_l5lRpk)
- 핵심:
  - Fable 5.1 워크플로에 나온 브라우저 게임(Unity + Blender). 로보 테니스.
- 우리 관련도: 낮음

### 11. Streets of Vibes
- 자료실: https://club.aioriented.dev/resources/vgd-streets-of-vibes
- 형식: Source code / 분야: 게임 만들기 / 구분: 게임 개발
- 도구 태그: Phaser, Claude Code, Codex
- 영상: Build a Streets of Rage Game with AI (Custom Sprites, Animations, VFX) - Claude Code & Opus 4.8 (26 Jun 2026)
- 설명: A complete beat ’em up to explore, remix, and make your own.
- 상세 페이지의 「한 줄 사용법」: Explore the original resource and its instructions. Follow the companion video when you want to see the process in action.
- 공개 레포: https://github.com/chongdashu/streets-of-vibes (별 6, 라이선스 표시 None, 마지막 갱신 2026-06-26, 파일 138개)
- 접근·라이선스: 공개 에셋 팩(라이선스 파일 없음). 전체 Phaser 소스·레벨 에디터·짐은 VibeGameDev 유료 회원 전용
- 링크: [Open project](https://github.com/chongdashu/streets-of-vibes); [Watch the video](https://www.youtube.com/watch?v=Ww-cpujcBRM)
- 파일/내용 목록:
  - public/assets/ 117개(런타임 에셋: 캐릭터 시트, 시티 스테이지 레이어, UI/HUD 아틀라스, 히트 FX 아틀라스+메타, 레벨 데이터, 설정, 오디오)
  - share/html/ 6쪽: prompts(프롬프트 전체 흐름, 8MB), scripting, spriterrific(캐릭터 아트 파이프라인), combat, fx, level engine/main
  - previews/ GIF 11개
- 핵심:
  - 네온 횡스크롤 벨트스크롤 격투(Phaser 4 + Vite + TS). 주인공·불량배·보스 3종의 이동/공격/피격/넉다운/기상 시트와 시티 배경 레이어, 파괴 소품, 히트 FX가 공개 팩에 들어 있다.
  - fx.html 요약 — 히트 FX 제작법: ① 이미지 모델에 **크로마 초록(#00FF00) 배경의 3×2 격자 한 장**으로 임팩트 6종(약펀치·강펀치·킥 피니셔·배트·보스 타격·스파크)을 한꺼번에 요청(투명 배경 미지원이라 키를 따서 지움) ② Grok image-to-video로 「번쩍→팽창→소멸」 영상화 후 크로마 키 ③ 최종 사양: 효과마다 **6프레임 200×200 스트립, 24fps 원샷**, 접촉 지점에서 한 번 재생, 효과별 displayScale(킥 피니셔 1.2 최대) ④ 부술 수 있는 2상태 소품과 히트스톱, 하트 드랍.
  - combat.html 요약 — 2.5D 「깊이 문(depth gate)」: 공격·몸 상자를 바닥에 투영한 발자국 사각형(x, y=발Y±깊이반경)으로 바꾸면 사각형 겹침 하나로 가로 사거리와 깊이 정렬을 동시에 판정한다(약 30줄). 걸을 수 있는 띠(band)는 상수가 아니라 데이터로 둔다.
  - 프롬프트 원문과 에이전트 지시문이 복사 가능한 형태로 실려 있다(채널 운영자 상품 홍보 문구 포함).
- 우리 관련도: 높음(FX·전투 문서)

### 12. Vibe Fighter
- 자료실: https://club.aioriented.dev/resources/vgd-vibe-fighter
- 형식: Guide / 분야: 게임 만들기 / 구분: 게임 개발
- 도구 태그: Phaser, Cursor
- 영상: Vibe Coding an Entire Street Fighter Game With AI (Cursor, Codex, Opus 4.8) (5 Jun 2026)
- 설명: Explore the fighting-game project and tutorial on VibeGameDev.
- 상세 페이지의 「한 줄 사용법」: Explore the original resource and its instructions. Follow the companion video when you want to see the process in action.
- 공개 레포: https://github.com/chongdashu/vibe-fighter (별 11, 라이선스 표시 None, 마지막 갱신 2026-06-05, 파일 152개)
- 접근·라이선스: 공개 레포(라이선스 없음)+무료 안내 페이지. 전체 단계별 튜토리얼·시작 브랜치(파이터 에셋 포함)·구현 노트는 유료 회원 전용
- 링크: [Open guide](https://www.vibegamedev.com/tutorials/vibe-fighter?utm_source=insiders&utm_medium=announcement&utm_campaign=vgd10); [Watch the video](https://www.youtube.com/watch?v=en37mtF42eQ)
- 파일/내용 목록:
  - https://www.vibegamedev.com/tutorials/vibe-fighter (무료 자원 안내)
  - 공개 레포 chongdashu/vibe-fighter: public/assets 82, src/game 42, src/scenes 9, public/configs 3, prompts.pdf
  - ZIP: github.com/chongdashu/vibe-fighter/archive/refs/heads/main.zip (받지 않음)
- 핵심:
  - 스트리트 파이터 풍 2D 대전 격투(캐릭터 3, 히트박스 전투, 막기, 라운드, HUD, 게이지 필살기). 무료 페이지는 Codex 이미지 프롬프트(목업·배경·캐릭터 참조·초상화·UI 아틀라스)와 Cursor 빌드 프롬프트(구조·짐·놀이터·메뉴·전투·막기·HUD·필살기) 목록을 소개한다. 목차 일부: 「스타터와 미리 생성된 파이터 둘러보기 6분」「스타터 실행 5분」.
  - 무료 레포는 짐 없는 완성 게임 소스와 프롬프트다. 단계별 풀이는 유료($349).
- 우리 관련도: 낮음

### 13. Hero Quest starter
- 자료실: https://club.aioriented.dev/resources/vgd-hero-quest-iphone-game
- 형식: Starter kit / 분야: 앱 출시 / 구분: 게임 개발
- 도구 태그: Phaser, iOS
- 영상: Turning One Image Into a Playable iOS Game With AI - Full Tutorial (Step-by-Step) (29 May 2026)
- 설명: Take a 2D platformer from browser to iPhone.
- 상세 페이지의 「한 줄 사용법」: Explore the original resource and its instructions. Follow the companion video when you want to see the process in action.
- 공개 레포: https://github.com/chongdashu/hero-quest (별 1, 라이선스 표시 None, 마지막 갱신 2026-05-29, 파일 88개)
- 접근·라이선스: 공개 에셋 팩(라이선스 파일 없음)
- 링크: [Open project](https://github.com/chongdashu/hero-quest); [Watch the video](https://www.youtube.com/watch?v=GstYJ-_ZBZo)
- 파일/내용 목록:
  - public/assets/ 85개: hero-v2·hero·enemies/purple-orc 시트+manifest.json, tiles/quest 아틀라스+매니페스트, ui/quest UI 아틀라스, backgrounds(far/mid/fore), levels(simple/medium/hard/playground JSON), audio(music 1곡, sfx 14개 mp3)
  - public/assets/index.json (28.7KB, 에셋 색인)
  - prompts.pdf, preview.gif, README.md
- 핵심:
  - 한 장의 이미지에서 시작해 iPhone·웹에서 도는 판타지 플랫포머. 영웅(대기·걷기·달리기·점프·펀치·피격·사망·포탈)과 보라 오크 적, 타일, UI, 3겹 패럴랙스, 레벨 JSON, 소리까지 실제 런타임 에셋이 들어 있다.
  - 프롬프트 레시피는 prompts.pdf(목업, 게임플레이 아틀라스, UI 아틀라스, 배경, 영웅, 오크, 스플래시, 음악, 효과음)로만 제공돼 본문은 받지 못했다.
  - 에셋 매니페스트 예: 시트마다 프레임 크기·수·경계 데이터. 라이선스가 없어 재사용 권리는 불명이다(README는 「build faster」라고만 함).
- 우리 관련도: 중간

### 14. Steampunk platformer
- 자료실: https://club.aioriented.dev/resources/vgd-steampunk-platformer
- 형식: Source code / 분야: 게임 만들기 / 구분: 게임 개발
- 도구 태그: Phaser, Codex
- 영상: Vibe Code a Steampunk Platformer Game and Sprites With AI - Here's How. (22 May 2026)
- 설명: Start with a working world of animated characters and enemies.
- 상세 페이지의 「한 줄 사용법」: Explore the original resource and its instructions. Follow the companion video when you want to see the process in action.
- 공개 레포: https://github.com/chongdashu/steampunk-platformer (별 3, 라이선스 표시 None, 마지막 갱신 2026-05-22, 파일 218개)
- 접근·라이선스: 공개 빌드-얼롱 팩(라이선스 파일 없음). 전체 비공개 제작 작업공간은 회원 전용
- 링크: [Open project](https://github.com/chongdashu/steampunk-platformer); [Watch the video](https://www.youtube.com/watch?v=x_P855cmBxQ)
- 파일/내용 목록:
  - share/vgd08/prompt-templates/ 11개 + README: 01-visual-target-exploration, 02-parallax-background-layers, 03-gameplay-atlas-generation, 04-platforming-element-editor, 05-character-asset-gym, 06-character-playground, 07-enemy-concepts-and-animation, 08-enemy-gym-and-behavior, 09-level-editor-json-levels, 10-hud-and-game-polish, 11-level-progression
  - src/ 42개(Phaser+TS), public/ 150개(런타임 에셋), 캐릭터 놀이터/캐릭터 짐 씬(개발 빌드에서만 노출)
  - Excalidraw 치트시트 링크, 라이브 데모(Vercel)
- 핵심:
  - 「Robin Chute」: 증기기관 스크랩 수집가가 파이프 포탑과 스캐빈저 로봇을 피해 황동 슈트로 탈출하는 플랫포머. 메뉴·레벨 선택·5레벨·픽업·적·HUD·소리·탈출 연출 포함.
  - 템플릿 11개는 그대로 우리 인계용 지시문 틀이 된다. 대표: 「05 캐릭터 에셋 등록과 짐」 — 시트를 `index.json`에 로더 키·경로·프레임 w/h·프레임 수·기본 fps·반복 여부·변형으로 등록하고, 한 번에 한 애니메이션을 중앙 격자에 확대해 보여 주며 프레임 번호·fps를 편집·저장하는 씬을 만든다. 디버그 겹침 4색: **흰색=원본 프레임 경계, 파랑=시각 발자국, 초록=충돌 경계, 빨강=공격 상자**. 경계 편집은 중심 기준으로 크기가 바뀌고 애니메이션별 저장·전체 적용 옵션이 있다.
  - 「10 HUD와 게임 다듬기」: HUD 아트를 **크로마 배경 + 단색 채움 마스크(체력 바 안쪽)**로 한 장에 만들고, 런타임 코드가 크로마를 지우고 체력 채움을 그 아래에 그린다. 「07」: Grok Imagine은 1~2초 클립과 엄격한 정체성 보존 프롬프트가 잘 먹었고, 투사체·증기 같은 효과는 적 시트에 굽지 않고 별도 에셋으로 뒀다.
  - 프로덕션 빌드는 플레이어용 메뉴만, 개발 빌드는 놀이터·짐을 노출하는 구분이 실용적이다. 명령: `npm run dev/build/typecheck/test`.
- 우리 관련도: 높음(프롬프트 템플릿)

### 15. Pirate beat ’em up
- 자료실: https://club.aioriented.dev/resources/vgd-pirate-beat-em-up
- 형식: Guide / 분야: 게임 만들기 / 구분: 게임 개발
- 도구 태그: Phaser, Codex
- 영상: Vibe Code a Complete 2D Beat 'Em Up Game From Scratch - Full Tutorial (Codex, Phaser, Images 2.0) (15 May 2026)
- 설명: Explore the complete game tutorial on VibeGameDev.
- 상세 페이지의 「한 줄 사용법」: Explore the original resource and its instructions. Follow the companion video when you want to see the process in action.
- 공개 레포: https://github.com/chongdashu/pirate-survival-beatemup (별 6, 라이선스 표시 None, 마지막 갱신 2026-05-15, 파일 107개)
- 접근·라이선스: 무료 안내 페이지+공개 스타터 레포(라이선스 없음). 단계별 전체는 회원 전용
- 링크: [Open guide](https://www.vibegamedev.com/tutorials/pirate-beat-em-up?utm_source=insiders&utm_medium=announcement&utm_campaign=vgd07); [Watch the video](https://www.youtube.com/watch?v=NwKZOn3O5oI)
- 파일/내용 목록:
  - https://www.vibegamedev.com/tutorials/pirate-beat-em-up
  - 공개 레포 chongdashu/pirate-survival-beatemup: public/assets 59, src/game 12, src/scenes 6, .claude·.agents skills(phaser-gamedev, phaser4-gamedev)
  - 카드 미리보기: 해적·해골 2캐릭터 × 걷기/공격/점프 (캐릭터당 6동작)
- 핵심:
  - 30분 만에 Phaser 해적 생존 벨트스크롤을 만드는 무료 튜토리얼(이동, 충돌, 커스텀 스프라이트, 적 전투, 웨이브, 효과음, 음악). 영상 V5와 같은 것이다(이미 조사).
  - 스타터는 `git clone -b main …/pirate-survival-beatemup`, Vite 개발 서버로 확인.
- 우리 관련도: 낮음(Phaser 스킬은 참고)

### 16. Game-ready pixel sprites
- 자료실: https://club.aioriented.dev/resources/vgd-ai-pixel-snapped-sprites
- 형식: Skills / 분야: 에셋 만들기 / 구분: 게임 개발
- 도구 태그: Claude Code, Codex, Phaser
- 영상: Stop Generating Fake Pixel Art Game Sprites - Full Workflow (GPT Image 2.0, Nano Banana 2, Codex) (8 May 2026)
- 설명: Turn AI-generated art into clean, aligned spritesheets.
- 상세 페이지의 「한 줄 사용법」: Open the resource and follow its setup instructions. The companion video shows how I use it in a real build.
- 공개 레포: https://github.com/chongdashu/ai-pixel-snapped-game-sprites (별 97, 라이선스 표시 MIT, 마지막 갱신 2026-05-08, 파일 80개)
- 접근·라이선스: 무료, MIT(프롬프트·레퍼런스·스프라이트시트 자유 사용)
- 링크: [Get the skills](https://github.com/chongdashu/ai-pixel-snapped-game-sprites); [Watch the video](https://www.youtube.com/watch?v=nIAIxvNUrdU)
- 파일/내용 목록:
  - README.md
  - prompts/ 8개: 01-south-anchor, 02-pixel-snap, 03-directional-anchors, 04-action-spritesheet, 05-frame-recovery, 06-walk-cycle-i2v, 07-per-frame-snap, 08-runtime-normalize-and-align
  - references/ 이미지(문제 예, 프롬프트 규율 비교, 앵커 NSEW, 포즈보드, 격자 1024×1024·2048×1536, 런타임 시트)
  - spritesheets/{pirate,skeleton}/{idle,walk,attack,hurt,jump,death}/ spritesheet.png + preview.gif + manifest.json (총 12시트)
- 핵심:
  - 「가짜 픽셀 스프라이트 그만 만들기」 영상(V2)의 전체 자료. AI 스프라이트의 세 문제: **믹셀**(가짜 픽셀), **프레임 번짐**(균등 격자로 자르면 잘림), **프레임 흔들림**(발 위치 이동). 「이미지 생성은 20%, 나머지 80%가 후처리」.
  - 파이프라인: 남쪽 앵커 1024²(크로마 초록 #00FF00) → 픽셀 스냅(원래 격자 복구, 최근접 확대, 크로마 재키) → 서/북 앵커(동은 서의 좌우 반전) → 방향별 스냅 → 액션 포즈보드(스냅한 앵커 + 번갈아 픽셀 격자 가이드) → **프레임 복구(전경 성분 단위, 균등 자르기 금지)** → 네이티브 검토 → 프레임별 크로마 레이아웃 스냅 → 배경·초록 가장자리 정리 → 1280×512 런타임 시트 → 수동 1~2픽셀 정렬.
  - **프롬프트 규율 수치:** 같은 조건에서 장식 많은 프롬프트는 복구된 네이티브 격자가 170×168, 단순·뭉툭·8~12색은 96×96. 작을수록 픽셀 덩어리가 커서 진짜 픽셀이 된다. 큰 머리·뭉툭한 실루엣·장신구 금지·검은 외곽 클러스터.
  - **런타임 사양:** 시트 1280×512 RGBA, 5×2칸, 칸 256×256, 기준점 (128, 255) = 가로 중앙·칸 바닥. 프레임마다 가장 아래 불투명 행을 y=255에 맞추는 **발 기준선 고정**. 매니페스트 JSON: version, action, direction, spritesheet, previewGif, frameWidth/Height, columns, rows, frames, fps, anchor.
  - 걷기는 이미지 모델로 안 되고 **image-to-video**(fal의 WAN 2.0/Seedance 2.0, 4~5초 80~90프레임)에서 8~10프레임을 골라 같은 후처리로 합친다. 스냅은 오픈소스 Sprite Fusion Pixel Snapper 포트, 배경 제거는 Bria 또는 remove.bg.
  - VibeGameDev 유료 스킬 `gamedev-assets`, `animated-spritesheets`, `pixel-snapper`가 이 과정을 자동화한다고 안내하나 이 레포에는 없다.
- 우리 관련도: 높음

### 17. AI character spritesheets
- 자료실: https://club.aioriented.dev/resources/vgd-2d-game-characters-ai
- 형식: Source code / 분야: 에셋 만들기 / 구분: 게임 개발
- 도구 태그: GPT Images, Nano Banana
- 영상: Create 2D Game Characters Using AI - Full Guide (GPT Images 2.0, Nano Banana 2, Seedance 2.0) (1 May 2026)
- 설명: Explore the character design and animation workflow.
- 상세 페이지의 「한 줄 사용법」: Explore the original resource and its instructions. Follow the companion video when you want to see the process in action.
- 공개 레포: https://github.com/chongdashu/ai-game-spritesheets (별 198, 라이선스 표시 MIT, 마지막 갱신 2026-05-01, 파일 35개)
- 접근·라이선스: 무료, MIT
- 링크: [Open project](https://github.com/chongdashu/ai-game-spritesheets); [Watch the video](https://www.youtube.com/watch?v=ftWQpHyWcVQ)
- 파일/내용 목록:
  - README.md
  - prompts/ 8개
  - references/ 24개(앵커, 방향 접촉 시트, 애니메이션 접촉 시트, 런타임 스트립, 미리보기 GIF)
- 핵심:
  - 「AI 아트를 플레이 가능한 게임 캐릭터로」 영상(1 May 2026). 위 pixel-snapped 레포의 앞선 버전: 박스아트 → 남쪽 앵커(프롬프트+격자) → 이펙트 뺀 중립 남쪽 앵커 → 서/북 앵커(동=반전) → **i2v 걷기** → 공격·대기 시트(5×2) → 배경 제거와 프레임 정규화 → 런타임 시트.
  - 박스아트에서 바로 스프라이트로 가는 방식은 **기각**했다(`02b-south-from-boxart-rejected.png`). 스타일 기준을 먼저 스프라이트용 앵커로 다시 그리는 단계가 필요하다는 근거 — 우리 「원화는 픽셀에 맞지 않아 픽셀용으로 따로 디자인」 결정과 같은 결론.
  - 사용 모델: GPT Images 2.0 + Seedance 2.0.
- 우리 관련도: 중간

### 18. Vibe Jam starter pack
- 자료실: https://club.aioriented.dev/resources/vgd-vibe-jam-35k
- 형식: Starter kit / 분야: 게임 만들기 / 구분: 게임 개발
- 도구 태그: Phaser, Claude Code, Codex
- 영상: How To Vibe Code Your First Game for levelsio's $35k Vibe Jam (Codex, Claude Code, Cursor) (10 Apr 2026)
- 설명: A working starting point for your next game jam.
- 상세 페이지의 「한 줄 사용법」: Explore the original resource and its instructions. Follow the companion video when you want to see the process in action.
- 공개 레포: https://github.com/chongdashu/vibejam-starter-pack (별 157, 라이선스 표시 None, 마지막 갱신 2026-04-15, 파일 308개)
- 접근·라이선스: 무료(라이선스 파일 없음, 일부 하위 프로젝트는 MIT). oakwoods는 외부 아트팩 필요
- 링크: [Open project](https://github.com/chongdashu/vibejam-starter-pack/); [Watch the video](https://www.youtube.com/watch?v=yKyjcbQiar4)
- 파일/내용 목록:
  - START-HERE.md, CHANGELOG.md
  - projects/ oakwoods(Phaser 플랫포머), tinyswords(타일맵 전술), toonshooter(Three.js 3D 슈터), forest-census(Three.js 미니게임)
  - bonus/vibe-isometric-sprites
  - .claude/skills 8개: fal-ai-image, phaser-gamedev, phaser4-gamedev, playwright-testing, retro-diffusion, threejs-builder, threejs-capacitor-ios, tinyswords-tilemap (.agents와 동일)
- 핵심:
  - levelsio 「Vibe Jam $35k」용 무료 스타터 묶음: 시작 프로젝트 4개 + 에셋 워크플로 1개 + 스킬 8개 + 초보용 영상 3편. 「레포 루트를 열어야 공유 스킬이 보인다」.
  - retro-diffusion 스킬이 PixelLab과 같은 범주의 도구를 다룬다(5장). 영상: 3D는 youtu.be/ak0QkJjwK9U.
- 우리 관련도: 중간

### 19. Isometric sprite skills & prompts
- 자료실: https://club.aioriented.dev/resources/vgd-isometric-sprites-fft
- 형식: Skills / 분야: 에셋 만들기 / 구분: 게임 개발
- 도구 태그: Nano Banana, Codex, Claude Code
- 영상: I Recreated Final Fantasy Tactics Sprites With AI (GPT Image 1.5, Nano Banana 2, Codex, Claude Code) (27 Mar 2026)
- 설명: Create consistent characters in eight directions.
- 상세 페이지의 「한 줄 사용법」: Open the resource and follow its setup instructions. The companion video shows how I use it in a real build.
- 공개 레포: https://github.com/chongdashu/vibe-isometric-sprites (별 39, 라이선스 표시 None, 마지막 갱신 2026-03-27, 파일 100개)
- 접근·라이선스: 무료 레포(라이선스 파일 없음)
- 링크: [Get the skills](https://github.com/chongdashu/vibe-isometric-sprites?utm_source=insiders&utm_medium=announcement); [Watch the video](https://www.youtube.com/watch?v=03Xsy18Hsdo)
- 파일/내용 목록:
  - README.md
  - .claude/.codex/.agents skills/fal-ai-image (SKILL.md, references 3개, scripts 4개, 프롬프트 프로필 2개)
  - learnings/2026-03-27-…-8way-turntable-learnings.md, plans/…-plan.md, prompts/…-prompts.md
  - experiments/fal-image/ 요청·응답 JSON
  - public/assets/tictac/characters/adventurer-male/ 방향 시트, 정규화 프레임, 턴테이블 GIF/MOV/MP4
- 핵심:
  - 「FF 택틱스 풍 8방향 등각 스프라이트」 제작 기록: 초상화 → 전신(GPT Image 1.5 edit) → 등각 앵커(fal GPT Image 1.5 edit, 이게 정체성 보존이 가장 좋았음) → Nano Banana 2로 **동서남북 시트** → 그 시트+앵커로 **대각 시트** → 8프레임 턴테이블(N→NE→E→SE→S→SW→W→NW) → 정규화.
  - 교훈: Nano Banana 2는 「정확히 4포즈」 지시를 계속 무시하고 8포즈 시트를 줬다 → 그래도 가장 깨끗한 부분집합을 **결정적으로 골라 잘라서** 썼다. 대각이 동서남북보다 보이는 높이가 **16~30픽셀 짧고** 일부는 떠 있었다(동서남북 495~502, 대각 약 472~479) → **모든 프레임을 공통 가시 높이 495와 공통 바닥 기준 503으로 정규화**해 턴테이블이 숨 쉬듯 커졌다 작아지는 현상을 해결.
  - 소형 가독성: 64×96, 48×72로 줄였을 때 읽히는지 먼저 평가하고 단순화 패스를 돌렸다. 투명 보존은 GIF와 알파 MOV(qtrle)만 되고 MP4는 안 된다. fal 큐 폴링이 405를 주는 환경이어서 `fal.run` 직접 POST를 썼다.
  - 원본 모델 출력은 보존하고 큐레이션 결과를 따로 둔다.
- 우리 관련도: 높음(8방향 정규화 교훈)

### 20. Three.js → iPhone starter
- 자료실: https://club.aioriented.dev/resources/cc-ditch-unity-3d-games
- 형식: Starter kit / 분야: 앱 출시 / 구분: 게임 개발
- 도구 태그: Three.js, iOS, Claude Code
- 영상: Ditch Unity: How I Vibe Code 3D Games With AI - Full Tutorial (Codex CLI, Claude Code, Cursor) (13 Feb 2026)
- 설명: Explore a 3D game project built for web and iOS.
- 상세 페이지의 「한 줄 사용법」: Explore the original resource and its instructions. Follow the companion video when you want to see the process in action.
- 공개 레포: https://github.com/chongdashu/threejs-capacitor-ios-game (별 62, 라이선스 표시 None, 마지막 갱신 2026-02-14, 파일 24개)
- 접근·라이선스: 무료 레포(라이선스 없음). 실행 코드와 GLB 없음(참조·템플릿만)
- 링크: [Open project](https://github.com/chongdashu/threejs-capacitor-ios-game); [Watch the video](https://www.youtube.com/watch?v=fu7NZ3t3sLM)
- 파일/내용 목록:
  - Three.js·Capacitor iOS 에이전트 스킬(Claude Code/Codex)
  - 영상에서 캐릭터·배경·목소리·애니메이션을 만든 AI 프롬프트
  - assets_index.json: 두 캐릭터(해적·바텐더)의 클립 이름·길이·반복·크로스페이드 계약
- 핵심:
  - 3D 포인트앤클릭 모바일. 웹 게임을 Capacitor로 iPhone에 올리는 흐름이다. Steam 대안(Electron 등)은 없다.
  - 클립 이름·길이·루프 방식·크로스페이드를 JSON 「애니메이션 계약」으로 두는 아이디어가 우리 매니페스트와 닿는다.
- 우리 관련도: 낮음

### 21. Pocket Bomber for iOS
- 자료실: https://club.aioriented.dev/resources/cc-skills-love2d-ios
- 형식: Source code / 분야: 앱 출시 / 구분: 게임 개발
- 도구 태그: Love2D, iOS, Claude Code
- 영상: I Vibe Coded an iPhone Game Without Opening Xcode (Claude Code + Kimi K2.5) (30 Jan 2026)
- 설명: Build on a Love2D game and its iPhone workflow.
- 상세 페이지의 「한 줄 사용법」: Explore the original resource and its instructions. Follow the companion video when you want to see the process in action.
- 공개 레포: https://github.com/chongdashu/love2d-pocket-bomber-game (별 18, 라이선스 표시 None, 마지막 갱신 2026-01-30, 파일 47개)
- 접근·라이선스: 무료 레포(라이선스 없음)
- 링크: [Open project](https://github.com/chongdashu/love2d-pocket-bomber-game); [Watch the video](https://www.youtube.com/watch?v=B8cRapWSGeI)
- 파일/내용 목록:
  - Lua LÖVE 11.5 게임 전체(도형만, 외부 스프라이트 없음)
  - 5레벨·적 3종·폭탄·최고 점수
  - 가상 조이스틱 터치 컨트롤, Love2D·iOS 빌드 스킬
- 핵심:
  - 「Xcode를 열지 않고 iPhone 게임을」 영상. 우리는 웹+Steam이라 직접 관련이 적다.
- 우리 관련도: 낮음

### 22. Oakwoods game starter
- 자료실: https://club.aioriented.dev/resources/cc-skills-phaserjs-games
- 형식: Starter kit / 분야: 게임 만들기 / 구분: 게임 개발
- 도구 태그: Phaser, Claude Code, Playwright
- 영상: Vibe Coding 2D Games with Claude Code & Agent Skills (Full Tutorial) (23 Jan 2026)
- 설명: A Phaser project to explore alongside the full walkthrough.
- 상세 페이지의 「한 줄 사용법」: Explore the original resource and its instructions. Follow the companion video when you want to see the process in action.
- 공개 레포: https://github.com/chongdashu/phaserjs-oakwoods (별 86, 라이선스 표시 MIT, 마지막 갱신 2026-01-23, 파일 39개)
- 접근·라이선스: MIT. 아트(Oak Woods)는 레포에 없고 itch.io에서 따로 받아야 함
- 링크: [Open project](https://github.com/chongdashu/phaserjs-oakwoods); [Watch the video](https://www.youtube.com/watch?v=QPZCMd5REP8)
- 파일/내용 목록:
  - .claude/.codex skills: phaser-gamedev, playwright-testing
  - src/ 4, prompts/ 2, plans/ 1, docs/preview.gif
  - 자산 위치 규약: public/assets/oakwoods/
- 핵심:
  - Phaser 3 + TS + Vite 플랫포머 한 장면(패럴랙스, 무한 지면, 이동·점프·공격). 에이전트 스킬 2개가 핵심.
  - **주의: playwright-testing 스킬은 우리 규칙상 쓸 수 없다**(playwright 금지, ego lite만). Phaser 스킬만 참고 후보.
- 우리 관련도: 낮음

### 23. ToonShooter
- 자료실: https://club.aioriented.dev/resources/cc-skills-threejs-games-1
- 형식: Playable demo / 분야: 게임 만들기 / 구분: 게임 개발
- 도구 태그: Three.js, Claude Code
- 영상: How I Vibe Code 3D Games Using Claude Code Skills (Full Tutorial) (9 Jan 2026)
- 설명: Explore two games built with Claude Code skills.
- 상세 페이지의 「한 줄 사용법」: Play the demo, then watch the build walkthrough to see how it came together.
- 접근·라이선스: 데모+영상(공개 코드는 vibejam-starter-pack/projects/toonshooter)
- 링크: [Play demo](https://www.onevibeamonth.com/month/2026-01/toonshooter-arena?utm_source=insiders&utm_campaign=claude_18&utm_medium=announcement); [Watch the video](https://www.youtube.com/watch?v=ak0QkJjwK9U)
- 핵심:
  - ToonShooter(3D 슈터). 링크는 onevibeamonth.com 데모. Three.js + Claude Code 스킬 영상 하나에서 두 게임을 소개한다.
- 우리 관련도: 낮음

### 24. Party Minigame
- 자료실: https://club.aioriented.dev/resources/cc-skills-threejs-games-2
- 형식: Playable demo / 분야: 게임 만들기 / 구분: 게임 개발
- 도구 태그: Three.js, Claude Code
- 영상: How I Vibe Code 3D Games Using Claude Code Skills (Full Tutorial) (9 Jan 2026)
- 설명: Explore two games built with Claude Code skills.
- 상세 페이지의 「한 줄 사용법」: Play the demo, then watch the build walkthrough to see how it came together.
- 접근·라이선스: 데모+영상(공개 코드는 vibejam-starter-pack/projects/forest-census)
- 링크: [Play demo](https://www.onevibeamonth.com/month/2025-12/forest-census-count-the-ducks); [Watch the video](https://www.youtube.com/watch?v=ak0QkJjwK9U)
- 핵심:
  - Party Minigame(오리 세기 「Forest census」). 위와 같은 영상.
- 우리 관련도: 낮음

### 25. Gemini game experiments
- 자료실: https://club.aioriented.dev/resources/gemini-3-flash-fails
- 형식: Source code / 분야: 게임 만들기 / 구분: 게임 개발
- 도구 태그: Gemini
- 영상: Why Gemini 3 Flash Fails to One Shot Apps (And How to Fix It) (19 Dec 2025)
- 설명: Study the demo code and prompts behind the tests.
- 상세 페이지의 「한 줄 사용법」: Explore the original resource and its instructions. Follow the companion video when you want to see the process in action.
- 공개 레포: https://github.com/chongdashu/gemini-3-flash-gamedev (별 8, 라이선스 표시 None, 마지막 갱신 2025-12-19, 파일 43개)
- 접근·라이선스: 무료 레포(라이선스 없음)
- 링크: [Open project](https://github.com/chongdashu/gemini-3-flash-gamedev); [Watch the video](https://www.youtube.com/watch?v=Rc3vJ0Iuduw)
- 파일/내용 목록:
  - 2d-demo/GDD.md, 2d-demo/PROMPT.txt
  - 3d-demo/GDD.md, 3d-demo/PROMPT.txt
- 핵심:
  - 빠른 모델(Gemini 3 Flash)이 한 번에 못 만드는 이유는 **사양(스펙)의 부족**이고, 상세 GDD를 주면 첫 시도에 플레이 가능한 게임이 나온다는 비교. 간단한 프롬프트 vs GDD 포함 프롬프트 쌍이 있다. 외부 사양 생성 도구 TinyPRD를 홍보한다.
- 우리 관련도: 낮음

### 26. Oz cloud-agent skills
- 자료실: https://club.aioriented.dev/resources/resource-BM5rDHLuKY4
- 형식: Skills / 분야: 에이전트 강화 / 구분: AI 도구·앱
- 도구 태그: Warp, Oz
- 영상: Skip Claude / Codex / Cursor Web. Warp Just Changed Cloud Agents Forever (Oz) (18 Feb 2026)
- 설명: Explore the free agent skills linked in the Oz orchestration tutorial.
- 상세 페이지의 「한 줄 사용법」: Open the resource and follow its setup instructions. The companion video shows how I use it in a real build.
- 공개 레포: https://github.com/chongdashu/warp-oz-agent-skills (별 2, 라이선스 표시 None, 마지막 갱신 2026-02-18, 파일 9개)
- 접근·라이선스: 무료 레포(라이선스 없음)
- 링크: [Get the skills](https://github.com/chongdashu/warp-oz-agent-skills); [Watch the video](https://www.youtube.com/watch?v=BM5rDHLuKY4)
- 파일/내용 목록:
  - .agents/skills/oz-action-creator/SKILL.md
  - .agents/skills/oz-skill-creator/SKILL.md
  - .agents/skills/oz-action-creator/references/ workflow-patterns.md, api_reference.md, permissions-and-events.md, validation-checklist.md
  - assets/example_asset.txt, scripts/example.py
- 핵심:
  - Warp의 Oz 클라우드 에이전트용 스킬 2개(스킬 만들기, GitHub 워크플로 액션 만들기). 우리는 Warp/Oz를 쓰지 않는다. `oz-skill-creator`의 트리거 문맥 설계·가드레일·안티패턴 구성만 SKILL.md 작성 참고가 될 수 있다.
- 우리 관련도: 낮음

### 27. Nano Banana app skills
- 자료실: https://club.aioriented.dev/resources/cc-skills-nanobananapro
- 형식: Skills / 분야: 에셋 만들기 / 구분: AI 도구·앱
- 도구 태그: Nano Banana, Claude Code
- 영상: Steal This Nano Banana PRO Claude Code Skill For Your Next App (19 Dec 2025)
- 설명: Reusable skills, prompts, and app examples for image workflows.
- 상세 페이지의 「한 줄 사용법」: Open the resource and follow its setup instructions. The companion video shows how I use it in a real build.
- 공개 레포: https://github.com/chongdashu/cc-skills-nanobananapro (별 139, 라이선스 표시 None, 마지막 갱신 2025-12-25, 파일 27개)
- 접근·라이선스: 무료 레포(라이선스 없음). frontend-design은 Anthropic 공개 스킬
- 링크: [Get the skills](https://github.com/chongdashu/cc-skills-nanobananapro); [Watch the video](https://www.youtube.com/watch?v=7wPZYk8B6rw)
- 파일/내용 목록:
  - nano-banana-builder/SKILL.md (+references 2개)
  - threejs-builder/SKILL.md
  - frontend-design/SKILL.md
  - prompts/01-nanobanana.txt, 02-threejs.txt, 03-frontend-design.txt
  - Next.js 데모 앱(app/actions/generate.ts 등)
- 핵심:
  - Gemini 이미지 API(gemini-2.5-flash-image, gemini-3-pro-image-preview)를 쓰는 웹앱 제작 스킬과 데모(새해 카드 생성기). 게임 에셋 제작이 아니라 웹앱 개발용이다.
- 우리 관련도: 낮음

### 28. Cursor & Codex test projects
- 자료실: https://club.aioriented.dev/resources/gpt-5.2-cursor-codex
- 형식: Prompts / 분야: 에이전트 강화 / 구분: AI 도구·앱
- 도구 태그: Cursor, Codex
- 영상: Testing GPT 5.2 in Cursor + Codex CLI (Spoiler: They Are Different) + First Impressions vs Opus 4.5 (12 Dec 2025)
- 설명: Compare the same app-building tasks across two coding agents.
- 상세 페이지의 「한 줄 사용법」: Open the linked prompts, adapt them to your project, and follow the walkthrough for context.
- 공개 레포: https://github.com/chongdashu/gpt-5.2-demos (별 3, 라이선스 표시 None, 마지막 갱신 2025-12-12, 파일 36개)
- 접근·라이선스: 무료 레포(라이선스 없음)
- 링크: [Get the prompts](https://github.com/chongdashu/gpt-5.2-demos); [Watch the video](https://www.youtube.com/watch?v=j9hZbkqqvG8)
- 파일/내용 목록:
  - prompt.txt, plan.md
  - arcade-cursor/README.md (TS+Vite+Canvas, 5개 미니게임)
  - arcade-codex-cli/README.md
- 핵심:
  - 같은 아케이드 만들기 과제를 Cursor(GPT-5.2 plan mode)와 Codex CLI로 비교. 에이전트 도구 비교 영상 자료.
- 우리 관련도: 낮음

### 29. Claude Code skills collection
- 자료실: https://club.aioriented.dev/resources/claude-code-skills-that-work
- 형식: Skills / 분야: 에이전트 강화 / 구분: AI 도구·앱
- 도구 태그: Claude Code
- 영상: These Claude Code Skills Will Help Your App Stand Out (5 Dec 2025)
- 설명: Explore the reusable skills shown in the walkthrough.
- 상세 페이지의 「한 줄 사용법」: Open the resource and follow its setup instructions. The companion video shows how I use it in a real build.
- 공개 레포: https://github.com/chongdashu/cc-skills (별 29, 라이선스 표시 None, 마지막 갱신 2025-12-05, 파일 24개)
- 접근·라이선스: 무료 레포(라이선스 없음)
- 링크: [Get the skills](https://github.com/chongdashu/cc-skills); [Watch the video](https://www.youtube.com/watch?v=Xzivyr5wXQc)
- 파일/내용 목록:
  - frontend-design/SKILL.md
  - favicon-generator/SKILL.md (+scripts)
  - og-image-creator/SKILL.md (+references, scripts)
  - site-metadata-generator/SKILL.md (+references, scripts)
  - youtube-titles-thumbnails/SKILL.md
  - CLAUDE.md, README.md
- 핵심:
  - 「스킬은 철학·지침·안티패턴·변주 지침으로 구성」이라는 작성 틀을 설명한다. 웹사이트 메타데이터·파비콘·OG 이미지·썸네일용이라 Steam 상점 페이지 자료에는 직접 쓰기 어렵다.
- 우리 관련도: 낮음

### 30. Opus app experiments
- 자료실: https://club.aioriented.dev/resources/resource-RSDgBpe4pzA
- 형식: Prompts / 분야: 에이전트 강화 / 구분: AI 도구·앱
- 도구 태그: Claude, Cursor
- 영상: Claude Opus 4.5 - First Look (And Anthropic's Biggest Surprise) (24 Nov 2025)
- 설명: The prompts and code linked from the Opus 4.5 first-look video.
- 상세 페이지의 「한 줄 사용법」: Open the linked prompts, adapt them to your project, and follow the walkthrough for context.
- 공개 레포: https://github.com/chongdashu/cursor-opus-4.5-demos (별 0, 라이선스 표시 None, 마지막 갱신 2025-11-25, 파일 24개)
- 접근·라이선스: 무료 레포(라이선스 없음)
- 링크: [Open resource](https://github.com/chongdashu/cursor-opus-4.5-demos); [Watch the video](https://www.youtube.com/watch?v=RSDgBpe4pzA)
- 파일/내용 목록:
  - prompts/arcade-simulator.txt, prompts/image-brick-voxelizer
  - arcade-simulator/, image-brick-voxelizer/ (Vite+Three.js)
- 핵심:
  - Opus 4.5에 프롬프트 한 번으로 만든 데모 2개(아케이드 4게임, 이미지 복셀화). 한 번에 만든 결과물 예시.
- 우리 관련도: 낮음

### 31. AI face-follow app
- 자료실: https://club.aioriented.dev/resources/resource-jXc9zL2GPUI
- 형식: Source code / 분야: 에이전트 강화 / 구분: AI 도구·앱
- 도구 태그: Cursor, Claude Code
- 영상: I Built an AI Face-Tracking App With 0 lines of Code (Claude Code + Cursor) (19 Nov 2025)
- 설명: Build an interactive portrait using depth maps and generated gaze directions.
- 상세 페이지의 「한 줄 사용법」: Explore the original resource and its instructions. Follow the companion video when you want to see the process in action.
- 공개 레포: https://github.com/chongdashu/ai-face-follow-cursor (별 2, 라이선스 표시 MIT, 마지막 갱신 2025-11-19, 파일 50개)
- 접근·라이선스: MIT
- 링크: [Open resource](https://github.com/chongdashu/ai-face-follow-cursor); [Watch the video](https://www.youtube.com/watch?v=jXc9zL2GPUI)
- 파일/내용 목록:
  - App.tsx
  - components/AtlasGenerator.tsx, AtlasPreview.tsx, AtlasViewer.tsx
  - api/generate-gaze.ts, check-atlas-cache.ts, lib/imageHash.ts, kv.ts
- 핵심:
  - 초상화가 커서를 따라보게 하는 2.5D 시차 앱(깊이 맵 + 생성된 시선 방향 아틀라스, ONNX Runtime). 게임과 무관.
- 우리 관련도: 낮음

### 32. Codex CLI extensions
- 자료실: https://club.aioriented.dev/resources/resource-ecDV-MQl2N4
- 형식: Skills / 분야: 에이전트 강화 / 구분: AI 도구·앱
- 도구 태그: Codex, Claude Code
- 영상: Solve ALL Your Testing Needs With ONE Prompt | Claude Code, Codex CLI, TestSprite (19 Sept 2025)
- 설명: Explore the CLI extension and statusline linked in the testing walkthrough.
- 상세 페이지의 「한 줄 사용법」: Open the resource and follow its setup instructions. The companion video shows how I use it in a real build.
- 공개 레포: https://github.com/chongdashu/codex-extensions (별 74, 라이선스 표시 None, 마지막 갱신 2025-10-04, 파일 12개)
- 접근·라이선스: 무료 레포(라이선스 없음)
- 링크: [Get the skills](https://github.com/chongdashu/codex-extensions); [Watch the video](https://www.youtube.com/watch?v=ecDV-MQl2N4)
- 파일/내용 목록:
  - cdx/cdx.sh
  - cdx/plugins/profiles.sh, prompts.sh, resume.sh, update.sh
  - cdx/prompts/setup-fast-tools.md, cdx/smoke-test.sh, AGENTS.md, CHANGELOG.md
- 핵심:
  - Codex CLI용 bash 래퍼(프로필·프롬프트 관리·세션 재개). macOS·Linux 대상이라 우리 Windows 환경과 맞지 않는다.
- 우리 관련도: 낮음

## 5. 우리 프로젝트에 쓸 만한 것

기준: 우리는 **2D 픽셀(높은 탑다운 약 35°, 8방향) 던전 경영 + 함정 디펜스**를 웹 기술로 만들어 Steam에 낸다. 에셋은 Codex(원화)·PixelLab(픽셀·애니·타일·VFX·음악·효과음)·Higgsfield(영상·3D·소리)로, 화면 확인은 ego lite로 한다. 시제품은 Fable 5.2 레인에 전권을 준다.

자료실 전체가 **3D·플랫포머·벨트스크롤·러너** 위주라 장르가 직접 겹치는 항목은 없다. 아래는 장르와 무관하게 옮길 수 있는 것만 추렸다.

### 5.1 한눈에 보는 표
| 분야 | 자료 (번호) | 무엇이 쓸모 있나 | 우리가 이미 쓰는 것과 비교 | 판정 |
|---|---|---|---|---|
| 픽셀 에셋 (정면 그림 규율) | Game-ready pixel sprites (#16), AI character spritesheets (#17) | 「작은 네이티브 격자」를 만드는 프롬프트 규율: 큰 머리, 뭉툭한 실루엣, 8~12색, 장신구 금지, 크로마 초록(#00FF00) 단색 배경, 1024 정사각, 그림자 없음. 같은 조건에서 장식 많은 프롬프트는 170×168, 단순 프롬프트는 96×96으로 복구됨 | 우리 순서(Codex 정면 → PixelLab `image_to_pixelart` 96px)와 뼈대가 같다. 우리 「귀여움 기준」(T1·Q1: 큰 머리 치비, 깔끔한 외곽선, 밝은 색)이 이 규율과 일치한다. Codex 정면 프롬프트에 그대로 넣을 수 있다 | **채택 후보 (낮은 비용)** |
| 픽셀 에셋 (스냅 도구) | #16 `02-pixel-snap` | 가짜 픽셀을 진짜 격자로 되돌리는 오픈소스 Sprite Fusion Pixel Snapper(색 수 축소+격자 복구). 원본이 512 이하면 결과가 나쁨 | PixelLab `image_to_pixelart`가 같은 일을 한다. 스냅 도구는 **PixelLab 결과가 뭉개질 때의 대체 수단**으로만 메모 | 보류 (필요 시 시험) |
| 8방향 스프라이트 | Isometric sprite skills (#19) | 대각 방향이 동서남북보다 **16~30px 짧고 떠 있는** 문제를 **공통 가시 높이 + 공통 바닥 기준으로 정규화**해 해결(495/503). 모델이 「정확히 4포즈」를 무시하고 8포즈를 주면 깨끗한 부분만 결정적으로 큐레이션 | PixelLab `v3` 8방향 결과에서 방향별 가시 높이·바닥 위치를 **측정하는 검사**를 추가하는 근거. 우리는 PixelLab이 8방향을 가장 잘 뽑는다고 판정했지만 방향 간 크기 일치 검사는 아직 없다 | **채택 후보 (검사 항목)** |
| 애니메이션 | #16 `06-walk-cycle-i2v`, #17 | 걷기는 정지 이미지 모델로 안 되고 image-to-video(WAN 2.0/Seedance 2.0)로 만든 뒤 8~10프레임 선택. 투사체·증기 같은 효과는 캐릭터 시트에 굽지 않고 별도 에셋 | PixelLab `animate_character`가 방향별 애니를 직접 만든다. Higgsfield에도 Seedance가 있어 i2v 대안을 **비교 시험**할 수 있다. 어느 쪽이 나은지는 시험해 봐야 안다 | 보류 (비교 시험 후보) |
| 시트 규격·매니페스트 | #16 `08-runtime-normalize-and-align`, #13 Hero Quest, #14 Steampunk 템플릿 05 | 칸 256×256, 시트 1280×512(5×2), **발 기준선 고정**(가장 아래 불투명 행을 칸 바닥 y=255에, 가로 중앙 x=128), `manifest.json`(frameWidth/Height, columns, rows, frames, fps, anchor), 전체 색인 `public/assets/index.json`(로더 키·경로·프레임 w/h·수·fps·반복·변형) | 우리 `docs/ASSET_PIPELINE.md`의 `assets/manifest.json` 계획과 같은 방향. 칸 크기는 우리 픽셀(96px 계열)에 맞게 바꿔야 하지만 **필드 목록(프레임 크기·수·기준점·fps·반복)** 은 그대로 쓸 만하다 | **채택 후보 (형식 참고)** |
| VFX·타격감 | Streets of Vibes (#11) `fx.html`·`combat.html` | 히트 FX를 **크로마 아틀라스 한 장(임팩트 6종)** → 영상화 → **6프레임 200×200 스트립, 24fps 원샷**, 효과별 displayScale, 접촉 지점에서 한 번 재생, 히트스톱. 2.5D **깊이 문**: 몸·공격 상자를 바닥 발자국 사각형(x, 발Y±깊이반경)으로 투영해 겹침 하나로 판정 | 우리 이펙트 규칙(1배 픽셀, 정수 좌표, 원형·발광 없음, 강조색 하나)과 **만화 폭발 스타일은 충돌**한다. PixelLab `vfx_workbench`로 직접 그리되 「아틀라스 → 스트립 → 원샷 + 히트스톱」 **구조**만 가져온다. 깊이 문은 **내려꽂기 착지 충격이 주변 용사를 미는 범위 판정**에 쓸 수 있다(탑다운에서도 발자국 사각형이 읽기 쉬움) | 구조만 참고 |
| 소리 | Scrappy Yard (#2) `docs/audio/manifest.md` | ElevenLabs `music_v2`(force_instrumental), `eleven_text_to_sound_v2`(prompt_influence 0.6). **프롬프트 작성 요령**: BPM, 「loopable, no vocals」, 배제 문구(「no cartoon squeak / sad trombone」), 짧고 구체적인 소리 묘사. 파일·길이·바이트·트리거·프롬프트를 표로 남김 | 우리는 Higgsfield Mirelo(1초 0.25크레딧), PixelLab 효과음·음악을 쓴다. 도구는 겹치고 **매니페스트 표 형식과 프롬프트 요령만** 이식 가능. 에이전트는 소리를 못 들으니 라우드니스·스펙트로그램으로 점검했다는 사례(Retro del Sol)는 자동 검사에 참고 | 형식·요령만 |
| 에이전트 개발 순서 | Scrappy Yard (#2), Bramblekeep (#3) | **검토 1(방향 선택: 목업 몇 장) → 킥오프(그레이박스 짐 + 캐릭터 + 환경 병렬) → 검토 2(첫 조각을 직접 플레이) → 다듬기·포장·확인**. 킥오프 짐 계약(목적, 입력, 소유권, 레이아웃, 수락 기준, 증명 안 된 것), 에셋 계약 표(단위·원점·소스/런타임 폴더·상태 Proposed→Measured) | 이전 조사 `WORKFLOW_VIDEO_2026-11-13.md` 4.2의 A(목업 4장)·B(그레이박스)·C(인계 꾸러미)를 **문서 원문으로 뒷받침**한다. 새로 확인된 것은 목업 프롬프트 원문과 검토 1·2 단계 | **Fable 인계 꾸러미에 활용** |
| 에이전트에게 말하는 법 | Retro del Sol (#4) `LESSONS.md`·`PROMPTS.md` | 못 한 것을 원인 추측 없이 그대로 보고, 이상한 부위+원하는 느낌을 같이 말하기, 동작을 일어나는 순서대로 쓰기, 모르면 슬라이더와 「전부 끄기」 스위치 요청, 작은 것 하나를 끝까지 통과시킨 뒤 세트 | 우리 `CLAUDE.md` 「결과는 화면으로 보여 준다」「못 한 것은 그대로 적는다」와 같은 방향. 사용자→레인 지시문 틀로 쓸 수 있음 | 참고 |
| 캐릭터 짐·디버그 | Steampunk platformer (#14) 템플릿 05·06·08 | 한 번에 한 애니메이션을 중앙 격자에 확대해 보는 **캐릭터 짐**, 겹침 4색(흰 프레임 경계, 파랑 발자국, 초록 충돌, 빨강 공격 상자), 경계는 중심 기준 크기 변경·애니별 저장, 프로덕션 빌드에서는 숨김 | 우리 첫 시제품 판정 질문(손맛·마왕님 구출·함정 연쇄)을 눈으로 읽게 하는 도구. **ego lite로 캡처해 확인**하는 방식과 잘 맞는다 | **시제품 요구사항에 반영** |
| HUD 아트 | #14 템플릿 10 | HUD를 크로마 배경 + **단색 채움 마스크**로 그리고, 코드가 마스크를 지우고 실제 체력 채움을 아래에 그림(체력·마력 막대에 적합) | 우리 화면 참고 1·3(위에 날짜·돈, 아래에 마왕 얼굴·마력 막대)의 막대에 그대로 적용 가능. Codex 이미지 생성 + 크로마 키 | 채택 후보 |
| 웹 기술 | Phaser·Three.js·Rust/WASM+WebGPU 스타터, Vibe Jam starter pack (#18) | Phaser 3·4 + Vite + TS 에이전트 스킬(phaser-gamedev, phaser4-gamedev), 타일맵 스킬(tinyswords-tilemap), 서버 멀티플레이는 Colyseus | 우리는 웹(Vite+TS)이라는 것만 정했고 프레임워크는 미정. **스킬 파일을 읽어 Fable 레인에 참고용으로 줄 수 있다**(시제품 구현 방식은 Fable이 자유롭게 정한다는 결정 유지). 2D 렌더 선택지(Phaser)와 직접 짜는 Canvas/WebGL 중 무엇이 나은지는 판단하지 않는다 | 참고 |
| 출시·포장 | Scrappy Yard (#2) `release.md` | 포장 한 번 → 확인 → sha256 매니페스트로 동결 → 배포 스크립트가 다시 해시 확인. 깨끗한 worktree에서 릴리스. 대상 web(Vercel)·Wavedash·CrazyGames | **Steam·Electron·Tauri는 자료실 어디에도 없다.** 동결·해시·깨끗한 worktree 방식만 참고 가능. 웹 게임을 Capacitor로 iPhone에 올리는 흐름(#20)은 나중에 모바일로 옮길 때 참고 | 포장 도구 결정에는 도움 안 됨 |
| 에셋 관리 | #2·#3 에셋 계약, Retro del Sol 교훈 | 소스 불변·정리는 재실행 가능한 스크립트·런타임 폴더만 승격, 이름 붙은 부위로 고치기, 색 변형은 부위별 음영 교체 | 우리 `C:\ArcaneScratch`(캡처) / `C:\NewGameAssets`(에셋) 분리와 같은 취지. 「원본 보존 + 스크립트로 고치기」 규칙을 `docs/ASSET_PIPELINE.md`에 추가할 근거 | 참고 |
| 화면 확인(ego lite) | #2 `verification-and-delivery.md` | 자동 브라우저는 반드시 소리 끄기, **자기가 띄운 프로세스만 PID·포트로 끄기**, 실제 입력으로 시험, 캡처 지연 때문에 슬라이드인이 완료로 보이는 함정은 프레임별 추적, 릴리스는 깨끗한 사본에서 | 이미 우리 고정 규칙(`CLAUDE.md`)과 같다. 다른 에이전트와 한 컴퓨터를 나눠 쓸 때 이름으로 프로세스를 끄다 남의 서버를 죽인 사고 기록이 있어 우리 규칙의 근거 보강 | 확인됨 |
| 경쟁 도구 메모 | `retro-diffusion` 스킬(#18), Spriterrific | Retro Diffusion API는 `animation__8_dir_rotation`(80×80 고정), `animation__four_angle_walking`(48×48), `rd_pro__edit` 단계적 방식을 가진다. 스킬 자체가 「8방향 회전 프리셋은 첫 탐침으로만, 약하면 단계적 편집으로」라고 적는다. Spriterrific은 프롬프트→스프라이트시트 구독(500 무료 크레딧) | 둘 다 **PixelLab과 같은 범주**다. 우리 판정(PixelLab이 8방향을 가장 잘 뽑는다)을 바꿀 근거는 이 자료에 없다. 직접 시험하지 않았다 | 메모만 |

### 5.2 번호순 우선순위 (제안, 결정은 사용자)
1. **먼저 가져올 것(비용 적음):** ① #16의 프롬프트 규율을 Codex 정면 프롬프트에 합치기 ② #19의 방향 간 높이·바닥 정규화 검사를 PixelLab 8방향 결과에 적용(측정 스크립트) ③ #16·#13·#14의 매니페스트 필드를 `assets/manifest.json` 형식에 반영.
2. **Fable 인계 꾸러미에 넣을 것:** ① #2 목업 프롬프트 구조(한 장에 같은 순간의 데스크톱/폰 화면, 「실제 게임 캡처이지 박스아트·콘셉트아트 아님」, 카메라·HUD·화풍·금지 명시) ② #3 킥오프 짐 계약 틀(목적/입력/소유권/레이아웃/수락 기준/증명 안 된 것) ③ #14 캐릭터 짐과 디버그 겹침 4색 ④ #2 검토 1·2 단계.
3. **시험해 볼 것:** i2v 걷기(Higgsfield Seedance) vs PixelLab `animate_character` 품질 비교, 크로마 아틀라스 방식의 FX를 PixelLab `vfx_workbench` 구조로 재현.
4. **하지 말 것:** 아래 5.3.

### 5.3 쓰면 안 되거나 조심할 것
- **비상업 라이선스(CC BY-NC 4.0):** `Scrappy Yard`, `Bramblekeep`의 모델·소리·텍스처·UI 그림·설계 문서·교훈·프롬프트(`share/`, `docs/`, `game/public/assets`)는 비상업 한정이다. 우리는 Steam 판매가 목표라 **에셋과 글을 그대로 쓸 수 없다.** 아이디어와 구조만 참고한다. 코드(MIT)만 자유롭다.
- **라이선스 불명:** `Streets of Vibes`, `Hero Quest`, `Steampunk platformer`, `Vibe Fighter`, `Pirate beat ’em up` 등 LICENSE 없는 레포의 에셋은 권리가 불명이다. 쓰지 않는다. (우리 규칙: 남의 게임 재현 금지, 자산은 직접 만든 것·CC0·라이선스 확인된 것만.)
- **MIT 레포(`ai-pixel-snapped-game-sprites`, `ai-game-spritesheets`, `phaserjs-oakwoods`, `ai-face-follow-cursor`, `unreal-5.9-skill` 코드):** 프롬프트·스프라이트시트·스킬은 자유 사용 가능. 단 샘플 캐릭터(해적·해골)는 우리 게임과 무관하다.
- **Retro Diffusion 출력물:** 약관상 **AI 학습·평가에 쓸 수 없고**, `retro-del-sol-resources`의 모델은 에셋 팩으로 재판매할 수 없다.
- **Playwright 스킬:** `playwright-testing`, `phaserjs-oakwoods`의 테스트 패턴은 우리 규칙상 쓸 수 없다(playwright·헤드리스 크롬 금지, ego lite만).
- **채널 운영자의 상품 홍보:** 레포 README 곳곳에 유료 상품(VibeGameDev $349, BuilderPack, Spriterrific) 링크가 있다. 「유료 스킬이 이 과정을 자동화한다」는 문구는 홍보이고, 그 스킬(`gamedev-assets`, `animated-spritesheets`, `pixel-snapper`)의 실제 내용은 **확인하지 못했다.** 구매는 사용자 결정 사항이며 이번에 하지 않았다.
- **영상 속 비용 감각:** 이전 조사에서 V1은 API 가격 기준 약 415달러였다. 서브에이전트를 많이 쓰면 대화를 다시 읽는 비용이 커진다.

### 5.4 이전 조사(`WORKFLOW_VIDEO_2026-11-13.md`)와의 관계
- 영상 5편(V1~V5)과 이번 항목 대응: V1=#1 Unreal 스킬, V2=#16, V3=#6 Tidebreaker, V4=#2 Scrappy Yard, V5=#15 Pirate beat ’em up.
- **이번에 새로 확인한 것:** ① 목업 프롬프트 원문(prompt-A~D) ② 킥오프 짐 문서와 계약 템플릿(`docs/templates/`) ③ 검토 1·2 단계 협업 파이프라인 ④ 프롬프트 규율의 수치 근거(96×96 vs 170×168) ⑤ 런타임 시트·매니페스트 사양 ⑥ 8방향 정규화 교훈 ⑦ FX 제작 구조 ⑧ 프롬프트 템플릿 11개(Steampunk, 캐릭터 짐 등).
- **여전히 못 본 것:** `1-premise.md`~`4-slice.md` 템플릿 자체(비공개 `AIOriented/vgd-wasm-game-template`)와 VibeGameDev 회원 전용 내용. 이전 문서의 4.2 후보(A 목업 4장, B 그레이박스 동시 진행, C 인계 꾸러미, D 픽셀 파이프라인 시험)는 그대로 유효하고, 이번 자료는 **C와 D를 구체화**한다. 결정은 사용자 몫이다.

## 6. 확인하지 못한 것
- **로그인 이후 영역은 모두 읽었다.** 단 자료실 본문은 요약과 링크가 전부이고, 파일 내용은 GitHub에 있다. 자료실 안에 별도 파일 뷰어나 다운로드 버튼은 없었다(「Get the skill」 등은 GitHub로 나가는 링크).
- **GitHub 레포는 문서(`.md`·`.txt`)만 받았다.** 레포마다 문서 수 상한(80개)이 있고 `bramblekeep`(904파일)·`scrappy-yard`(469파일)·`vibejam-starter-pack`(308파일)은 일부만 받았다. 코드 파일(`.ts`, `.rs`, `.lua`, `.sh` 등), 이미지·GIF·오디오·GLB·ZIP은 받지 않았다. 파일 목록은 `_TREE.txt`에 전부 있다.
- **PDF 본문:** `hero-quest/prompts.pdf`, `vibe-fighter/prompts.pdf`(프롬프트 레시피)는 읽지 않았다.
- **`streets-of-vibes/share/html/`:** `fx.html`, `combat.html`, `spriterrific.html`, `scripting.html`은 태그를 지운 텍스트로 받아 `fx`·`combat`만 읽었다(`spriterrific`, `scripting`은 미정독). `prompts.html`·`main.html`(각 약 8MB)은 받지 않았다. 페이지 내 접힘 요소나 스크립트로 그려진 내용은 놓쳤을 수 있다.
- **`retro-del-sol-resources`:** `LESSONS.md`는 정독했고 `PROMPTS.md`는 15개 제목만, `models/README.md`는 앞부분만 봤다.
- **`bramblekeep`:** 영상이 약속하는 「15 lessons」가 정확히 어느 파일인지 확정하지 못했다(`learnings/` 세션 기록으로 보임, 제목만 확인).
- **유료·비공개:** VibeGameDev 회원 영역(스킬 26개, 소스 20개, 튜토리얼 본문, 디스코드), 비공개 템플릿 레포, 단계별 튜토리얼의 시작 브랜치. 가격은 공개 페이지 기준이며 바뀔 수 있다.
- **영상:** Videos 53개는 제목·날짜만 정리했다. 이번에 영상 본문은 보지 않았다(이전 조사에서 5편만 봄).
- **데모 게임 플레이:** Wavedash·Vercel 데모는 열어 플레이하지 않았다. 그래서 「플레이어가 좋아했다」 같은 영상 속 주장은 검증하지 않았다.
- **PixelLab 대비 품질:** Retro Diffusion·Spriterrific·이 자료의 파이프라인은 **직접 시험하지 않았고**, 사이트가 보여 주는 쇼케이스만 읽었다. 5장의 비교는 문서 근거이며 품질 판정이 아니다.
- **라이선스 해석:** 레포에 적힌 문구를 옮긴 것이며 법률 검토가 아니다. 상업 출시 전 필요하면 운영자에게 문의(`vibegamedev.com`)가 필요하다.
- **자료실 항목의 자체 날짜:** 사이트가 보여 주지 않아 연결된 영상의 게시일로 대신했다.
- **쓴 계정 상태:** `Saved`는 0개였고 저장·좋아요를 하지 않았다. 로그인은 이메일 코드로 했다(사용자가 전달).

## 부록 A. Videos 53개 (이름만)
`/videos`에 보이는 목록 그대로다. 「자료실 연결」이 「1 resource」인 항목은 위 32개 중 하나로 이어지고, 「Watch the walkthrough」는 자료 없이 영상만 있다. (자료실 31개 연결 줄은 항목이 2개 연결된 영상이 있어 32개와 맞춘다.)

| # | 게시일 | 자료실 연결 | 제목 |
|---|---|---|---|
| 1 | 12 Nov 2026 | 1 resource | Making Games With Claude Fable 5.2 & Unreal Engine 5.9 Is... UNREAL (Steal My Skill!) |
| 2 | 6 Nov 2026 | 1 resource | Is GrokBot The BEST Harness For Building Games? |
| 3 | 30 Oct 2026 | 1 resource | I Built (& Launched) An Online Multiplayer Game With GPT 6.1 Terra |
| 4 | 21 Oct 2026 | 1 resource | Retro Diffusion Does 3D Now, So I Made a Game With It (Opus 5.5 + GPT 6 Astra) |
| 5 | 15 Oct 2026 | 1 resource | I Built An Online Multiplayer Game With Gemini 4 ARGON |
| 6 | 13 Oct 2026 | 1 resource | I Vibe Coded A Platformer With Claude Opus 5.5... Players LOVED It (Full Workflow) |
| 7 | 9 Oct 2026 | 1 resource | Here's How I Build Games With Smaller/Cheaper Models (Claude Haiku 5.5, GPT 6.1 Sol) |
| 8 | 2 Oct 2026 | 1 resource | I Battle Tested Claude Sonnet 5.5 For My Latest Game (Full Workflow) |
| 9 | 25 Sept 2026 | 1 resource | I Built (And Shipped) a 3D Game With Claude Opus 5.5 (Full Workflow) |
| 10 | 17 Sept 2026 | Watch the walkthrough | It's Never Been EASIER To Vibe Code Unity & Unreal Games - Here's How. (Astra, Fable 5.1, Blender) |
| 11 | 4 Sept 2026 | 1 resource | FABLE 5.1 Is Here And It's PERFECT For Vibe Coding Games (FULL Unity + Blender Workflow) |
| 12 | 14 Aug 2026 | Watch the walkthrough | Grok 4.6 is INSANE for Vibe Coding Games (Cursor + Unity + Blender) |
| 13 | 7 Aug 2026 | Watch the walkthrough | Opus 5 Is AMAZING for Building 3D Games - Unity CLI + Gauntlet Loop |
| 14 | 23 Jul 2026 | Watch the walkthrough | You Can Now EASILY Vibe Code Games With Unity (Unity CLI) |
| 15 | 18 Jul 2026 | Watch the walkthrough | Grok Is Becoming the Best AI for Game Dev - I'm Going All In (Grok 4.5, Grok Imagine, Grok Build) |
| 16 | 16 Jul 2026 | Watch the walkthrough | I Built Paper Mario With Kimi K3, Grok Build & Claude Code... Here's How It Did. |
| 17 | 26 Jun 2026 | 1 resource | Build a Streets of Rage Game with AI (Custom Sprites, Animations, VFX) - Claude Code & Opus 4.8 |
| 18 | 19 Jun 2026 | Watch the walkthrough | Create a Monkey Island Game with AI - Art, Puzzles & Voice Acting (Claude Opus 4.8, Fable 5, Cursor) |
| 19 | 5 Jun 2026 | 1 resource | Vibe Coding an Entire Street Fighter Game With AI (Cursor, Codex, Opus 4.8) |
| 20 | 29 May 2026 | 1 resource | Turning One Image Into a Playable iOS Game With AI - Full Tutorial (Step-by-Step) |
| 21 | 22 May 2026 | 1 resource | Vibe Code a Steampunk Platformer Game and Sprites With AI - Here's How. |
| 22 | 15 May 2026 | 1 resource | Vibe Code a Complete 2D Beat 'Em Up Game From Scratch - Full Tutorial (Codex, Phaser, Images 2.0) |
| 23 | 8 May 2026 | 1 resource | Stop Generating Fake Pixel Art Game Sprites - Full Workflow (GPT Image 2.0, Nano Banana 2, Codex) |
| 24 | 1 May 2026 | 1 resource | Create 2D Game Characters Using AI - Full Guide (GPT Images 2.0, Nano Banana 2, Seedance 2.0) |
| 25 | 24 Apr 2026 | Watch the walkthrough | I Replaced My Entire Vibe Coding Dev Stack With Warp (GPT 5.5, Opus 4.7) |
| 26 | 17 Apr 2026 | Watch the walkthrough | From Single Player to Multiplayer With One Skill - Opus 4.7, GPT 5.4, Claude Code, Codex, Colyseus |
| 27 | 10 Apr 2026 | 1 resource | How To Vibe Code Your First Game for levelsio's $35k Vibe Jam (Codex, Claude Code, Cursor) |
| 28 | 27 Mar 2026 | 1 resource | I Recreated Final Fantasy Tactics Sprites With AI (GPT Image 1.5, Nano Banana 2, Codex, Claude Code) |
| 29 | 20 Mar 2026 | Watch the walkthrough | How To Generate Consistent Game Assets with AI - GPT 5.4, Sora 2, Image 1.5, Codex CLI |
| 30 | 6 Mar 2026 | Watch the walkthrough | I Vibe Coded a Final Fantasy Tactics Game in 7 Days - Codex & Claude Code (GPT 5.4,, 5.3, Opus 4.6) |
| 31 | 27 Feb 2026 | Watch the walkthrough | Claude Code Remote Control is here... But Has A Problem. Here's How To Fix it. |
| 32 | 18 Feb 2026 | 1 resource | Skip Claude / Codex / Cursor Web. Warp Just Changed Cloud Agents Forever (Oz) |
| 33 | 13 Feb 2026 | 1 resource | Ditch Unity: How I Vibe Code 3D Games With AI - Full Tutorial (Codex CLI, Claude Code, Cursor) |
| 34 | 30 Jan 2026 | 1 resource | I Vibe Coded an iPhone Game Without Opening Xcode (Claude Code + Kimi K2.5) |
| 35 | 23 Jan 2026 | 1 resource | Vibe Coding 2D Games with Claude Code & Agent Skills (Full Tutorial) |
| 36 | 9 Jan 2026 | 2 resources | How I Vibe Code 3D Games Using Claude Code Skills (Full Tutorial) |
| 37 | 1 Jan 2026 | Watch the walkthrough | A Message to Builders Entering 2026 |
| 38 | 19 Dec 2025 | 1 resource | Steal This Nano Banana PRO Claude Code Skill For Your Next App |
| 39 | 19 Dec 2025 | 1 resource | Why Gemini 3 Flash Fails to One Shot Apps (And How to Fix It) |
| 40 | 12 Dec 2025 | 1 resource | Testing GPT 5.2 in Cursor + Codex CLI (Spoiler: They Are Different) + First Impressions vs Opus 4.5 |
| 41 | 5 Dec 2025 | 1 resource | These Claude Code Skills Will Help Your App Stand Out |
| 42 | 24 Nov 2025 | 1 resource | Claude Opus 4.5 - First Look (And Anthropic's Biggest Surprise) |
| 43 | 21 Nov 2025 | Watch the walkthrough | Warp 3.0 is a Game Changer for AI Devs - Here's Why |
| 44 | 19 Nov 2025 | 1 resource | I Built an AI Face-Tracking App With 0 lines of Code (Claude Code + Cursor) |
| 45 | 12 Nov 2025 | Watch the walkthrough | Goodbye Claude Code MAX... Kimi K2 THINKING Is All You Need |
| 46 | 29 Oct 2025 | Watch the walkthrough | Claude Code SKILLS ... Anthropic's Most Important Update Yet |
| 47 | 29 Oct 2025 | Watch the walkthrough | Trying Cursor 2.0 After Months on Claude Code & Codex ... First Impressions |
| 48 | 23 Oct 2025 | Watch the walkthrough | Ship from Anywhere: Claude Code Web + iOS Mobile (and a Secret Command!) |
| 49 | 10 Oct 2025 | Watch the walkthrough | Agent Builder Is a Game Changer … (AgentKit, ChatKit, Next.js Full Tutorial) |
| 50 | 3 Oct 2025 | Watch the walkthrough | Claude Sonnet 4.5 Is HERE… But How Good Is It REALLY? (Claude Code 2.0) |
| 51 | 29 Sept 2025 | Watch the walkthrough | Claude Sonnet 4.5 + IMAGINE with Claude - First Look |
| 52 | 26 Sept 2025 | Watch the walkthrough | Codex Built 3 Apps In Parallel... While I Drank Coffee (Codex CLI, IDE, Web) |
| 53 | 19 Sept 2025 | 1 resource | Solve ALL Your Testing Needs With ONE Prompt | Claude Code, Codex CLI, TestSprite |
