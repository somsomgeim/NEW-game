# Higgsfield Ultra 요금제: 할 수 있는 것, 비용, 무료 혜택 확인 (2026-11-13)

조사 레인 산출물.
- **실제 생성·제출은 하지 않았다.** 비용은 MCP 생성 도구의 `get_cost: true` 미리보기와 CLI `generate cost`(작업을 만들지 않는 추정)로만 확인했다. 모든 `get_cost` 호출에 `get_cost: true`가 들어 있었고 `use_unlim`은 넣지 않았다.
- 결제·자동 충전 링크는 누르지 않았다. 워크스페이스·설정은 바꾸지 않았다. 키·토큰 값은 출력하지도 적지도 않았다(`auth token` 명령은 실행하지 않음).
- 계정 이메일은 가렸다.

## 요약 5줄
1. **계정:** Ultra 요금제, 크레딧 3,001.2(월 3,000 지급), 개인 워크스페이스 1개. MCP(「Higgsfield」 커넥터)와 전역 CLI(`higgsfield` 1.1.26)가 **같은 계정·같은 크레딧**을 쓴다.
2. **동시 생성:** 영상 8개 + 이미지 8개. 이미지·영상·소리·음악·음성·3D·웹사이트·게임·Soul 캐릭터·업스케일·배경 제거 등 모든 모델을 쓸 수 있다.
3. **1건당 크레딧(get_cost 실측):**
   - 이미지 0.15~4: GPT Image 2.6 저품질 1k 0.25, Nano Banana Pro 2k 2, 투명 배경 고품질 2k 2.75.
   - 영상: Seedance 2.5 5초 720p 35, Kling 3.0 5초 10.
   - 효과음 1초 0.25, 음악 30초 1.88~4.36, 3D 5~25.
   - 3,001 크레딧이면 Nano Banana Pro 2k 약 1,500장, 또는 효과음 수천 개, 또는 Seedance 5초 영상 약 85개 규모다.
4. **사용자가 웹에서 본 무료 혜택은 실제로 있는 행사다.**
   - 「11·11 세일」(2026-11-11 13:00 UTC ~ 11-15 00:00 UTC)로, Seedance 2.5·2.5 Flash는 **최대 14일 무제한**, GPT Image 2.5·Nano Banana Pro·Seedream 5.0 Pro는 **최대 60일 무제한**이다.
   - 공식 도움말 기준으로 무제한·무료 생성은 **higgsfield.ai 웹 화면에서만** 적용된다. **MCP·CLI·Supercomputer로 만들면 항상 크레딧이 빠진다.** 이 계정의 MCP 응답도 `unlim.available: false`다.
5. **우리 게임:** 목표 화면·캐릭터 시트는 Nano Banana Pro / GPT Image 2.6(장당 2~2.75)이 맞다. 무제한을 쓰려면 웹 화면에서 직접 만들어야 한다. 효과음은 Mirelo(0.25~0.75). 픽셀 그림은 Higgsfield보다 pixellab이 맞다. 일러스트 스프라이트 동작은 「영상 → 프레임」 방식으로 동작 하나에 약 30크레딧 이상이 든다.

---

## 1. 연결 상태

| 경로 | 상태 | 확인 방법 |
|---|---|---|
| MCP 「Higgsfield」 커넥터(생성 가능) | 연결됨. plan ultra, 3,001.2 크레딧 | `balance`, `models_explore`, `show_plans_and_credits` |
| MCP 「Higgsfield AI」 커넥터(조회 전용) | 메인 세션이 확인. 이 레인에서는 쓰지 않음 | 서버 안내문: 「This connector cannot generate media, upload arbitrary files, or make purchases.」 |
| CLI `@higgsfield/cli` 1.1.26 | **로그인됨.** `account status` → 「(이메일 가림) — ultra plan, 3001.2 credits」, `workspace status` → 「Private — ultra plan, 3001.2 credits」 | 읽기 전용 명령만 실행 |

