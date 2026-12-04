# AI 2D 캐릭터 — 실제 개발자·유저 사례 조사 (2026-11-14)

조사 범위: 웹 검색과 공개 페이지 읽기만 했다. 로그인·구매·게시·댓글은 하지 않았다. 직접 시험한 것은 없다.
앞선 조사: `docs/research/ILLUST_SPRITE_PIPELINE_2026-11-14.md`(공식 문서·대표 레포 위주). 이 문서는 그 빈칸인 「실제로 만든 사람들의 경험」을 채운다.

**출처 표시 규칙**
- 표시 없음: 원문을 직접 열어 읽었다.
- 「검색 요약」: 검색 결과 요약만 봤고 원문 본문은 못 읽었다.
- 「원문 미확인」: 원문을 열려고 했으나 막혔다(403·429·잘림).
- 「업체 글」: 도구 회사가 쓴 사례라 홍보 성격이 있다.

**막힌 곳(중요):** 이 환경에서는 **Reddit 전체가 막혀 있다**(reddit.com 검색 거부, old.reddit·redlib 미러 모두 403·접속 거부). 그래서 r/gamedev·r/IndieDev·r/aigamedev·r/StableDiffusion·r/godot 글은 한 건도 원문을 읽지 못했다. X(트위터)도 검색에 개별 글이 잡히지 않았다. 대신 itch.io 데브로그, Hacker News, 디시·에펨코리아, 개발자 블로그, 게임 언론 기사로 채웠다.

---

## 요약 5줄
1. **「정지 그림 + 코드 움직임」은 잡몹에는 통하고, 주인공급에는 「통째 흔들기」만으로 부족하다는 사례가 둘 있다.** Bullet Girl(Steam 2026-04)은 적을 2프레임 + Godot 트윈 찌그러짐으로 버텼지만 아군은 2프레임이 「매우 부자연스러워」 프레임을 늘렸다. Codex Mortis(Steam 2025-12)는 캐릭터 애니메이션이 실패해 셰이더 흔들기로 대신했고, 유저에게 「애니메이션도 없이 정지 그림이 비틀거린다」는 말을 들었다.
2. **영상 생성 → 프레임 방식은 탐색용으로는 쓰이지만 최종 애니메이션에서는 버려지는 경우가 반복된다.** Where The Arc Falls는 색이 흘러가고 조명이 흔들리고 작은 깜빡임이 지워지지 않아 **부위별 그림 + 메시 + 뼈**로 다시 만들었다. Bullet Girl도 Veo는 탈락, Seedance 2.0은 손작업이 많다고 했다.
3. **일관성을 지킨 사람들의 공통점은 「사람이 만든 기준」을 계속 넣었다는 것이다.** 기준 그림을 참조로 매번 넣기(Rosebud: 참조가 실제로 전달되는지까지 확인), 한 장에 캐릭터 1명(Nano Banana Pro 실전 글), 자기 작가 그림 20→100장으로 자체 모델 학습(Bobium Brawlers), 스케치 + ControlNet + 옷 레이어(Under Two Skies). 「AI 대 사람 손질 비율」을 숫자로 밝힌 출처는 못 찾았다.
4. **유저 반발은 「보이는 곳의 AI」와 「나중에 들킨 AI」에 집중된다.** Jurassic World Evolution 3(배경 직원 초상화 → 삭제), Clair Obscur(임시 텍스처 누락 → 상 박탈), Vapor World(AI 컷신 → 리뷰 36% → 원래 컷신 복구). 반대로 동방 20편은 배경 일부 AI를 Steam에 공개했고 게임은 「압도적 긍정」을 받았다(단, 다른 판매처에 공개 안 해서 비판).
5. **통계는 AI 공개 게임이 불리하다고 말한다.** 2026-10 Next Fest에서 전체 34.6%가 AI를 공개했지만 상위 25개 데모는 8%뿐이었다. 3년 전수 조사에서 AI 게임이 리뷰 100개에 닿는 비율은 비AI의 약 55%였고, 실패작일수록 공개문에 「아트」를 적었으며 성공작은 「사람이 검수했다」고 길게 적었다. Steam은 2026-01부터 **플레이어가 보는 콘텐츠만** 공개 대상으로 좁혔다.

---

## 1. 사례 표 — 만드는 법

