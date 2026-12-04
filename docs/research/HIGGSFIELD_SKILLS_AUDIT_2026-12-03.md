# Higgsfield 공개 스킬·CLI 1차 원문 검증 및 적용 분석 (2026-12-03)

- **원문 검증 경로(MIT 공개 저장소, 크레딧 소비 0):**
  - `C:/ArcaneScratch/ref-higgsfield/skills` (`https://github.com/higgsfield-ai/skills`)
  - `C:/ArcaneScratch/ref-higgsfield/cli` (`https://github.com/higgsfield-ai/cli`)
- **직접 확인한 핵심 파일:** `game-design-system.md`(155줄), `game-stylization.md`(217줄), `game-2d-animation.md`(369줄), `game-3d-animation.md`(233줄), `game-textures.md`(269줄), `game-audio.md`(94줄), `game-flow.md`(112줄), `review-rubric.md`(127줄), `cli/MODELS.md`(1,012줄), `scripts/` Python 후처리 스크립트 11종.
- **팩트 보정:** ChatGPT 요약에서 미확인이던 `build-game.md`는 현재 저장소에 별도 파일이 없으며 `game-design-system.md` + `game-flow.md`로 구성되어 있다. `autosprite`는 `cli/MODELS.md`의 유틸리티 잡 목록에 실제로 등재되어 있으며(`higgsfield model get autosprite`로 라이브 스키마 조회), `higgsfield game` 구 명령은 폐기되고 `higgsfield website create --type game`으로 통합되었다.

---

## 1. 원문에서 건진 진짜 핵심 5가지 (무료 MIT 지식·코드)

### ① 게임 기획 가드 (`game-design-system.md`)
- **§3.1 경험 공식 (장르명 금지):** `"플레이어는 ___를 느낀다. 왜냐하면 게임이 끊임없이 ___하기 때문이다."` — 모든 기획 논쟁의 최종 잣대.
- **§2 L2 의미 있는 상호작용:** `행동 → 즉각 가시 효과 → 나중의 메아리`. 하나라도 비면 죽은 메커닉.
- **§5.4 저항 × 동사 행렬:** 한 동사(예: 망루 도배)가 모든 저항을 다 해결하면 지루함, 답 없는 저항은 불쾌함.
- **§9.3 경제 인플레이션 법칙:** 공급이 소모를 앞지르면 가격표가 전부 죽는다. 가격을 올리지 말고 **소모처(sink)**를 고쳐라.
- **§0.3 적대적 입력 내성 & §7.1 수치 일관성 교차검증:** 스팸·중단·동시입력·자원/시간/승리조건 도달 가능성을 코드 전 교차검증.
- **§13 솔직한 한계 명시:** 구도·애니메이션 손맛·음악·진짜 재미는 파이프라인 자동 검증 불가 → 사람 눈·손 필수.

### ② 화풍 통일 계약 (`game-stylization.md`)
- **STYLE FORMULA 5블록(60~90단어 영어 1문단) + Byte-Identical 계약:** ① 렌더링 방식 ② 형태·외곽선 ③ **역할별 팔레트**(배경/주인공 대비/위험·보상 신호색 분리) ④ 조명·분위기 ⑤ 가독성 + **시점 고정어**(`side-view` / `top-down` / `flat frontal`). 한 번 승인 후 단 1바이트도 고치지 않고 전 프롬프트에 그대로 삽입.
- **키 컬러 자동 선택:** 기본 마젠타 `#FF00FF`, 캐릭터에 분홍/보라 있으면 초록 `#00FF00`(마왕 벨에 필수!), 둘 다 겹치면 파랑 `#0000FF` + 도넛 구멍 같은 **닫힌 내부 키 컬러 영역**까지 제거.
- **컨택트 시트 검수 게이트:** 코딩 연결 전 모든 스프라이트를 `relative_scale` 비율대로 타일 위에 붙여 눈으로 1차 검수.
- **재생성 예산 2회 제한:** 스타일 드리프트는 프롬프트 수정 전 동일 프롬프트 리롤 최대 2회 → 최선안 코드 보정(크레딧 보호).

### ③ 2D 스프라이트 시트 제작 노하우 (`game-2d-animation.md`)
- **네이티브 `autosprite` 우선**, 세밀 제어 시 7단계(`flux_2` 키포즈 → `seedance1_5` 4초 720p → `ffmpeg -vsync 0` 전 프레임 추출 → `linspace` 균등 선별 → **프레임별** `image_background_remover` → 그리드 시트).
- **실전 함정 회피 4대 규칙:**
  1. 루프 동작만 `start = end` 동일 이미지, 공격/피격/사망 원샷은 `end` 비우기.
  2. **필수 네거티브 3대 잠금:** 카메라 고정 / 소지 무기 임의 발사·휘두름 금지 / **고개·몸 방향 전환 절대 금지**.
  3. **Union Bounding Box + Bottom-Center 발바닥 앵커 + 루프 마지막 중복 프레임 제거 + 정사각 그리드(≤4096px) + 파일명 메타데이터**(`knight_idle_f15_192x256_g4x4_fps12_loop.png`).
  4. 픽셀아트는 720p 생성 후 마지막에 Nearest Neighbor 축소, 8~16프레임·8~12fps 상한.