### 1.1 두 커넥터의 차이
- **「Higgsfield」(전체):** 생성(`generate_*`), 업로드, 웹사이트·게임 만들기, 워크플로 문서, 요금 위젯까지 모두 된다. 공식 연결 주소는 **`https://mcp.higgsfield.ai/mcp`**이고 OAuth로 로그인한다. API 키는 필요 없다(공식 도움말 「What is Higgsfield MCP」).
- **「Higgsfield AI」(조회 전용):** `balance`, `list_workspaces`, `workspace_select`, `models_list`, `models_get`, `show_generations`, Claude Motion 가져오기만 있다. **생성·업로드·구매가 안 된다.** 다만 `workspace_select`는 상태를 바꾸는 명령이라 조회 전용이어도 주의해야 한다.

### 1.2 프로필 2·3에서 생성까지 하려면(선택지 두 가지)
1. **claude.ai 커넥터 추가:** 해당 Claude 계정의 claude.ai → 설정 → 커넥터 → 사용자 지정 커넥터 추가에서 주소 `https://mcp.higgsfield.ai/mcp`를 넣고, 같은 Higgsfield 계정으로 OAuth 로그인한다. 커넥터는 claude.ai 계정 단위라서, 프로필 2·3이 다른 claude.ai 계정이면 계정마다 따로 추가해야 한다(이 부분은 메인 세션의 이력 확인 기준이고, 이 레인에서 직접 확인하지는 않았다).
2. **CLI 사용:** CLI 로그인 정보는 이 PC의 사용자 폴더에 저장돼 있어서, 어느 Claude 프로필에서든 Bash로 `higgsfield` 명령을 부르면 같은 계정으로 생성된다. 사용자 스킬 `higgsfield-generate`가 이 방식이다. 커넥터 추가 없이도 생성할 수 있다.
   - 주의: CLI와 MCP의 모델 ID 이름이 다르다. 예를 들어 CLI `nano_banana_2` = Nano Banana Pro(2크레딧), CLI `nano_banana_flash` = Nano Banana 2. 같은 이름이라도 다른 모델일 수 있으니 `higgsfield model get <id>`로 먼저 확인한다.

### 1.3 별도 API 키가 필요한 경우
- MCP와 CLI는 OAuth라 키가 필요 없다.
- **게임 코드가 실행 중에 생성**(플레이어가 누르면 그림이 만들어지는 식)하려면 둘 중 하나다.
  - Higgsfield 위에 `type:"app"`으로 만들어 플레이어의 Higgsfield 계정·크레딧으로 생성(「Sign in with Higgsfield」 + fnf SDK, 번들 `website-builder-flow` 문서).
  - 별도 개발자 상품인 Higgsfield API(`console.higgsfield.ai`)의 키를 서버 쪽에 두는 방식. 이 API의 가격·크레딧이 요금제 크레딧과 같은지는 확인하지 못했다.
- 우리 게임은 자산을 미리 만들어 넣는 방식이라 **실행 중 생성은 필요 없다**. 따라서 API 키도 필요 없다.

## 2. 기능·모델·크레딧 표 (get_cost 실측, 2026-11-13)

괄호 안은 넣은 조건이다. 「—」는 확인하지 못한 항목이다.

