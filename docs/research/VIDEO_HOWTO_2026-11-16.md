# 목표 원화 → 「게임처럼 움직이는 참고 영상」 실전 방법 (깊은 외부 조사, 2026-11-16)

조사 레인 산출물. 앞선 조사 `VIDEO_TARGET_SCREEN_2026-11-16.md`(되나 안 되나를 넓게 봄)의 후속편이다. 이번에는 **실제로 어떻게 뽑나**를 다룬다.
- 결정: **Y-58**(영상은 박자·밀도·조명·손맛 참고 자료이고 정본은 정지 원화), **K-47**(Higgsfield 생성 전 사용자에게 묻기), F-14(쿼터뷰 2:1, 칸 128×64), Y-53(방 밖 = 암반), Y-56(키 90px @1.0), Y-57(낮 방 밝게·암반 어둡게), Y-59·Y-60(작물 여러 종).
- **생성 호출은 0회다.** Higgsfield에서는 다음 세 가지만 했다.
  - 읽기 전용 카탈로그: `models_list` 전체 3쪽, `models_get`
  - 잔액 조회
  - CLI `higgsfield generate cost` 견적. 이 명령은 「Estimate credits without creating a job」이라고 적혀 있다.
  - 견적 입력은 직접 만든 **회색 빈 그림 1장(1280×720)과 회색 빈 영상 10초**뿐이다. 이 둘이 Higgsfield에 업로드됐다. 우리 그림은 올리지 않았다.
- 외부 검색어에 사용자·프로젝트 이름을 넣지 않았다.

표시:
- **[확인]** 원문(제조사 문서·도구 스키마·작성자 본문)을 내가 직접 읽음
- **[출처만]** 검색 요약이나 재판매처 문서만 봄(원문 못 읽음)
- **[추정]** 근거를 바탕으로 한 내 판단. 시험 전이다.

---

## 우리가 바로 할 순서 7줄
1. **목표 원화 ②가 합격한 뒤에 시작한다.** ②는 11-16 `1401f3e`에서 합격이 취소됐다. 합격하면 Codex 레인에서 세 장을 받는다: **「HUD 없는 판(`final_noHUD_1920.png`)」 + 「끝 그림」 + 「HUD 층 PNG」**. 끝 그림은 같은 밑판에서 **바뀐 부분만 마스크로 다시 그리고 나머지는 시작 그림 픽셀 그대로** 둔다(3장).
2. 같은 배치·같은 배율(1.3)로 **우리 엔진 캡처 8초**를 ego lite로 찍는다. 집사가 밭에서 등짐을 채워 재료대로 가는 장면이다. 이것이 움직임·타이밍 뼈대다(4장).
3. **사용자에게 허락을 받는다**(K-47). 묻는 내용: 상한 **250크레딧**, 지금 잔액 **2,421.56**(11-16 조회), 목적 「② 한 장면으로 방법 4개 비교」.
4. **1회 시험(6장)**은 ② 장면 하나로, 480p·8초 시안 5개만 뽑는다.
   - ㉠ Seedance 2.5 첫+끝 프레임
   - ㉡ Kling 4.0 첫+중간+끝 키프레임
   - ㉢ Draw To Video(엔진 캡처 + 덧그린 첫 장)
   - ㉣ Seedance 2.5 `video_edit`(엔진 캡처)
   - ㉤ 대조군: Seedance 첫 프레임만
   - 합계 약 **150크레딧**이다.