| # | 사례 (형태·날짜) | 도구·순서 | 일관성 | 애니메이션 | 실패 | 링크 |
|---|---|---|---|---|---|---|
| 1 | **Bullet Girl: Zombie Defense** (Steam 출시 2026-04-28, Godot 4.6, 픽셀 타워 디펜스, 유닛 10종) 「업체 글」 | 영상 도구 3개를 차례로 시험: Google Veo → Seedance 2.0 → Ludo(최종) | 유닛당 5프레임(걷기 2·공격 2·피격 1)으로 장수를 줄임 | **적: 2프레임 + Godot 움직임 셰이더 + 이동 트윈에 살짝 찌그러짐·늘어남**으로 뻣뻣함을 가림. **아군: 2프레임 걷기가 「매우 부자연스러워」 프레임을 더 생성.** 피격 1장, 죽음은 페이드아웃 | Veo: 걷기 주기가 깨끗하지 않고 원치 않는 움직임, 하루 3회 제한. Seedance: 품질은 좋으나 영상→캡처→배경 제거→시트 조립이 전부 손작업. 공격 동작은 들쭉날쭉해 깨끗한 것만 쓰고 나머지는 손으로 처리 | https://ludo.ai/blog/indie-spotlight-bullet-girl-zombie-defense , https://store.steampowered.com/app/4609110/BULLET_GIRLZOMBIE_DEFENSE/ |
| 2 | **Codex Mortis** (Steam 데모 2025-12, 탄막 로그라이트, 「100% AI 제작」 주장) | 그림: ChatGPT(일반 채팅). 애니메이션·셰이더·게임 로직: Claude Code. 엔진 없이 약 3개월 | 「화풍 통일이 까다로웠지만 GPT가 내가 좋아하는 스타일을 세션 사이에도 기억했다」(개발자) | **「캐릭터 애니메이션이 잘 안 돼서 셰이더 기반 흔들기(wobbling)를 대신 썼다」** | Steam 포럼: 「조종하는 캐릭터에 애니메이션이 아예 없고 **정지 그림으로 비틀거린다**」. 평론: 화풍이 따로 놀고 애니메이션이 기초적. 데모 리뷰 「복합적」 | https://gigazine.net/gsc_news/en/20251215-codex-mortis , https://www.pcgamer.com/games/roguelike/this-roguelite-claims-to-have-the-dubious-honor-of-being-the-worlds-first-fully-playable-game-created-100-percent-through-ai-in-a-milestone-for-slop-everywhere/ , https://www.tweaktown.com/news/109355/codex-mortis-is-a-100-ai-made-roguelite-bullet-hell-and-its-proving-divisive-as-hell-too/index.html (검색 요약) |
| 3 | **Where The Arc Falls** (itch 무료 데모, 2026, 1인) | 처음: 영상 생성 모델에 **시작·끝 프레임**을 넣어 걷기 등 시제품 → 나중: Spine에서 전부 다시 만듦 | 부위마다 따로 그린 그림을 조립. 시트에 전신을 매 칸 반복하지 않음 | **부위 그림 → 부위마다 메시 → 뼈에 붙이고 가중치 → 다리 IK를 놓고 걷기를 돌리며 조절.** 8방향은 리그 방향을 섞어 부드럽게 돌림. 얼굴 표정, 연기·불 효과 추가 | 영상 방식: **색이 시간에 따라 흘러가고, 조명이 흔들리고, 작은 깜빡임이 안 지워짐** → 최종에는 못 씀(탐색에는 유용). 부위 그림이 AI인지 손그림인지는 글에 없음 | https://zachimann.itch.io/where-the-arc-falls/devlog/1763850/giving-the-characters-a-life-of-their-own |
| 4 | **Rosebud AI — Unciv 모드 에셋 파이프라인** (블로그 2026-03-20, 아이콘 365개 + 유닛) | Gemini 이미지 편집(fal.ai) + 참조 스프라이트 → 배경 제거 → BiRefNet → 자동 검증 | 참조 그림은 **CDN URL로** 넣어야 실제로 반영됨(base64는 무시돼 결과가 다 똑같았음). 유닛 본체 + 색 마스크 2장을 **한 장(3칸)으로 한 번에** 생성해 층끼리 어긋나지 않게. 아이콘은 3×3 격자로 묶어 9배 절약 | 다루지 않음 | 투명 부분이 검게 보여 참조를 **마젠타 배경에 깔고** 넣음(흰 배경은 나중에 분리가 불안정). 「그림자 없음」을 안 넣으면 어두운 테두리. 전역 색 문턱은 보라·차가운 색 캐릭터를 지움 → **네 모서리에서 flood fill**. BiRefNet이 **완전히 투명한 334바이트 PNG**를 정상처럼 내놓음 → 「5000바이트 이상 + 알파 평균 0.1 이상」으로 검사. 병렬 작업이 같은 임시 파일을 덮어씀 → `mktemp` | https://rosebud.ai/engineering/building-ai-asset-pipeline |
| 5 | **Nano Banana Pro로 캐주얼 모바일 게임 스프라이트** (개인 블로그 2026-03-07, 옷 48장·캐릭터 26장) | 프롬프트로 시트 생성 → HSV 크로마키 → 가장자리 살짝 부드럽게 → 내용 기반 자르기 → 자동 트림 → 128px로 축소 → 색 변형 미리 생성 | **한 장에 캐릭터 1명(많아야 2명)**, 한 줄 3~6개·2~3줄까지. 「복잡할수록 화풍 일관성이 떨어진다」. 호출끼리 비율은 여전히 조금 다름 → 다시 뽑기를 계획에 넣음 | 대기·걷기 프레임을 시트로 만들었다는 언급뿐(재생 방식 설명 없음) | 알파 출력 안 됨(투명 요청 → 체크무늬·흰·검정). 검은 배경은 검은 외곽선과 섞여 실패. **고른 격자 자르기 실패**(한 줄 6개·다음 줄 5개 → 두 자세가 한 칸에 합쳐짐). 실행 중 CSS 색 입히기는 작게 보면 바래 보임. **해결: 배경 #00FF00 + 모든 스프라이트에 흰 외곽선 2~3px(「가장 중요한 한 줄」)**, 「스프라이트에 초록 금지」 | https://roboticape.com/2026/03/07/generating-game-sprites-with-gemini-image-generation-nano-banana-pro-lessons-learned/ |
| 6 | **Bobium Brawlers** (Studio Atelico, 모바일 카드·주사위 대전, 인터뷰 2026-08-31) | 자기 작가가 생물 약 20장을 그림 → 그 그림만으로 이미지 모델 학습 → 플레이 시험 → 빈 곳을 작가가 더 그려 재학습(지금까지 약 100장) | **자사 작가 그림만으로 학습**. 체크리스트(해야 할 것·금지)로 통계 평가 | 다루지 않음 | 과일반화: 학습 자료의 용이 보라색 하나뿐이라 **모든 용이 보라색**, 생물에 눈을 자꾸 빠뜨림. 너무 꽉 묶으면 결과가 뻣뻣해짐 → 「통제와 다양성 사이의 긴장이 가장 어려운 교훈」 | https://80.lv/articles/interview-new-indie-game-uses-local-ai-model-trained-entirely-on-studio-s-own-artists |
| 7 | **Under Two Skies** (itch 비주얼노벨, 데브로그 2025-11-23, 캐릭터 30명 이상 계획) | 손 스케치 + ControlNet + 「레이어 기법」(순서는 안 밝힘) | 「무작위를 피하는 것이 핵심」. **옷을 별도 레이어로** 생성해 기본 몸을 유지한 채 옷만 갈아입힘 | 언급 없음 | 언급 없음(미완성 미리보기) | https://memoriabit.itch.io/under-two-skies/devlog/1122725/devlog-6-characters |
| 8 | **디시 인디게임개발 갤 「ai그림을 게임에 슬슬 쓸 수 있을꺼 같음..」** (2025-10-27) | AI 그림 → AI 영상 → 프레임 쪼개기. NovelAI 캐릭터 참조 기능으로 형태 고정. 중고 3090으로 LoRA 학습 구상 | 캐릭터 참조 기능 + LoRA | 영상 프레임 | 「완벽하진 않음」. 제자리 돌기 같은 어려운 동작은 안 되고, 2D 게임은 한 방향 걷기·뛰기가 대부분이라 쓸 만해졌다는 판단. 댓글 33개는 페이지에서 안 보임 | https://gall.dcinside.com/mgallery/board/view/?id=game_dev&no=197077 |
| 9 | **Hacker News 「Show HN: AI game animation sprite generator」** (2025 추정, 162점) — 개발자 댓글 | 그림 1장 → 동작 선택 → 스프라이트 시트 | nurettin: 「모든 애니메이션에서 **비늘·장비가 사라진 걸 프레임마다 손으로 고쳐야** 한다. 그래도 시간은 크게 준다」 | 생성 프레임 | 「내 캐릭터랑 하나도 안 닮았다」, **슬라임 같은 비인간형은 실패**, 배경이 떨리고 프레임마다 디테일이 사라짐, 「AI 특유의 뿌연 느낌」. 작게 쓸 거면 크게 뽑아 줄이는 게 낫다는 조언. 「AI 그림 게임은 알면서 안 산다」는 댓글도 | https://hn.svelte.dev/item/44204181 |
| 10 | **Little Greyhill** (itch, 2026) | **사람(개발자와 친구)이 먼저 디자인·그림 → AI로 손질·후처리** | 사람 그림이 기준 | 언급 없음 | 유저가 「AI냐, 작가 누구냐, AI 아니면 정말 잘 그렸다」고 물음 → 개발자가 순서를 밝힘 | https://itch.io/post/16982656 |
| 11 | **Fur Or Fraud** (itch, 2026) | **AI 임시 캐릭터 → 손그림으로 전부 교체**(표정 시트 스케치 → 밑색 → 마무리) | 표정 시트로 성격·비율·자세 일관성 | 언급 없음 | 「AI보다 느리지만 **품질 차이가 엄청나다**」, 손그림이 게임에 더 뚜렷한 개성을 준다 | https://purrandhowl.itch.io/fur-or-fraud/devlog/1474606/hand-drawn-assets-progress |
| 12 | **에펨코리아 「AI로 게임 만들어서 스팀에 출시해본 이야기 2」** (2026-05-12, 출시 전날) | 그림은 직접 그리거나 AI로 뽑아 포토샵으로 다듬음. 소리도 AI | 언급 없음 | 언급 없음 | 그림보다 「데모 통계로 보니 초반이 재미없었다」가 핵심 교훈. Steam 검수에 최소 3주 여유. 댓글에서 AI 고지 여부 논쟁(작성자 답 없음) | https://www.fmkorea.com/best/9817421081 |
| 13 | **Sinathir** (itch, 탑다운 RPG 육성, 약 3년 전 — **오래된 사례**) | Stable Diffusion img2img | 같은 설정으로도 결과가 크게 달라 **캐릭터에는 AI를 포기**(「일관성이 아주 중요」, 「재미없다」) | 해당 없음 | 큰 질감은 못 쓰지만 32×32로 줄이면 질감은 쓸 만함 | https://quentinwh.itch.io/sinathir/devlog/483461/sinathir-and-ai |