### 2.1 이미지
| 모델 | 조건 | 크레딧 | 메모 |
|---|---|---|---|
| `gpt_image_2_6` (GPT Image 2.6) | 1k, low | **0.25** | 시안 대량 생성용 |
| `gpt_image_2_6` | 1k, high | 1.5 | 글자 렌더링이 강하고 편집 가능 |
| `gpt_image_2_6` | 2k, high, 투명 배경, 9:16 | **2.75** | 배경 없는 스프라이트·UI 조각 |
| `gpt_image_2_6` | GIF 출력, 9프레임(기본 288×288) | 0.25 | 짧은 움직이는 GIF를 그대로 뽑음 |
| `nano_banana_2` | 1k / 2k | 1.5 / 2 | 빠르고 고품질 |
| `nano_banana_2_1` | 1k | 1.5 | 영상·이미지 참고 입력 가능 |
| `nano_banana_pro` | 2k / 4k (9:16) | **2** / 4 | 최고 품질. 참고 이미지 최대 14장. 요금 위젯 문구도 「3,000 크레딧 = Nano Banana Pro 1,500장」 |
| `seedream_5_5` | 1:1 기본 | 3.5 | 투명 배경 PNG 선택 가능 |
| `soul_2` | 2k 기본 | 1(정확히 0.12) | 실사 인물·패션용. 우리 SD에는 안 맞음 |
| `flux_2` | 기본 | 1 | 프롬프트 충실 |
| `recraft_v4_1` | 기본 | 1.25 | 스타일 저장 기능(Recraft 스타일)과 연결 |
| `z_image` | 기본 | 0.15 | 가장 쌈. 빠른 스타일화 |
| 업스케일 `upscale_image` | 2k/4k | — | 원본 이미지 ID가 있어야 비용 확인 가능(호출 안 함) |
| 배경 제거 `remove_background` | — | — | `get_cost` 인자가 없어 호출하지 않음 |

### 2.2 영상
| 모델 | 조건 | 크레딧 |
|---|---|---|
| `seedance_2_5` | 5초, 720p, 9:16, 소리 포함 | **35** |
| `seedance_2_5` | 4초, 720p, 1:1, 소리 없음(스프라이트 파이프라인 조건) | 28 |
| `seedance_2_5` | 4초, 480p, 소리 없음 | 12 |
| `seedance_2_5` | 5초, 1080p, 소리 포함 | 80 |
| `seedance_2_5_flash` | 5초, 720p | 25 |
| `seedance_2_0` fast | 5초, 720p | 12.5 |
| `kling3_0` std | 5초 | **10** |
| `veo3_1_lite` | 4초 | 6 |

### 2.3 소리·음악·음성
| 모델 | 조건 | 크레딧 | 메모 |
|---|---|---|---|
| `mirelo_text_to_audio` (효과음) | 1초 / 3초 | **0.25 / 0.75** | CLI 추정도 1초 0.25로 같음. 모델 설명은 「게임 파이프라인 전용」, 도구 설명은 「효과음은 이 모델로」 |
| `sonilo_music` (음악) | 30초 | 1.88 | 도구 설명상 「게임 생성 파이프라인 전용, 단독 오디오 금지」 |
| `elevenlabs_music_v2_5` (음악) | 30초, 연주곡 | 4.36 | 단독 음악은 이것 |
| `seed_audio` (음성) | 짧은 대사 1줄 | 0.4 | 기본 음성 모델. 목소리 복제 가능 |

### 2.4 3D
| 모델 | 조건 | 크레딧 |
|---|---|---|
| `tripo_3d` (글 → 3D) | 기본 | 5 |
| `meshy_v6_text_to_3d` | full(텍스처 포함) | 25 |
| `image_to_3d` (그림 → 3D + 리깅·동작) | — | 이미지가 있어야 확인 가능. 번들 문서 기준 캐릭터당 38, 추가 동작당 8 |

### 2.5 그 밖의 기능(분야별)
- **캐릭터 일관성:**
  - 「Elements」(참고 요소, `show_reference_elements`): 그림 한 장으로 즉시 등록. 여러 인물 가능. GPT Image 2.6·Nano Banana Pro/2·Seedance 2.0·Kling 3.0 등에서 쓴다.
  - 「Soul ID」: 실제 사람 사진 5~20장으로 학습(약 10분). `soul_2`·`soul_cinematic`에서만 쓴다. SD 캐릭터에는 Elements가 맞다.
