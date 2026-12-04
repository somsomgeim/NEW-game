# 「게임 화면처럼 움직이는 AI 영상」 프롬프트 사례 모음 (외부 조사, 2026-11-16)

조사 레인 산출물. 사용자 지시 두 가지를 따랐다.
- 「모델을 조사하지 말고, 외부에 사용자들이 어떤 식으로 게임 영상 뽑았는지 그거를 조사하라」
- 「목표 화면도 목표 화면인데 프롬프트를 잘 써야 된다니까」

- 방식은 정해져 있다(**Y-58**): **목표 화면 한 장 + 「이렇게 움직이는 게임 영상」 동작 프롬프트**. 모델은 Seedance 2.5다. 다만 다른 모델로 만든 게임 영상 사례도 넣었다(PM 지시 「꼭 시댄스 2.5가 아니어도 되니까」).
- 관련 결정: Y-58(영상 = 참고 자료), K-47(생성 전 사용자에게 묻기), F-14(쿼터뷰 2:1), Y-31(집사 직접 조작·자동 채집), Y-48(재배→운반→가공→소비), Y-52(손으로 집어 투입), Y-53(방 밖 암반), Y-56(키 90px), Y-57(낮 방 밝게), Y-60(작물: 버섯·달빛무·그림자보리).
- **생성 호출 0회, 크레딧 사용 0.** Higgsfield는 건드리지 않았다.
- 외부 검색어에 사용자 이름, 프로젝트 이름, 이메일을 넣지 않았다.
- 결과 영상 10편의 공개 mp4를 받았고, 그중 **8편은 프레임 8장씩 직접 보았다**(👁 표시). 영상 파일은 저장소 밖 임시 폴더에만 두었다.

출처 표시:
- **[원문 읽음]** 프롬프트 원문을 직접 읽었다. X 원글은 로그인 벽 때문에 열지 못했다. 그래서 **재게시 모음**(YouMind·carat.im·renoise GitHub 데이터)에 실린 원문 사본을 읽었다. 이 모음들은 X 원글 주소, 작성자, 날짜를 함께 싣는다.
- **[요약만 봄]** 검색 결과 요약이나 기사 속 설명만 보았다.
- **👁** 결과 영상 프레임을 직접 확인했다.

---

## 사례에서 배운 것 7줄

1. **첫 줄에서 「게임 장르 + 시점 + 카메라 고정」을 선언한다.** 잘 된 게임 화면 프롬프트는 거의 모두 이렇게 시작한다.
   - 「Screen recording of a 2D top-down pixel art … RPG game」(G01)
   - 「Fixed overhead wide-angle camera … completely static: no movement, no rotation, no zoom」(G27 👁)
   - 「fixed isometric top-down view (~45°), no zoom, no pan, no rotation, no camera shake」(G32 👁)
   - 카메라를 못 박은 두 영상(G27·G32)은 실제로 끝까지 화면이 움직이지 않았다.
2. **시간은 초 단위 구간 3~6개로 끊고, 구간마다 동작은 1~2개만 둔다.**
   - G01은 15초를 4구간으로, G17은 3초마다 한 구간으로 나눴다.
   - ByteDance 공식 가이드도 「1초 단위로, 한 구간에 너무 많이 넣지 마라」고 한다.
   - 10초에 복잡한 경로를 넣으면 모델이 지름길로 건너뛴다(G28 작성자의 말).
3. **「게임 같다」는 느낌은 화풍보다 「게임 사건 단어」에서 나온다.**
   - 말풍선 느낌표·물음표(G01), 커서가 고르는 동작(G03·G30), 「+30 POINTS」 같은 이벤트 팝업(G15)
   - 진행도 「0/6」(G29), 떠오르는 피해 숫자(G31 👁), 상호작용 프롬프트가 2~3초마다 나오는 박자(G17)
4. **글자는 깨진다.** 직접 본 영상에서 확인했다.
   - G30 👁: 「MAKE A FRIEND!」가 「DWAAKE A FRIEND!」가 되고, 고양이·새·토끼 카드에 「GIFT / PORD / FLOWER」가 붙었다.
   - G27 👁: 「スタート」가 「スタード」로 나왔다.
   - 그래서 잘하는 사람들은 화면 문구를 짧은 영어 대문자 몇 개로 줄이고 「이 글자만 허용」 명단을 둔다(G11·G15). 광고 제작사는 아예 글자 없이 뽑고 나중에 합성한다(G46·G47).
5. **위치·경로·순서는 말보다 그림으로 준다.**
   - 지도 위 빨간 화살표(G28), 경로선 영상(G27 👁), 번호 찍은 전경 그림(G29 👁), 3×3 스토리보드(G35 👁)를 참조로 넣는다.
   - 그리고 「이 선과 화살표는 안내일 뿐, 최종 영상에는 절대 나오지 않는다」를 따로 적는다.
   - G28 작성자는 화살표만으로는 안 되고 **구간마다 장면 설명을 덧붙여야** 했다고 말한다.
6. **기본값을 막는 금지 줄은 맨 끝에 한 줄로 짧게 쓴다.**
   - 「no daylight, no blue sky, no game UI, no health bars, no text」 — G22 작성자는 「이 한 줄이 흔한 모습을 없앤다」고 했다.
   - G15는 Negative 목록을 쓴다.
   - 다만 ByteDance 공식 가이드는 금지보다 **원하는 것을 긍정으로 쓰라**고 한다. 그러니 금지는 꼭 필요한 것만 둔다.
7. **움직임을 꼭 맞춰야 하면 「프리비즈」를 쓴다.**
   - 회색 모델이나 엔진 영상을 움직임 참조로, 그 첫 프레임을 다듬은 그림을 겉모습 참조로 넣는다(G19·G20·G48).
   - 다시 뽑기는 **컷당 2회까지**로 묶는다(G19).
   - 우리에게는 **엔진 캡처가 곧 프리비즈**다. 한 장 + 프롬프트(Y-58)로 박자가 안 나오면 이 길로 간다.

---

## 0. 무엇을 어디서 모았나

| 출처 | 훑은 양 | 게임 화면류로 남은 것 | 표시 |
|---|---|---|---|
| YouMind 영상 프롬프트 모음(영문 990건, sitemap 전체) | 990 | 47 → 본문 사용 21 | [원문 읽음] (X 원글 사본) |
| carat.im 프롬프트 갤러리(영문 5,789건, sitemap 전체) | 5,789 | 게임 키워드 74 → 화면류 6 | [원문 읽음] |
| renoise-ai/awesome-seedance-prompts (GitHub, CC BY 4.0, X 원글 사본 5,973건) | 5,973 | 「Game UI」 태그 159 + 화면 키워드 39 → 본문 사용 17 | [원문 읽음] |
| 결과 영상 프레임 확인 | 받은 것 10편, 본 것 8편 | — | 👁 |
| 기타(광고 제작사 설명란, 업계 블로그, 공식 가이드 요약) | 10여 곳 | 8 | 사례별로 표시 |

**못 한 것**(그대로 적는다):
- **Reddit:** 검색 도구가 reddit.com을 거부한다(400). JSON 주소도 HTML 벽만 돌려준다. r/aivideo·r/Seedance 글은 **0건** 읽었다.
- **X:** 로그인 벽 때문에 원글을 직접 열지 못했다. 위 재게시 모음의 사본으로 대신했다. 사본에는 원글 주소와 날짜가 있다.
- **YouTube 자막:** 「3D Previs to AI Video」(G48)와 FrameMaq 릴(G47)의 자막 받기가 429(요청 과다)로 막혔다. **설명란만** 읽었다.
- **Atomic 문서:** PM이 말한 「Atomic Games 구글 문서」는 실제로는 「ATOMIC GAINS — Seedance 2.0 Prompt Library」(38개)다. 받아서 다 훑었지만 **게임 화면 프롬프트는 없었다**(스포츠·애니 액션 위주).
- **Behance(FrameMaq):** 작업 제목 4개만 보였다. 프롬프트·작업 설명은 없다.
- **모바일 캐주얼 게임 광고 프롬프트 원문:** 머지·타워디펜스·하이퍼캐주얼 광고 프롬프트 원문은 **찾지 못했다.** 가장 가까운 것은 G11(가상 모바일 게임 광고), G46(캐주얼 게임 정지 광고를 움직이게 하는 예시), G47(제작 흐름)이다.
- **쿼터뷰(2:1) 2D 기지 경영 게임을 AI 영상으로 뽑은 사례: 0건.** 가장 가까운 것은 이렇다.
  - G27: 고정 내려다보기 보드게임
  - G32: 아이소메트릭 미니어처 + 손
  - G28: 아이소메트릭 지도 + 화살표
  - G01: 탑다운 픽셀 RPG
  - G33·G34: 공책 위 내려다보기 전투

---

## 1. 프롬프트 원문 모음 (G01~G48)

형식: 링크 · 날짜 · 작성자(공개 이름) · 모델 · 입력 / 어떤 게임처럼 보였나 / **원문** / 결과·요령.
- 원문이 아주 길면(2,500자 넘음) 핵심 부분만 「[발췌]」로 싣고 링크를 단다.
- 결과 평가는 👁(직접 봄)일 때만 내 판정이다. 나머지는 작성자 말이나 수치만 적는다.
- 남의 게임 이름(GTA·클래시 오브 클랜 등)이 들어간 사례는 **기법만** 참고한다(CLAUDE.md 고정 규칙).

### A. 2D·탑다운·내려다보기 (우리와 가장 가까움)

#### G01 — 탑다운 픽셀 호러 RPG 「화면 녹화」
- https://x.com/IamEmily2050/status/2046204506543731057 (사본: youmind.com/video-prompts/pixel-art-horror-rpg-gameplay-scene-3436) · 2026-04-20 · Emily · Seedance 2.0 · 글만 (입력 그림 언급 없음) · [원문 읽음]
- 보인 것: 2D 탑다운 픽셀 RPG, 대화창·말풍선 UI 있음. 15초, 1,527자.
```
Screen recording of a 2D top-down pixel art horror RPG game, Japanese indie style reminiscent of The Witch's House and Ib. A stoic pale-haired anime girl sprite navigates a decaying Victorian mansion interior, dark muted palette with flickering candlelight casting long pixel shadows. Sparse windows reveal a pale moonlit night sky outside.

[0s–3s] The girl sprite walks up to a large ornate door and interacts with it. A pixel dialogue box appears on screen reading: "The door is locked… I need to find a key somewhere."

[3s–6s] The sprite moves right and examines a dusty wooden table. A centered dialogue box slides in displaying a torn note: "Beware of what you cannot see." A small pixel question mark bubble pops above her head.

[7s–11s] The sprite stands motionless. In the dim corridor behind her, a distorted black shadowy figure silently materializes and drifts closer. The moment it reaches directly behind her, a red exclamation mark bubble bursts above her head. She spins around instantly. The shadow vanishes.

[11s–15s] A dialogue box appears: "Was that… just my imagination…?" The sprite cautiously resumes exploring the dark hallways, checking bookshelves and paintings on cracked walls.

Atmospheric BGM: haunting ethereal piano melody layered with faint antique clock ticking. CRT scanline filter, 16-bit color depth, pixel-perfect animation. Slow camera follows the sprite with subtle screen shake during the shadow encounter. Dark ambient lighting, desaturated cool tones with warm candlelight accents.
```
- 반응: 좋아요 122, 조회 3.7천(YouMind 표기). 결과 영상은 못 봤다.
- 쓸 점:
  - 첫 두 단어 「Screen recording of」 — 영화가 아니라 화면 녹화라고 못 박는다.
  - 「sprite」를 주어로 계속 쓴다.
  - 말풍선(question mark bubble, red exclamation mark bubble)을 사건 신호로 쓴다.
  - 마지막 문단에 화면 질감(CRT scanline, 16-bit, pixel-perfect animation)을 몰아 둔다.