### 1.1 부위 분리 도구 — 실제로 써 본 사람의 기록

| 도구 | 써 본 결과 | 링크 |
|---|---|---|
| **See-through** (SIGGRAPH 2026) 실사용기 (2026-04-01, 07-12 갱신) | RunPod RTX PRO 6000에서 추론 **2분 5초**, 전체 약 6분, 계산비 약 $0.17. 23부위 PSD, 얼굴을 눈썹·속눈썹·흰자·눈동자·입·코로 나눔(Qwen-Image-Layered보다 얼굴이 잘게 나뉨), 가려진 부분도 꽤 채움. **깨지는 곳:** 옆으로 묶은 머리(포니테일)는 분류 항목이 없어 뒷머리에 합쳐지고 머리 자르기 단계에서 잘림, 신발이 PSD에서 빠짐, 검은 타이츠가 투명 배경에서 사라져 보임. **「강한 SD(치비) 변형·깨진 인체 비율」은 약할 것이라고 적었지만 시험은 안 함.** 「자동 PSD 초안 생성기로 생각하라」, 「제일 좋은 그림부터 넣지 마라」 | https://lilting.ch/en/articles/see-through-anime-layer-decomposition |
| **Bunraku** (칭화대 등, 2026-07 추정) | 그림 1장 → 순서 있는 RGBA 레이어(가려진 곳 채움) → 레이어마다 삼각형 메시 → 정점 변위를 한 번에 예측 → Live2D 런타임. **「덜 나뉜 레이어 묶음은 가만히 있을 땐 그럴듯하지만 움직이면 떨어져 나간다.」** 정면 A자세 위주로 학습, 동시에 움직이는 매개변수는 데모에서 4개(6개면 레이어가 벌어짐). 가중치 공개·라이선스 표기 없음 | https://bunraku-live2d.github.io/ |
| **spine-animation-ai** (GenielabsOpenSource, 2026) — 기법만 참고 | **Gemini에게 캐릭터를 「부위를 펼쳐 놓은 아틀라스」로 다시 그리게 한 뒤** OpenCV 연결 성분으로 부위 PNG를 잘라냄 → SIFT·템플릿 매칭으로 원래 그림 위 위치를 찾음 → 가림 분석으로 그리는 순서 → Spine JSON. 스타일이 강한 그림은 특징점이 적어 템플릿 매칭에 기댐. **라이선스 PolyForm Noncommercial**이고 출력이 Spine이라 우리는 코드를 쓰지 않는다. 「이미지 모델에게 부위 펼친 그림을 그리게 한다」는 발상만 참고 | https://github.com/GenielabsOpenSource/spine-animation-ai |