### ④ 오프라인 무료 Python 후처리 스크립트 11종 (`scripts/`, MIT)
Higgsfield 크레딧·API 없이 로컬에서 그대로 재사용 가능:
- **2D/타일/PBR:** `pipeline.py` · `seamless.py` (`numpy + pillow`) — GPT 외곽 블러 4% 트림 + 원본 히스토그램 팔레트 복원 + Moisan FFT·최소비용 컷 심리스화 + `basecolor / normal / roughness / height` PBR 4종 자동 생성.
- **3D/GLB/리깅:**
  - `glb_merge_anims.py` (stdlib 전용, Blender 불필요) — Meshy 단일 클립 GLB 병합 + **루트 본 스케일 1.176 팽창 버그 자동 보정** + `OPAQUE` 패치.
  - `glb_inspect.py` / `glb_patch.py` — Three.js 뒤집힘 착시(`alphaMode: BLEND`) 진단·강제 `OPAQUE/doubleSided` 패치.
  - `fbx2glb.py` — Blender NLA 트랙 등록으로 76개 애니메이션 클립 누락 없이 GLB 변환.
  - `rig_transfer.py` — `ARMATURE_AUTO` 실패하는 AI 3D 메시에 KayKit/Mixamo 도너 리그 Data Transfer 자동 웨이트 전이.
  - `proc_rig_dragon.py` / `proc_weights.py` / `proc_anim_dragon.py` — 비인간형 크리처 절차적 리깅·애니메이션.

### ⑤ 오디오 믹싱 표준 (`game-audio.md`)
- 로컬 정규화 목표: **보이스 `-6 dBFS` > SFX `-10 ~ -12 dBFS` > BGM `-18 ~ -20 dBFS`**, 최종 True Peak `≤ -3 dBFS`.

---

## 2. 우리 `new-game-lab` 적용 판정

| 항목 | 적용 여부 | 이유 & 시점 |
|---|---|---|
| `game-design-system.md` 경험 공식 · 저항×동사 행렬 · L2 죽은 메커닉 체크 | **즉시 적용** | 크레딧 0. 코어 재미·망루 날먹 같은 구조 결함을 코드 전 차단 |
| `STYLE FORMULA` 5블록 · 초록 키컬러(벨 보라계열 보호) · 컨택트 시트 검수 | **풀마감(`P-VS`) 적용** | `Y-391` 직렬 마감 시 화풍 붕괴·재생성 낭비 방지 |
| `scripts/pipeline.py` 심리스 바닥/벽 타일 후처리 + 오디오 dBFS 정규화 | **풀마감 적용** | 100% 오프라인 무료(MIT) |
| `autosprite` / `seedance1_5` 2D 4동작 시트(유니온 박스·그리드·3대 네거티브 락) | **풀마감 소규모 PoC 후보** | `K-47`·`C15` 준수: 크레딧 소모 전 반드시 사용자 승인 후 1캐릭터 시험 |
| **Asset-First (기획 직후 에셋 일괄 생성)** | **적용 금지** | 미니 웹게임·광고용. 우리 $9.99 상용작은 회색 상자 재미 검증 후 직렬 마감(`Y-391`)이 정답 |
| **Cloudflare Worker 6함수 스캐폴드 / `higgsfield website deploy`** | **적용 금지** | 웹 멀티플레이 플랫폼 종속. 우리는 Steam PC 싱글(`createGame/apply/step/exportStateView`) 유지 |
| **`review-rubric.md` 웹사이트 게이트(스크롤 스크럽·SSR·SEO)** | **적용 금지** | 게임이 아니라 마케팅 웹사이트 전용 체크리스트 |

---

## 3. 다른 세션(범용 게임 개발) 적용 우선순위

1. **공용 에이전트 기획 스킬화:** `game-design-system.md`의 5대 체크(경험 공식 · 저항×동사 · L2 · 싱크 · `design/assets.csv`)를 모든 게임 세션 공통 `AGENTS.md`/스킬로 복제.
2. **공용 로컬 후처리 툴킷 구축:** `C:/ArcaneScratch/ref-higgsfield/skills/higgsfield-websites/scripts/` 11종을 공용 유틸 폴더로 빼두어 2D/3D/타일/GLB 작업에 무과금 상시 활용.
3. **2D 게임 세션(Arcane Tactics 등):** `STYLE FORMULA` + `autosprite` / `seedance1_5` 3대 네거티브 락 + 파일명 메타 그리드 시트.
4. **3D 게임 세션(K팝 아이돌·역사 전투 등):** 프로토타입은 CC0 **KayKit Adventurers(76클립 GLB)** / Quaternius → 커스텀은 순백 3/4 컨셉샷 + `image_to_3d` / `rig_transfer.py` + `glb_merge_anims.py` + 색 수정은 `retexture`만.
5. **영상/컷신/트레일러 세션:** `Higgsfield CLI/MCP(canvas_*)` + `higgsfield-video-engineer`(MIT WebGPU 패스트레이싱 + 로컬 GPU/FFmpeg).
6. **벤더 락인 방지 구조:** `approved_assets/` 잠금 폴더를 두고 코딩 에이전트는 승인된 에셋 ID만 참조(임의 재생성 차단), 생성 프로바이더(`higgsfield / comfyui / tripo / elevenlabs / plinkfx`)는 교체 가능하게 분리.
