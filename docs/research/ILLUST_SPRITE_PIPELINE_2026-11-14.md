# 일러스트(HD 2D SD) 필드 캐릭터 파이프라인 조사 (2026-11-14)

조사 범위: 웹 검색·공개 페이지 읽기만 했다. 생성·구매·로그인은 하지 않았다. 직접 시험한 것은 없다. 표에 「제안」이라고 적은 것은 출처가 없는 우리 쪽 판단이고, 시험해서 확인해야 한다.
참고: `docs/ART_SPEC.md` 맨 위에 「픽셀 포기, 일러스트」 전환을 이미 적었다(11-14). 새 규격은 사용자 승인 뒤 그 문서에 적는다.

## 요약 5줄
1. **같은 캐릭터를 여러 동작으로 그리는 일은 아직 AI 혼자 못 한다.** OpenAI 공식 문서도 「반복 캐릭터 일관성 유지가 어려울 수 있다」고 적고 있다. 2026년에 실제로 쓰이는 방식은 「기준 그림(앵커) 1장 → 방향별 앵커 → 영상(Seedance)으로 동작 → 프레임 8~12장 고르기 → 배경 제거 → 발 기준선 맞추기」다(chongdashu 레포). 이 레포도 이미지 생성은 일의 20%이고 나머지 80%는 파이프라인 작업이라고 적는다.
2. **우리 조건(한 화면 수십 명, 웹, Spine 금지)에는 「방향별 정지 그림 1장 + 코드 애니메이션」이 주력으로 맞다(제안).** PixiJS v8의 `MeshPlane`/`MeshSimple` 정점 변형, 트윈(숨쉬기·통통 튀기·기울이기·찌르기), `pixi-filters`(외곽선·번쩍임)만으로 대기·걷기·공격·피격을 만들 수 있다. 일관성은 100%이고 용량은 영상 프레임 방식의 수십분의 1이다. Phaser 4는 Mesh를 없앴으므로 엔진은 **PixiJS** 쪽이 맞다.
3. **부위 분리는 AI로 자동화할 수 있게 됐다.** Qwen-Image-Layered(2025-12, Apache 2.0)가 그림 한 장을 RGBA 레이어 2~8장으로 나누고, See-through(SIGGRAPH 2026)가 애니 캐릭터를 최대 23개 부위 PSD로 나눈다. 다만 2등신 SD에도 잘 되는지는 확인 못 했다. 그래서 2단계 선택지로 둔다. 자동 리깅 도구 StretchyStudio는 **Spine JSON으로 내보내서** Spine 런타임 라이선스 문제가 생기므로 쓰지 않는다.
4. **규격(제안):** 원본은 생성기가 내는 큰 그림(키 900~1400px)을 정본으로 두고, 게임에는 오프라인에서 축소한 **1x(키 약 180px) + 2x(약 360px) 두 벌**을 아틀라스로 넣는다. 방향은 **앞 3/4·뒤 3/4 두 장을 그리고 좌우 반전으로 대각 4방향**을 만든다(Don't Starve·RimWorld·chongdashu 모두 「그린 방향 + 좌우 반전」). 외곽선은 화면에서 2px 이상이 되도록 원본에서 키의 약 1%로 굵게 그린다.
5. **추천 한 줄:** 「기준 시트(가이드선) → GPT Image로 방향별 정지 그림(투명 배경) → BiRefNet로 가장자리 정리 → 스크립트로 키·발 기준선 정규화와 1x/2x 축소 → PixiJS에서 메시·트윈·필터로 코드 애니메이션」. 영상→프레임은 코드로 안 되는 큰 기술 동작에만 쓴다.

---

## 1. AI로 같은 캐릭터를 여러 자세·방향으로 일관되게 그리는 법

### 1.1 지금 쓰이는 표준 순서 (chongdashu/ai-game-spritesheets)
출처: https://github.com/chongdashu/ai-game-spritesheets (MIT, 프롬프트 8개 + 참조 그림. 코드는 없음)

| 단계 | 내용 | 비고 |
|---|---|---|
| 1 | 컨셉 그림(박스아트) | 이 그림에서 바로 스프라이트를 뽑는 방법은 **탈락**했다(`02b-south-from-boxart-rejected.png`) |
| 2 | **남쪽(정면) 앵커**: 가이드 격자를 함께 넣어 그린다 | 「가장 중요한 한 장」 |
| 3 | **중립 앵커**: 무기·마법·효과를 뺀 기본 자세 | 이 단계를 거쳐야 걷기 영상이 안 무너진다고 함 |
| 4 | 서쪽·북쪽 앵커. **동쪽은 서쪽을 좌우 반전** | |
| 5 | 걷기: **Seedance 2.0 image-to-video**(fal.ai) | 「실제로 되는 건 이것뿐」 |
| 6 | 영상(약 90프레임)에서 **8~12장**을 골라 한 바퀴 루프 | 수동 선택 |
| 7 | 공격·대기: **5×2 칸 가이드 위에 10프레임 시트**를 이미지 생성으로 | |
| 8 | 배경 제거: Bria(fal) 또는 remove.bg, 아니면 크로마(#FF00FF·#00FF00) | |
| 9 | 정규화: 「같은 캐릭터, 같은 크기, 같은 발 기준선」 | 아래 1.3 |

- 걷기 영상 프롬프트 규칙(05번 파일): 앵커 **한 장만** 넣는다. 가이드 격자를 두 번째 입력으로 넣으면 결과에 섞여 이상해진다. 카메라 고정·줌 없음·제자리 걷기·방향 전환 금지·무기와 효과 금지·평평한 단색 배경(바닥이나 방으로 바뀌면 안 됨). 4~5초에 80~120프레임. 같은 자세가 다시 나오는 구간을 한 주기로 잡고 그 안에서 고르게 8~12장을 고른다. 캐릭터가 화면 밖으로 흘러가면 다시 뽑는다. 방향 3개(S·W·N)에 다시 뽑기를 더한 비용을 잡으라고 한다.
  - https://raw.githubusercontent.com/chongdashu/ai-game-spritesheets/main/prompts/05-walk-cycle-i2v.md
- 이 레포는 결과를 「진짜 픽셀이 아닌 mixel」이라 부르고 시제품용이라고 한다. 우리가 픽셀을 포기한 이유와 같다.

### 1.2 기준 시트·참조 이미지 방식
- **GPT Image (OpenAI)**: 최신 모델 `gpt-image-2.5`(Sunburst/Flare)와 `gpt-image-2.6`이 있다. 편집에 참조 이미지 여러 장(문서 예시는 4장)을 함께 넣을 수 있다. `gpt-image-2`는 모든 입력 이미지를 고충실도로 처리한다. **투명 배경**은 2.5 모델에서 `background: "transparent"` + png/webp로 된다. 공식 한계: 「반복 캐릭터·브랜드 요소의 일관성 유지가 어려울 수 있다」, 「구조적인 배치를 정확히 맞추기 어려울 수 있다」.
  - https://developers.openai.com/api/docs/guides/image-generation
- **Nano Banana (Gemini 이미지)**: 참조 이미지를 최대 14장까지 섞는다. Nano Banana 2.1 / Gemini 3.1 Flash Image는 물체 10장·**인물 4장**까지, Gemini 3 Pro Image는 물체 6장·**인물 5장**·화풍 3장까지다. 투명 배경은 문서에 언급이 없다(확인 못 함).
  - https://aistudio.google.com/docs/image-generation
- 커뮤니티 경험담: 「NB2가 GPT Image 1.5보다 스프라이트 시트 일관성이 낫다」, 「한 요청에 물체 9개 이하로 줄이면 환각이 준다」. 독립 시험이 아니라 경험담이다.
  - https://www.skills.lc/jamditis/claude-skills-journalism/jamditis-claude-skills-journalism-animated-sprite-gen-skill-md
- 캐릭터 시트를 먼저 만들고 그 시트를 다음 생성의 입력으로 쓰는 방식, 16:9 가로 캔버스를 권하는 튜토리얼이 있다.
  - https://lilys.ai/en/notes/nano-banana-20260127/consistent-character-sheets-nano-banana

### 1.3 같은 크기·발 기준선으로 맞추는 법
- chongdashu 08번: 발 기준선 = 불투명 픽셀의 맨 아래 Y. 모든 프레임을 같은 중심 X·같은 발 Y로 새 캔버스(예: 256×256)에 붙인다. 키는 승인된 대기·걷기 시트와 비교해서 맞추고, 작게 나온 공격 프레임은 키운다. 마지막에 접촉 시트(contact sheet)와 GIF로 확인한다. 이 레포에서는 수동 작업이다.
  - https://raw.githubusercontent.com/chongdashu/ai-game-spritesheets/main/prompts/08-normalization.md
- 발이 미끄러지는 현상(foot sliding)은 대부분 기준점(pivot) 정렬 문제다. 가로 중심을 맞추면 좌우 흔들림이 없어지고, 바닥선을 맞추면 위아래 흔들림이 없어진다.
  - https://loopsprite.pages.dev/slice/guide-sprite-alignment-pivot.html
- **우리 쪽 보완(제안):** 무기를 든 그림은 bbox(외곽 상자) 중심이 무기 쪽으로 치우친다. 가로 중심은 **아래 15% 줄(발)의 불투명 픽셀 중심**으로 잡고, 키 기준은 「정수리~발」로 잰다. 정수리 위치를 자동으로 찾기 어려우면 앵커 생성 때 머리선·발선이 그려진 가이드를 참조로 넣고, 검사 때 기준 실루엣을 50% 투명도로 겹쳐 본다.

### 1.4 영상 모델로 동작 프레임 뽑기 (image-to-video → 프레임 → 배경 제거 → 정렬)
- **Seedance 2.0 (fal.ai)**: 첫 프레임 이미지가 필수이고 **끝 프레임 이미지도 넣을 수 있다**(같은 자세를 넣으면 루프에 유리할 것으로 보임. 스프라이트에서 확인한 출처는 못 찾음). 4~15초, 480p·720p·1080p. 가격은 초당 $0.3024(fast는 $0.2419, 최대 720p).
  - https://fal.ai/models/bytedance/seedance-2.0/image-to-video
- Replicate 예시: Seedance 2.0에 캐릭터 그림 1장 + 동작 참조 영상을 넣어 3×3 칸 8방향 달리기를 한 번에 뽑는 사례가 있다(단일 예시).
  - https://replicate.com/p/907hgbmnx9rmw0d0p16vnby8e4
- 우리 계정(Higgsfield Ultra) 실측 크레딧: Seedance 2.5 4초 720p 소리 없음 28, 480p 12. Seedance 2.0 fast 5초 720p 12.5. → `docs/research/HIGGSFIELD_ULTRA_2026-11-13.md` 2절.
- 프레임 추출: `ffmpeg -i walk.mp4 -vf "fps=12" raw_%03d.png` 후 고른다.
  - https://pixie.haus/resources/creating-movement-engineering-pixel-art-animation-ai
- **투명 배경 영상**: Wan-Alpha(2025-09, Apache 2.0)는 알파 채널이 있는 영상을 직접 만든다. 다만 공개된 것은 텍스트→영상(Wan2.1-14B)이고, 배경 찌꺼기·알파 오류가 남는다고 한다. 내 그림을 넣는 image-to-video 알파 버전은 확인 못 함.
  - https://huggingface.co/htdong/Wan-Alpha , https://arxiv.org/pdf/2509.24979
- 키프레임 사이 채우기: ToonCrafter(SIGGRAPH Asia 2024, Apache 2.0)는 그림 2장 사이의 중간 프레임을 만든다. 512×320 해상도에 GPU 약 12GB가 필요한 연구용이라 우리 해상도에는 작다.
  - https://github.com/ToonCrafter/ToonCrafter

### 1.5 실패 사례 (모은 것)
| 실패 | 원인·출처 |
|---|---|
| 방향마다 그림이 무너짐 | 우리 PixelLab 8방향 시험(`docs/research/PIXELLAB_DIRECTIONS_2026-11-14.md`) |
| 박스아트에서 바로 스프라이트 → 탈락 | chongdashu README |
| 가이드 격자를 영상 입력에 넣으면 결과에 섞임 | chongdashu 05 |
| 프레임마다 빛·그림자가 기어다님(깜빡임) | 매 프레임 조명을 다시 계산하기 때문이라는 설명. https://www.atlascloud.ai/blog/tips/minimax-h3-game-sprites-atlas-guide (업체 글) |
| 모자·머리 모양이 프레임마다 바뀜, 팔다리가 2프레임 사라져도 그대로 시트에 들어감 | https://aiindigo.com/blog/simple-sprite-sheet-generation-deep-dive-technical-review |
| 색이 바뀌고 발이 미끄러지고 기준점이 떠돎 | r/aigamedev 2025-09 https://libreddit.winscloud.net/r/aigamedev/comments/1nckh1v/using_ai_to_generate_sprite_sheets_and_clean_them |
| 머리카락 같은 가는 부분이 배경 제거 마스크에서 깜빡임 | https://sorceress.games/blog/clean-an-ai-video-background-remover-for-sprite-loops (업체 글) |
| remove.bg 같은 도구가 시트 전체를 하나로 잘라 칸 배치를 망침 → **프레임마다 따로** 배경 제거 | 검색 요약(1.4 검색). 원문 확인 못 함 |
| 카메라 팬·줌이 들어가면 2D 에셋으로 못 씀 | pixie.haus 위 링크 |

---

## 2. Spine 없이 코드로 일러스트 캐릭터를 움직이는 법

### 2.1 엔진 선택: PixiJS v8 (Phaser 4는 Mesh 없음)
- **PixiJS v8 메시 종류**(공식 가이드): `Mesh`(저수준), `MeshGeometry`, `MeshSimple`(정점·UV·인덱스 배열을 직접 넣음, `autoUpdate = true`로 매 프레임 정점 수정), `MeshRope`(조종점을 따라 그림을 휨: 꼬리·망토·리본), `MeshPlane`(격자로 나눈 사각형. 격자 와핑용), `PerspectiveMesh`(네 모서리를 옮겨 가짜 원근).
  - https://pixijs.com/8.x/guides/components/scene-objects/mesh
- **Phaser 4**(2026-04 정식): Mesh와 Plane이 **제거**됐다(「제대로 된 3D는 나중에」). 대신 Filters(Glow, Shadow, Blur, Displacement, Wipe, GradientMap 등), 틴트 모드(MULTIPLY, FILL, ADD, SCREEN 등), 대량 스프라이트용 SpriteGPULayer(한 번에 수백만 개. 단, 텍스처 하나만 쓰고 갱신 비용이 크고 클릭·물리 불가)가 생겼다. 정점 변형을 쓰려면 Phaser보다 PixiJS가 맞다.
  - https://unpkg.com/phaser@4.2.1/skills/v4-new-features/SKILL.md , https://phaser.io/news/2026/05/phaser-3-vs-phaser-4

### 2.2 단계별 방법 (쉬운 것부터, 모두 「제안」 — 기법 자체는 흔한 것)
| 단계 | 필요한 그림 | 방법 | 만들 수 있는 동작 |
|---|---|---|---|
| A. 통째 트윈 | 방향별 1장 | 발밑을 기준점으로 `scale`·`rotation`·`position`만 움직임 | 숨쉬기(세로 1.00↔1.03), 걷기 통통 튀기(\|sin\|으로 위로 + ±3~5° 흔들기), 이동 방향으로 기울이기, 착지 찌그러짐, 찌르기(앞으로 쭉 늘었다 돌아옴), 맞으면 뒤로 밀리며 찌그러짐, 죽음(넘어지며 투명) |
| B. 격자 메시 변형 | 방향별 1장 | `MeshPlane` 격자(예: 가로 4 × 세로 6) 정점을 높이(UV.y)별 가중치로 움직임 | 상체만 숨쉬기(발은 고정), 머리·머리카락·망토 흔들림, 공격 전 몸을 뒤로 젖히기, 바람 |
| C. 부위 컷아웃 | 부위별 조각(머리·몸·팔·무기 등) | 조각마다 스프라이트·메시를 두고 코드로 회전·이동 | 팔 휘두르기, 무기 궤적, 고개 돌리기, 눈 깜빡임(눈 조각 교체) |
| D. 영상 프레임 | 동작당 8~12장 × 방향 | 1.4의 영상→프레임 | 코드로 안 되는 큰 기술 동작만 |

- 찌그러짐·늘어남(squash & stretch)은 속도가 붙으면 진행 방향으로 늘이고 멈출 때 찌그러뜨린다. 너무 세게 하면 그림과 충돌 판정이 어긋나므로 짧게 쓴다.
  - https://www.gamedeveloper.com/game-platforms/12-principles-for-game-animation , https://cxong.github.io/2023/03/12-principles-of-animation
- 통통 튀는 복귀는 트윈 두 단계(찌그러짐 → elastic ease로 1.0 복귀)로 만든다. 프레임 없이 부위를 코드로 돌리고 크기를 바꾸는 2D 게임 사례도 있다(검색 요약. 원문 미확인).
  - https://coddy.tech/learn/godot/game_feel/squash_and_stretch , https://godotforums.org/d/32928/2

### 2.3 셰이더 효과
- **pixi-filters v6 (PixiJS v8용)**: `OutlineFilter`(두께·색), `GlowFilter`, `ColorOverlayFilter`(색·알파 → 하얗게 번쩍임에 사용 가능), `AdjustmentFilter`(밝기·채도), `DropShadowFilter`, `ShockwaveFilter`, `SimplexNoiseFilter` 등 39종.
  - https://pixijs.io/filters/docs/
- **맞으면 하얗게 번쩍임**: 표준은 프래그먼트 셰이더에서 `mix(색, 흰색, flash)`를 하고 **알파는 원래대로 둔다**(알파를 무시하면 흰 사각형이 됨). 맞는 순간 1.0으로 올리고 몇 프레임에 걸쳐 0으로 내린다. 서서히 올라가면 안 되고 지수적으로 줄어야 한다.
  - https://godotshaders.com/?p=2767 , https://gamedev.net/shaderlab/36-hit-flash-and-damage-tint/ , https://www.construct.net/en/forum/construct-classic/help-support-using-construct-38/flash-effect-33590
- **바람·흔들림**: 정점 셰이더에서 UV.y(그림 높이)를 가중치로 위쪽만 옆으로 민다. 아틀라스를 쓸 때는 칸 안 좌표로 바꿔 계산하고 옆 칸이 번지지 않게 자른다. Godot 예시지만 원리는 PixiJS 필터·메시에 그대로 옮길 수 있다.
  - https://godotshaders.com/shader/2d-wind-sway/ , https://godotshaders.com/shader/2d-pixel-perfect-wind-sway-effect/
- 수십 명에게 필터를 하나씩 걸면 느려질 수 있다. 외곽선은 아틀라스를 만들 때 미리 그려 두고, 번쩍임만 실시간으로 하는 쪽이 안전하다(제안. 성능은 확인 못 함).

### 2.4 AI로 부위 분리(레이어 나누기) 자동화
| 도구 | 내용 | 라이선스·조건 | 출처 |
|---|---|---|---|
| **Qwen-Image-Layered** (2025-12-19) | 그림 1장 → RGBA 레이어 2~8장, 레이어를 다시 쪼갤 수 있음. diffusers·ComfyUI·Replicate | Apache 2.0 | https://github.com/QwenLM/Qwen-Image-Layered , https://arxiv.org/abs/2512.15603 , https://replicate.com/qwen/qwen-image-layered |
| **See-through** (SIGGRAPH 2026) | 애니 캐릭터 1장 → 가려진 부분까지 채운 **최대 23개 부위** PSD + 깊이 순서 | 코드 Apache 2.0. 가중치 라이선스와 상용 가능 여부는 페이지에 없음(**확인 못 함**). GPU 12~16GB(NF4 양자화 시 약 8GB) | https://github.com/shitagaki-lab/see-through , https://arxiv.org/abs/2602.03749 |
| StretchyStudio | See-through PSD를 받아 DWPose로 자동 리깅, 메시 변형. 브라우저 | MIT. **내보내기가 Spine 4.0 JSON뿐** | https://github.com/MangoLion/stretchystudio |
| ToonOut (BiRefNet 파생) | 애니 그림 배경 제거를 개선한 미세조정 모델 | 확인 못 함 | BiRefNet 레포 안내 |

- 한계: See-through 저자는 「Image-to-Live2D가 아니다」, 「리깅은 범위 밖」, 「자동 분리가 화가의 선택과 다를 수 있다」고 적는다. **학습이 애니풍 일반 일러스트라 2등신 SD·높은 탑다운 시점에도 잘 되는지는 확인 못 함.**
- Qwen-Image-Layered로 Live2D용 얼굴 부위를 나눠 본 시험기가 있다(결과 세부는 안 읽음): https://lilting.ch/en/articles/qwen-image-layered-live2d-face-parts
- **StretchyStudio를 쓰지 않는 이유:** Spine 런타임 라이선스는 「제품을 쓰는 각 사용자가 Spine Editor 라이선스를 가질 것」을 요구한다. 다른 도구로 만든 뼈대 데이터에 적용되는지는 문서에 명시가 없다. 게다가 사용자 지시가 Spine 금지다. 부위를 나눈 뒤 움직이는 일은 2.2의 C처럼 PixiJS 코드로 직접 하면 된다.
  - https://esotericsoftware.com/spine-runtimes-license

### 2.5 상용 게임 사례 (기법만)
| 게임 | 방식 | 근거 수준 |
|---|---|---|
| Don't Starve (Klei) | **뼈대 없는 컷아웃**. 애니메이터가 Flash로 작업. 캐릭터 부위 약 12개. 방향은 **앞·뒤·옆 3개, 반대쪽은 옆을 좌우 반전**(그래서 비대칭 디자인이 문제가 됨) | 전 Klei 개발자의 포럼 글 등 2차 자료. https://forums.kleientertainment.com/topic/48557-asymmetcrical-character-design/ , https://kleiforums.com/topic/37151-tutorial-adding-a-custom-idle-animation/ |
| RimWorld | 몸·머리·머리카락·모자를 **방향별 정지 텍스처**로 겹침. `_south`, `_north`, `_east`가 필수이고 `_west`가 없으면 동쪽을 반전 | 모딩 위키. https://rimworldwiki.com/wiki/Modding_Tutorials/Textures 「걷기 프레임이 없다」는 내 기억이고 확인 못 함 |
| Super Auto Pets | 개발자가 「나중에 모든 펫에 애니메이션 프레임을 넣을 계획」이라고 함 → 당시에는 정지 그림 + 코드 움직임 | 개발자 Reddit 글. https://redlib.belloworld.it/r/superautopets/comments/twwx2e/developers_perspective_on_the_new_art/i3im3xy/ |
| Brotato·Vampire Survivors 등 | 정지 그림을 코드로 흔드는 방식으로 알려져 있으나 | **확인 못 함**(검색에 원문 없음) |

---

## 3. 일러스트 스프라이트 규격의 일반적인 정답

### 3.1 해상도: 원본은 크게, 게임에는 해상도별로 미리 줄인 묶음
- Toon Boom Harmony(게임용 내보내기)는 **목표 해상도마다 스프라이트 시트를 따로 만든다**(기본 HD·FullHD·QuadHD). 게임 엔진은 해상도에 따라 시트를 바꿔 쓴다.
  - https://docs.toonboom.com/help/gaming-22/gaming/sprite-resolutions.htm
- PixiJS는 텍스처에 `resolution`이 있다(예: 가로 200px 원본에 resolution 2면 화면 논리 폭은 100). @2x 묶음을 고해상도 화면에 쓸 수 있다. 큰 그림을 실시간으로 많이 줄이면 밉맵 단계 사이에서 흐려진다는 보고가 많다. 아틀라스(스프라이트 시트)에 밉맵을 쓰면 칸 정렬 때문에 흐려질 수 있다고 TexturePacker가 경고한다.
  - https://app.unpkg.com/pixi.js@8.17.1/files/lib/rendering/renderers/shared/texture/sources/TextureSource.d.ts , https://html5gamedevs.com/topic/43947-maintaining-sharpness-while-downscaling-large-sprites , https://www.codeandweb.com/texturepacker/knowledgebase/mipmap-support
- 오프라인 축소: Node `sharp`의 기본 커널은 `lanczos3`다(그 밖에 mitchell, mks2021 등).
  - https://sharp.pixelplumbing.com/api-resize
- **우리 제안 규격**(근거는 위 원리. 수치는 시험으로 정한다):

| 항목 | 값 |
|---|---|
| 정본(마스터) | 생성기 출력 그대로(GPT Image 1024×1536 등). 캐릭터 키 900~1400px. `C:\NewGameAssets\`에 보관 |
| 게임 1x | 1920×1080 화면 기준 캐릭터 키 **약 180px**(150~200 범위에서 한 값으로 고정). 칸은 키 + 무기·동작 여백(예: 256×256) |
| 게임 2x | 키 약 360px, 칸 512×512. 4K·고DPI·카메라 확대용 |
| 모바일 | 1x만 쓰거나 0.75x를 따로 만든다 |
| 축소 | 오프라인 lanczos3 한 번에. 게임 안 배율은 0.75~1.25 안에서만 |
| 방향 | 앞 3/4(오른쪽 아래) 1장 + 뒤 3/4(오른쪽 위) 1장, 좌우 반전으로 4방향 |
| 기준점 | 발 기준선 = 칸 아래에서 고정 위치(예: 칸 높이의 90%), 가로 중심 = 발 중심 |
| 머리 비율 | 2~2.2등신(머리 = 키의 약 45~50%) — 원래 ART_SPEC 값 재사용 |

### 3.2 방향: 대각 4방향 vs 좌우 2방향
- 근거 있는 사례는 모두 「그린 방향 + 좌우 반전」이다: Don't Starve(앞·뒤·옆 + 반전), RimWorld(남·북·동 + 서는 반전), chongdashu(S·W·N + E는 반전).
- 높은 탑다운 경영 게임에서 대각 4방향이 정답이라는 출처는 찾지 못했다(**확인 못 함**).
- 제안: 시제품은 **앞 3/4 한 장 + 좌우 반전(2방향)**으로 시작하고, 뒤로 걸어가는 모습이 어색하면 뒤 3/4를 더해 4방향으로 늘린다. 반전하면 무기 든 손이 바뀌지만, 우리는 **무기를 모두 양손으로 들기로 했으므로**(커밋 ba82287) 비대칭 문제가 작다.

### 3.3 줄였을 때 선 굵기·얼굴이 살아 있게 하는 법
- 모든 캐릭터의 외곽선 굵기를 같게 맞춰야 한 화면에서 어울린다.
- 가장자리 흰 테두리(halo)는 축소할 때 알파 처리 때문에 생기고, premultiplied alpha가 아니면 더 두꺼워진다고 한다. → 축소와 PixiJS 모두 premultiplied alpha로 맞춘다.
  - 위 두 줄은 검색 요약에서 가져왔다. 어느 글인지 원문을 열어 확인하지 못했다. 후보: https://forums.getpaint.net/topic/110325-downscaling-line-images/ , https://itch.io/post/8448610
- **제안 수치:** 화면에서 외곽선이 2px 이상이 되게, 원본에서 외곽선을 캐릭터 키의 약 1%로 그리라고 프롬프트에 적는다(키 1200px이면 약 12px. 1/6.7로 줄이면 약 1.8px). 눈은 화면에서 세로 8px 이상이 되게 한다. 볼터치·작은 장식처럼 1x에서 2px 아래로 사라지는 것은 일부러 키우거나 뺀다. 줄인 뒤 약한 언샤프를 한 번 건다.
- 검사는 **실제 크기(1x)로 수십 명을 깔아 놓은 화면**에서 한다(CLAUDE.md 「화면으로 판정」).

### 3.4 아틀라스·용량
- PixiJS v8은 KTX2/Basis 압축 텍스처를 지원하고, AssetPack 빌드 도구가 PNG에서 `.ktx2`·`.basis` 변형을 만들어 기기별로 골라 쓴다(없으면 PNG). 압축 텍스처는 모바일 메모리와 업로드 시간을 줄인다. 압축률 「4~8배」는 업체 주장이다.
  - https://pixijs.com/8.x/guides/components/assets/compressed-textures
- 2048·4096 아틀라스 크기를 모바일에서 어떻게 고를지에 대한 PixiJS 공식 지침은 못 찾음(**확인 못 함**).
- **어림 계산(제안, 비압축 RGBA, 1x 칸 256×256 = 0.25MB, 캐릭터 종류 10개 가정):**

| 방식 | 장수 | 메모리 |
|---|---|---|
| 정지 그림 + 코드 애니메이션 (2방향) | 10 × 2 = 20장 | 약 5MB |
| 영상 프레임 (동작 3개 × 8프레임 × 2방향) | 10 × 48 = 480장 | 약 120MB |
| 같은 영상 프레임을 2x로 | 480장 × 1MB | 약 480MB |

→ 영상 프레임 방식은 웹·모바일에서 메모리가 금방 찬다. 큰 기술 동작 몇 개에만 쓰는 이유다.

---

## 4. 우리에게 맞는 추천 파이프라인

### 4.1 한 줄 요약
**「가이드선 있는 기준 시트 → GPT Image로 방향별 정지 그림 1장씩(투명 배경) → BiRefNet로 가장자리 정리 → 스크립트로 키·발 기준선 정규화와 1x/2x 축소·아틀라스 → PixiJS에서 메시·트윈·필터로 코드 애니메이션. 부위 분리(Qwen-Image-Layered/See-through)와 영상→프레임(Seedance)은 시험해서 필요한 곳에만.」**

### 4.2 단계표
| # | 단계 | 도구 | 비용 | 위험 |
|---|---|---|---|---|
| 0 | 규격 확정: 키·칸·기준선·머리 비율·외곽선 굵기·방향(3.1표) | 문서(`ART_SPEC.md` 갱신) | 0 | 규격 없이 그리면 다시 그림. 사용자 확정이 필요 |
| 1 | 기준 시트: 캐릭터 1명을 앞 3/4·뒤 3/4로, 머리선·발선 가이드를 참조로 | GPT Image(Codex 레인, 구독) 또는 Nano Banana Pro(Higgsfield 2크레딧/장) | 구독 안 / 장당 2크레딧 | 일관성 한계(OpenAI 공식). 가이드가 그림에 섞임 → 가이드는 참조로만, 결과에서 지움 |
| 2 | 방향별 정지 그림: 기준 시트를 참조로, **무기·효과 뺀 중립 자세**와 무기 든 대기 자세 | 같은 생성기, 투명 배경(`background: transparent`) | 위와 같음 | 방향끼리 얼굴·옷이 달라짐 → 비교판으로 PM 직접 검수 |
| 3 | 배경 제거·가장자리 정리 | **BiRefNet**(MIT, 로컬) 또는 Higgsfield `remove_background` | 로컬 0 / 크레딧 확인 못 함 | **RMBG-2.0(Bria)은 CC BY-NC → 상용은 별도 계약.** 애니 그림 성능은 시험 필요 |
| 4 | 정규화: 알파 bbox → 발 기준선·발 중심으로 정렬, 키를 규격 값으로 → 1x/2x로 lanczos3 축소, premultiplied alpha | Node `sharp` 스크립트(직접 작성) | 0 | 무기 때문에 bbox가 틀어짐 → 발 기준으로 잼 |
| 5 | 아틀라스·압축 | PixiJS AssetPack(KTX2/Basis + PNG 대체) 또는 free-tex-packer | 0 | 압축 화질(외곽선 뭉개짐) 시험 필요 |
| 6 | 코드 애니메이션 A·B단계 | PixiJS v8 `Sprite`·`MeshPlane` + 트윈 + `pixi-filters` | 0 | 「종이 인형」처럼 보일 수 있음 → 화면으로 사용자 판정 |
| 7 (선택) | 부위 분리 → C단계 컷아웃 | Qwen-Image-Layered(Replicate·ComfyUI) / See-through(로컬 GPU 8~16GB) | Replicate 가격 확인 못 함 / 로컬 GPU 유무 확인 못 함 | SD 2등신에 잘 되는지 미확인, 가려진 부분 채움 품질, 가중치 라이선스 |
| 8 (선택) | 큰 기술 동작만 영상→프레임 | Seedance 2.5/2.0(Higgsfield 4초 720p 12~28크레딧, fal $0.24~0.30/초) → ffmpeg → BiRefNet 프레임별 → 4단계 정규화 | 동작·방향마다 다시 뽑기 포함 약 3회분 | 깜빡임·형태 흔들림·발 미끄러짐, 메모리(3.4) |

### 4.3 시험 제안 (결정은 사용자)
- 캐릭터 1명(벨)으로 1~6단계만 해서, **한 화면에 같은 캐릭터 30명이 대기·걷기·공격·피격을 코드로 하는 장면**을 원래 속도로 보여 준다. 이것이 「일러스트 + 코드 애니메이션」이 귀여워 보이는지 판정하는 가장 싼 방법이다.
- 판정이 「뻣뻣하다」면 7(부위 분리) 또는 8(영상)을 한 동작만 붙여 비교한다.

## 확인 못 한 것 (정리)
- See-through·Qwen-Image-Layered가 2등신 SD·높은 탑다운 그림에 잘 되는지, See-through 가중치의 상용 가능 여부.
- Higgsfield `remove_background` 크레딧, Replicate의 Qwen-Image-Layered 가격, 이 PC의 GPU VRAM.
- Nano Banana 투명 배경 지원, Seedance 끝 프레임 지정으로 루프가 깔끔해지는지.
- Brotato·Vampire Survivors 등 「정지 그림 + 코드」 사례의 원문, RimWorld 걷기 프레임 유무.
- 대각 4방향 vs 좌우 2방향에 대한 장르별 정답 출처, 모바일 아틀라스 크기 지침.
- chongdashu 레포 마지막 갱신 날짜(페이지에 없음), VibeGameDev `animated-spritesheets` 스킬 원문(403으로 못 읽음).