---

## 2. 사례 표 — 유저 반응과 Steam 규정

### 2.1 Steam AI 공개 규정 (2026-01 개정)
- 2026-01-16~17 무렵 Valve가 공개 양식을 고쳤다. **플레이어가 소비하는 AI 생성 콘텐츠**(최종 그림·소리·글 등)와 **게임 실행 중 생성되는 콘텐츠**만 공개 대상이다. 코딩 보조 같은 개발 도구는 대상이 아니다(양식 문구: 「Efficiency gains through the use of these tools are not the focus of this section.」 — 기사 인용, 「검색 요약」).
  - https://www.pcgamer.com/software/ai/steam-updates-ai-disclosure-form-to-specify-that-its-focused-on-ai-generated-content-that-is-consumed-by-players-not-efficiency-tools-used-behind-the-scenes/ (검색 요약)
  - https://videogameschronicle.com/news/valve-has-significantly-rewritten-steams-rules-for-how-developers-much-disclose-ai-use (검색 요약)
- 국내 개발자 의문(디시 2026-06-03): 「AI로 뽑고 사람이 크게 고친 것(후보정)을 어떻게 보는지 공지에 없다」. 댓글 경험담은 페이지에 안 보였다. https://gall.dcinside.com/mgallery/board/view/?id=game_dev&no=215410
- **우리 해석(제안, 법률 판단 아님):** 게임에 들어가는 캐릭터 그림을 AI로 만들었다면 사람이 손질했더라도 공개하는 쪽이 안전하다. 아래 2.2의 반발 사례 대부분이 「안 밝혔다가 들킴」이다.