- **캐릭터 시트 워크플로**(`character-sheet`): 정면·측면·뒷면 시트 프롬프트를 만들어 주는 워크플로. 생성 비용은 쓰는 이미지 모델 단가와 같다.
- **게임 아트:** 번들 `website-builder-flow`의 `game-*` 참고 문서(이전 조사 `HIGGSFIELD_PLAYABLE_2026-11-13.md` 참고). 스프라이트는 「키 포즈 이미지 → Seedance 4초 영상 → 프레임 추출 → 프레임마다 배경 제거」, 타일은 GPT Image 2.6 + 이음매 보정 스크립트.
- **AutoSprite**(`autosprite`):
  - CLI 모델 목록에만 있다. 캐릭터 그림 한 장으로 대기·걷기·달리기·공격·점프, 쿼터뷰 5방향 걷기·달리기 등 시트를 만든다(기본 256px, 25프레임, 배경 제거 포함).
  - **MCP에서는 「더 이상 제공되지 않음」 오류**가 났다. 비용은 그림을 올려야 추정되는데, 업로드가 생기므로 확인하지 않았다.
- **웹사이트·게임 호스팅:** `create_website`(website/app/game). 이번 조사에서는 만들지 않았다. Ultra 카드에는 Supercomputer 5GB 저장, 예약 작업 10개가 있다.

### 2.6 3,001 크레딧 감잡기
- 목표 화면 시안: Nano Banana Pro 2k 20장 = 40.
- 캐릭터 시트: GPT Image 2.6 high 2k 투명 30장 = 약 83.
- 효과음 40개(평균 2초) = 약 20.
- 음악 3곡(30초, ElevenLabs) = 약 13.
- 여기까지 합쳐 **약 160크레딧(전체의 5%)**이다.
- 일러스트 스프라이트 동작을 영상 방식으로 만들면 동작 1개(4초, 720p, 소리 없음) 28 + 키 포즈 1~2 + 프레임 배경 제거 8~16회(단가 미확인)다. 캐릭터 5명 × 동작 4개면 20개 × 약 30 = **약 600 이상**이 된다. 큰 비용은 영상 쪽이다.

## 3. 무료 혜택 확인 결과