#### G27 — 고정 내려다보기 3D 보드게임 + 경로 영상 👁
- https://x.com/KanaWorks_AI/status/2063461845617496129 · 2026-06-07 · KANA(東京AI映像) · Seedance 2.0(CapCut) · 입력: 배경 그림 1장(image_4) + 캐릭터 3장(image_1~3) + **경로선을 그린 영상(video_1)** · [원문 읽음]
- 보인 것: 우주에 뜬 섬 지도를 위에서 비스듬히 내려다보는 보드게임. UI 없음. 8초.
```
Japanese-style 3D board game gameplay animation, high-quality game visuals, bright and vibrant colors, rhythmic timing synced to beats, clear route logic. No subtitles, no UI. Use image_4 as the background reference image. Fixed overhead wide-angle camera throughout the entire video. The camera must remain completely static: no movement, no rotation, no zoom. Character appearances should follow the reference images. Character movement paths should follow video_1 exactly. The green, blue, and red route lines shown in video_1 are only movement guides and must not appear in the final video.

The scene takes place on a gigantic spaceship-shaped floating island drifting through outer space. … [배경 설명 1문단]

There are three playable characters: a fox, a corgi, and a rabbit. Each character has a distinct movement style and personality.

0–2s
image_3 Fox stands with its back facing the camera and stretches lazily.
image_1 Rabbit stands with its back facing the camera, happily swaying its head from side to side.
image_2 Corgi stands with its back facing the camera, warming up and stretching its wrists and ankles.
Large Japanese text 「スタート」 appears briefly, signaling the beginning of the game.

2–8s
Fox Route (image_3) … Corgi Route (image_2) … Rabbit Route (image_1) … [캐릭터마다 걷는 성격·도착 동작]
A giant colorful jelly-like exclamation mark and question mark pop up above its head, then disappear. …
Ending Scene …
```
- 👁 결과(프레임 8장):
  - **카메라는 8초 내내 한 픽셀도 안 움직였다.**
  - 지도 전체 모양과 배치가 시작 그림 그대로 유지됐다.
  - 세 캐릭터가 각자 길을 따라 이동했다. 느낌표·물음표가 머리 위에 떴다.
  - 경로선은 결과에 남지 않았다.
  - **「スタート」는 「スタード」로 깨졌다.**
  - 캐릭터 크기는 화면 높이의 약 1/10로 작았는데도 무너지지 않았다.
- 작성자 말(인용 트윗): 「참조 그림에 안 보이는 곳을 자세히 적지 않으면 Seedance 2.0이 주변 맥락으로 알아서 채운다」. 경로 영상을 만드는 도구도 따로 공개했다.
- **우리에게 가장 가까운 사례다.** 고정 카메라, 작은 캐릭터 여럿, 위에서 본 지도, 캐릭터마다 다른 경로가 모두 같다.