### 2.2 반발·수용 사례

| 사례 | 무엇에 AI를 썼나 | 어떻게 드러났나 | 결과 | 링크 |
|---|---|---|---|---|
| **Jurassic World Evolution 3** (Frontier, 2025-06) | **배경 직원(과학자) 초상화**만 | Steam 페이지의 AI 공개 문구를 팬들이 발견 | 주인공도 아닌 배경 초상화였는데도 반발 → 「과학자 초상화에 생성형 AI를 쓰지 않기로 했다」며 삭제, 공개 문구도 내림 | https://www.pcgamer.com/games/sim/bullying-works-once-again-jurassic-world-evolution-3-is-ditching-its-ai-generated-scientist-portraits-after-receiving-backlash-for-sparing-the-wrong-expense/ (검색 요약) |
| **Clair Obscur: Expedition 33** (2025-12) | 2022년에 잠깐 쓴 **임시 텍스처**가 출시판에 몇 개 남음(출시 5일 안에 제거) | 출시 후 확인 | Indie Game Awards가 올해의 게임·데뷔작 상을 **박탈**. 주최 측: AI 에셋 자체보다 **후보 신청 때 밝힌 것과 나중에 확인된 것의 차이**가 문제 | https://www.engadget.com/gaming/the-indie-game-awards-snatches-back-two-trophies-from-clair-obscur-over-its-use-of-generative-ai-164730842.html (검색 요약) |
| **Vapor World: Over The Mind** (ALIVE Inc, 약 5명, 앞서 해보기 2026-08-19, 찜 약 10만) | 엔진으로 만든 컷신을 **AI 생성 컷신으로 교체**(자체 결과물이 기준에 못 미친다고 판단). 목소리도 AI. Steam에 공개는 했음 | 첫 컷신에서 캐릭터 모델이 들쭉날쭉한 것을 유저가 지적(가장 도움 된 리뷰) | 출시 리뷰 64개 대부분 부정(약 36%) → 「다시는 AI 컷신을 쓰지 않겠다」, **원래 손으로 만든 컷신으로 복구 패치** | https://indieforgames.com/steam-ai-art-backlash/ , https://ingamenews.com/xbox/vapor-world-over-the-mind-developer-removing-all-ai-cutscenes/ (검색 요약), PC Gamer 기사는 본문 잘림(원문 미확인) |
| **Hardest** (1인, 무료 카드 로그라이크, 2025-07 출시 → 2026-01 삭제 선언) | AI 그림 에셋(코드는 직접) | — | 리뷰 30개 미만, 복합~부정, 「영혼이 없다」. 개발자가 스스로 「모든 게임 제작자와 플레이어에게 수치」라며 Steam에서 내림 | https://futurism.com/artificial-intelligence/indie-developer-deleting-entire-game-ai |
| **동방 20편 Fossilized Wonders** (ZUN, Steam 2025-08) | **스펠카드 배경 일부**(Adobe Firefly). 캐릭터는 아님 | 출시 전 팬들이 의심 → Steam에 「일부 배경 텍스처에 AI 생성 콘텐츠 포함」 공개 | 리뷰는 「매우 긍정」~「압도적 긍정」(스냅샷마다 다름). 팬들이 배경을 무료로 다시 그려 주겠다고 제안. **DLsite 판매 페이지에는 공개하지 않아 「구매자 오도」 비판** | https://automaton-media.com/en/news/touhou-projects-20th-mainline-entry-uses-ai-art-in-demo-causing-mixed-reactions/ (검색 요약), 해설 기사는 본문 잘림(원문 미확인) |
| **Big Walk** (House House, 2026) | 코드에 LLM을 「0.1% 훨씬 미만」. 아트에는 안 씀. Steam이 코드는 공개 대상이 아니라 공개 안 함 | 스튜디오가 스스로 밝힘 | 리뷰 하락(리뷰 폭격 논란) 후 회복 | https://www.dexerto.com/gaming/big-walk-review-bombed-after-house-house-admits-ai-touched-well-under-0-1-of-code-3427480/ (검색 요약) |
| **Shrine's Legacy** (2025) | **안 썼는데** AI라는 부정 리뷰가 몰림 | 예전 만우절 X 글 등으로 의심 | 개발자가 작업 증거를 올리며 해명 | https://www.pcgamer.com/games/rpg/rpg-dev-pushes-back-against-steam-review-ai-accusations-we-poured-years-of-our-lives-into-this-game-and-only-worked-with-real-human-artists-on-everything/ (검색 요약) |