### 3.1 확인됨
| 항목 | 내용 | 출처 |
|---|---|---|
| 11·11 세일 존재와 기간 | `sale_11_11`: 시작 2026-11-11 13:00 UTC, 끝 2026-11-15 00:00 UTC, 최대 할인 60%, `seedance_unlim_days: 14`, `unlim_days: 60` | MCP `show_plans_and_credits` 응답(읽기만) |
| 대상 모델 | 「Up to 60 days of unlimited GPT Image 2.5, Nano Banana Pro, Seedream 5.0 Pro & up to 14 days of unlimited Seedance 2.5, Seedance 2.5 Flash」 | 같은 응답의 `unlim_models` 문구 |
| 기간 표현이 「최대」 | 모델별 `most_days`(60/14). 요금제·결제 주기에 따라 달라지는 것으로 보임 | 같은 응답 |
| **웹 화면에서만 적용** | 「Unlimited access applies only on higgsfield.ai」, 「Any generation made outside it, including through MCP, CLI, Canvas, Supercomputer, and other automated tools… always deducts credits, regardless of your Unlimited status.」 | [공식 도움말: Unlimited 모델과 포함 요금제](https://higgsfield.ai/creator-hub/help-center/credits-and-usage/what-are-unlimited-models-and-which-plans-include-them) (2026-08-03 게시, 08-28 수정) |
| MCP는 항상 크레딧 | 「MCP always uses credits」. 연결 주소 `https://mcp.higgsfield.ai/mcp`, API 키 불필요, 웹과 같은 계정·크레딧 | [공식 도움말: What is Higgsfield MCP](https://higgsfield.ai/creator-hub/help-center/integrations/what-is-higgsfield-mcp) |
| 이 계정의 MCP 무제한 | `models_explore` 응답마다 `unlim: {available: false, remaining: null, expires_at: null}`. get_cost 응답에 `unlim_choice`가 오지 않음 | MCP 실측 |
| 무제한 동시 생성 제한(일반 규칙) | 영상 「1 generation at a time, up to 15 seconds」, 이미지 「2 generations at a time」, 전체 묶음 「2 image + 1 video」 | 위 공식 도움말 |
| 무제한은 사람이 직접 쓰는 용도 | 「personal, human use… automation, scripting… aren't permitted」 | [공식 블로그: Seedance Unlimited(종료된 행사)](https://higgsfield.ai/blog/seedance-unlimited) |
| Ultra 요금제 내용 | 월 3,000 크레딧, 동시 영상 8 + 이미지 8, 모든 모델, 크레딧 충전 할인, Supercomputer 5GB. MCP 위젯 기준 연간 결제 월 65달러(정가 129달러, 50% 할인). 충전 크레딧은 90일 뒤 만료 | MCP `show_plans_and_credits` |
| 요금제 카드의 다른 무제한 표기 | 「365-DAY UNLIMITED & FREE GENS」(Seedream 5.0 Lite, Flux.2 Pro 1K, Seedream 4.5, Nano Banana, Kling O1 Image, GPT Image, Soul V2·Cinema 무료 5,000/10,000회), 「7-Day Unlimited」(Nano Banana 2·Nano Banana Pro 1K/2K, 연간은 Kling 3.0 720p/5초 추가). 모두 「Buy until: Nov 14」, 「Available … on web」 | 같은 응답 |

### 3.2 확인하지 못함
- **사용자 계정에 실제로 붙은 무제한 목록과 기간**(14일·60일 중 며칠인지, 시작일). MCP에서는 웹 전용 혜택이 보이지 않는다. **웹 화면 Manage Account → Subscription**에서 확인해야 한다(공식 도움말이 안내하는 위치).
- 이번 세일 대상 모델의 **해상도 상한**(Seedance 2.5 무제한이 720p까지인지 1080p까지인지 등). 위젯에는 일부 7일 무제한 항목만 「1K/2K」, 「720p/5s」라고 적혀 있다.
- 웹 요금 페이지 원문: `higgsfield.ai/pricing`은 화면 렌더링이라 WebFetch로 내용이 읽히지 않았다. 웹 검색에서도 「11·11 세일」 기사는 찾지 못했다. 세일 근거는 MCP 요금 위젯 응답이 유일하다.

### 3.3 실무 결론
- 무제한을 쓰려면 **브라우저에서 higgsfield.ai에 들어가 직접(손으로) 만들어야** 한다. Claude가 MCP·CLI로 만들면 무제한 대상 모델이어도 크레딧이 빠진다.
- 무제한은 자동화·스크립트 사용이 금지다. 그러니 브라우저 자동화(ego lite 스크립트)로 웹 화면을 대신 눌러 무제한을 쓰는 것도 하지 말아야 한다.
- MCP 생성 도구에서 `use_unlim`을 빼면, 무제한 대상이 아닐 때 그대로 크레딧으로 제출된다. 앞으로 MCP로 생성할 때는 비용을 먼저 `get_cost: true`로 보고, 사용자 승인 뒤 제출하는 순서를 지킨다.

## 4. 우리 게임(「마왕성 키우기」, 귀여운 디스가이아풍 SD, 모바일 세로)에 쓸 곳
> (옛 기록 표시 11-15: 「모바일 세로」 전제는 11-13 사용자가 Steam 가로 먼저로 바꿨다(DECISIONS G-05). 필드 그림도 11-14 픽셀 포기 → 일러스트로 바뀌었다(A-05). 「픽셀 방향」 칸은 옛 기록이다)

| 용도 | 일러스트 방향 | 픽셀 방향 | 비용 감 |
|---|---|---|---|
| **목표 화면**(세로 9:16 한 장. 던전 단면 + UI + 마왕님 대화창) | `nano_banana_pro` 2k(2) 또는 `gpt_image_2_6` high 2k(2.75, 글자·UI 렌더링 강함). 시안은 `gpt_image_2_6` low 1k(0.25)로 많이 뽑고 고른 뒤 고품질로 | 같은 모델에 「pixel art」 스타일 문구로 **분위기 시안만**. 정확한 1배 픽셀 격자는 보장되지 않음 | 시안 40장 + 최종 10장 ≈ 10 + 27 = 약 40 |
| **캐릭터 시트**(마왕님·집사·용사·몬스터, 정면·측면·뒷면·표정) | `character-sheet` 워크플로 + `nano_banana_pro`(참고 이미지 최대 14장으로 일관성) 또는 `gpt_image_2_6`. 일관성은 **Elements** 등록(Soul ID는 실사 인물용이라 안 맞음) | 시트 컨셉은 Higgsfield, 실제 픽셀 캐릭터는 **pixellab `create_character`**(방향별, 생성 1회 단위) | 캐릭터 1명 시트 3~5장 ≈ 6~14 → 10명이면 약 100 |
| **스프라이트(동작)** | ① 번들 파이프라인: 키 포즈 → `seedance_2_5` 4초 720p 소리 없음(28) → 프레임 → 배경 제거. ② 짧은 동작은 `gpt_image_2_6` GIF(0.25부터). ③ AutoSprite는 CLI에만 있음(비용 미확인) | **pixellab `animate_character`** 권장. Higgsfield 영상 방식은 축소하면 픽셀이 떨림(번들 문서 스스로 인정) | 일러스트 동작 1개 약 30 이상 |
| **정지 스프라이트·UI 조각**(함정, 방 장식, 아이콘) | `gpt_image_2_6` `background: transparent`(2k high 2.75, 1k는 더 쌈) 또는 `seedream_5_5`(투명 PNG, 3.5) | pixellab `create_ui_asset`·`create_map_object` | 50개 ≈ 75~140 |
| **효과음** | `mirelo_text_to_audio` 1초 0.25, 3초 0.75. 이전 프로젝트 기록에 같은 모델로 만든 타격·착지음 10개가 있음 | 같음(그림 방식과 무관) | 40개 약 20 |
| **음악** | `elevenlabs_music_v2_5` 30초 연주곡 4.36(반복 재생) | 같음 | 3곡 약 13 |
| **음성**(마왕님·집사 짧은 대사, 선택) | `seed_audio` 1줄 0.4 | 같음 | 50줄 약 20 |
| **무제한으로 아낄 수 있는 것** | 웹 화면에서 손으로 Nano Banana Pro·GPT Image 2.5·Seedream 5.0 Pro(최대 60일), Seedance 2.5(최대 14일)를 쓰면 크레딧이 안 든다(실제 부여 기간은 웹에서 확인) | 동일 | 0 |

- **권장 순서(개인 판단, 결정은 사용자 몫):**
  1. 목표 화면은 웹 무제한(Nano Banana Pro)으로 사용자가 직접 몇 장 뽑아 방향을 정한다.
  2. Claude 쪽에서는 MCP `get_cost` 확인 → 승인 → 생성 순서로 캐릭터 시트를 만든다.
  3. 픽셀로 정해지면 스프라이트는 pixellab, 일러스트로 정해지면 Higgsfield 영상 방식이나 AutoSprite를 소수만 시험한다.

## 5. 확인하지 못한 것
- 사용자 계정에 실제로 부여된 무제한 모델·일수·시작일·해상도 상한(웹 Manage Account → Subscription에서만 보임).
- 웹 요금 페이지 원문(렌더링 문제), 11·11 세일 공식 공지 글.
- 업스케일·배경 제거·이미지 → 3D·AutoSprite의 실제 크레딧(입력 이미지나 업로드가 필요해서 확인하지 않음).
- Higgsfield 개발자 API(`console.higgsfield.ai`)의 키 발급 조건과 과금이 요금제 크레딧과 같은지.
- 프로필 2·3이 다른 claude.ai 계정인지(커넥터 추가가 계정마다 필요한지). 이 레인은 메인 세션의 이력 확인 결과만 받았다.
- `sonilo_music`·`mirelo_text_to_audio`를 게임 파이프라인 밖에서 써도 되는지. 도구 설명은 효과음에 Mirelo를 권하지만, 모델 설명은 「Game pipeline only」라고 적혀 있어 서로 어긋난다.