5. **판정**: 카메라 흔들림 2px 이하, 격자 겹침 ±4px, 0.5초 안에 무슨 일인지 읽힘, 등짐이 쌓이는 박자가 보임. 이 넷을 통과한 방식 **하나만** 720p로 확정한다(약 56~70크레딧).
6. 통과한 방식을 **① 낮 디펜스·손으로 집어 투입**에 옮긴다. 장면마다 시안 2장 + 확정 1장이다(5장 레시피, 다음 허락 때 따로 묻는다).
7. 영상마다 **박자표 + 구현 가능 대조표**를 만들고, HUD는 **ffmpeg로 나중에 얹는다**. 영상 파일은 `C:\ArcaneScratch\video-howto-<날짜>\`(저장소 밖)에 두고, 라벨은 「AI 참고 영상, 규칙 아님」이다.

---

## 0. 앞선 조사와 다른 점 (사용자 지적에 대한 답)
- 앞선 문서는 **첫 프레임 하나**(순수 i2v)와 **엔진 캡처 v2v**, 두 갈래만 제안했다. **첫+끝 프레임, 중간 키프레임, Draw To Video의 「덧그린 첫 장 전파」 방식은 다루지 않았다.** 이번에 모델별 입력 칸을 스키마로 직접 확인했다 **[확인]**.
- 단가를 블로그 숫자(30/70크레딧)로만 적었다. 이번에는 **모델·옵션별로 CLI 견적을 직접 받았다** **[확인, 2.2]**.
- 「끝 그림을 어떻게 만들고, 얼마나 바꿔도 되나」, 「쿼터뷰가 무너지지 않게 프롬프트를 어떻게 쓰나」, 「모션 컨트롤이 2D 쿼터뷰에서 되나」는 앞선 문서에 없었다. 3~5장에서 다룬다.

---

## 1. 모델별 입력 방식 (Higgsfield 스키마 기준 + 제조사 문서)

### 1.1 표 — 무엇을 넣을 수 있나

「H」 = Higgsfield 스키마(`models_get`/`models_list`, 11-16)를 직접 읽음 **[확인]**. 「제조사」 = 제조사·API 문서 원문.

| 모델 (Higgsfield id) | 첫 프레임 | **첫+끝** | 중간 키프레임 | 참조 이미지 | 참조 영상(움직임) | 영상 편집 v2v | 카메라 고정 옵션 | 길이 | 해상도 | 종횡비 | 소리 끄기 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| **Seedance 2.5** (`seedance_2_5`) | ○ (`omni_reference`에서만) H | **○** (`omni_reference`에서만) H | × | ○ 최대 30장(첫·끝 포함) H | ○ 최대 10개 H | ○ `video_edit`(입력 영상 길이로 과금) H, 연장 `video_extension` | **× (`camera_fixed`는 1.x 전용, 2.x 미지원)** 제조사 [확인: apiyi 문서] | 4~30초 H | 480/720/1080p(스키마엔 4k도 있으나 제조사 문서는 「4k 없음」) | auto·21:9·16:9·4:3·1:1·3:4·9:16. **첫·끝 프레임 작업은 비율이 입력 그림을 따름(adaptive 강제)** [확인: apiyi] | `generate_audio` 기본 **true → false로** H |
| Seedance 2.5 Flash | ○ | ○ | × | 10장 | 5개 | ○ | × | 4~30 | 480/720 | 같음 | ○ H (CLI에는 아직 id 없음, 견적 실패) |
| Seedance 2.0 / Mini | ○ | ○ (Higgsfield 스키마). 단 Kapwing판 2.0은 「끝 프레임 미지원」 [확인: Kapwing] | × | 첫·끝 포함 9장 | 3개(2~15초) | × | × | 4~15 | 2.0: ~4k, Mini: 480/720 | 7종 | ○ |
| **Kling 4.0** (`kling4_0`) | ○ | **○** | **○ `image_references` = 「순서 있는 중간 프레임」(i2v 모드), 첫·끝 포함 10장** H | ○ (reference-to-video 모드) | ○ (video-edit 모드: 기준 영상 + 참조 영상 최대 5) | ○ `video-edit` H | 스키마에 없음 H | **3~30초** | 720/1080p | 21:9·16:9·9:16·1:1·auto | 스키마에 소리 칸 없음 H (출력에 소리가 붙는지는 미확인) |
| Kling 4.0 Flash | ○ (필수) | × | × | ○ | ○ | ○ | — | 3~20 | 720p | 같음 | — |
| Kling 3.0 (`kling3_0`) / 3.0 Omni Frames (`kling_o3_flf`) | ○ | ○ | × | × | × | × | 직접 API의 `camera_control`은 **끝 프레임과 같이 못 씀** [출처만: 재판매처 API 문서 다수] | 3~15 | std/pro/4k | 16:9·9:16·1:1 | `sound off`(크레딧 내려감) H |
| Kling 3.0 Motion Control | — | — | — | 이미지 1장(필수) | 영상 1개(필수) | — | `background_source` = input_image / input_video H | 영상 따라감(방향 「image」면 3~10초, 「video」면 3~30초) [확인: ComfyUI 문서, v2.6/v3] | std/pro | — | 원본 소리 유지 기본 [확인] |
| Kling 3.0 Omni Edit (`kling_video_edit`) | — | — | — | 4장 | 원본 1개 | ○ | — | 원본 | std/pro/4k | — | — |
| **Veo 3.1** (`veo3_1`) | ○ | **× (Higgsfield 스키마는 첫 프레임만)** H. 제조사 API는 `lastFrame` 지원 [확인: Google 문서] | × | ×(H). 제조사는 「최대 3장, 8초 고정」 [확인] | × | ×(연장만, 제조사) | 없음 | **4·6·8초만** | basic/high/ultra | 16:9·9:16 | 소리 항상(H에 끄기 칸 없음) |
| Veo 3.1 Lite (`veo3_1_lite`) | ○ | **○** H | × | × | × | × | 없음 | 4·6·8 | — | 16:9·9:16·auto | `generate_audio` 기본 false H |
| **Wan 3.0 / Prime** (`wan3_0`) | ○ | ○ (끝은 첫 필요) | × | 10장. **단, 첫 프레임과 참조를 같이 못 씀** H | 5개 | × | 없음 | 2~30 | 480/720/1080p | 6종 | ○ H. `enable_thinking`(프롬프트 추론) 있음 |
| Wan 2.7 | ○ | ○ | × | × | × | × | — | 2~15 | 720/1080 | 5종 | — |
| Hailuo (`minimax_hailuo`, 2.3 등) | ○ | ○ (512 해상도와는 같이 못 씀) H | × | × | × | × | — | **6·10초만** | 512/768/1080 | — | 소리 없음(카탈로그 설명) |
| MiniMax H3 / H3 Max | ○ | ○ | × | 9 / 12장 | 3 / 12개 | × | — | 4·5~15 | 2K / 480·768p | 7종 | — (`batch_size` 1~4) |
| Gemini Omni Flash 1.2 | ○ (`image-to-video`) | **○** | × | 7장 | 3개 | ○ `edit`(3~15초), `extend` | — | 3~15(첫·끝 쓰면 3~10) | 360p~4k | **16:9·9:16만** | 소리 항상(설명 「native audio」) |
| Cinema Studio 4.0 | ○ | ○ (`omni_reference`) | × | 30장 | 10개 | ○ | 카메라·렌즈 「크리에이티브 컨트롤 id」 | 4~30 | 480~1080p | 7종 | ○ |
| FLUX 3 Video | ○ | ○ | **○ 「순서 있는 중간 프레임」 최대 10장** H | — | 연장용 1개 | 별도 `flux_3_video_edit` | — | 5~20 | 720p~4k | **2:1 포함** 8종 | ○ |
| **Draw To Video** (워크플로) | — | — | — | 「덧그린 프레임」 1장 + 화풍 참조 1장 | **원본 영상이 움직임·타이밍을 정함** H | ○ (편집 = 덧그린 프레임을 영상 전체에 전파) | 원본 따라감 [추정] | 원본 | 480/720/1080 | 7종 | `generate_audio` 기본 false H |
| **Genjutsu** (`hf_mult_motion_control`) / Lite(Wan 3.0, 15초까지) | — | — | — | 움직일 대상 그림 1~49장(Lite 10장) | 움직임 영상 1개(필수) | — | — | 영상 따라감 | 480~1080p | — | — |
| Runway Gen-4.5 / Aleph 2 | Gen-4.5는 **첫 프레임만** [확인: mer.vin 시험] | Aleph 2: 키프레임 최대 5장(첫·끝·시각 지정) [출처만: Replicate·Runware] | Aleph 2 ○ [출처만] | — | — | Aleph 2 ○, 30초까지 [출처만] | — | — | — | — | — |

### 1.2 이 표에서 우리에게 중요한 것
1. **첫+끝을 지원하는 모델**(Higgsfield 안): Seedance 2.5·2.0·Mini, Kling 4.0·3.0·3.0 Omni Frames, Veo 3.1 **Lite**, Wan 3.0·2.7, Hailuo, MiniMax H3, Gemini Omni 1.1·1.2, Cinema Studio 3.0·3.5·4.0, FLUX 3 Video **[확인: 스키마]**.
   - **Veo 3.1(일반)은 Higgsfield에서 첫 프레임만 받는다.** 제조사 API에는 끝 프레임이 있지만 Higgsfield 스키마에 칸이 없다 **[확인]**.
   - 같은 함정이 있다. 첫 프레임만 받는 모델에 그림 두 장을 넣으면 **오류 없이 두 장을 다 무시하고 프롬프트만으로 만든 영상을 청구한다**. 한 시험자가 OpenRouter 모델 29개로 확인한 내용이다 **[확인: mer.vin]**. → 실행 전 `model get`으로 `end_image` 칸이 있는지 반드시 본다.
2. **중간 키프레임까지 받는 것은 Kling 4.0과 FLUX 3 Video뿐이다** **[확인: 스키마]**. 「손으로 집어 → 들어 → 내려꽂기」처럼 **세 단계 동작**에는 이 기능이 맞다 **[추정]**.
3. **카메라 고정 스위치는 Seedance 2.x에 없다**(`camera_fixed` 미지원) **[확인]**. Kling 직접 API의 `camera_control`은 끝 프레임과 같이 쓸 수 없다 **[출처만]**. → **카메라 고정은 프롬프트와 「첫·끝 프레임이 같은 구도」로 해결해야 한다.** 고정 스위치가 아니라 입력 구조로 잡는 것이다.
4. **Seedance 2.5에서 첫+끝과 참조 이미지를 같이 쓰는 것**은 주의가 필요하다.
   - Higgsfield 스키마는 「첫·끝 포함 30장」이라 같이 넣을 수 있게 되어 있고, 견적도 통과했다 **[확인]**.
   - 하지만 제조사 상류 API 문서(apiyi)는 「첫 프레임 / 첫+끝 / 다중 참조는 **서로 배타**」라고 적었다 **[확인: apiyi]**.
   - Higgsfield가 뒤에서 어떻게 묶는지는 모른다. → **첫 시험에서는 첫+끝만 넣고 참조를 섞지 않는다** **[추정]**.
5. 종횡비: 우리 화면은 1920×1080 = **16:9**이고 모든 후보가 16:9를 받는다.
   - Seedance 첫·끝 작업은 출력 비율을 입력 그림에서 가져온다 **[확인]**. 그래서 **두 그림 크기를 반드시 똑같이(1920×1080)** 둔다.
   - Seedance 입력 그림 조건: 30MB 이하, 변 300~6000px, 비율 0.4~2.5 **[확인: apiyi]**.

### 1.3 소리
- Seedance 2.5는 `generate_audio` **기본 true**다(스키마·제조사 둘 다) **[확인]**. 견적 결과 480p 10초는 켜도 꺼도 30크레딧으로 같았다 **[확인: 견적]**. 그래도 **false로 넘긴다**. 참고 영상에 소리가 있으면 판정할 때 방해가 된다.
- Kling 3.0은 `sound off`면 크레딧이 내려간다 **[확인: 스키마 설명]**.
- Kling 4.0·Veo 3.1·Gemini Omni는 Higgsfield에 끄기 칸이 없다. 소리가 붙어 오면 ffmpeg `-an`으로 뺀다 **[확인: 스키마 / 처리는 추정]**.

---

## 2. 크레딧 — CLI 견적 (11-16, 생성 없이 `generate cost`)

### 2.1 잔액
- **2,421.56크레딧, Ultra 요금제** **[확인: `balance`]**. K-47에 적힌 소리 레인 사용(125.64) 뒤의 값이다.

### 2.2 견적표 **[확인 — 실행 직전에 같은 명령으로 다시 확인할 것]**
| 모델·설정 | 크레딧 |
|---|---|
| Seedance 2.5 `omni_reference` 첫 프레임, 5초 480p | 15 |
| Seedance 2.5 첫(+끝) 프레임, **8초 480p `--draft true`** | **24** |
| Seedance 2.5 첫+끝, 10초 480p | 30 (끝 프레임을 넣어도 같음) |
| Seedance 2.5 첫, 10초 720p | 70 |
| Seedance 2.5 첫, 10초 1080p | 160 |
| Seedance 2.5 `video_edit`, 원본 10초, 480p / 720p | 35 / 75 |
| Seedance 2.5 참조 영상 + 참조 그림, 10초 480p | 30 |
| **Kling 4.0** 첫+끝, 5초 / 10초 720p | **11.25 / 22.5** (중간 프레임을 더해도 22.5) |
| Kling 4.0 첫+끝, 10초 1080p | 32.5 |
| Kling 4.0 `video-edit`, 10초 720p | 27.5 |
| Kling 4.0 Flash 첫 프레임, 10초 | 30 |
| Kling 3.0 std 10초 소리 끔 / pro 10초 소리 끔(첫+끝) | 15 / 17.5 |
| Kling 3.0 Omni Frames std 10초 소리 끔(첫+끝) | 10 |
| Kling 3.0 Omni Edit std, 원본 10초 | 15 |
| Veo 3.1 Lite 첫+끝, 8초 | 12 |
| Veo 3.1 basic 첫, 8초 | 32 |
| Wan 3.0 첫+끝, 10초 480p / 720p | 10 / 17.5 |
| Wan 3.0 참조 영상 + 참조 그림, 10초 480p | 10 |
| Gemini Omni 1.2 첫+끝, 8초 360p / 720p | 6 / 18 |
| Gemini Omni 1.2 참조 영상 + 그림, 8초 720p | 18 |
| MiniMax H3 Max 첫+끝, 10초 480p | 15 |
| Cinema Studio 4.0 첫+끝, 10초 480p | 30 |
| FLUX 3 Video 첫+끝, 10초 720p | 60 |
| FLUX 3 Video Edit, 10초 | 15 |
| **Draw To Video**, 10초 480p | **33.5** |
| **Genjutsu**(모션 전달) 10초 480p / **Genjutsu Lite** 10초 480p | 30 / **10** |
| Hailuo, Kling 3.0 Motion Control | 견적 실패(CLI 인자 형식 문제). 실행 전 UI 표시로 확인 |

- 이 크레딧 숫자는 앞선 문서의 블로그 단가(Seedance 10초 480p 30·720p 70)와 일치한다 **[확인]**.
- Higgsfield 트레일러 글은 「Seedance 2.5 720p 30초 1회 ≈ 195크레딧, 약 20크레딧 = 1달러」라고 적었다 **[확인: 원문]**. 우리 견적(10초 720p 70 → 30초 약 210)과 비슷하다.
- **무엇이 싼가:** 첫+끝 키프레임으로 비교 시안을 뽑기에는 **Kling 4.0(10초 720p 22.5)**, **Wan 3.0(10초 480p 10)**, **Gemini Omni 360p(8초 6)**가 Seedance 480p(30)보다 싸다. 대신 Seedance만 `draft → 7일 안에 같은 결과를 고해상도로 확정` 기능이 있다 **[확인: 스키마]**. 고른 시안을 다시 굴리지 않고 그대로 키울 수 있다.

---

## 3. 첫·끝 프레임으로 「게임 한 동작」 만들기

### 3.1 원리와 실제로 알려진 것
- 끝 프레임은 「또 하나의 참조 그림」이 아니라 **영상이 결국 도착해야 하는 그림**이다 **[출처만: knightli 정리]**. 두 프레임 사이는 모델이 보간한다.
- **같은 그림을 첫·끝에 넣으면 움직임이 약 10분의 1로 줄어든다.**
  - 시험(같은 그림, 같은 프롬프트, 영역별 프레임 간 픽셀 변화)에서 나무·물·천의 변화량이 키프레임 모델은 1.9~2.9, 첫 프레임만 쓴 모델은 17~34였다.
  - 작성자는 「키프레임 루프는 정지를 사는 것」이라고 결론지었다.
  - 프롬프트 문구를 바꿔도 움직임은 −28%~+10%로 **잡음 수준**이었다.
  - **[확인: mer.vin]**
  - → 「등짐이 쌓이는 동작」처럼 **확실히 바뀌어야 하는 것은 끝 그림에 그 변화를 그려 넣어야 한다.** 프롬프트로만 「쌓여라」 해서는 약하다 **[추정, 위 근거]**.
- 망가지는 조건(여러 출처가 같은 말을 한다):
  - **조명·각도·피사체 위치가 크게 다르면** 어색한 움직임이나 **모핑(녹아서 바뀜)**이 생긴다 **[출처만: Artlist·prompt-architects]**.
  - Higgsfield 공식 가이드:
    - 「색·스타일·조명이 크게 다른 첫·끝을 쓰지 말라」, 「**급한 변화는 깜빡임을 만든다**」
    - 「**광각 첫 장 + 망원 끝 장은 모델을 헷갈리게 한다**」(원근 차이 금지)
    - 끝 그림은 「다르지만 이어지는 자세」, 「정체성 유지」, 「자연스러운 진행(차분 → 놀람)」
    - 「짧은 클립일수록 전환이 깨끗하다」
    - **[확인: Higgsfield Kling Turbo 시작·끝 가이드 원문]**
  - 「종횡비가 다르면 늘어나거나 잘린다」 **[출처만]**. Higgsfield는 「첫 장 비율이 클립 전체를 정하고 끝 장은 잘리거나 늘어난다」고 적었다 **[출처만: Higgsfield 블로그 검색 요약]**.
  - Seedance 실패 유형 표 **[확인: heyuan110 원문]**:
    - 「5초에 장소 3곳 → 번진 모핑」
    - 「카메라 이동 겹치기 → 떨림·드리프트」
    - 「8가지 요구 중 4~5개만 랜덤으로 지킴」
    - 「역할 없이 붙인 참조 → 그 참조의 조명·구도가 새어 들어옴」
- **얼마나 바꿔도 되는지 숫자로 시험한 자료는 찾지 못했다** **[확인: 못 찾음]**. 모든 자료가 「가깝게」라는 정성 조언뿐이다. 그래서 아래 3.3의 우리 기준은 **[추정]**이고, 1회 시험에서 맞춰 본다.

### 3.2 끝 그림을 만드는 법 (우리 파이프라인에 맞춤)
여러 출처의 공통 조언은 「끝 그림은 **첫 그림을 이미지 모델로 편집해서** 만들어 장소·빛·인물을 같게 둔다」이다 **[출처만: Flick 등]**. 우리는 그보다 더 단단하게 할 수 있다. 목표 원화가 **게임 조각 밑판 → 덧그림**으로 만들어지기 때문이다(TARGET_SCREEN_REVIEW 4.0) **[확인: 저장소]**.

1. **시작 그림 S** = 합격한 목표 원화의 **HUD 없는 판**(`final_noHUD_1920.png`). 원화 레인에 HUD를 얹기 전 층을 따로 달라고 한다. 지금 지시문은 HUD를 맨 위에 얹은 완성본만 요구한다 → **지시문에 한 줄 추가가 필요하다.**
2. **끝 밑판 B_end** = 같은 `geometry_kit` 좌표로, **바뀌는 조각만 옮긴** 블록아웃이다. 예: 집사 위치 +2칸, 등짐 층 3 → MAX 높이, 밭 이랑 몇 칸이 「막 딴 자리」로 바뀜. 코드로 만들기 때문에 각도·크기가 정확하다 **[추정]**.
3. **바뀐 영역 마스크 M** = S의 밑판과 B_end를 비교해 다른 픽셀을 찾고, 여유 16~24px를 더한다.
4. **끝 그림 E** = S 위에서 **마스크 M 안만 인페인팅**(이미지 편집)한다. 지시: 「B_end의 배치대로, S와 같은 화풍·조명」. **M 밖은 S 픽셀을 그대로 복사**한다(편집 결과를 M으로 잘라 S 위에 합성).
5. **검사**:
   - (가) M 밖 픽셀 차이 = 0 (`magick compare -metric AE` 또는 python)
   - (나) S와 E 둘 다 격자 겹침 ±4px(기존 check_grid)
   - (다) 같은 1920×1080
   - (라) 평균 밝기 차 2% 이내(조명 같음)
   - **[추정 — 검사 방법은 기존 check_* 를 그대로 씀]**
6. 그림 생성은 지금처럼 **Codex 레인(크레딧 없음)**이다. Higgsfield는 영상 단계에서만 쓴다(K-47).

### 3.3 두 그림 사이 바꾸는 양 — 우리 기준 **[추정, 시험으로 맞출 값]**
| 항목 | 허용 | 이유 |
|---|---|---|
| 카메라(구도·배율·각도) | **0** — 픽셀 단위 동일 | 원근 차이는 모델을 헷갈리게 함 [확인: Higgsfield 가이드] |
| 조명·색 | 0 (불꽃 깜빡임 같은 국소 변화만) | 급한 조명 변화 = 깜빡임 [확인] |
| 배경(벽·바닥·선반·암반) | 0 | 바뀌면 모델이 「장면 전환」으로 읽고 모핑할 위험 [추정] |
| 움직이는 주인공 | **1명**, 이동 **2~3칸 이내 / 8초**(1.3 배율에서 화면 너비 약 20% 이하) | 「장소 여러 곳을 한 클립에」 → 모핑 [확인: heyuan110]. 짧을수록 깨끗 [확인] |
| 함께 움직이는 조연 | 2~4마리, **제자리 반복 동작만**(첫·끝에서 같은 자리) | 다수 개체 위치가 다 바뀌면 보간 실패 위험 [추정] |
| 개수가 늘어나는 것(등짐) | 첫 3개 → 끝 MAX(약 10층), **한 덩어리 탑**으로 | 개수·순서 유지는 영상 모델의 약점(앞선 조사 5.3). 정확한 개수는 기대하지 않고 「점점 높아진다」만 본다 |
| 새로 나타나는 것 | 끝 그림에 있고 첫 그림에 없는 물건은 **주인공 몸에 붙은 것(등짐)만** | 허공에서 생겨나는 물건은 녹아 나타나기 쉬움 [추정] |

### 3.4 실패 사례 (원문)
- **Warnament(인디)**: Runway·Vidu·Veo·Luma에 그림 1~2장과 프롬프트를 넣어 트레일러를 시험했다.
  - 실패: 「버튼 누르는 손가락」에서 소름 끼치는 손, 회전하는 바퀴·프로펠러, 사람이 대포로 변함, 에펠탑이 집과 합쳐짐, 뒤로 달리는 병사.
  - 수없이 다시 표현해야 했고, 최종 트레일러에는 「아주 작은 조각」만 들어갔다.
  - 결론: 「계속 부러지는 목발」, 「믿을 만한 날은 아직 오지 않았다」.
  - **[확인: 원문]**
- **키프레임 루프**: 같은 그림을 첫·끝에 넣으면 이음매는 깨끗하지만(2.89) **거의 움직이지 않는다**. LTX-2.5-fast는 장면을 다시 그려 얼굴이 바뀌었다(drift 34.3) **[확인: mer.vin]**.
- **Seedance 2.5 연속 클립**: 앞 클립 끝을 다음 클립 시작으로 쓰면 모델이 **이미 끝난 동작을 다시 하려다 중복·떨림**이 생긴다. 해결: 「@Image1은 이미 문이 닫힌 상태다. 닫는 동작을 반복하지 말라」처럼 상태를 못박는다 **[확인: Kapwing 2.5 가이드]**.
- **같은 프롬프트 모델 비교(10-23)**: Kling 4.0만 지시한 반 바퀴 카메라를 해냈다. Seedance 2.5는 점프 때 팔이 심하게 번졌고, Veo 3.1은 동작 자체를 틀렸다. 시드 하나뿐이라 일반화는 못 한다 **[확인: sandbase 원문]**.

---

## 4. 쿼터뷰·2D 게임 화면을 망가뜨리지 않는 프롬프트

### 4.1 원문에서 가져온 규칙
- **「static camera, no zoom, no pan」을 명시한다.** 「모든 영상 모델의 기본 본능은 원치 않는 시네마틱 카메라 이동을 넣는 것」이기 때문이다 **[출처만: 스프라이트 작업 가이드 검색 요약]**.
- 게임 스프라이트용 문구 예: **「Locked off, static orthographic view, zero camera motion」**. 동작은 시간 구간으로 쓴다: 「[0s-2s] wind-up; [2s-4s] slash; [4s-5s] return to neutral」 **[확인: Atlas Cloud 원문]**.
- 그 글이 든 실패 유형과 해결 **[확인: Atlas Cloud]**:
  - 프레임 깜빡임 → 광학 흐름 후처리
  - **크기 드리프트** → 바닥 기준선으로 정규화
  - **팔레트 번짐** → 색 수를 16~32로 고정
  - 팔다리 뒤틀림 → 움직임 세기를 낮춤
- **Kling 공식 픽셀 아트 페이지**: 「큰 카메라 이동이나 빠른 동작을 밀면 **가장자리가 죽처럼 뭉개진다**」, 「움직임은 느리고 작게」, 「반복 루프는 **처음과 많이 다른 자세로 끝나지 않는** 잔잔한 동작으로」, 「완벽한 루프는 편집기에서 끝을 자르거나 크로스페이드」 **[확인: kling.ai 원문]**.
- pixie.haus: 「static camera」 또는 「fixed perspective」를 안전장치로 넣고, 배경은 투명하게 해 빈 공간을 움직이지 않게 한다 **[확인: 원문]**.
- **Seedance는 부정 프롬프트를 처리하지 않는다. 원하는 상태를 적는다** **[확인: Higgsfield 트레일러 글]**. Higgsfield 스킬 문서도 「no blur 대신 tack sharp」라고 쓴다 **[확인: 스킬 `prompt-engineering.md`]**.
  - → 「no camera movement」보다 **「the frame stays exactly as @image1 from first to last frame」**처럼 상태로 쓴다.
- **카메라 이동은 클립당 하나**(우리는 0개). 「고정 샷」과 「궤도」를 같이 쓰면 떨림·드리프트가 생긴다 **[확인: heyuan110]**.
- **프롬프트는 60~100단어**. 8개를 쓰면 4~5개만 지킨다 **[확인: heyuan110]**. 스킬 문서는 「200토큰 안」이다 **[확인]**.
- **참조마다 역할을 하나만 준다**: 「@Video1 defines camera trajectory and pacing only; do not copy its subject, environment, lighting, or color palette」 **[확인: Kapwing 2.0 가이드 원문 예문]**. 「@Video1 provides the camera motion only; do not copy its subject or location」 **[확인: Kapwing 2.5]**. 참조는 올린 순서대로 @image1, @image2…로 부른다 **[확인: Higgsfield 트레일러 글, apiyi]**.
- **8초가 넘으면 시간 구간을 쓴다**: 「Seconds 1-5: …, Seconds 6-10: …」 **[확인: heyuan110]**.
- **글자·HUD**:
  - 「영상 속 글자는 업계 공통의 망신거리」 **[확인: heyuan110]**.
  - Seedance 2.5 POV 틀은 아예 「text, or HUD elements」를 금지 목록에 넣는다 **[확인: Kapwing 2.5]**.
  - Veo 3 가짜 Fortnite 영상이 가짜로 드러난 거의 유일한 단서가 「승리할 때 UI가 없음」이었다 **[출처만: gaming.news 요약]**.
  - → **HUD는 영상에서 빼고 나중에 얹는다.** 영상의 HUD는 판정 대상이 아니다.
- Higgsfield 트레일러 글의 프롬프트 구조 **[확인: 원문 요지]**:
  - 「RENDERING STYLE — MANDATORY, APPLIES TO EVERY BEAT」 블록
  - 「Global locks」 블록: 「Identity is 100% from the referenced images; never redesign a face between cuts.」
  - 「Asset registry」: @image_1 — 누구
  - 시간 구간 샷 목록
  - 우리는 이 구조를 짧게 줄여 쓴다.

### 4.2 쿼터뷰 전용 고정 문구 (우리 것) **[추정 — 위 규칙을 조합. 시험에서 검증]**
모든 장면 프롬프트 맨 앞에 붙인다(약 45단어).
```
LOCKS: @image1 is the exact game screen. Fixed 2D isometric game camera, 2:1 dimetric orthographic view, locked off. The frame, floor tiles, walls, rock and props stay exactly where they are in @image1 for the whole clip; only characters and flying items move.
```
한국어 뜻: 「@image1이 정확한 게임 화면이다. 고정 2D 쿼터뷰 게임 카메라(2:1 직교), 잠금. 화면·바닥 칸·벽·암반·소품은 클립 내내 @image1 자리 그대로다. 캐릭터와 날아가는 물건만 움직인다.」

화풍 고정(약 20단어):
```
STYLE: same hand-drawn 2D game art as @image1, crisp outlines, flat shading, small chibi characters keep their exact proportions; plain unlettered surfaces.
```
- 「unlettered」로 글자가 생기지 않게 상태를 적는다.
- 「isometric」이라는 말은 2:1 다이메트릭을 뜻하는 게임 업계 관용어라서 쓴다. 다만 모델이 진짜 30° 등각으로 바꿀 위험도 있다. 그래서 「2:1 dimetric」을 같이 적는다 **[추정]**.

### 4.3 작은 캐릭터 여럿·일관성
- 다수 캐릭터 일관성은 「다른 모델보다 낫지만 완벽하지 않다」(앞선 조사) **[출처만]**. 영상 모델로 쿼터뷰 다수 개체를 시험한 독립 자료는 **이번에도 못 찾았다** **[확인: 못 찾음]**.
- 우리 대책 **[추정]**:
  - (1) 움직이는 개체는 **주인공 1 + 제자리 반복 조연**으로 줄인다(3.3).
  - (2) 첫·끝 두 장에서 조연 위치를 같게 둔다.
  - (3) 모양이 변해도 「박자 참고」라는 목적에는 지장이 없다. 판정에서 **모양 변형은 감점이 아니라 기록만** 한다(Y-58: 모양의 정본은 원화).

### 4.4 반복 루프(분위기 영상)
- 같은 그림을 첫·끝에 넣으면 이음매는 깨끗하지만 거의 정지한다 **[확인: mer.vin]**. 움직임을 원하면 **첫 프레임만으로 뽑고 로컬에서 핑퐁·크로스페이드로 잇는다** **[확인: mer.vin 권고, Kling 페이지 동일 취지]**.
- 우리 쓰임: 「② 밤 기지가 살아 있다(불·반짝임·김)」 분위기 루프에는 **첫=끝 키프레임**이 오히려 맞다. 화면이 거의 안 움직이는 것이 원하는 상태다 **[추정]**. 6초, 가장 싼 모델로 충분하다(Gemini Omni 360p 8초 6크레딧, Wan 3.0 480p).
- 핑퐁 잇기(ffmpeg) **[확인: ffmpeg 표준 필터. 이 기계에 ffmpeg 9.0.1 있음]**:
  ```
  ffmpeg -i in.mp4 -filter_complex "[0:v]reverse[r];[0:v][r]concat=n=2:v=1[v]" -map "[v]" -an loop.mp4
  ```

### 4.5 HUD를 나중에 얹기 · 격자 검사 (ffmpeg) **[확인: 표준 필터 / 경로는 기존 산출물]**
```
# HUD 층(알파 PNG 1920×1080)을 영상 위에
ffmpeg -i clip.mp4 -i hud_1920.png -filter_complex "[0:v]scale=1920:1080:flags=lanczos[v];[v][1:v]overlay=0:0" -an clip_hud.mp4
# 격자 틀을 50%로 겹쳐 각도 검사용
ffmpeg -i clip.mp4 -i frame_zoom130_1920.png -filter_complex "[0:v]scale=1920:1080[v];[1:v]format=rgba,colorchannelmixer=aa=0.5[g];[v][g]overlay" -an clip_grid.mp4
# 1초마다 프레임 뽑기(판정·박자표용)
ffmpeg -i clip.mp4 -vf fps=4 f_%03d.png
```
- 카메라 흔들림 측정 **[추정 — 방법]**:
  - 암반·뒷벽처럼 **움직이면 안 되는 영역**을 잘라 첫 프레임과 각 프레임 사이 이동량을 잰다(위상 상관, numpy).
  - 또는 `ffmpeg -vf vidstabdetect`의 변환값을 쓴다.
  - 기준: **1080 환산 2px 이하**.

---

## 5. 움직임 전달 (모션 레퍼런스) — 2D 쿼터뷰에서 되나

### 5.1 방식별 판단
| 방식 | 무엇을 하나 | 2D 쿼터뷰 다수 캐릭터에서 | 근거 |
|---|---|---|---|
| **Kling Motion Control**(2.6/3.0) | 참조 영상의 **사람 몸 움직임**을 그림 속 인물 하나에 옮김 | **맞지 않음.** 설명서가 「얼굴 포함 상반신 또는 전신이 보이는 **사실적인 인물**」, 「그림 면적의 5% 이상」, 「가림은 프롬프트로 못 고침」을 요구한다. 우리 집사는 1.3 배율에서 키 약 117px = 화면 면적의 약 0.5% | [확인: fal 가이드·ComfyUI 문서] / 면적 계산 [추정] |
| **Genjutsu**(Higgsfield 모션 전달, Lite = Wan 3.0) | 영상의 움직임을 그림 속 대상(1~49장)에 옮김 | **화면 전체용이 아님** [추정]. 대상 하나를 크게 움직이는 용도. 쓰려면 캐릭터 한 명 클로즈업(손맛 자세 연구)용. Lite 10초 480p 10크레딧이라 싸다 | 스키마 설명 [확인], 적합성 [추정] |
| **Seedance 2.5 참조 영상**(`omni_reference` + `video_references`) | 영상의 **카메라 궤적·박자**를 따라 하고, 대상·장소는 그림·프롬프트에서 | **카메라가 고정인 우리 영상에서 넘길 것은 「박자」뿐이다.** 「움직임 제어는 정확한 전달이 아니다」(Kapwing). 위치까지 맞을 보장 없음 | [확인: Kapwing] |
| **Seedance 2.5 `video_edit`** | 원본 영상 1개를 프롬프트로 편집(편집 동사 필요: change/replace…). 원본 4~30초, 원본 길이로 과금 | **유력.** 우리 엔진 캡처의 위치·박자·카메라를 그대로 두고 겉모습만 바꾸는 용도와 맞음. 다만 「얼마나 바꾸나」를 프롬프트로만 정하므로 원화 화풍까지 갈지는 미지수 | 스키마·apiyi [확인], 효과 [추정] |
| **Draw To Video** | 원본 영상(움직임·타이밍) + **특정 시각의 덧그린 프레임 1장**(+ 화풍 참조) → 그 편집을 영상 전체에 전파 | **가장 유력** [추정]. 우리 목표 원화는 「게임 조각 밑판 위 덧그림」이다. 그래서 **같은 배치로 찍은 엔진 캡처의 0초 프레임 ≈ 밑판**이고, **덧그린 원화 = 그 프레임의 「스케치」**다. 구조가 거의 그대로 맞물린다 | 스킬 `workflows.md`·스키마 [확인], 맞물림 [추정] |
| Kling 4.0 / Kling 3.0 Omni Edit / Gemini Omni `edit` / FLUX 3 Video Edit | 원본 영상 + 텍스트(+참조 그림) 편집 | `video_edit`의 대안. 더 싸다(10초 15~27.5) | 스키마 [확인] |
| Runway Aleph 2 | v2v 편집 + 키프레임 5장, 30초 | Higgsfield 밖이라 별도 가입이 필요하고 직접 확인을 못 했다. 보류 | [출처만] |
| Wan VACE(로컬 ComfyUI) | 깊이·포즈·레이아웃 「가이드 영상」 + 참조 그림으로 v2v | 이론상 가장 정밀하다(깊이맵으로 구조 고정). 하지만 로컬 GPU·설치가 필요하고 우리 환경에 없다. 2D 애니 사례는 못 찾음 | [출처만: ComfyUI 워크플로 문서들] |

### 5.2 결론
- 「레퍼런스 A 영상의 움직임을 우리 원화에 입히기」는 **하지 않는다.**
  - A는 세로 9:16 3D 광고라 구도·시점이 다르다. Kling Motion Control류는 사람 몸 전용이다.
  - 남의 게임 화면을 입력으로 쓰는 것도 CLAUDE.md의 「재현 금지」 취지와 부딪친다. 메커니즘 참고는 되지만 입력 영상으로 넣지 않는다.
  - A에서는 **박자 숫자만** 뽑아 프롬프트의 시간 구간에 옮긴다(예: 「등짐 한 개 날아오는 간격 약 0.3초」). REF_PLAYABLE_PRESETS 캡처 간격은 0.3~0.5초라 정밀하지 않다 **[확인: 해당 문서 4장]**.
- **우리 엔진 캡처 → Draw To Video 또는 `video_edit`**가 움직임 전달의 실전 길이다. 엔진이 규칙(위치·박자·격자)을 지키고, AI는 겉모습만 맡는다 **[추정, 1회 시험의 핵심 비교 대상]**.
- 엔진 캡처 조건 **[추정]**:
  - 목표 원화와 **같은 배율·같은 방 배치·같은 카메라 위치**
  - HUD 끄기(가능하면, 아니면 잘라 냄)
  - 1920×1080, 8~10초, **원래 속도**
  - 소리 끄기 파라미터로 찍기(CLAUDE.md)
  - ego lite로만
  - ② 장면은 지금 게임에 재료대·화톳불·배식대가 없다(H3-b~f ○). 그래서 캡처에는 **밭 → 수레 구간만** 있다. 없는 설비는 덧그린 첫 장이 채우고, Draw To Video가 그 덧그림을 유지하는지가 바로 시험 질문이다.

---

## 6. 장면 3개용 실전 레시피

공통:
- 소리 끔.
- 16:9 1920×1080 입력.
- 시안은 480p(Kling 4.0은 최저 720p).
- 크레딧은 **2장 견적값**이고, **실행 직전 `higgsfield generate cost`로 다시 확인해 사용자에게 보인 뒤** 돌린다(K-47).
- 결과물은 `C:\ArcaneScratch\video-howto-<날짜>\<장면>\`.
- 프롬프트는 4.2의 LOCKS·STYLE을 앞에 붙인다(아래에는 장면 부분만).

### 6.1 ② 밤 기지 살림 — 「밭에서 등짐 MAX → 재료대」
**입력 그림**
| 이름 | 내용 | 만드는 곳 |
|---|---|---|
| S2 | 목표 원화 ② HUD 없는 판, 1920×1080, 배율 1.3. 집사가 밭 이랑 앞, 등짐 3개 | Codex(원화 합격본) |
| E2 | 같은 화면, 집사가 재료대 앞(+2~3칸), 등짐 MAX 탑(키의 3~4배), 지나온 이랑 3~4칸이 「막 딴 자리」 | 3.2 마스크 인페인팅 |
| M2(선택) | 중간: 집사가 이랑 끝, 등짐 6층, 버섯 하나가 공중에 | 같은 방식(Kling 4.0 중간 키프레임용) |
| C2 | 엔진 캡처 8초(밭에서 수확 → 걷기, 1.3 배율, HUD 없음) | ego lite |
| HUD2 | ② HUD 층 알파 PNG | Codex 또는 캡처에서 잘라 냄 |

**방법 A — Seedance 2.5 첫+끝(1순위 시안)**
- 파라미터: `seedance_2_5 --mode omni_reference --start-image S2 --end-image E2 --duration 8 --resolution 480p --generate_audio false --draft true`
- 예상 **24크레딧**. 고르면 720p 확정은 `--draft_job_id`로 한다(8초 720p 약 56, 실행 전 확인).
- 프롬프트(LOCKS·STYLE 다음):
```
@image1 is the first frame and @image2 is the last frame. Night in an underground base, cool blue light, a warm pool of light only around the campfire. Seconds 0-5: the small butler walks slowly along the mushroom rows; ripe mushrooms pop off one at a time and fly in short arcs onto the stack on his back, the stack grows taller with each one. Seconds 5-8: he carries the tall stack two tiles to the ingredient table and stops, matching @image2. Slimes and goblins keep working in place.
```
- 한국어 설명: 「1번 = 첫 프레임, 2번 = 끝 프레임. 지하 기지의 밤, 차가운 푸른빛, 화톳불 둘레에만 따뜻한 빛. 0~5초: 작은 집사가 버섯 이랑을 따라 천천히 걷고, 익은 버섯이 하나씩 톡 떨어져 짧은 포물선으로 등짐에 쌓이며 탑이 점점 높아진다. 5~8초: 높은 탑을 지고 재료대까지 두 칸 걸어가 멈춘다(2번과 같게). 슬라임·고블린은 제자리에서 계속 일한다.」 약 95단어다.
- 실패하면 바꿀 것:
  - (1) 카메라가 움직이면 → 프롬프트를 더 줄이고(60단어), 「matching @image2」를 「the frame never changes」로 바꾼다.
  - (2) 모핑·녹음 → E2의 이동을 2칸 → 1칸으로 줄이고, 등짐 차이를 3 → 6층으로 줄인다(바뀌는 양을 반으로).
  - (3) 등짐이 안 쌓임 → 방법 B(중간 키프레임)로 간다.
  - (4) 화풍이 실사로 감 → STYLE 블록을 맨 앞으로 옮긴다.

**방법 B — Kling 4.0 첫+중간+끝**
- 파라미터: `kling4_0 --mode image-to-video --start-image S2 --image-references M2 --end-image E2 --duration 8 --resolution 720p`
- 10초 견적이 22.5였으니 8초는 약 **18크레딧**이다(실행 전 확인).
- Kling은 「카메라 말을 맨 앞에」 두는 쪽을 좋아한다 **[출처만: fuser·scenemakers 요약]**. 프롬프트:
```
Static locked-off isometric game camera, no camera movement for the whole shot. The small butler walks along the mushroom rows; mushrooms pop off and fly onto the stack on his back one by one, the stack rising through the middle frame to a tall MAX stack, then he steps to the ingredient table. Everything else stays still except small idle motions.
```
- 한국어 설명: 「처음부터 끝까지 고정된 쿼터뷰 게임 카메라. 집사가 이랑을 따라 걷고, 버섯이 하나씩 등짐에 날아와 중간 프레임을 거쳐 MAX 탑이 된 뒤 재료대로 간다. 나머지는 작은 대기 동작 말고는 그대로.」
- 실패하면: Higgsfield Kling 가이드는 「프롬프트 없이도 잘 된다, 움직임이 과하면 카메라 지시를 빼라」고 했다 **[확인]**. 그래서 프롬프트를 첫 문장만 남기고 다시 뽑는다.

**방법 C — Draw To Video(엔진 캡처 + 덧그린 첫 장)**
- 파라미터: `higgsfield generate workflow draw_to_video --video C2 --sketch S2 --timestamp 0 --resolution 480p --prompt "<아래>"`
- 예상 **약 27~34크레딧**(10초 33.5). 화풍 참조 `ref_image`가 필요하면 S2를 한 번 더 넣는다(스키마의 `ref_image` 역할) **[확인: 스키마]**.
- 조건: S2의 밑판이 C2 0초 프레임과 같은 배치여야 한다. 원화를 「지금 게임 조각 밑판」에서 덧그렸다면 거의 맞는다 **[추정]**.
- 프롬프트:
```
Keep the motion, timing and camera of the source video exactly. Make every frame look like the painted sketch: same hand-drawn 2D game art, blue night light, warm campfire glow, and the extra stations (shelf, ingredient table, campfire, serving counter) stay in place.
```
- 한국어 설명: 「원본 영상의 움직임·타이밍·카메라는 그대로. 모든 프레임을 덧그린 장처럼: 같은 손그림 2D 게임 그림, 푸른 밤빛, 화톳불 빛, 덧붙인 설비(선반·재료대·화톳불·배식대)는 제자리 유지.」
- 실패하면: 설비가 사라지거나 흔들리면 → 덧그린 장을 0초 대신 4초(가운데)에 두고 다시 한다. 그래도 안 되면 방법 D.

**방법 D — Seedance 2.5 `video_edit`**
- 파라미터: `seedance_2_5 --mode video_edit --video-references C2 --image-references S2 --resolution 480p --generate_audio false`
- 원본 8초 기준 약 **28크레딧**(10초 35).
- 편집 동사가 필요하다 **[확인: apiyi]**. 프롬프트:
```
Change the look of @video1 to match @image1 exactly: same art style, colors, night lighting and room stations. @video1 controls the motion, timing and camera only. Keep every character's path and the camera unchanged.
```
- 주의: `video_edit`에 참조 그림을 같이 넣을 수 있는지는 Higgsfield 스키마상 막혀 있지 않지만, 제조사 문서에서는 확인하지 못했다 **[추정]**. 견적은 통과했다.

**방법 E(대조군) — Seedance 2.5 첫 프레임만**
- `--start-image S2`만 넣고, 방법 A와 같은 프롬프트(「@image2」 문장 제외), 8초 480p draft. **24크레딧.**
- 첫+끝이 정말 나은지 보는 기준선이다.

### 6.2 ① 낮 디펜스 — 「입구에서 모험가 등장 → 미는 판·가시 → 협공」
- **판단 [추정]**: 다수 개체 난전은 영상 모델이 가장 약한 구간이다(앞선 조사 5.3, Warnament). 그래서 **1순위 = 엔진 캡처 v2v**(방법 C/D 중 ②에서 이긴 쪽)다. 첫+끝은 「모험가 1명이 판에 밀려 가시로 가는 3초짜리 단일 사건」으로 **잘게 쪼갤 때만** 쓴다.
- 입력: S1(원화 ① HUD 없음, 배율 1.0), C1(엔진 캡처 8초, 지금 게임에 모험가·미는 판·고블린 무리가 있음), E1a(같은 화면, 전사가 가시 칸 위에서 쓰러진 자세. 바뀐 영역은 전사 둘레만).
- **레시피 ①-가(v2v, 1순위)**:
  - Draw To Video: C1 + S1(0초) 10초 480p, 약 33.5크레딧.
  - 또는 `video_edit`: 35크레딧.
  - 프롬프트는 6.1 방법 C와 같고 조명만 바꾼다: 「bright warm daylight on the room floors, dark cold rock outside, a warm beam of sunlight from the cave entrance」.
- **레시피 ①-나(사건 하나, 첫+끝)**: Kling 4.0 4~5초 720p, 약 11.25크레딧. 프롬프트:
```
Static locked-off isometric game camera. The armored adventurer steps onto the push plate; the plate slams him sideways one tile onto the spike tiles, he flinches, stars pop, and he collapses, matching the last frame. Everyone else holds their pose with small idle motion.
```
  - 한국어: 「고정 쿼터뷰. 갑옷 모험가가 미는 판을 밟자 판이 그를 옆으로 한 칸 밀어 가시 칸에 올리고, 움찔·별이 튀고 쓰러져 끝 프레임과 같아진다. 나머지는 작은 대기 동작만.」
- 길이: 5초 이하. 「짧을수록 깨끗」 **[확인: Higgsfield 가이드]**.
- 실패하면: 밀리는 거리를 1칸 → 반 칸으로 줄이거나, 「쓰러짐」을 빼고 「밀려남」에서 끝낸다.

### 6.3 손으로 집어 투입 — 「밭에서 일하던 고블린을 집어 함정 방에 꽂기」
- 이 동작은 **세 단계**(집기 → 들고 버둥 → 내려꽂기 「퍽」)다. 그래서 **Kling 4.0 중간 키프레임**이 1순위다 **[추정 — 근거 1.2-2]**.
- 입력(배율 1.0, 밭 방과 함정 방이 한 화면에 들어오는 구도):
  - H_s: 반투명 손이 밭의 고블린 위에 내려옴, 손가락이 벌어짐
  - H_m: 손이 고블린을 집어 들어 두 방 사이 암반 위 허공에 있음, 고블린 다리 버둥(중간 프레임)
  - H_e: 고블린이 함정 방 바닥에 착지, 흙먼지, 손은 위로 빠져 반쯤 사라짐
  - 세 장 모두 3.2 방식으로 만든다(바뀐 영역 = 손 + 고블린 둘레).
- 파라미터: `kling4_0 --mode image-to-video --start-image H_s --image-references H_m --end-image H_e --duration 4 --resolution 720p`. 약 **9크레딧**(5초 11.25 비례, 실행 전 확인).
- 프롬프트:
```
Static locked-off isometric game camera, no camera movement. A large translucent purple-grey ghostly hand pinches the goblin working in the mushroom field, lifts it high as its little legs kick, carries it over the dark rock and slams it down onto the trap room floor with a puff of dust; the goblin bounces once and raises its club. The hand fades upward.
```
- 한국어: 「고정 쿼터뷰. 커다란 반투명 보랏빛 회색 손이 밭에서 일하던 고블린을 집어 높이 들고(작은 다리 버둥), 어두운 암반 위를 건너 함정 방 바닥에 흙먼지와 함께 내려꽂는다. 고블린이 한 번 튀고 몽둥이를 든다. 손은 위로 흐려지며 사라진다.」
- 「지키기!」 글자는 영상에 넣지 않고 HUD처럼 나중에 얹는다(4.1 글자 규칙).
- 길이: **4초**. 우리 게임의 실제 투입 동작 길이(정본은 코드)와 비교하려는 박자 참고다.
- 실패하면:
  - (1) 손이 진짜 사람 손이 되면 → STYLE에 「flat painted game cursor-hand, no fingernails, no skin texture」를 넣는다.
  - (2) 고블린이 둘로 갈라지면 → 중간 프레임을 빼고 첫+끝만(Seedance 2.5 5초 480p, 15크레딧)으로 비교한다.
  - (3) 손 모양이 계속 망가지면 → 손은 우리 코드 스프라이트(`misc/hand.png`)를 나중에 합성하고, 영상에서는 고블린만 움직이게 한다. 손은 「손 동작이 무너지기 쉽다」(Warnament 「creepy hands」)는 점이 근거다 **[확인 사례 + 추정]**.

### 6.4 (덤) ② 분위기 루프
- `gemini_omni_flash_1_2 --mode image-to-video --start-image S2 --end-image S2 --duration 6 --resolution 360p`. 약 **5크레딧**(8초 6 비례).
- 또는 Wan 3.0 480p.
- 프롬프트: 「Only ambient motion: campfire flickers, steam rises from the pot, ripe mushrooms twinkle, slimes breathe. The frame and everyone's position stay the same.」(16:9만 지원 → 문제없음)
- 용도: 조명·「살아 있음」 밀도 참고. 앞선 근거대로 거의 정지하는 것이 정상이다.

---

## 7. 1회 시험 계획 (최소 크레딧으로 방법 검증)

### 7.1 전제 (하나라도 없으면 시작하지 않음)
1. 목표 원화 ② **합격**(PM + 사용자). 지금은 합격 취소 상태다(`1401f3e`) **[확인]**.
2. S2·E2·M2 + HUD 없는 판 + HUD 층(3.2 방식, Codex).
3. 엔진 캡처 C2(ego lite, 같은 배율·배치).
4. **사용자 허락(K-47)**: 아래 상한과 순서를 보이고 묻는다.

### 7.2 순서와 크레딧 (모두 시안, 480p 또는 Kling 최저 720p)
| 순서 | 방식 | 설정 | 견적 |
|---|---|---|---|
| 1 | ㉤ 대조군: Seedance 2.5 첫 프레임만 | 8초 480p draft | 24 |
| 2 | ㉠ Seedance 2.5 첫+끝 | 8초 480p draft | 24 |
| 3 | ㉡ Kling 4.0 첫+중간+끝 | 8초 720p | ~18 |
| 4 | ㉢ Draw To Video (C2 + S2) | 8초 480p | ~27 |
| 5 | ㉣ Seedance 2.5 `video_edit` (C2 + S2) | 원본 8초 480p | ~28 |
| | **시안 합계** | | **약 121** |
| 6 | 통과한 것 중 1등 하나만 확정 | Seedance draft → 720p, 또는 Kling 1080p | 약 33~70 |
| 7 | 예비(1~5 중 하나를 프롬프트만 고쳐 1회 다시) | | 약 25 |
| | **총 상한 제안** | | **250크레딧**(지금 잔액의 약 10%) |

- **멈춤 규칙**:
  - 1~5를 마친 뒤 하나도 판정 ①을 통과하지 못하면 **6을 하지 않고 멈춘다.** 남은 크레딧은 쓰지 않는다.
  - 결과와 「영상 길을 닫을지」를 사용자에게 보고한다.
- 순서를 이렇게 둔 이유: 싼 첫+끝 시안을 먼저 대조군과 비교하고, 그다음 v2v 두 가지를 본다. 2·3에서 카메라가 이미 무너지면 4·5(엔진 뼈대)의 가치가 더 분명해진다 **[추정]**.

### 7.3 판정 기준 (원래 속도로 직접 보고 + 잰다)
| # | 항목 | 통과 | 재는 법 |
|---|---|---|---|
| ① | **카메라 고정** | 암반·뒷벽 영역 이동 **1080 환산 2px 이하**, 줌 없음 | 4.5 측정 |
| ② | **쿼터뷰 유지** | 0·2·4·6·8초 프레임에 격자 겹침, 방 모서리 **±4px**, 바닥선 26.565°±1° | `clip_grid.mp4` + 프레임 뽑기 |
| ③ | **읽힘** | 처음 보는 사람이 0.5초 안에 「등짐이 쌓인다 / 재료대로 간다」를 말함(사용자 판정) | 원래 속도 재생 |
| ④ | **박자를 뽑을 수 있음** | 등짐 한 개 도착 간격, 걷기 시작·멈춤 시각을 표에 적을 수 있음 | 4fps 프레임 |
| ⑤ | 화풍 유지(기록만) | 원화와 같은 세계로 보이나. 모양 변형은 **감점 아님, 기록** | 나란히 보기 |
| ⑥ | 설비 유지(㉢㉣만) | 엔진에 없는 재료대·화톳불·배식대가 8초 내내 제자리 | 프레임 대조 |

- **방식 채택 = ①②③④ 모두 통과.**
- ③④만 통과하면 「박자 참고 전용」으로 남기고 목표 화면 옆에 두지 않는다.
- ①이나 ②가 모든 방식에서 실패하면 **영상 길은 닫는다**(앞선 조사 결론과 같다). 그 경우 지금처럼 정지 원화 + 코드 목표 화면으로 간다.
- 비교 결과는 `docs/research/VIDEO_TEST_<날짜>.md`에 남긴다. 방식별 표에는 크레딧·통과 항목·실패 모양·대표 프레임 경로를 적고, 영상은 저장소 밖에 둔다.

### 7.4 시험 뒤 산출물 (영상 한 편마다)
- **박자표**: 이벤트(수확 톡·등짐 도착·걷기 시작·멈춤·투입)마다 시각과 간격. 엔진 목표값(틱·ms)으로 옮긴다.
- **구현 가능 대조표**: 장면마다 「엔진에서 가능 / 조정 후 가능 / 불가」와 이유(앞선 조사 6.3).
- 라벨: 「AI 참고 영상(Y-58), 규칙 아님」. 밖에 공개하지 않는다(Killzone 2 「목표 렌더」 교훈, 앞선 조사 3장).

---

## 8. 확인하지 못한 것
- **쿼터뷰 2D 게임 화면을 첫+끝 프레임이나 v2v로 만든 공개 작업 기록은 찾지 못했다.** Reddit·X의 가짜 게임플레이 프롬프트, 인디 개발자 사후 보고, GDC 발표 모두 못 찾았다. 검색은 판매사 블로그로만 채워졌다. 스프라이트 단위 사례(Atlas Cloud·pixie.haus·Kling 픽셀 페이지)와 일반 트레일러 사례(Higgsfield·Warnament)가 가장 가까운 근거다.
- **두 프레임 차이를 숫자로 시험한 자료 없음.** 3.3 표는 추정이다.
- Seedance 2.5 **첫+끝 + 참조 그림 동시 사용**이 Higgsfield에서 실제로 반영되는지(견적은 통과, 상류 문서는 배타).
- `video_edit`에 참조 그림이 반영되는지, Draw To Video가 「덧그린 설비」를 8초 동안 유지하는지. 둘 다 시험해야 안다.
- Kling 4.0의 소리 출력 여부, 프레임레이트. Seedance는 24fps 고정 **[확인: apiyi]**.
- Hailuo·Kling 3.0 Motion Control 견적(CLI 인자 형식 문제로 실패).
- Veo 3.1 제조사 문서는 **미리보기 모델이 2026-10-22 종료 예정**이라 적었다 **[확인: Google 문서]**. Higgsfield에서 지금도 실제로 도는지는 확인하지 않았다(목록에는 있음).
- Runway 공식 도움말(Aleph 참조 이미지)은 403으로 못 읽었다. 키프레임 5장 등은 재판매처 문서만 봤다.
- BytePlus(ModelArk) Seedance 공식 문서 원문은 못 찾았다. Seedance 세부는 상류 API를 정리한 apiyi 문서를 원문으로 봤다.
- 「the aivideocreator」 Kling 2.1 첫·끝 요령 글은 SSL 오류로 못 읽었다.
- Higgsfield에 그림을 올리면 학습에 쓰일 수 있다(앞선 조사 4장, 도움말). 목표 원화를 올리는 것에 대한 사용자 의견은 아직 묻지 않았다 → **7.1 허락 때 같이 묻는다.**

## 9. 반영 제안 (다른 파일은 고치지 않았음)
| 위치 | 제안 |
|---|---|
| `ROADMAP.md` 5장 반영표 | `research/VIDEO_HOWTO_2026-11-16.md` — 목표 영상 실전법(첫+끝·중간 키프레임·엔진 캡처 v2v), 1회 시험 상한 250 → M1 D6, ② 합격 뒤 |
| `BACKLOG.md` D6 | 「목표 영상 1회 시험」 하위 줄: 전제 3개(② 합격·S/E/M·HUD 층, 엔진 캡처 C2, 사용자 허락) |
| 원화 지시문(TARGET_SCREEN_REVIEW 4.0) | 산출물에 **`final_noHUD_1920.png` + HUD 층 알파 PNG + 밑판 `base.png`**(이미 있음)을 필수로. 끝 그림은 3.2 마스크 방식 |
| `DECISIONS.md` | 사용자 판단 필요: 「목표 영상 시험 상한 250크레딧, 방법 4개 비교 후 1개만 확정」, 「목표 원화를 Higgsfield에 올려도 되는가」 |

---

## 출처

**원문을 직접 읽음 [확인]**
- 이 PC의 스킬 문서: `C:\Users\JAEWAN\.claude-sub3\skills\higgsfield-generate\SKILL.md`, `references\model-catalog.md`, `media-inputs.md`, `workflows.md`, `prompt-engineering.md`, `troubleshooting.md`(v0.13.0)
- Higgsfield MCP `models_list`(영상 3쪽 전체)·`models_get`(seedance_2_5, kling3_0)·`balance`, CLI `higgsfield generate cost`(v1.1.26) 견적 약 40건
- [apiyi — Seedance 2 / 2.5 개요(상류 API 정리)](https://docs.apiyi.com/en/api-capabilities/seedance2/overview.md)
- [Google AI Studio — Veo 문서](https://aistudio.google.com/docs/veo)
- [ComfyUI — Kling Motion Control 노드](https://docs.comfy.org/built-in-nodes/KlingMotionControl)
- [fal — Kling 2.6 Motion Control 프롬프트 가이드](https://fal.ai/learn/devs/kling-video-2-6-motion-control-prompt-guide)
- [Mervin Praison — 첫·끝 프레임을 실제로 받는 모델(시험)](https://mer.vin/2026/09/which-ai-video-models-actually-take-a-first-and-last-frame/)
- [Higgsfield — Kling Turbo 시작·끝 프레임 가이드](https://higgsfield.ai/blog/A-Guide-to-Kling-Turbo-Start-End-Frame)
- [Higgsfield — AI로 게임 트레일러 만들기(전체 워크플로·프롬프트)](https://higgsfield.ai/blog/make-game-trailer-with-ai)
- [heyuan110 — Seedance 2.0 프롬프트 가이드: 실패 유형](https://www.heyuan110.com/posts/ai/2026-07-11-seedance-2-prompt-guide/)
- [Kapwing — Seedance 2.0 사용법](https://www.kapwing.com/resources/how-to-use-seedance-2-0-a-guide-for-ai-video-creators/)
- [Kapwing — Seedance 2.5 프롬프트법](https://www.kapwing.com/resources/how-to-prompt-seedance-2-5-a-guide-for-ai-video-creators/)
- [SandBase — Kling 4.0 vs Seedance 2.5 vs Veo 3.1 vs Wan 3.0 같은 프롬프트 시험(10-23)](https://blog.sandbase.ai/kling-4-0-vs-seedance-2-5-veo-3-1-2026/)
- [Kling — 픽셀 아트 움직이기](https://kling.ai/topics/animate-pixel-art-ai)
- [pixie.haus — AI 픽셀 아트 애니메이션](https://pixie.haus/resources/creating-movement-engineering-pixel-art-animation-ai)
- [Atlas Cloud — 게임 스프라이트 가이드(카메라 잠금 문구·실패 유형)](https://www.atlascloud.ai/blog/guides/minimax-h3-game-sprites-atlas-guide)
- [Warnament — We tried to make a trailer with AI](https://warnament.substack.com/p/we-tried-to-make-a-trailer-with-ai)
- 저장소: `docs/research/VIDEO_TARGET_SCREEN_2026-11-16.md`, `docs/design/TARGET_SCREEN_REVIEW_2026-11-16.md`, `docs/research/REF_PLAYABLE_PRESETS_2026-11-13.md`, `docs/DECISIONS.md`(F-14, Y-53, Y-56~Y-60, K-47), `docs/BACKLOG.md` D6(`1401f3e`)

**검색 요약·재판매처 문서만 봄 [출처만]**
- Veo 3.1: [Google 개발자 블로그](https://developers.googleblog.com/en/introducing-veo-3-1-and-new-creative-controls-in-the-gemini-api), [knightli 정리](https://knightli.com/en/2026/07/28/veo-3-1-api-video-generation-first-last-frame-reference-4k-polling/), [Google 포럼: 참조 이미지 미지원 오류](https://discuss.ai.google.dev/t/veo-3-1-reference-images-docs-say-available-api-says-not-supported/111853)
- Gemini Omni: [Gemini API 모델 페이지](https://ai.google.dev/gemini-api/docs/models/gemini-omni-flash), [TechRepublic](https://techrepublic.com/article/news-google-gemini-omni-1-1-ai-video-control/)
- Kling API(끝 프레임과 camera_control 배타): [CometAPI](https://apidoc.cometapi.com/api/video/kling/image-to-video), [Magnific](https://docs.magnific.com/api-reference/image-to-video/kling-std/post-kling-std), [Vercel](https://vercel.com/ai-gateway/models/kling-v3.0-i2v/api)
- Runway: [Gen-4 도움말](https://help.runwayml.com/hc/en-us/articles/37327109429011), [Replicate Aleph 2](https://replicate.com/runwayml/aleph-2/readme), [Runware Aleph 2](https://runware.ai/docs/models/runway-aleph-2-0)
- Wan VACE: [ComfyUI 첫·끝 워크플로](https://comfy.org/workflows/video_wan_vace_flf2v-45c0ce6bcf2e/), [stable-diffusion-art VACE v2v](https://stable-diffusion-art.com/wan-vace-v2v/)
- 첫·끝 프레임 일반 요령: [Artlist](https://artlist.io/blog/ai-video-start-and-end-frame/), [prompt-architects](https://prompt-architects.com/blog/371-first-frame-and-last-frame-control), [Flick](https://flick.art/tools/first-and-last-frame), [Higgsfield Kling 시작·끝](https://higgsfield.ai/blog/Kling-Start-End-Frames)
- 모델별 프롬프트 차이: [fuser](https://fuser.studio/articles/seedance-vs-kling-vs-veo), [scenemakers](https://scenemakers.club/guides/ai-video-prompts)
- 가짜 게임플레이(UI 없음이 단서): [gaming.news](https://gaming.news/news/2025-05-23/googles-veo-3-ai-generates-fortnite-gameplay-with-fake-content-creators/)
- 스프라이트 배경 제거: [Sorceress](https://sorceress.games/blog/clean-an-ai-video-background-remover-for-sprite-loops)
- 인디 트레일러 워크플로(판매사 글): [Magic Hour](https://magichour.ai/blog/ai-video-tools-game-trailers-indie), [Elser](https://www.elser.ai/blog/how-indie-game-developers-can-use-ai-video-for-trailers-devlogs-and-game-marketing)