- 반발이 갈리는 선(IndieForGames 2026-08-30, 1차 출처 링크 없음): 개발 도구·테스트처럼 **안 보이는 곳**은 거의 문제 삼지 않고, **컷신·캐릭터 디자인·키 아트·대사처럼 보이는 창작물**에서 반발한다. 몰래 넣었다가 들키면 취향 문제가 **신뢰 문제**로 바뀐다. https://indieforgames.com/steam-ai-art-backlash/
- 팰월드 퍼블리셔 쪽 인사가 「Next Fest에서 AI 캡슐 그림은 바로 정이 떨어진다」고 했다는 보도(검색 요약). https://www.creativebloq.com/3d/video-game-design/has-ai-ruined-steam-next-fest

### 2.3 숫자로 본 반응

| 출처 | 방법 | 결과 | 링크 |
|---|---|---|---|
| Sulka Haro, 「Three years of AI on Steam」 (2026-07) — 디시 번역 글로 읽음 | Steam 게임 약 53,600개 전수, 공개 문구 유무, 리뷰 수 × 30으로 판매 추정 | 2026년 중반 신작의 약 1/3이 AI 공개. AI 게임이 리뷰 100개(약 3,000장)에 닿는 비율은 **비AI의 약 55%**, 2년간 개선 없음. **실패작의 72%가 공개문에 아트를 언급(성공작 57%)**. 성공작은 공개문이 더 길고(단어 중간값 22 대 13), AI 역할을 줄여 말하고(59% 대 41%), **사람이 검수했다는 문구**가 더 많음(21% 대 12%). 돈을 번 AI 게임의 22%가 출시 뒤에 공개를 추가 | https://gall.dcinside.com/mgallery/board/view/?id=game_dev&no=219487 , 원문 https://fragwyz.substack.com/p/three-years-of-ai-on-steam (원문 직접은 미확인) |
| How to Market a Game (2026-10-21) | 10월 Next Fest 7,240개, 최고 동시 접속 순위 | AI 공개 34.6%. **상위 25개 중 8%(2개)**, 26~50위 12%, 51~100위 26%, 나머지 35%. 공개 게임의 75.7%가 아트·시각 요소에 AI | https://howtomarketagame.com/2026/10/21/how-sloppy-is-the-october-2026-steam-next-fest/ |
| Ross Burton, Game Oracle (2025-12-17) | 2025 유료 출시작 9,879개, 장르·출시월·퍼블리셔·개발자 경력 통제 | AI 공개 게임은 첫 달 리뷰가 **52.6% 적음**(범위 47.7~57.6%). 아트만 따로 떼어 본 것은 아님 | https://capitalandcompute.net/md/do-ai-games-sell-on-steam.md 로 읽음. 원문 https://www.game-oracle.com/blog/ai-part2 는 429로 **원문 미확인** |

- 주의: 공개는 자기 신고라 실제 사용량을 말해 주지 않는다. 「AI라서 안 팔린다」와 「싼 게임이 AI를 많이 쓴다」를 구분할 수 없다. 그래도 **상위 데모일수록 AI 공개가 적다**는 방향은 세 출처가 같다.

---

## 3. 주제별 정리

### 3.1 「정지 그림 + 코드로 움직임」 — 실제로 귀여웠나
- **통한 곳:** 잡몹·적. Bullet Girl은 적을 2프레임 + 이동 트윈 찌그러짐 + 움직임 셰이더로 처리했고 문제 삼지 않았다(사례 1). 앞선 조사의 Super Auto Pets도 정지 그림 + 코드 움직임으로 출시했다.
- **안 통한 곳:** 플레이어가 오래 보는 캐릭터. Bullet Girl 아군은 2프레임 걷기가 부자연스러워 프레임을 늘렸다. Codex Mortis는 통째 흔들기만 넣었다가 「정지 그림이 비틀거린다」는 평을 받았다(사례 2).
- **차이를 만드는 것(사례들에서 읽은 것):** 「통째로 흔들기 하나」는 싸 보인다. 손맛이 난 사례는 **부위가 따로 움직이고**(Where The Arc Falls의 부위 + 메시 + IK, 표정), **예비 동작·찌그러짐·효과가 겹친다**. 앞선 조사 2.2의 단계 B(격자 메시)·C(부위 컷아웃)가 이 차이를 메우는 단계다.
- 확인 못 한 것: 「AI 일러스트 + 코드 트윈만으로 귀엽다는 평을 받은 출시작」은 찾지 못했다. Brotato 등 「정지 그림 + 코드」로 알려진 게임의 원문 출처도 이번에도 못 찾았다.