#### G28 — 아이소메트릭 지도 + 빨간 화살표
- https://x.com/333mic999/status/2060579477386830130 (인용 원글: KEETY의 「Map and Red Arrow」 실험) · 2026-05-30 · mic / KEETY · Seedance 2.0 · 입력: 아이소메트릭 지도에 빨간 화살표를 그린 그림 · [원문 읽음]
```
食堂を出て右に曲がり、スピードを少しずつ上げて緩やかにカーブする道をすすんで左に曲がる。
```
(같은 실험의 다른 구간, https://x.com/LurkShade/status/2061745442388590676)
```
運河の途切れた隙間を大ジャンプで飛び越える。画面左に石造りのアーチ橋、右に激しい白滝、奥に巨大な時計塔。
```
- 원작자 요령(인용 트윗 원문 번역):
  - ⭕ 구간마다 「화면 왼쪽에 ○○, 오른쪽에 ○○, 안쪽에 ○○」처럼 장면을 보충한다.
  - ❌ 「빨간 화살표를 따라 달려」만 쓰면 안 된다.
  - 이 지도는 「아이소메트릭」으로 만들 수 있다.
  - **10초로 하면 시간이 모자라 두 군데쯤 지름길로 건너뛰었다.**
- 쓸 점: 경로 그림 + 구간별 좌우 배치 설명. 길이가 모자라면 모델이 경로를 줄인다.

#### G32 — 아이소메트릭 미니어처 + 「거대한 손 하나」 👁
- https://x.com/ElsaSofia__AI/status/2088084419668238522 · 2026-08-14 · Elsa Ai · Seedance(버전 표기 없음, 모음은 2.0) · 입력: 스토리보드 그림 · [원문 읽음]
```
Reference storyboard: strictly follow the uploaded storyboard sequence, timing and progression. Preserve the same construction logic from empty site to finished residential building.
Duration: 10 seconds.
Aspect ratio: 16:9.
Camera: fixed isometric top-down view (~45°), no zoom, no pan, no rotation, no camera shake.
Style: ultra realistic architectural miniature, premium commercial quality, tilt-shift look, highly detailed scale model.
Background: clean white minimalist studio background.
Lighting: soft diffused studio lighting, realistic shadows, consistent exposure.
Scale: the building, machinery, workers and props remain miniature throughout the entire video.
Construction logic: every stage must naturally continue from the previous one. Never skip steps. Every new element appears only after the previous stage is complete.
Physics: realistic object placement, gravity, collisions, crane movement and construction machinery behavior.
Hands: only one giant realistic human hand is visible. The hand carefully places, assembles and moves miniature construction elements. Never cover the building. No additional hands.
00:00–00:00.6 — Site Preparation
A giant hand drives a miniature bulldozer to level the terrain. …
[0.6초 단위 구간 15개 계속]
```
- 👁 결과:
  - **카메라 고정 45°가 10초 내내 유지됐다.**
  - 손 하나만 나와 조각을 집어 놓았다. 「Never cover the building」대로 손이 건물을 덮지 않았다.
  - 다만 0.6초 단위 15구간은 너무 촘촘했다. 실제로는 큰 단계 6~7개만 읽혔다.
- **① 「손이 고블린을 집어 투입」에 바로 쓸 문장이 있다:** 「only one giant … hand is visible」, 「Never cover the building. No additional hands.」, 「Scale: … remain miniature throughout」.

#### G33 — 공책 위 내려다보기 전쟁 (2D 손그림) 👁
- https://x.com/IamEmily2050/status/2043955961753178165 · 2026-04-14 · Emily · Seedance 2.0 · 글만 · [원문 읽음]
- 작성자 말: 「예전엔 어도비 플래시로 몇 달 공부해야 했던 것. 완벽하진 않지만 지금이 가장 못한 때다.」
```
15 seconds, stylized 2D hand-drawn animation, overhead battlefield on aged yellow lined notebook paper, clear blue horizontal ruled lines and a red left margin line always visible, fine paper grain, pencil marks, ink strokes, minimal classroom-material aesthetic at the start. The entire video must preserve the same paper world from start to finish. No live action, no 3D rendering, no realistic human faces, no modern objects, no narration, no subtitles.
… [Core concept / Army design 문단]
0-3 seconds:
Wide top-down view of a large notebook-paper battlefield. Rough stick-figure armies face each other across the page. … The camera slowly glides forward over the paper as both sides begin charging. …
3-7 seconds: The first major collision. … With each impact, the art style upgrades. …
7-11 seconds: … The camera pushes into a central duel …
11-15 seconds: … collapses back into childish rough doodles …
Animation and motion:
Smooth fluid motion, strong timing, readable silhouettes, at least 24fps feel. … Keep all action legible from overhead.
```
- 👁 결과: 앞 4장은 내려다보기가 잘 유지됐다(빨강·파랑 부대가 공책 위에서 맞붙음). 프롬프트대로 7초부터 카메라가 파고들어 큰 기마 결투 근접샷이 됐다. 끝에 연필 자국으로 흩어졌다.
- 쓸 점: 「The entire video must preserve the same … world from start to finish」, 「readable silhouettes」, 「Keep all action legible from overhead」. **카메라를 밀어 넣으라고 쓰면 정말 밀어 넣는다.** 우리는 이 줄을 빼야 한다.

#### G34 — 공책 위 탑다운 해전 (G33 변형)
- https://x.com/eyishazyer/status/2075185003772686491 · 2026-07-09 · Eyisha Zyer · Seedance · 글만 · [원문 읽음]
```
15-second stylized 2D hand-drawn animation, top-down naval battle on old yellow lined notebook paper. Keep the notebook-paper world from start to finish, with blue horizontal lines and the red left margin line always visible. … No live action, no 3D, no realistic faces, no modern objects, no narration, no subtitles.
… Timeline:
0–3s: A simple doodle naval battle begins on the notebook page. Red and blue fleets move toward each other.
3–7s: The first collision begins. Arrows fly, cannons fire, ships crash, …
7–11s: The battle reaches its grandest form. …
11–15s: … everything breaks apart …
Motion should be smooth and fluid, with sharp rhythmic impacts. Keep a minimum 24fps feeling. Maintain readable silhouettes from the top-down view, with the turtle ship clearly visible as the central object.
```
- 쓸 점: 「Maintain readable silhouettes from the top-down view, with the ○○ clearly visible as the central object」 — 주인공 하나를 「중심 물체」로 못 박는 문장.

#### G43 — 「철저한 정수리 고정」 실사 (시점 고정 문구 참고용)
- https://x.com/john_my07/status/2071124593264439523 · 2026-06-28 · Johnn · Seedance · 참조 인물 그림 · [원문 읽음]
```
Cinematic psychological short film. Continuous single take, strict top-down overhead camera locked directly above a young woman matching the reference image. …
She stands and slowly walks through the apartment while the camera perfectly tracks overhead without drifting. …
```
- 쓸 점: 「camera … locked directly above」, 「tracks overhead without drifting」. 캐릭터를 따라가되 각도는 고정하라는 표현이다.

#### G35 — 3×3 「게임플레이 스토리보드」 그림을 순서대로 👁
- https://x.com/sebatheepan/status/2063579619341537770 · 2026-06-07 · Pan · Seedance 2.0 · 입력: 9칸 스토리보드 그림 1장 · [원문 읽음] (실존 게임 IP를 쓴 사례라 **기법만** 참고)
```
@ Image1 is a 3x3 gameplay storyboard grid.

Follow the panels left-to-right, top-to-bottom as a 15-second action sequence. Preserve characters, cars, and HUD layouts.

0.0-1.6s (Panel 1): … Keep "…" watermark logo static.
1.6-3.2s (Panel 2): … Keep pink hotel sign text sharp.
3.2-4.8s (Panel 3): … Keep target HUD overlay flat.
4.8-6.4s (Panel 4): … Third-person view. Keep mini-map HUD static.
6.4-8.0s (Panel 5): … Keep weapon HUD static in bottom-right.
8.0-9.6s (Panel 6): … Keep speedometer UI static.
9.6-11.2s (Panel 7): … Keep speedometer and mini-map flat.
11.2-12.8s (Panel 8): … Keep "$250,000" reward text clean.
12.8-15.0s (Panel 9): Static night skyline with … game logo.

Keep logo outline and text static.Locks: HUD overlays and text must remain crisp and un-warped. No car model morphing.
```
- 👁 결과: 9칸이 순서대로 9컷이 됐다. 미니맵·속도계가 화면 모서리 같은 자리에 섰고, 「$250,000」도 읽혔다. 숫자 몇 개처럼 **스토리보드에 이미 그려 둔 글자는 비교적 살아남는다.**
- 쓸 점: 칸마다 「Keep ○○ HUD static / flat」을 붙인다. 「HUD overlays and text must remain crisp and un-warped」.

### B. 게임 UI·사건 연출이 강한 것

#### G02 — 2D 대전 게임 4컷 (YAML 형식)
- https://x.com/yachimat_manga/status/2040383896244924701 · 2026-04-04 · yachimat · Seedance 2.0 · 입력: 캐릭터 2장(@Image1·@Image2) · [원문 읽음]
```
# ═══════════════════════════════════════════════
# PROJECT: 2D Fighting Game Sequence
# SPECS: Playstation 4 / 30FPS / Budget 500M JPY
# ═══════════════════════════════════════════════

visual_config:
  style: >
    2D anime-style fighting video game screenshot,
    cel-shaded, bold outlines, gold-purple-crimson palette,
    manga-style dynamic lines, arcade game aesthetic

character_settings:
  player:
    girl: "@Image1"
    avatar: >
      psychic energy avatar, translucent golden humanoid fencer,
      Silver armor plates, glowing cyan eyes,
      appears behind user as spiritual projection
  opponent: "@Image2"

timeline:
  cut_01:
    dur: 6s
    shot: side view full shot
    prompt: >
      stylized 2D fighting video game interface,
      health bars and timer HUD overlay,
      hit counter UI incrementing,
      silver-haired girl performing rapid energy strikes,
      bright golden light effects on each motion,
      dynamic action lines radiating outward,
      special meter gauge filling up,
      neon-lit urban rooftop night stage background,
      arcade game screen composition
    cam: static side view, light screen shake on impacts

  cut_02:
    dur: 3s
    shot: extreme close-up, diagonal screen transition
    prompt: >
      sudden dramatic insert shot, … game UI text indicating special activation
    cam: instant snap zoom, tilted angle

  cut_03:
    dur: 5s
    … video game special move activation sequence
    cam: slow dolly in, low angle

  cut_04:
    dur: 8s
    … large stylized game UI "K.O." text appears with glass-particle burst effect,
      hit counter displays high number,
      opponent life gauge reaches zero,
      video game finishing sequence animation
    cam: rapid angle changes, final moment in slow motion
```
- 쓸 점: 「static side view, light screen shake on impacts」 — 카메라는 고정하고 **맞을 때만 화면을 흔든다.** 게임 손맛(히트스톱 계열) 표현이다. 「hit counter UI incrementing」, 「special meter gauge filling up」 — 게이지가 **차오르는 동작**을 쓴다.

#### G03 — 90년대 JRPG 전투 (커맨드 선택 → 마법 → 9999)
- https://x.com/aiehon_aya/status/2051572607372128312 · 2026-05-05 · aiehon_aya · Seedance 2.0 · 입력: 첨부 그림 1장(주인공) · [원문 읽음]
```
[Style] Late 90s low-polygon 3D game, JRPG battle screen.

[Visual] Low-polygon model based on the attached subject. Background is a wasteland with a giant crystal.

[Sequence]
[0-3s] Blue command windows like "ATTACK" and "MAGIC" appear on the left. The cursor selects "MAGIC" and a confirmation sound plays. Camera zooms from behind the subject toward the enemy.
[3-8s] Subject floats in the air and casts magic. Purple magic circles and coarse particle effects appear intensely. Camera rotates dynamically with a character cut-in.

[8-12s] A massive pillar of light hits the enemy. The screen flashes intensely, and a damage number "9999" pops up.

[12-15s] A close-up of the subject striking a victory pose. A text window appears at the bottom, and the catchphrase "This is my full power!" appears character by character.

[Audio] 8-bit command sounds, flashy explosion SE, and character voice.
```
- 쓸 점: [Style] [Visual] [Sequence] [Audio] 네 칸 구조, 898자로 짧다. 「cursor selects」, 「damage number "9999" pops up」, 「appears character by character」.

#### G04 — 대전 게임 1라운드 (글만, 4문장)
- https://x.com/laobaishare/status/2059309213160214678 · 2026-05-26 · laobaishare · Seedance 2.0 · [원문 읽음]
```
Round 1: Mona Lisa is on the left side of the screen, and Venus is on the right. A holographic interface displays yellow health bars, green health bars, character avatars, names, 'Round 1' text, and a special move gauge. The background is a fusion of a Renaissance cathedral and a stormy coast. The art style is inspired by Mortal Kombat.
```

#### G05 — 같은 장면을 「첫 프레임 그림」으로 (G04의 그림 입력판)
- https://x.com/ivanka_humeniuk/status/2059105268760244713 · 2026-05-26 · Ivanna · Seedance 2.0 · 입력: 첫 프레임 그림(HUD 포함) · [원문 읽음]
```
Round 1: 
Use image1 as opening frame — MONA LISA left, VENUS right. Full HUD: yellow health bar left, green right, portraits, names, ROUND 1 center, SUPER bars bottom. Arena: A dark Renaissance cathedral merging with a stormy ocean
```
- 이 형식(「Use image1 as opening frame — A left, B right. Full HUD: …」)이 5~6월 X에서 유행했다. renoise 모음에만 같은 틀이 10건 넘게 있다(G37 등). **첫 프레임에 HUD를 그려 넣고, 프롬프트에서 HUD 칸을 하나하나 다시 불러 준다.**

#### G37 — 첫 프레임 + 대전 HUD + 초 단위 5샷 [발췌]
- https://x.com/yura_elkin/status/2059873027236503617 · 2026-05-28 · Yurii Yeltsov · Seedance 2.0 · 입력: 첫 프레임 그림 · [원문 읽음] · 4,482자
```
Use @Image1 as opening frame. NAPOLEON left, ALEXANDER THE GREAT right. Fighting game HUD: gold health bars top, portraits in diamond frames, names, timer 99, SUPER bars bottom. Arena: … Ship rocks on waves throughout. …
SHOT 1 (00:00–00:03) — CANNON BARRAGE
Start @Image1. Gold text ROUND 1. … HUD: Alexander drops 60% FLASHES. Screen shake.
…
SHOT 3 (00:06–00:09) — SABRE VS ARMOR
… HUD: zero damage.
…
SHOT 5 (00:12–00:15) — ALEXANDER WINS … Gold text center: ALEXANDER WINS metallic shimmer. Freeze. Black. End.
```
- 쓸 점: 샷마다 끝에 「HUD: ○○ drops 60% FLASHES」처럼 **HUD 변화 한 줄**을 붙인다. 「Start @Image1」로 첫 샷을 묶는다. 「Ship rocks on waves throughout」처럼 배경의 **반복 움직임 한 줄**을 둔다.

#### G38 — 2D(2.5D) 대전 게임, 「GAME UI」 목록형 [발췌]
- https://x.com/craftian_keskin/status/2058524917264449782 · 2026-05-24 · Keskin · Seedance · 글만 · [원문 읽음]
```
15-second 2D fighting game cinematic … Side-view combat arena with visible fighting game HUD, animated health bars, combo hits, impact flashes, and cinematic special attacks.
ART STYLE:
• hand-painted 2.5D
• texture painting
• 3D is only the base structure
• vibrating grease-pencil outlines
• painterly fantasy animation
• stylized arcade fighting game aesthetic
…
GAME UI:
• large animated HP bars at top of screen
• "HADES" and "ZEUS" character names
• combo counter
• super meter
• impact effects when attacks land
• HP decreases accurately with every hit
• dramatic "CRITICAL HIT" flashes
• stylized fantasy fighting game interface
```
- 쓸 점: UI를 목록으로 따로 뺀다. 「HP decreases accurately with every hit」 — 사건과 UI 변화를 묶는다.

#### G09 — 1인칭 RPG 대화 선택지 → UI 사라짐 → 탐험 [발췌]
- https://x.com/KanaWorks_AI/status/2047575362763428109 · 2026-04-24 · KANA · Seedance 2.0 · 글만 · [원문 읽음] · 2,281자
```
First-person perspective, immersive ARPG dialogue scene, single continuous shot.
…
A semi-transparent game UI (modern ARPG style) appears on the right side:
Alright, let's go.
Not right now.
Why not?

The cursor moves smoothly twice, pauses for 0.3 seconds, then selects "Why not?"
…
In the next moment, all UI elements (dialogue box, options, health bar, minimap) fade out smoothly, returning the scene to a clean, UI-free world.
…
No subtitles, no background music. Only natural ambient sounds: wind, footsteps, and distant birds.
```
- 쓸 점: 「The cursor moves smoothly twice, pauses for 0.3 seconds, then selects」 — 커서 동작을 박자로 적는다. UI를 켜고 끄는 시점을 문장으로 준다.

#### G10 — 가챠 뽑기 연출 [발췌]
- https://x.com/Kashiko_AIart/status/2042888679400636519 · 2026-04-11 · Kashiko · Seedance 2.0 · 참조 그림 1장 · [원문 읽음] · 3,442자
```
Reference image is used for reference only, not as a start frame. Social game gacha production style. …
Operation UI like 'TAP', 'PULL', or 'OPEN' is displayed in the center. UI is neon-styled, strongly glowing and vibrating slightly. …
The container bounces once and rolls after hitting the floor or space. At that moment, it cracks, glows, and energy leaks from inside. …
UI: Luxury card UI at the bottom, frames glowing gold/rainbow, stars popping up one by one, card rotating and sliding. Status: HP/ATK/DEF/SPEED counting up rapidly. …
Style: cinematic, gacha game UI overlay, ultra detailed, high contrast, … impact flashes
```
- 쓸 점:
  - 「for reference only, not as a start frame」 — 참조 그림의 역할을 첫 프레임과 구분한다.
  - 「bounces once and rolls」 — 물건 손맛.
  - 「stars popping up one by one」, 「counting up rapidly」 — 보상 연출.

#### G11 — 가상 모바일 게임 신시즌 광고 (글자 허용 명단)
- https://x.com/liyue_ai/status/2083930797845983702 · 2026-08-02 · 李岳 · MiniMax H3 vs Seedance 2.0 비교 · 글만 · [원문 읽음]
```
Generate a 15-second 16:9 horizontal sci-fi mecha mobile game new season commercial.
Fictional game brand MECHA FRONT, featuring the limited edition mecha AETHER-07 in silver-white and deep blue. The mecha's shape, armor structure, and color scheme remain consistent throughout the video.
The screen is only allowed to display the following text, and the spelling must be completely correct: MECHA FRONT, AETHER-07, Limited Mecha, Attack 920, Mobility 88, Unlock Now.
0 to 4 seconds: … MECHA FRONT and AETHER-07 appearing clearly.
4 to 10 seconds: The mecha turns slowly in place as semi-transparent blue game UI unfolds sequentially around it. … with three textless skill icons lighting up in order. The UI must not obscure the mecha, and the mecha's appearance must not change.
10 to 15 seconds: The UI cards collapse along a path, … with all text fully readable.
… No people, no combat plot, no explosions, no additional text, no gibberish, no watermarks. Original sound uses low-frequency mechanical startups, UI clicks, and restrained electronic drum beats, ending with a heavy mechanical lock-on sound.
```
- 쓸 점: **「The screen is only allowed to display the following text」**(글자 허용 명단), 「textless skill icons」(아이콘에 글자 금지), 「The UI must not obscure the ○○」.

#### G15 — 이벤트형 HUD 팝업이 줄줄이 (시골 마을 소동) 
- https://x.com/AIwithkhan/status/2099464101525393596 · 2026-09-14 · AIwithkhan · **Seedance 2.5** · 참조 인물 1장 · [원문 읽음]
```
Create a 30-second ultra-realistic AAA third-person open-world gameplay video set in a beautiful rural Japanese town. Use the attached image only as the reference for the young Korean female character; keep her face, long straight black hair, long flowing skirt, white sneakers, and appearance consistent.

She walks toward a rural train station, notices a commuter's suitcase, and a "△ TAKE" prompt appears. She grabs it, triggering "SUITCASE STOLEN" → "+30 POINTS" → "ALARM RAISED" → "WANTED ★" → "OBJECTIVE: ESCAPE." She runs away, drops the heavy suitcase ("ITEM DROPPED"), then enters a convenience store and steals a packaged snack: "SNACK STOLEN" → "+20 POINTS" → "ALARM RAISED."

She escapes the store, knocks over empty delivery cartons ("CHAOS +20"), narrowly avoids a delivery truck ("NEAR MISS +15"), and continues through the village while the commuter chases her. She reaches a pedestrian bridge over a river as the detection meter changes "DETECTION 68%" → "DETECTION 32%" → "DETECTION 0%." The wanted level clears: "WANTED LEVEL CLEARED" → "+100 ESCAPE BONUS."

She sits by the river, eats the snack, and calmly looks toward the mountains. Finish with "MISSION COMPLETE", "STATION SNATCH", "TOTAL SCORE: 185", "CHAOS BONUS +50."

Use an authentic third-person gameplay camera, realistic physics, NPC reactions, natural motion blur, subtle camera shake, detailed Japanese countryside, realistic lighting and AAA game-engine graphics.

HUD must be minimal and event-based. English text only, exact spelling, no gibberish.

Negative: anime, cartoon, animation, illustration, mobile-game graphics, CGI look, cinematic movie shots, excessive violence, gore, distorted anatomy, duplicated characters, changing face/outfit, random text, subtitles, watermark, excessive HUD.
```
- 쓸 점: **「HUD must be minimal and event-based」** — 늘 떠 있는 UI 말고 사건 때만 뜨는 팝업. 「A → B → C」 화살표로 팝업 순서를 적는다. 「+30 POINTS」 같은 짧은 보상 문구.

#### G17 — 「2~3초마다 상호작용 하나」 오픈월드 잔심부름
- https://x.com/RizwanAly07/status/2099432042509606931 · 2026-09-14 · RizwanAly07 · **Seedance 2.5** · 글만 · [원문 읽음]
```
Create a 30-second vertical 9:16 video that looks like authentic gameplay from a modern ultra-realistic AAA open-world game — NOT a cinematic movie.

CHARACTER LOCK: One realistic 70-year-old Japanese man … Keep identical face, body, clothing and age throughout.

ENVIRONMENT: … One continuous environment.

CAMERA/HUD: Third-person gameplay camera behind the character, consistent distance, responsive to player movement. Original realistic game HUD with minimap, health/stamina and contextual controller prompts. No GTA branding/UI.

0–3s: Man rides a bicycle toward a yellow waypoint. HUD: "REACH THE VILLAGE" + L3 STEER.
3–6s: Fallen tree blocks the road. Player brakes. L2 BRAKE. Objective changes: "CLEAR THE ROAD".
6–9s: △ DISMOUNT. He gets off and looks toward the obstacle. R3 LOOK.
9–12s: L3 MOVE + R2 SPRINT. He approaches the fallen tree with believable elderly movement.
12–15s: □ INTERACT → ← → PUSH. He physically pushes the heavy tree aside. Realistic friction and weight; no disappearing objects.
15–18s: A metal road barrier is revealed. □ INTERACT. Message: "PATH STILL BLOCKED".
18–21s: Player opens the barrier. It swings naturally and a waiting vehicle becomes visible.
21–24s: R3 LOOK. He returns to the bicycle. △ MOUNT.
24–27s: R2 PEDAL. He cycles through the cleared road. Waypoint turns green. Objective: "ROAD CLEARED".
27–30s: Continue riding toward the village. HUD notification: "MISSION COMPLETE — ROAD CLEARED". End during active gameplay, no cinematic ending.

GAMEPLAY FEEL: Every action must feel player-controlled. Fast pacing with an interactive moment every 2–3 seconds. Prompts appear only when usable. Realistic bicycle physics, braking, wheel rotation, elderly movement, tree weight, barrier movement, shadows and ground contact.

STRICT CONSISTENCY: One man, one bicycle, one tree, one barrier. No duplicates, morphing, teleportation, object popping, floating/sliding, face deformation, outfit changes, environment changes, lighting/weather changes or camera teleportation.

Ultra-realistic game-engine rendering, 24fps, high detail, realistic NPC/environment behavior, no anime, no cartoon, no fantasy, no movie cinematography.
```
- 쓸 점:
  - **「looks like authentic gameplay … — NOT a cinematic movie」**
  - 「Fast pacing with an interactive moment every 2–3 seconds」
  - 「End during active gameplay, no cinematic ending」
  - 「One man, one bicycle, one tree, one barrier」(개수 고정)
  - 「no … object popping, floating/sliding」

#### G29 — 1인칭 퍼즐 게임: 번호 찍은 전경 + 단서 근접 그림 6장 👁
- https://x.com/liyue_ai/status/2063582959844851756 · 2026-06-07 · 李岳 · Seedance 2.0 · 입력: GPT Image 2로 만든 전경 1장(빨간 번호·화살표 표시) + 단서 근접 그림 6장 · [원문 읽음] · 원문 중국어
- 작성자가 밝힌 순서:
  1. GPT Image 2로 장면 그림을 만들고, Seedance가 카메라를 옮길 지점에 번호를 찍는다.
  2. 지점마다 근접 그림을 따로 만든다. 다가갔을 때 흐려지지 않게 하려는 것이다.
  3. GPT에게 Seedance 대본을 쓰게 한다.
```
用 @全景图、@线索1、…、@线索6 生成一段15秒第一人称古风机关解谜游戏视频。整体风格为东方武侠解谜游戏实机演示，… @全景图 是整体空间基底，红色数字和箭头只作为镜头顺序参考，最终视频中不要出现红色数字和箭头。
…
第一人称玩家POV，中央有简洁准星，左上角有任务UI，每个线索被锁定时出现金色高亮、轻微扫描光效和简短线索弹窗。UI风格简洁高级，…不要现代手机界面。
时间轴：
0.0-1.2秒：使用 @全景图 开场。… 左上角出现任务UI：“任务：探索旧书房” “目标：寻找机关线索” “进度：0/6” …
1.2-3.0秒：切到 @线索1 … UI弹窗：“线索1/6｜半开书信” …
…
12.8-15.0秒：切回 @全景图。六个线索位置依次闪光，并以淡金色细线连接，形成完整推理路径。…
负面要求：不要红色数字和箭头，… 不要乱码UI，… 不要改变房间结构 …
```
- 👁 결과:
  - 전경 → 단서 근접 → 전경으로 돌아오는 순서가 그대로 나왔다.
  - 금색 테두리 강조와 오른쪽 위 단서 팝업(중국어)도 나왔다. 팝업 글자는 대체로 읽힌다(중국어 원어).
  - 게시 영상 아래 절반에 입력 전경(빨간 번호)을 붙여 비교했다. 결과에는 빨간 표시가 없다.
- 쓸 점: 「○○ 只作为镜头顺序参考，最终视频中不要出现」(안내 표시는 최종 영상에 내지 마라), 「不要乱码UI」(깨진 UI 금지), 「不要改变房间结构」(방 구조를 바꾸지 마라).

#### G30 — 60초 픽셀아트 게임 (선택 커서·하트 UI) 👁
- https://x.com/thisismariaa25/status/2085949829310730283 · 2026-08-08 · Maria · Seedance · 글만 · [원문 읽음] · 5,644자
```
Create a 60-second video that looks like a super cute, colorful pixel-art video game from a nostalgic childhood fantasy adventure. Use bright, cheerful 16-bit/32-bit pixel art, beautiful colorful environments, adorable expressive characters, soft blue skies, flowers, trees, sparkles and playful game animations. The overall feeling should be wholesome, charming, nostalgic and magical, never dark, gloomy, realistic or Minecraft-like.

The main character is a tiny adorable baby dragon … Keep the dragon's appearance completely consistent throughout the entire video. Include a charming retro game interface with hearts, small counters and a pixelated hand cursor that appears when making choices. Keep the same visual style, character designs, colors, UI and pixel-art quality throughout all scenes.

0–4 seconds: Open in a beautiful colorful pixel-art forest clearing. … The game UI is visible at the top. A large game objective appears: "MAKE A FRIEND!" A pixelated hand cursor appears and moves toward the objective.
4–8 seconds: Transition into a cute character selection screen. Show three adorable animal choices in selectable panels: a fluffy cat, a tiny blue bird and a cute white rabbit. The hand cursor moves between them and selects the CAT. Add a satisfying pixel click and sparkle effect.
… [4초 구간 15개]
```
- 👁 결과(60초에서 8장):
  - 픽셀 화풍, 하트·과일·별 카운터 UI, 손가락 커서, 캐릭터 모습이 60초 내내 유지됐다. **좋았다.**
  - **글자는 망가졌다.** 「DWAAKE A FRIEND!」. 선택 카드 세 장(고양이·새·토끼)에 「GIFT / PORD / FLOWER」가 붙었다. 다음 선택에서는 「GIFT / DORY / FLOWER」였다.
  - 결론: **고르는 장면에서 그림과 글자 짝이 어긋난다.** 우리가 UI를 영상에 맡기면 안 되는 근거다.

#### G31 — 3D 카툰 전략게임 영웅 1인칭 (떠오르는 피해 숫자) 👁
- https://x.com/MrDasOnX/status/2056230649976275402 · 2026-05-18 · Mr Das · Seedance 2.0 · 글만 · [원문 읽음] (실존 게임을 쓴 사례라 **기법만** 참고)
```
POV first-person perspective as the mighty Barbarian King in Clash of Clans, cinematic 3D cartoonish game style with vibrant colors, exaggerated proportions, sharp shadows, and dynamic particle effects. …
[0-4s] Start sprinting forward … enemy archer towers, cannons, and wizard towers firing …
[4-9s] Activate Iron Fist ability — golden rage aura explodes around me, … Dodge incoming fire while my health bar (visible in HUD) regenerates.
[9-13s] … Buildings collapse in cartoonish explosions with loot popping out. Camera jolts with every powerful sword impact and block. …
[13-15s] … victory particles. Screen shakes intensely throughout.

Ultra-detailed Clash of Clans aesthetic: bright saturated colors, clean 3D models, glowing effects on abilities, floating damage numbers, resource loot icons, subtle game UI elements (health bar, ability icon). High energy, fast-paced action, realistic physics on swings and destruction mixed with game-like exaggeration. …
```
- 👁 결과: 왼쪽 아래 초상·체력바·능력 아이콘 띠가 15초 내내 **같은 자리에** 있었다. 「-145」, 「-400」 같은 떠오르는 피해 숫자도 나왔다. 화면은 계속 흔들려 「게임 녹화」보다 「트레일러」에 가까웠다.
- 쓸 점: 「floating damage numbers, resource loot icons」, 「loot popping out」, 「game-like exaggeration」.

#### G36 — 1인칭 펫카페 「게임플레이」 (첫 프레임 + 주석 화살표) [발췌]
- https://x.com/Mayz1169/status/2062883082223653198 · 2026-06-05 · Kiki · Seedance 2.0 · 입력: 첫 프레임(빨간 화살표·주석 표시) · [원문 읽음] · 4,662자
```
Use the uploaded image as the first frame, scene reference, composition reference, pet appearance reference, and interaction route reference.
…
The uploaded image is the exact starting composition.
All animals must already be visible from frame one.
Keep exactly:
1 fluffy Maine Coon cat
1 orange British Shorthair cat
…
Do not add animals.
Do not remove animals.
Do not swap positions.
…
Ignore all red arrows and annotations.
Remove all red markings before frame one.
…
1.00–3.00s
The player approaches the Ragdoll cat. …
A cute pet information card appears.
English only.
Ragdoll
Mood: Curious
The card fades away.
…
Information Card Rules:
English only
No Chinese text
No subtitles
No floating dialogue
Clean pet café UI
Simple warm design
Appears beside pet
Never covers face
Smooth fade in and fade out
```
- 쓸 점:
  - 「All ○○ must already be visible from frame one」
  - 「Keep exactly: 1 …」 개수 목록, 「Do not swap positions」
  - **「Remove all red markings before frame one」**: 첫 프레임에 주석을 그려 넣어도 첫 장면부터 지우게 한다.
  - UI 카드 규칙을 따로 묶는다.

#### G41 — 메뉴 UI 8장 순서대로 (카메라 정지, 커서만 움직임) [발췌]
- https://x.com/ShamsAmin56/status/2083090308666163365 · 2026-07-31 · Shams · Seedance · 입력: UI 화면 8장 · [원문 읽음]
```
15s AAA Cinematic Game UI Showcase
Use the 8 provided frames in the exact order below. Strict Design Lock: preserve all typography, fonts, text, icons, logos, colors, spacing, layout, buttons, HUD, and the Oracle character exactly. Do not regenerate, redesign, translate, crop, mirror, resize, or modify any UI element. Maintain pixel-perfect text readability and 100% visual consistency across every frame.
…
No camera zooms or pans during menu interactions; only the cursor and UI elements animate.
```
- 쓸 점: **「only the cursor and UI elements animate」** — 무엇만 움직이는지 한 줄로 정한다. 우리로 치면 「only characters, items and fire animate」.

#### G24 — 장비 UI → 로딩 → 3인칭 진입 (MiniMax H3)
- carat.im/en/prompt-gallery/p/32412 · 날짜 표기 없음(갤러리 2026) · 작성자 비공개 · MiniMax H3 · 입력: 캐릭터 1장 + UI 스타일 1장 · [원문 읽음]
```
Use Image 1 for the character and Image 2 for the UI style.
[0–2 seconds] High-angle overhead shot. … A game menu appears on the right: START NEW GAME, CONTINUE (highlighted), SETTINGS, EXIT GAME. … The cursor selects CONTINUE.
[2–4 seconds] Smoothly push in to her right arm. A RIGHT ARM EQUIPMENT panel slides in from the right. …
…
[8.5–10 seconds] A LOADING bar appears along the bottom and races from 0% to 100%. …
[10–15 seconds] … Settle into a third-person camera behind her. HUD elements fade in: minimap top right, health and ammo bottom left, then a mission marker. She steps into the street.
```
- 쓸 점: 「Image 1 for X and Image 2 for the UI style」 — 그림마다 역할을 하나씩 준다. 「HUD elements fade in: A, then B, then C」 — HUD를 순서대로 켠다.

#### G25 — 미연시 UI 전환 (첫·끝 프레임)
- carat.im/en/prompt-gallery/p/32404 · MiniMax H3 · 입력: 첫 그림 + 끝 그림 · [원문 읽음]
```
Use the first image as the exact opening frame and the second as the exact ending frame. Create a transition within a premium Chinese otome visual-novel interface, … Reveal UI copy, choices, and dialogue boxes with refined otome-game motion design. Keep transitions fluid and the romantic tension suggestive but restrained.
```

### C. 3인칭·실사 「게임 녹화」류 (문구만 가져옴)

#### G22 — 용암 세계 3인칭 액션: 작성자의 「5가지 규칙」 👁
- carat.im/en/prompt-gallery/p/32655 · **Seedance 2.5** · [원문 읽음] — 이 항목은 프롬프트 대신 **작성자의 요령 글**이 실려 있다.
```
1. make the palette rule one: "everything is obsidian, deep purple volcanic glass, the only light is orange lava, dark and neon". lock it hard or the model runs off into bright fantasy

2. pin the camera: "third-person, camera locked behind the hero the whole time". thats what gives it the game feel instead of random cinematic shots

3. one hero, one accent color: "a female warrior in an obsidian suit with glowing orange neon and an orange pistol, same character every frame"

4. write it like gameplay with timestamps, open mid-action: "00:00 already sprinting and firing, 00:03 a lava monster bursts out of the ground, 00:07 she opens fire, 00:12 a bigger one charges, 00:15 it explodes, hero beat". start on movement, never standing still

5. ban the defaults at the end: "no daylight, no blue sky, no game UI, no health bars, no text". this one line kills the generic look
```
- 👁 결과: 15초 내내 카메라가 주인공 등 뒤에 붙어 있었다. 보라 흑요석 + 주황 용암 두 색이 유지됐고, UI는 하나도 없었다. 「게임 녹화」 느낌이 확실했다.
- **사용자 요령 원문 중 가장 쓸모 있다:** 팔레트 규칙 한 줄, 카메라 핀 한 줄, 주인공 하나 + 강조색 하나, 「open mid-action」(정지 상태로 시작하지 마라), 금지 한 줄.

#### G23 — JRPG 시장 「게임플레이 화면」 (Grok Imagine, 한 문단)
- carat.im/en/prompt-gallery/p/23971 · Grok Imagine · 글만 · [원문 읽음]
```
Cinematic gameplay footage from a modern JRPG video gane, bustling marketplace with NPCs and vendors, warm lantern lighting , third-person camera angle, dynamic lighting with volumetric god rays, particle effects, detailed character models with cloth physics, game engine graphics, photorealistic textures, depth of field, motion blur, 4K resolution, anime-inspired art direction, atmospheric environmental storytelling, UI elements visible including HP/MP bars and minimap, smooth 60fps camera movement
```
- 쓸 점: 오타(gane)가 있어도 돈다. 단어 나열형이다. 「game engine graphics」, 「UI elements visible including …」.

#### G26 — FPS 1인칭 (MiniMax H3)
- carat.im/en/prompt-gallery/p/32405 · MiniMax H3 · [원문 읽음]
```
Camera: first-person, eye level, handheld gameplay. Simulate a player operating a modern-warfare FPS, … then continue pushing forward like authentic player-controlled footage.
Lighting: …
Camera movement: subtle player-driven sway while moving; begin with a slow advance, make small checks left and right, add light recoil when firing, then continue forward steadily.
```
- 쓸 점: 「like authentic player-controlled footage」, 「player-driven」.

#### G39 — 시작 그림에서 「요리하는 오픈월드 게임플레이」
- https://x.com/abxxai/status/2062907092491747420 · 2026-06-05 · Abdul Șhakoor · Seedance 2.0 · 입력: 시작 그림 · [원문 읽음]
```
Use the uploaded image as the starting frame.
Create a 15-second ultra-realistic open-world gameplay clip of a female character cooking inside a modern coastal apartment. Third-person over-the-shoulder gameplay camera with constant controller-style movement, small camera corrections, natural stick drift, slight zoom-ins during interactions, and realistic player-controlled camera behaviour throughout.
The character grabs ingredients from the counter, places them on a cutting board, chops vegetables, carries ingredients to the stove, drops them into a boiling pot, stirs continuously, adds seasoning, checks the food, plates the meal, sits at a dining table, and begins eating.
Show realistic gameplay movement including breathing, weight shifts, head turns, shoulder movement, hand interactions, cloth simulation, hair physics, body momentum, foot repositioning, and natural idle animations. Make every action feel responsive and controlled by a real player.
Add realistic game HUD elements including mission objective, interaction prompts, minimap, cooking progress bar, task updates, XP reward popup, and completion notification.
Audio should include footsteps, knife chopping, ingredient drops, boiling water, steam hissing, spoon stirring, cabinet sounds, chair movement, soft apartment ambience, distant traffic, birds outside, radio music, and realistic UI sounds.
Visual quality: photorealistic 4K, …
Style: raw gameplay recording, authentic open-world game feel, not cinematic, not a trailer, looks like leaked next-gen gameplay footage captured directly from a high-end gaming PC.
```
- 쓸 점: **요리 공정을 동사로 줄줄이 잇는다**(grabs → places → chops → carries → drops → stirs → plates). ② 화톳불 장면에 그대로 쓸 수 있다. 「cooking progress bar, … XP reward popup」. 「raw gameplay recording, … not cinematic, not a trailer」.

#### G40 — 모바일 RPG 최고 등급 캐릭터 등장 연출 (참조 그림 역할 나누기) [발췌]
- https://x.com/haruuraeadss/status/2077997514280858088 · 2026-07-17 · mayv · Seedance · 입력: 캐릭터 참조 그림 · [원문 읽음] · 원문 일본어, 2,390자
```
スマートフォン向け都市幻想アクションRPGの、最高レアリティキャラクター登場シネマティック。写実的な自動車広告ではなく、高品質3Dトゥーン／セルルックのアニメゲーム映像。
【参照画像の役割】
…参照画像そのものの背景、部屋、家具、乗り物、文字、UI、白い設定表、分割レイアウト、ポーズ、画角、フレーミング、構図は再現しない。…
【キャラクター固定】
…変化してよいのは、表情、視線、口元、ハンドル操作に伴う姿勢、呼吸、重心移動、髪と衣装の自然な揺れだけ。…
```
- 쓸 점: 「참조 그림의 배경·글자·UI·설정표 배치는 재현하지 마라」, **「바뀌어도 되는 것은 ○○뿐」**(허용 목록). 캐릭터 시트를 참조로 넣을 때 그대로 쓸 수 있다.

#### G42 — 휴대 게임기 화면 속으로 들어가는 전환 [발췌]
- https://x.com/iX00AI/status/2069399151683703119 · 2026-06-23 · iX · Seedance · 입력: 시작 그림 · [원문 읽음]
```
… The handheld display transforms into full-screen gameplay footage of a fictional arcade fighting game.
Inside the game world: stylized retro-inspired fighting game visuals, dynamic motion, combo attacks, energy effects, health bars (no readable text).
```
- 쓸 점: 「health bars (no readable text)」 — UI 모양은 내되 글자는 막는다.

#### G12·G13·G14·G16·G18 — 실사 AAA 게임플레이 (Seedance 2.0~2.5) [발췌·문구만]
- G12 https://x.com/Just_sharon7/status/2071109729926176824 (2026-06-28, Sharon Riley, 2.0)
  - 「In-game HUD visible: money counter top-left, stars and timer top-right, inventory grid bottom-left, mini-map bottom-right, notification message on screen. … no extra text overlays except authentic in-game HUD elements.」
- G13 https://x.com/SSSS_CRYPTOMAN/status/2098390231695376452 (2026-09-11, 2.5, 30초)
  - 「Not a live-action film, but rendered as high-definition real-time 3DCG typical of modern AAA titles. … space and movement continuous as if actually controlled by a player.」
  - 「The Wanted level at the top right rises to ★2.」(별 개수 변화를 사건마다 적음)
- G14 https://x.com/Just_sharon7/status/2099440985872933199 (2026-09-14, 2.5, 7,875자)
  - 「FIRST FRAME / BLOCKING — First frame is already in motion …」
  - 「Game HUD fully visible from frame one.」
  - 「swinging with a soft spring delay half a beat behind her turns like an analog-stick gameplay camera」
  - 「HUD flashes 【5:00 PM — SHIFT OVER】」(HUD 글자를 【 】로 묶음)
  - 「The minimap vision cone sweeps past NAGI's marker and turns away.」
- G16 https://x.com/QAiStudio/status/2099363620325048805 (2026-09-14, 2.5, 45초)
  - 「Fixed full-screen game HUD throughout … no cuts, no transitions, no scene changes, no duplicate characters.」
  - 「Ammo drops exactly from 24/120 to 14/120.」
  - 「Strict rules: … exactly one player and two gang enemies; no extra armed characters …」
- G18 https://x.com/saniaspeaks_/status/2099700182388801793 (2026-09-15, 2.5)
  - 장마다 「HUD:」 줄을 따로 둔다(MISSION / STEALTH MODE / TARGET ACQUIRED / ALERT …).
- 모두 [원문 읽음]이다. 결과 영상은 못 봤다.

#### G06·G07·G08 — 아주 짧은 프롬프트 (한 줄로도 「게임」이 된다)
- G07 https://x.com/thedorbrothers/status/2021203121024926171 (2026-02-10, Seedance 2.0) [원문 읽음]
  - `"Mortal Kombat gameplay footage but the characters are famous world leaders"`
- G08 https://x.com/levelsio/status/2021587482349895747 (2026-02-11, Seedance 2.0) [원문 읽음]
  - `New Amsterdam (current day New York City) Simulator`
  - YouMind 설명: 1670년 뉴암스테르담을 「약간 게임 같은 모습」으로 만들었다.
- G06 https://x.com/zstmfhy/status/2024438477832819080 (2026-02-19, seedance_2.0_fast) [원문 읽음, 사본이 225자에서 잘림]
  - `Cinematic side-view fighting game style, 9-year-old girl vs dad in living room transformed into Street Fighter arena. Dynamic 2D plane camera like arcade game. Round 1 Fight banner flashes. …`
- 쓸 점: 「○○ gameplay footage」, 「○○ Simulator」, 「2D plane camera like arcade game」 — **장르 이름 한 마디가 화면 문법(UI 위치, 카메라)을 끌고 온다.**

#### G44·G45 — Veo 3 가짜 게임플레이 (다른 모델) [요약만 봄]
- G44: 2025-05 X 사용자 fofr의 Veo 3 가짜 게임 영상. 템플릿은 「a third-person open world video game walking around …」, 「an fps video game in/on a …」로 시작했다고 기사들이 전한다(gizmodo 등). 원글은 못 봤다.
- G45: Matt Shumer의 가짜 포트나이트 스트리머 영상. 터키어 기사 한 곳은 「9단어였고 게임 이름이 없었다, 'pickaxe' 한 단어로 모델이 게임을 알아챘다」고 한다(확인 안 됨). 9to5Google은 「이겼을 때 UI가 없는 점만이 가짜라는 표시」라고 했다.
- 쓸 점: **어휘 하나가 장르 전체를 끌고 온다.** 반대로 우리 원작(기존 게임)을 떠올리게 하는 단어는 피해야 한다.

### D. 프리비즈·움직임 참조 (엔진 캡처 = 프리비즈)

#### G19 — 블렌더 회색 모델 → Seedance 2.5 (작업 순서 프롬프트)
- https://x.com/dylannknox/status/2098064604505182222 · 2026-09-10 · dylannknox · **Seedance 2.5**(PixVerse 플러그인) · [원문 읽음]
```
… Render in Blender: Render frames 1–288 at 1280×720, 24 fps. Assemble actual Blender-rendered frames into a complete 12-second gray-model master. Export each shot separately and render matching gray stills as shape and composition references. Finish with PixVerse Plugin: Use Seedance 2.5 at 720p, processing each shot separately. Use the Blender clips as motion references and the gray stills as shape references. Define a consistent cartoon color palette in the generation prompt. Preserve camera movement, action timing, character and vehicle designs, and vehicle count. Review and deliver: Inspect both complete videos for visual defects and continuity. Repair Blender issues and regenerate only failed Seedance shots, with at most two retries per shot. …
```
- 쓸 점:
  - 컷마다 따로 뽑는다.
  - 움직임 참조 = 회색 영상, 모양 참조 = 같은 첫 프레임 정지 그림.
  - 「Preserve camera movement, action timing, … and vehicle count」
  - **「regenerate only failed shots, with at most two retries per shot」**

#### G20 — 회색 첫 프레임을 먼저 「완성 그림」으로 바꾸고, 그것 + 회색 영상으로 뽑기
- https://x.com/Mapunda_01/status/2098432658166694305 · 2026-09-11 · Mapunda_01 · **Seedance 2.5**(PixVerse) · [원문 읽음]
```
… Render the complete 12-second gray-model video at 1280×720 and 24 fps. Then use the PixVerse Plugin with Seedance 2.5 to transform each shot's gray first frame into a photorealistic cinematic reference while preserving composition, perspective, subject positions and vehicle count. Use each cinematic reference together with its corresponding Blender video to generate the final shots while maintaining vehicle identity, colors, camera movement, trajectories and action timing.
```
- **우리에게 그대로 옮기면:** 엔진 캡처 첫 프레임 → 목표 원화(이미 있음) / 엔진 캡처 영상 → 움직임 참조. 「preserving composition, perspective, subject positions and ○○ count」.

#### G21 — 궤적을 그림(도표)으로 지정
- https://x.com/tanabe_fragm/status/2065695931455136060 · 2026-06-13 · タナベ · Seedance 2.0 · 입력: 옆에서 본 궤적도 + 위에서 본 궤적도 · [원문 읽음] [발췌]
```
Use @image1 side-view trajectory diagram) and @image2 (top-down trajectory diagram) as the exact reference for the ball's flight path. The red line in @Image1 defines the ball's vertical arc … The red line in @Image2 defines the ball's horizontal route …
… Avoid: jitter, distortion, blur, deformation, … NO SUBTITLES. NO TEXT ON SCREEN. NO CAPTIONS. NO WATERMARKS.
```
- 쓸 점: ② 「재료대로 빨려 들어가는 궤적」을 그림 한 장(위에서 본 선)으로 줄 수 있다.

#### G48 — 「3D Previs to AI Video: Seedance 2.5 vs Kling 4.0 (7 Scenes Tested)」
- https://www.youtube.com/watch?v=ZuAWE_1uCAI · 2026-10-30 · Dom the AI Tutor · [요약만 봄: 설명란] — 자막은 429로 못 받았다.
- 설명란 원문: 「By feeding a rough 3D animation as a motion reference into models like Kling 4.0 and Seedance 2.5, you lock in exact camera trajectories, object speeds, and staging while letting the AI handle the photorealistic rendering.」
- 7장면: 궁수 추적, 360° 궤도, 저격 궤적, 엘리베이터 롱테이크, 중세 군중 전투, 차량 추격, 공개 샷.
- **2D 게임 화면에 이 방식을 쓴 사례는 찾지 못했다.** 가장 가까운 것은 G27(경로선 영상 = 아주 거친 프리비즈)과 G19·G20(회색 모델)이다.

### E. 광고 제작사·업계 흐름

#### G47 — FrameMaq(UserWise) 모바일 게임 광고 릴
- https://www.youtube.com/watch?v=OrEV-yG9YCg · 2026-11-06 · 채널 FrameMaq · [원문 읽음: 설명란] / Behance(behance.net/masood-artist)는 작업 제목만 있다.
- 설명란 원문: 「Every shot in this reel is AI-generated, then edited, timed to music and finished in After Effects.」
- 흐름(설명란):
  - 대본·브리프: Claude, ChatGPT
  - 키프레임·스토리보드: Gemini, Magnific
  - 이미지 → 영상: Higgsfield, Seedance 2, Kling
  - 편집·모션그래픽: After Effects, Premiere Pro
- 작업한 게임 종류: 과일 자르기, 단어·스도쿠 퍼즐, 축구 드래프트 등 캐주얼 게임.
- Behance 작업 제목: 「AI-Assisted UA Ad Creatives」, 「AI UGC Video Ads | Meta Ads for Mobile Games」, 「AI Concept Test Ads」.
- **프롬프트 원문은 공개되지 않았다.** 다만 흐름에서 **UI·모션그래픽은 After Effects에서 얹는다**는 점은 분명하다.

#### G46 — 앱 광고용 i2v 작업 순서 (업계 블로그) 
- https://segwise.ai/blog/image-to-video-app-ads-workflow · 2026 · Segwise · [원문 읽음] (업체 글이라 광고 성격이 있다)
- 캐주얼 게임 예시 프롬프트 원문:
```
The character taps the puzzle piece into place, eyes light up, board glows briefly. Slow push-in on the character's face. Bright midday lighting, clean. Negative: warped face, deformed hands, extra fingers, blurry text, distorted UI.
```
- 실패 대처(원문 요지):
  - **「UI text or app store badges turn into nonsense → Remove text from the input image, regenerate motion only, then overlay legible text in post」**
  - 「Camera move plus subject move plus lighting change all at once → Cut the prompt down to one motion vector, add "static camera, subtle movement"」
  - 「change one variable at a time: reference image, then prompt, then duration」
- 같은 글은 캐주얼 게임 광고에서 실제 게임 화면 프레임이 트레일러풍보다 성과가 좋다고 인용한다(iOS CTR 4.27% vs 3.34%).

---

## 2. 잘 된 프롬프트의 공통 구조

### 2.1 순서 (사례에서 실제로 반복된 뼈대)

| 순서 | 칸 | 무엇을 쓰나 | 길이 | 근거 |
|---|---|---|---|---|
| ① | **입력 역할** | 「@Image1 is the exact first frame / starting composition」, 「Use image_4 as the background reference」, 「Remove all red markings before frame one」 | 1~3문장 | G05, G27, G36, G39, G24, 공식 가이드 |
| ② | **장르 + 시점 + 「게임 녹화」 선언** | 「Screen recording of a 2D top-down … game」, 「looks like authentic gameplay … NOT a cinematic movie」, 「Japanese-style 3D board game gameplay animation」 | 1문장 | G01, G17, G27, G39 |
| ③ | **카메라 못 박기** | 「Fixed … camera. The camera must remain completely static: no movement, no rotation, no zoom.」 / 「camera locked behind the hero the whole time」 | 1~2문장 | G27, G32, G22, G41, G43 |
| ④ | **고정할 것(개수·배치·팔레트)** | 「Keep exactly: 1 …」, 「One man, one bicycle, one tree」, 「Do not swap positions」, 팔레트 규칙 한 줄 | 2~6줄 | G36, G17, G22 |
| ⑤ | **시간 구간별 동작** | 「[0s–3s] …」 3~6구간, 구간마다 주인공 동작 1~2개 + 사건 신호 1개 | 구간마다 1~3문장 | G01, G03, G17, G22, G27 |
| ⑥ | **배경의 반복 움직임** | 「Ship rocks on waves throughout」, 「waterfalls continuously cascade」, 「flickering candlelight」 | 1문장 | G37, G27, G01 |
| ⑦ | **게임 연출 단어** | 말풍선, 팝업, 숫자, 커서, 게이지 차오름, 화면 흔들림(맞을 때만) | 구간 안에 섞음 | G01, G02, G15, G31 |
| ⑧ | **화면 질감** | 「CRT scanline filter, 16-bit color depth, pixel-perfect animation」, 「readable silhouettes」 | 1문장 | G01, G33 |
| ⑨ | **소리** | 「[Audio] 8-bit command sounds …」 또는 「No … background music. Only natural ambient sounds」 | 1문장 | G03, G09, G11 |
| ⑩ | **금지 한 줄** | 「no daylight, no blue sky, no game UI, no health bars, no text」 | 1줄 | G22, G15, G29 |

- **길이:** 2D·탑다운 쪽 잘 된 것은 900~1,600자(G01 1,527, G03 898, G27 약 3,700 중 핵심 1,000). 실사 AAA 쪽은 2,000~8,000자로 길다(G14 7,875).
- **언어:** 영어가 다수다. 일본어(G28, G13 원문), 중국어(G29, G11 원문)도 같은 모델에서 잘 돈다. 화면에 낼 글자는 원어 그대로 둔다(G29는 중국어 팝업이 읽혔다). 대사가 영어가 아니면 언어를 먼저 밝히라는 것이 공식 가이드다.
- **형식:** 일반 문단, [Style][Sequence] 대괄호 칸(G03), YAML(G02), 대문자 머리말(CAMERA/HUD:, STRICT CONSISTENCY:)(G17)이 모두 쓰였다. 공식 가이드는 JSON을 언급하지 않는다. 형식보다 **칸 순서**가 공통이다.

### 2.2 실제로 쓰인 단어·표현 목록 (원문 그대로)

**게임 녹화 선언**
- `Screen recording of a 2D top-down pixel art … game` (G01)
- `looks like authentic gameplay from … — NOT a cinematic movie` (G17)
- `raw gameplay recording, authentic … game feel, not cinematic, not a trailer` (G39)
- `like authentic player-controlled footage` (G26), `Every action must feel player-controlled` (G17)
- `gameplay footage` (G07, G23), `… Simulator` (G08), `board game gameplay animation` (G27)
- `End during active gameplay, no cinematic ending` (G17)
- `open mid-action`, `start on movement, never standing still` (G22)

**카메라**
- `Fixed overhead wide-angle camera throughout the entire video. The camera must remain completely static: no movement, no rotation, no zoom.` (G27)
- `fixed isometric top-down view (~45°), no zoom, no pan, no rotation, no camera shake` (G32)
- `static side view, light screen shake on impacts` (G02)
- `camera locked behind the hero the whole time` (G22)
- `strict top-down overhead camera locked directly above`, `tracks overhead without drifting` (G43)
- `No camera zooms or pans during menu interactions; only the cursor and UI elements animate.` (G41)
- `Dynamic 2D plane camera like arcade game` (G06)
- `Wide top-down view`, `Keep all action legible from overhead` (G33)

**스프라이트·작은 캐릭터**
- `sprite`, `the girl sprite walks up to …`, `pixel-perfect animation` (G01)
- `readable silhouettes`, `Maintain readable silhouettes from the top-down view` (G33, G34)
- `… clearly visible as the central object` (G34)
- `Each character has a distinct movement style and personality.` (G27)
- `Scale: … remain miniature throughout the entire video` (G32)

**사건 신호·게임 연출**
- `A small pixel question mark bubble pops above her head`, `a red exclamation mark bubble bursts above her head` (G01)
- `A giant colorful jelly-like exclamation mark and question mark pop up above its head, then disappear` (G27)
- `damage number "9999" pops up` (G03), `floating damage numbers, resource loot icons`, `loot popping out` (G31)
- `"+30 POINTS"`, `"CHAOS +20"`, `"NEAR MISS +15"` (G15)
- `hit counter UI incrementing`, `special meter gauge filling up` (G02)
- `stars popping up one by one`, `counting up rapidly`, `bounces once and rolls` (G10)
- `golden highlight, a slight scanning light effect, and a brief clue pop-up` (G29 번역)
- `cooking progress bar, task updates, XP reward popup, and completion notification` (G39)
- `Add a satisfying pixel click and sparkle effect` (G30)
- `The cursor moves smoothly twice, pauses for 0.3 seconds, then selects` (G09)
- `HUD must be minimal and event-based` (G15)
- `Fast pacing with an interactive moment every 2–3 seconds. Prompts appear only when usable.` (G17)
- `game-like exaggeration` (G31)

**고정·일관성**
- `Keep exactly: 1 …`, `Do not add …`, `Do not swap positions`, `All … must already be visible from frame one` (G36)
- `One man, one bicycle, one tree, one barrier. No duplicates, morphing, teleportation, object popping, floating/sliding` (G17)
- `The entire video must preserve the same paper world from start to finish` (G33)
- `preserving composition, perspective, subject positions and vehicle count` (G20)
- `Never skip steps. Every new element appears only after the previous stage is complete.` (G32)
- `only one giant realistic human hand is visible … Never cover the building. No additional hands.` (G32)
- `everything is obsidian … the only light is orange lava` / `lock it hard` (G22)

**안내 표시 지우기**
- `… route lines shown in video_1 are only movement guides and must not appear in the final video` (G27)
- `Ignore all red arrows and annotations. Remove all red markings before frame one.` (G36)
- `红色数字和箭头只作为镜头顺序参考，最终视频中不要出现` (G29)

**글자**
- `The screen is only allowed to display the following text, and the spelling must be completely correct: …` (G11)
- `textless skill icons` (G11), `health bars (no readable text)` (G42)
- `English text only, exact spelling, no gibberish` (G15), `不要乱码UI` (G29)
- `HUD overlays and text must remain crisp and un-warped` (G35)

**금지 줄**
- `no daylight, no blue sky, no game UI, no health bars, no text` (G22)
- `No subtitles, no UI.` (G27)
- `Negative: … cinematic movie shots, … duplicated characters, changing face/outfit, random text, subtitles, watermark, excessive HUD.` (G15)
- `NO SUBTITLES. NO TEXT ON SCREEN. NO CAPTIONS. NO WATERMARKS.` (G21)

---

## 3. Seedance 사용자들이 직접 말한 요령

| 요령 | 누가 말했나 | 원문(또는 번역) |
|---|---|---|
| 팔레트를 규칙 한 줄로 못 박아라. 안 그러면 밝은 판타지로 샌다 | G22 작성자 | 「lock it hard or the model runs off into bright fantasy」 |
| 카메라를 핀으로 꽂아야 「게임 느낌」이 난다 | G22 작성자 | 「thats what gives it the game feel instead of random cinematic shots」 |
| 정지 상태로 시작하지 말고 움직이는 중에 시작하라 | G22, G14 | 「open mid-action … never standing still」, 「First frame is already in motion」 |
| 맨 끝 금지 한 줄이 흔한 모습을 없앤다 | G22 작성자 | 「this one line kills the generic look」 |
| 화살표만으론 안 되고, 구간마다 장면(좌·우·안쪽)을 말로 보충하라 | G28(KEETY) | 「❌ 『빨간 화살표를 따라 달려』만」 |
| 10초는 짧아 경로를 지름길로 건너뛴다 | G28(KEETY) | 「10초로 하면 시간이 모자라 두 군데쯤 지름길」 |
| 안 보이는 곳은 안 적으면 모델이 맥락으로 채운다 | G27 작성자 | (인용 트윗 번역) |
| 근접할 곳은 근접 그림을 따로 넣어야 흐려지지 않는다 | G29 작성자 | 「다가갔을 때 흐려지지 않게」 |
| GPT에게 대본을 쓰게 한 뒤 붙여 넣는다 | G29 작성자 | 「GPT로 Seedance 2.0 대본을 생성」 |
| 컷마다 따로 뽑고, 실패한 컷만 최대 2번 다시 | G19 | 「regenerate only failed Seedance shots, with at most two retries per shot」 |
| 카메라가 「하지 않는 것」을 꼭 적어라. 안 적으면 각도를 자꾸 자른다 | Higgsfield 프롬프트 가이드(공식 블로그) [원문 읽음] | 「Be explicit about what the camera is NOT doing … Without it Seedance will default to cutting between angles」 |
| 첫 줄에 샷 수·전체 길이·비율 | Higgsfield 가이드 | 「state the number of shots, the total duration, and the aspect ratio at the top」 |
| 시간은 1초 단위, 구간은 예산처럼(너무 적으면 헤매고 너무 많으면 컷이 튐) | ByteDance 공식 가이드(scenemakers 요약 [요약만 봄]) + Atlas Cloud 가이드 [원문 읽음] | 「Time ranges work like a budget … Give a range too little to do, and the model wanders. Cram too much … rushed cuts」 |
| 첫 프레임(첫·끝) 작업은 비율이 첫 그림을 따른다 | Atlas Cloud 2.5 가이드 [원문 읽음] | 「First-frame or first-and-last-frame generation — Locked to the first image's ratio」 |
| 그림마다 역할을 하나씩(「@Image1 defines …」), 쓸모없는 배경은 「Do not use」 | Atlas Cloud 2.5 가이드 | 「Add an exclusion if a reference's background or extra people could leak into the output」 |
| 금지보다 긍정 서술. 금지는 자막·음악 정도만 | ByteDance 가이드(scenemakers 요약) [요약만 봄] | 「Use positive descriptions」 |
| 한 이미지를 「구도·위치의 정답」으로 지정하면 모호함이 사라진다 | evolink 2.5 모음 해설 [원문 읽음] | 「Designating one image as the truth for composition and screen positions removes ambiguity」 |
| 글자는 입력에서 빼고 동작만 뽑은 뒤 나중에 얹어라 | G46(업계) | 「Remove text from the input image, regenerate motion only, then overlay legible text in post」 |
| 한 번에 하나만 바꿔 다시 뽑아라(그림 → 프롬프트 → 길이 순) | G46(업계) | 「change one variable at a time」 |

**질문별 답(사례 기준):**
- **시간 순서로 쓰나, 초로 끊나?** 둘 다 쓴다. 게임 화면류는 거의 **초 구간**(`[0s–3s]`, `0–3s:`)이다. 사건이 적으면 단계만 써도 된다(공식).
- **동작은 몇 가지까지 되나?** 구간 하나에 주인공 동작 1~2개 + 사건 신호 1개가 잘 됐다(G01·G03·G27). G32처럼 0.6초에 단계 하나씩 15개를 넣으면 실제로는 6~7개만 읽혔다(👁). G28은 10초에 경로 구간이 많아 지름길이 났다.
- **영어? 중국어?** 영어가 많지만 중국어·일본어도 같은 모델에서 잘 돈다(G28·G29). 화면 글자는 원어로 둔다.
- **부정 프롬프트?** 공식은 긍정 위주다. 사용자들은 **맨 끝 한 줄**이나 `Negative:` 목록을 쓴다(G15·G22·G29). 길게 쓰기보다 「기본값 막기」에 쓴다.
- **다시 뽑는 횟수?** 공개된 숫자는 G19의 「컷당 최대 2회」뿐이다. G11·R2092472542783021455는 **같은 프롬프트를 두 모델에 돌려 비교**했다.
- **길이(영상)?** 15초가 가장 많다. 30초는 2.5에서 늘었다(G13·G15·G17). 8~10초는 고정 카메라 사례(G27·G32)였다.

---

## 4. 우리 프롬프트 초안 (② 3안, ① 3안)

**전제(Y-58):**
- 입력은 **목표 화면 한 장 = @Image1(첫 프레임)**이다.
- 안 C를 빼면 **HUD·글자 없는 판**을 넣고 **글자는 나중에 합성**한다(G30 👁 글자 깨짐, G46, G47).
- 끝 프레임·경로 그림은 필요할 때만 덧붙인다(「덧붙이는 줄」에 따로 적음).
- 모두 영어로 쓴다. 사례 다수가 영어이고, 화면 글자를 안 내므로 언어 문제가 없다.
- 캐릭터 이름 대신 **화면 위치**로 부른다(G05 「A left, B right」, G27 image 번호). 원화에서 그 위치가 맞는지 생성 전에 확인해야 한다.
- 길이: A·B는 10초, C는 12초. 10초에 구간 4개를 넘기지 않는다(G28 교훈).
- **생성은 하지 않았다.** 아래는 시험 전 초안이다. 뽑을 때는 사용자 허락(K-47)을 받는다.

### ② 밤 기지 살림 — 집사가 밭을 지나며 등짐이 쌓이고, 재료대로 빨려 들어가고, 화톳불 요리가 배식 줄로

#### ②-A 짧은 안 (약 620자)
```
@Image1 is the exact first frame. Keep its rooms, bridges, crops and characters exactly where they are.
Screen recording of a 2D quarter-view base-management game at night, small hand-painted chibi sprites.
Fixed camera: no movement, no rotation, no zoom.
The butler walks along the crop rows; every crop he passes pops out of the soil and stacks onto the bundle on his back, which grows taller with each step.
He reaches the storage table and the whole stack is sucked into it in a quick spiral.
At the campfire the pot bubbles and bowls hop out one by one to a short queue of goblins.
Only characters, crops, items, fire and smoke move.
No text, no UI, no new characters.
```
| 줄 | 근거 사례 |
|---|---|
| 1 첫 프레임·배치 고정 | G05, G36(「exact starting composition」), G20(「preserving … subject positions」) |
| 2 「Screen recording of a 2D … game」 + sprites | G01, G08(장르 한 마디) |
| 3 카메라 고정 3종 | G27, G32 |
| 4 지나가며 튀어나와 쌓임(동작 1개) | G39(동사 연쇄), G10(「bounces」), 1.2절 「구간마다 1~2개」 |
| 5 빨려 들어감 | G32(「Every new element appears only after the previous stage」의 단계 순서), G27 |
| 6 그릇이 하나씩 줄로 | G10(「one by one」), G39(요리 공정) |
| 7 무엇만 움직이나 | G41(「only the cursor and UI elements animate」) |
| 8 금지 한 줄 | G22, G27(「No subtitles, no UI」) |

#### ②-B 시간 순서 안 (약 1,650자)
```
@Image1 is the exact first frame and the single source of truth for layout, scale and screen positions: floating rooms on dark bedrock, narrow bridges, a crop field, a storage table, a campfire.
Screen recording of a 2D quarter-view (2:1 isometric) base-management game at night. Small hand-painted chibi sprites with readable silhouettes. Cool blue night with warm firelight pockets; the bedrock outside the rooms stays dark.
Fixed camera throughout the entire video. The camera must remain completely static: no movement, no rotation, no zoom.
Keep exactly: one butler, the goblins already in the image. Do not add characters. Do not swap positions.

[0s–3s] Already in motion: the butler walks along the crop rows. Mushrooms, glowing moon radishes and shadow barley pop out of the soil as he passes and land on the bundle on his back; the stack wobbles and grows one item at a time.
[3s–5s] He crosses the bridge to the storage table. The stack tips forward and is sucked into the table in a quick spiral; the table glows once.
[5s–8s] At the campfire the pot bubbles and steam rises. Bowls hop out of the pot one by one and slide along the counter.
[8s–10s] Goblins in a short queue each take a bowl and step aside; the next one steps forward. The butler turns back toward the field.

Background loops throughout: campfire flicker, drifting smoke, soft glow on the moon radish leaves.
Sound: soft footsteps, small pops for each crop, a whoosh for the storage table, bubbling pot, light wooden clacks for bowls. No music.
No text, no UI, no health bars, no daylight.
```
| 줄·칸 | 근거 사례 |
|---|---|
| 첫 줄 「single source of truth for layout, scale and screen positions」 | evolink 해설(「one image as the truth for composition and screen positions」), G36, G20 |
| 「2D quarter-view (2:1 isometric) … game」 | G01, G32(「isometric」), G28(아이소메트릭 지도) |
| 「readable silhouettes」 | G33, G34 |
| 팔레트 한 줄(밤 파랑 + 불빛, 암반 어둡게, Y-53·Y-57) | G22(팔레트 규칙) |
| 카메라 고정 문장 | G27(그대로) |
| 「Keep exactly … Do not add … Do not swap positions」 | G36, G17 |
| 구간 4개, 구간마다 동작 1~2개 | G01, G03, G22 4번, 3장 「예산」 |
| 「Already in motion」 | G22, G14 |
| 작물 3종이 튀어나와 등에 쌓임(Y-59·Y-60) | G39(동사 연쇄), G10(「one by one」) |
| 「sucked into … in a quick spiral; the table glows once」 | G10(「Energy reaches criticality and converges to a point」류), G29(금색 강조 한 번) |
| 「Bowls hop out … one by one」 / 줄 서서 받고 비켜남 | G10, G27(캐릭터마다 다른 동작) |
| 배경 반복 움직임 한 줄 | G37(「Ship rocks on waves throughout」), G27 |
| 소리 한 줄(효과음, 음악 없음) | G09(「No … background music. Only natural ambient sounds」), G03 |
| 금지 한 줄 | G22 |

#### ②-C 게임 연출 단어 많은 안 (약 2,000자, **글자 위험을 일부러 시험**)
```
@Image1 is the exact first frame. Keep every room, bridge, crop, table, campfire and character exactly where it is; the image is the truth for layout and scale.
This must look like authentic gameplay from a cozy 2D quarter-view (2:1 isometric) base-management game — not a cinematic, not a trailer. Small hand-painted chibi sprites, readable silhouettes, game-like exaggeration.
Fixed camera: no movement, no rotation, no zoom. Only characters, crops, items, effects, fire and smoke animate.
Keep exactly one butler and the goblins already in the image. No new characters.

[0s–3s] Already in motion: the butler strides along the crop rows. Each crop he passes pops out with a little bounce and a sparkle; a small "+1" floats up and fades. The bundle on his back stacks higher with each pickup, wobbling with squash-and-stretch.
[3s–5s] A tiny bubble with a crop icon appears above the butler's head when the stack is full. He crosses the bridge to the storage table.
[5s–7s] The whole stack spirals off his back and is sucked into the storage table; item icons fly in one by one and the table flashes gold once.
[7s–9s] At the campfire a round progress ring above the pot fills up; the pot bubbles, a puff of steam, and bowls pop out one by one.
[9s–12s] Goblins in a short queue each grab a bowl; a small heart pops above each goblin that eats. The next goblin steps forward. The butler turns back toward the field.

Game feel: tiny hit-stop on each pop, light bounce on every item landing, sparkles and soft glow, no camera shake.
The screen may show only small "+1" numbers and simple icons. No words, no letters, no UI panels, no health bars.
Sound: crisp pop for each crop, rising chime as the stack grows, whoosh into the storage table, bubbling pot, soft "ding" when the ring fills. No music.
```
| 줄·칸 | 근거 사례 |
|---|---|
| 「authentic gameplay … not a cinematic, not a trailer」 | G17, G39 |
| 「game-like exaggeration」 | G31 |
| 「Only … animate」 | G41 |
| 「pops out with a little bounce and a sparkle」 | G10(「bounces once」), G30(「pixel click and sparkle effect」) |
| 「"+1" floats up and fades」 | G15(「+30 POINTS」), G31(「floating damage numbers」) |
| 「squash-and-stretch」 | (사례 원문에 없음 — 우리 손맛 용어. 시험에서 먹히는지 확인할 줄) |
| 머리 위 아이콘 말풍선 | G01(말풍선), G27(머리 위 느낌표·물음표) |
| 「item icons fly in one by one … flashes gold once」 | G10(「stars popping up one by one」), G29(금색 강조) |
| 「round progress ring … fills up」 | G39(「cooking progress bar」), G02(「gauge filling up」) |
| 하트 팝업 | G30(하트 UI) |
| 「tiny hit-stop on each pop」, 「no camera shake」 | G02(「static … light screen shake on impacts」)를 뒤집어 흔들림 없이 멈춤만 |
| 글자 허용 명단(「may show only "+1" numbers and simple icons」) | G11(허용 명단), G11(「textless … icons」) |
| 소리 줄(「ding when the ring fills」) | G03, evolink 사례(「a "ding" discovery sound effect」) |
| **위험:** 「+1」과 아이콘이 깨질 수 있다 | G30 👁, G27 👁 — 깨지면 C의 글자 줄을 빼고 B로 간다 |

**② 덧붙이는 줄(필요할 때만):**
- 경로가 엉키면 위에서 본 경로 그림을 @Image2로 넣는다. `@Image2 shows the butler's path as a red line; it is only a movement guide and must not appear in the final video.`(G27·G28·G36)
- 재료대로 빨려 드는 궤적이 엉뚱하면 화살표 한 개 그림을 넣는다(G21).
- 박자가 안 맞으면 엔진 캡처를 @Video1로 넣는다(프리비즈). `@Video1 defines the butler's path, walking speed and event timing only. Do not use its art.` (G19·G20·G48, Atlas Cloud 「@Video 1 defines motion … Do not use its background」)

### ① 낮 디펜스 — 모험가가 입구로 들어와 함정에 밀리고, 손이 고블린을 집어 투입

#### ①-A 짧은 안 (약 640자)
```
@Image1 is the exact first frame. Keep its rooms, corridors, traps and monsters exactly where they are.
Screen recording of a 2D quarter-view dungeon defense game in daytime, small hand-painted chibi sprites.
Fixed camera: no movement, no rotation, no zoom.
Three adventurers walk in through the entrance and step onto a trap; spikes snap up and knock them back a few steps.
One giant hand reaches in from the top of the screen, picks up a goblin from the work room and drops it in front of the adventurers; the goblin lands with a small bounce and swings its club.
Only one hand is ever visible and it never covers the rooms.
No text, no UI, no new characters.
```
| 줄 | 근거 사례 |
|---|---|
| 1 첫 프레임·배치 고정 | G05, G36, G20 |
| 2 장르 + 「Screen recording」 | G01, G08 |
| 3 카메라 고정 | G27, G32 |
| 4 「Three adventurers」(개수) + 함정에 밀림(동작 1개) | G17(「One man, one bicycle」), G02(맞으면 반응) |
| 5 「One giant hand … picks up … drops」 | G32(「only one giant … hand … places, assembles and moves」) |
| 6 손 규칙 | G32(「Never cover the building. No additional hands.」) |
| 7 금지 한 줄 | G22, G27 |

#### ①-B 시간 순서 안 (약 1,700자)
```
@Image1 is the exact first frame and the single source of truth for layout, scale and screen positions: warm, bright rooms floating on dark bedrock, narrow corridors, the entrance on the left, traps on the floor, a work room with goblins.
Screen recording of a 2D quarter-view (2:1 isometric) dungeon defense game in daytime. Small hand-painted chibi sprites with readable silhouettes. Rooms are warm and bright; the bedrock outside stays dark.
Fixed camera throughout the entire video. The camera must remain completely static: no movement, no rotation, no zoom.
Keep exactly: three adventurers, the goblins already in the image. Only one giant hand ever appears.

[0s–3s] Already in motion: three adventurers march in through the entrance in a short line, the leader in front.
[3s–5s] The leader steps on a floor trap. Spikes snap up; the adventurers are knocked back two steps, stagger and regroup.
[5s–8s] One giant hand reaches in from the top edge of the screen, pinches a goblin in the work room, lifts it across the dungeon and drops it in front of the adventurers. The goblin lands with a small bounce and dust. The hand withdraws upward. It never covers the rooms.
[8s–10s] The goblin swings its club; the leader is pushed back toward the trap again. The other goblins keep working in the work room.

Background loops throughout: torches flicker, dust drifts in the light.
Sound: footsteps, a sharp metallic snap for the trap, a soft whoosh for the hand, a thud when the goblin lands, a club bonk. No music.
No text, no UI, no health bars, no additional hands.
```
| 줄·칸 | 근거 사례 |
|---|---|
| 첫 줄 진실 원본 + 배치 | evolink 해설, G36, G20 |
| 팔레트 한 줄(Y-57 낮 방 밝게, 암반 어둡게) | G22 |
| 카메라 고정 | G27 |
| 「Keep exactly … Only one giant hand」 | G36, G32 |
| 구간 4개 | G01, G03, G22 |
| 「Already in motion」 | G22, G14 |
| 함정 → 밀림 → 재정비 | G17(사건마다 반응), G02 |
| 손: 위에서 들어와 집고, 옮기고, 놓고, 빠짐 | G32(손이 단계별로 놓음), G41(손의 등장·퇴장을 문장으로) |
| 「lands with a small bounce and dust」 | G10(「bounces once」), G31(먼지·파편) |
| 「The other goblins keep working」 | G27(캐릭터마다 다른 일), Y-52 |
| 배경 반복 한 줄 | G37, G27 |
| 소리 줄 | G03, G09 |
| 금지 한 줄 + 「no additional hands」 | G22, G32 |

#### ①-C 게임 연출 단어 많은 안 (약 2,050자, **글자 위험을 일부러 시험**)
```
@Image1 is the exact first frame. Keep every room, corridor, trap, monster and the entrance exactly where they are; the image is the truth for layout and scale.
This must look like authentic gameplay from a 2D quarter-view (2:1 isometric) dungeon defense game — not a cinematic, not a trailer. Small hand-painted chibi sprites, readable silhouettes, game-like exaggeration.
Fixed camera: no movement, no rotation, no zoom. Only characters, the hand, traps and effects animate.
Keep exactly three adventurers and the goblins already in the image. Only one giant hand ever appears and it never covers the rooms.

[0s–2s] Already in motion: three adventurers march in through the entrance. A red exclamation bubble pops above the entrance.
[2s–4s] The leader steps on a floor trap: spikes snap up with a white flash, a tiny hit-stop, and the three adventurers are knocked back two steps; small damage numbers float up and fade.
[4s–7s] A giant hand reaches in from the top edge, pinches a goblin from the work room with a soft highlight outline around it, carries it over the corridor and drops it in front of the adventurers. Landing: bounce, dust ring, a short sparkle.
[7s–10s] The goblin bonks the leader with its club: white impact flash, hit-stop, knockback onto the trap again; the trap snaps a second time. The adventurers' small bars above their heads drop.
[10s–12s] The adventurers retreat a step; the goblin raises its club. The hand returns to its waiting spot at the top edge.

Game feel: hit-stop and white flash on every hit, light screen shake only on the two trap hits, item and character bounces, no other camera movement.
The screen may show only small damage numbers, a red exclamation bubble and tiny bars above the adventurers. No words, no letters, no UI panels.
Sound: metallic trap snaps, soft whoosh for the hand, thud on landing, cartoon bonk, short alert chime at the entrance. No music.
```
| 줄·칸 | 근거 사례 |
|---|---|
| 「authentic gameplay … not a cinematic, not a trailer」, 「game-like exaggeration」 | G17, G39, G31 |
| 「Only … animate」 | G41 |
| 손 규칙 | G32 |
| 입구 위 느낌표 말풍선(경보) | G01(red exclamation mark bubble), G14(머리 위 빨간 느낌표 + 경고음) |
| 「white flash, a tiny hit-stop … knocked back」 | G02(「light screen shake on impacts」), G38(「impact flashes」), G03(「screen flashes」) |
| 「damage numbers float up and fade」 | G31 👁, G03(「9999」) |
| 「soft highlight outline」(집힌 고블린 강조) | G29(금색 테두리 강조) |
| 「bounce, dust ring, sparkle」 | G10, G30 |
| 「small bars above their heads drop」 | G37(「HUD: … drops 60%」), G38(「HP decreases accurately with every hit」) |
| 「light screen shake only on the two trap hits」 | G02 |
| 글자 허용 명단 | G11, G15(「HUD must be minimal and event-based」) |
| 소리 줄 | G03, G14(alert sting) |
| **위험:** 숫자·머리 위 바가 깨지거나 사람마다 엇갈릴 수 있다 | G30 👁 — 깨지면 C의 글자 줄을 빼고 B로 간다 |

**① 덧붙이는 줄(필요할 때만):**
- 손이 엉뚱한 고블린을 집거나 다른 곳에 놓으면 경로 그림을 넣는다. `@Image2 marks the goblin to pick and the drop spot with a red circle and arrow; they are guides only and must not appear in the final video.`(G27·G29·G36)
- 손 모양이 우리 손(집게)과 다르면 손 참조를 넣는다. `@Image3 defines the hand's look only.`(Atlas Cloud 「@Image1 defines …」)

### 4.1 판정할 때 볼 것 (사례에서 실제로 망가진 곳)
1. **카메라가 1픽셀이라도 움직였나**(G33은 프롬프트대로 파고들었다. 우리 프롬프트에는 그런 줄이 없다).
2. **처음 배치가 유지되나** — 방·다리·작물 위치(G27·G32는 유지됐다).
3. **개수** — 집사 하나, 모험가 셋, 손 하나(G17·G32 규칙).
4. **글자·숫자 깨짐**(G30·G27 👁). C안에서만 본다.
5. **구간이 몇 개 읽히나** — 넣은 4~5개가 다 보이는지(G32는 15개 중 6~7개, G28은 지름길).
6. **0.5초 안에 무슨 일인지 읽히나**(이전 문서 VIDEO_HOWTO 판정 기준).

### 4.2 시험 순서 제안 (뽑기 전 사용자에게 묻는다, K-47)
1. ②-B와 ①-B를 한 번씩 뽑는다. 기본 안이다.
2. 카메라·배치·개수가 통과하면 같은 그림으로 C안을 한 번씩 뽑아, 게임 연출 단어가 먹히는지와 글자가 깨지는지를 본다.
3. 박자가 안 나오면 「덧붙이는 줄」의 엔진 캡처 프리비즈로 간다. **컷당 최대 2회**까지 다시 뽑는다(G19).
4. 한 번에 하나만 바꾼다. 순서는 그림 → 프롬프트 → 길이다(G46).

---

## 5. 출처 목록

**프롬프트 원문 모음 (재게시 사본, 각 항목에 X 원글 주소)**
- YouMind 영상 프롬프트: https://youmind.com/video-prompts/ (sitemap `youmind.com/sitemaps/prompts/sitemap/0~3.xml`에서 영문 990건 전부 받음) [원문 읽음]
- carat.im 프롬프트 갤러리: https://carat.im/en/prompt-gallery (sitemap 5,789건 전부 받음, JSON-LD `VideoObject.text`) [원문 읽음]
- renoise-ai/awesome-seedance-prompts: https://github.com/renoise-ai/awesome-seedance-prompts (CC BY 4.0, `data/prompts/*.json` 5,973건) [원문 읽음]
- 그 밖에 받아서 훑은 GitHub 모음: HuyLe82US/awesome-seedance-prompts, FizzEat/seedance-prompts-zh, marsoyang1/awesome-seedance-prompts. 게임 화면류 추가분 없음.

**가이드·업계 글**
- Higgsfield 「Seedance prompting guide」 https://higgsfield.ai/blog/seedance-prompting-guide [원문 읽음]
- Atlas Cloud 「How to write Seedance 2.5 prompts」 https://www.atlascloud.ai/blog/tips/how-to-write-seedance-2.5-prompts [원문 읽음]
- scenemakers 「Prompt guides for Seedance, Veo and Kling from their own docs」 https://scenemakers.club/guides/ai-video-prompts [원문 읽음 — 공식 가이드 원문은 아니고 그 요약]
- evolink Seedance 2.5 prompts 해설 https://evolink.ai/seedance-2-5-prompts [원문 읽음]
- Segwise 「Image-to-Video for App Ads」 https://segwise.ai/blog/image-to-video-app-ads-workflow [원문 읽음]
- FrameMaq 릴 https://www.youtube.com/watch?v=OrEV-yG9YCg [설명란만] / Behance https://www.behance.net/masood-artist [제목만]
- Dom the AI Tutor 프리비즈 비교 https://www.youtube.com/watch?v=ZuAWE_1uCAI [설명란만]
- Veo 3 가짜 게임플레이 기사: gizmodo https://gizmodo.com/after-deepfaking-youtube-googles-veo-3-could-slop-ify-video-games-next-2000608209, 9to5google https://9to5google.com/2025/05/21/videos-from-google-veo-3-are-impressive-and-terrifying/ [요약만 봄]
- 「ATOMIC GAINS — Seedance 2.0 Prompt Library」 https://docs.google.com/document/d/1dMyxuIO11m4rYAVQSB-SvIJg0fGEBViD [원문 읽음, 게임 화면 없음]

**👁 프레임을 직접 본 영상(8편):** G22(carat p/32655), G27, G29, G30, G31, G32, G33, G35.
- G34·G36은 영상만 받고 프레임 시트를 열지 않았다. 그래서 👁 표시가 없다.
- 영상과 시트는 저장소 밖 임시 폴더에 있다. 저장소에는 넣지 않았다.

---

## 6. 남은 것

- **쿼터뷰 2D 기지 경영 화면의 실제 결과는 아무도 공개하지 않았다.** 위 초안은 가까운 사례(G27·G32·G01)의 문장을 옮긴 것이다. 먹히는지는 ②-B·①-B 한 번씩 뽑아야 안다.
- Reddit 사례는 0건이다(도구 차단). 다음 세션에서 ego lite로 r/aivideo·r/Seedance를 열어 볼 수 있다(로그인 없이 읽기만).
- 「squash-and-stretch」, 「hit-stop」은 우리가 넣은 손맛 용어다. 사례 원문에는 없다. 모델이 알아듣는지 C안에서 확인한다.
- ROADMAP 5장 반영표에는 아직 올리지 않았다. 이번 지시가 「이 파일만 커밋」이어서다. PM이 올린다.