### 3.2 「AI 일러스트 + 사람 손질」 비율
- 숫자로 밝힌 출처는 **없다.** 2026-09 인터뷰의 2D 작가도 「AI를 쓰고 사람 손맛을 내려고 덧칠한다」고만 했다(검색 요약). https://vsquad.art/blog/interview/casual-game-arts-ai-era/
- 실제로 보인 순서는 네 가지다.

| 유형 | 사례 | 결과 |
|---|---|---|
| ① AI 생성 → 사람 덧칠 | 에펨코리아 출시기(포토샵), HN 댓글(프레임마다 장비 수정) | 손질 범위가 커질수록 「시간 절약」이 줄어듦 |
| ② 사람 그림 → AI 손질·후처리 | Little Greyhill | 유저가 「AI 아니면 정말 잘 그렸다」고 물을 만큼 품질은 좋게 봄 |
| ③ 사람 그림으로 자체 모델 학습 → 생성 → 빈 곳을 사람이 더 그림 | Bobium Brawlers(20장 → 100장) | 학습 자료가 적으면 색·형태가 한쪽으로 쏠림 |
| ④ AI 임시 그림 → 사람이 전부 다시 그림 | Fur Or Fraud, Vapor World(복구), Jurassic World Evolution 3(삭제) | 「품질 차이가 엄청나다」, 반발 진화 |

- Haro 통계의 성공작은 공개문에 「사람이 검수했다」고 적는 비율이 높았다. 손질의 양보다 **「사람이 최종 판정한다」는 사실과 그것을 정확히 밝히는 것**이 같이 움직인다.

### 3.3 일관성 기법 — 사례에서 반복된 것
1. **기준 그림을 매번 참조로 넣는다.** 그리고 참조가 정말 들어가는지 확인한다(Rosebud: base64는 무시됨, 투명 부분은 검게 보임 → 단색 배경에 깔아서 넣기).
2. **한 번에 적게.** 한 장에 캐릭터 1명, 한 줄 3~6개(Nano Banana Pro 글). 층이 여러 장 필요하면 **한 번의 생성에 나란히** 그리게 한다(Rosebud 3칸).
3. **배경은 크로마 단색 + 흰 외곽선 2~3px + 그림자 금지.** 지우기는 전역 문턱 대신 모서리 flood fill이나 HSV 범위. 자르기는 고른 격자 대신 내용 기반.
4. **자동 검사:** 파일 크기만 보지 말고 알파 평균으로 빈 그림을 거른다. 병렬 작업은 임시 파일을 따로.
5. **사람이 만든 기준 데이터:** 스케치 + ControlNet(Under Two Skies), 캐릭터 참조·LoRA(디시), 자체 그림 학습(Bobium). 옷·장비를 별도 레이어로(Under Two Skies).
6. **비인간형·작은 장식은 약하다.** 슬라임 실패(HN), 비늘·장비가 프레임마다 사라짐(HN), 포니테일 분리 실패(See-through).

---

## 4. 우리에게 바로 쓸 교훈 7가지
(근거는 위 표. 「제안」은 우리 쪽 판단이고 시제품 화면으로 사용자가 판정한다.)

1. **아군·주인공급은 「통째 흔들기」만으로 끝내지 않는다.** 적·잡몹은 정지 그림 + 트윈(숨쉬기·통통·찌그러짐) + 맞을 때 번쩍임으로 충분하다는 출시 사례가 있다(Bullet Girl). 플레이어가 오래 보는 캐릭터는 최소한 **머리·몸·팔·무기 부위를 나눠 따로 움직이거나**(앞선 조사 2.2의 B·C), 핵심 동작에 손으로 고른 2~4장을 섞는다. 흔들기만 넣은 Codex Mortis는 「정지 그림이 비틀거린다」는 평을 받았다. → 시제품에서 「통째 트윈」과 「부위 트윈」을 같은 화면에 나란히 놓고 사용자가 판정한다(제안).
2. **영상 → 프레임은 동작 아이디어를 잡는 데만 쓴다.** 최종 애니메이션에서는 색 흐름·조명 흔들림·깜빡임 때문에 버린 사례가 반복된다(Where The Arc Falls, Bullet Girl의 Seedance 손작업, HN 댓글). 웹에서 수십 명을 띄우는 우리에게는 메모리 문제까지 겹친다(앞선 조사 3.4).
3. **부위 분리는 「그릴 때부터 나누기 쉽게」 설계한다.** 자동 분리(See-through)는 SD 체형·옆으로 묶은 머리·옆/뒤 시점에 약하고, 덜 나뉜 레이어는 움직이면 떨어진다(Bunraku). 그래서 (제안) 기준 그림은 **팔이 몸에서 떨어진 자세**, 머리카락은 큰 덩어리, 무기는 따로 그린다. 「이미지 모델에게 부위를 펼친 그림을 그리게 하고 잘라 쓰기」(spine-animation-ai의 발상)를 자동 분리와 나란히 시험한다. 결과는 반드시 **움직여 보고** 판정한다.
4. **배경 제거는 생성 단계에서 해결한다.** 투명 출력이 안 되는 모델은 배경 #00FF00(또는 마젠타) 단색 + **흰 외곽선 2~3px** + 「그림자 금지」 + 「캐릭터에 그 색 금지」를 매번 같은 문장으로 넣는다. 지우기는 HSV 범위·모서리 flood fill, 자르기는 내용 기반, 검사는 알파 평균. 우리 SD 캐릭터는 굵은 외곽선이 어울리므로 흰 테두리를 외곽선 바깥 정리용으로 쓰기 좋다(제안).
5. **일관성은 「사람이 확정한 기준」을 계속 먹여서 지킨다.** 벨 대기 자세 확정본을 정본 참조로 모든 생성에 넣고, 한 번에 한 캐릭터·적은 수만 뽑고, 결과는 PM이 원본과 나란히 직접 본다. 캐릭터가 늘면 우리가 확정한 그림으로 LoRA나 자체 학습을 검토하되, **자료가 적으면 색·형태가 쏠린다**(Bobium의 보라색 용)는 점을 기억한다.
6. **사람 눈에 먼저 닿는 곳에는 날것 AI를 두지 않는다.** 캡슐 그림·트레일러·첫 몇 분·주인공 얼굴은 사람이 손질하고 최종 판정한 것만 쓴다. 통계상 상위 데모는 AI 공개가 적고(8%), 반발은 「보이는 창작물」에 몰린다. 배경 직원 초상화만으로도 반발이 났다(Jurassic World Evolution 3).
7. **임시 AI 그림은 목록으로 관리하고, 공개는 정확하게·일찍·모든 판매처에 똑같이 한다.** Clair Obscur는 임시 텍스처 몇 개가 남아 상을 잃었고, 동방은 Steam에만 밝혀 다른 판매처에서 비판받았고, Vapor World는 공개는 했지만 품질 낮은 AI가 들켜 복구했다. 성공작은 공개문을 구체적으로 쓰고 「사람이 검수했다」를 적는다. (제안) 에셋마다 「AI 사용 여부·사람 손질 여부·출처」를 적은 표를 처음부터 만들고, 출시 전 전수 검사한다. 공개 범위의 법적 판단은 Steam 공식 문서로 다시 확인한다.

---

## 확인 못 한 것
- **Reddit 전체**(r/gamedev, r/IndieDev, r/aigamedev, r/StableDiffusion, r/godot, r/PixiJS): 접근 차단으로 원문 0건. X(트위터) 개별 개발자 글도 못 찾음. YouTube 영상 설명도 관련 데브로그를 못 찾음.
- 브런치·벨로그·인벤·루리웹의 AI 캐릭터 게임 제작기: 검색에 안 잡힘. 디시·에펨코리아만 읽음.
- 「AI 일러스트 + 코드 트윈만으로 귀엽다는 평을 받은 출시작」, 「AI 대 사람 손질 비율을 숫자로 밝힌 출처」: 못 찾음.
- PixiJS로 AI 캐릭터를 움직인 출시 사례: 못 찾음.
- Game Oracle 원문(429), PC Gamer의 Vapor World 기사·Automaton의 ZUN 해설 기사(본문 잘림), Creative Bloq의 Brave New Wonders 기사(본문 잘림), Haro substack 원문(디시 번역으로만 읽음).
- Where The Arc Falls 데브로그의 정확한 날짜(「5일 전」만 표시), 부위 그림이 AI인지 손그림인지.
- Codex Mortis 셰이더 흔들기의 구체 방식(개발자 원문 없음. 패러디 글이 섞여 있어 제외함).
- See-through를 SD 2등신 그림에 넣은 실사용 기록, See-through·Bunraku 가중치의 상용 가능 여부.
