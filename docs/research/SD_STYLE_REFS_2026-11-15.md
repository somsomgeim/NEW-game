> 원본 위치: `C:\ArcaneScratch\sd-style-refs-1114b\` (비교판 png·원본 이미지는 저장소 밖). 1차 조사(`sd-style-refs-1114`, 옛 게임 위주)는 사용자가 기각(11-15).

# SD 화풍 레퍼런스 2차 조사 (2026-11-15)

조사 레인 산출물이다. 분위기·스타일 참고용이고, 생성기 입력으로 쓰지 않는다. 남의 게임 그림은 이 폴더 안에서만 본다.

## 0. 판단 먼저 — 작은 던전 화면에는 무엇이 맞나

**질문:** 우리 화면(던전 전체, 캐릭터 1080p 기준 약 60~90px, 모바일은 더 작음)에는 HD-2D 도트와 HD SD 일러스트 중 무엇이 맞나? 각각 실제로 만들 방법은 무엇인가?

**권하는 답: HD SD 일러스트 캐릭터 + HD-2D식 조명 배경.** 캐릭터 결은 「소드 x 스태프」에 맞춘다. 고르는 건 사용자 몫이다. 근거는 다섯 가지다.

1. **HD-2D가 예뻐 보이는 이유는 대부분 배경과 조명이다.** 옥토패스 시리즈·트라이앵글 스트래티지 화면을 직접 보면 캐릭터 자체는 평범한 32칸 도트다. 분위기를 만드는 것은 조명, 심도 흐림, 빛 번짐, 따뜻한 점광원이다(`board_hd2d.png`). 이 효과는 캐릭터를 도트로 그리든 일러스트로 그리든 배경 쪽에 똑같이 넣을 수 있다.
2. **작은 크기에서 읽히는 건 도트가 낫다.** 옥토패스0 마을 꾸미기 화면은 위에서 내려다보는 경영 화면이라 우리 게임과 가장 비슷하다. 여기서 32칸 캐릭터가 1080p에서 약 **54px**로 나오는데도 얼굴·옷이 읽힌다(`board_all.png` A행). 일러스트를 60px로 줄이면 눈과 선이 뭉개진다. 소드 x 스태프는 약 115px라서 읽히는 것이다.
3. **그래도 도트는 11-14에 이미 실패한 길이다.** AI 이미지 생성은 진짜 픽셀을 찍지 못했다. 큰 그림을 줄이면 키 62px에서 얼굴이 크림색 덩어리가 됐고, PixelLab 회전·동작은 방향마다 무너졌다. 도트로 가려면 사람이나 도구가 칸 단위로 손봐야 하고, 캐릭터 수십 명이면 그 비용이 커진다.
4. **비율도 맞지 않는다.** 옥토패스·트라이앵글의 도트는 실측 **2.5~3등신**으로, 우리 규칙(2~2.5등신)보다 머리가 작다. 반면 소드 x 스태프 필드 캐릭터는 2~2.3등신이고, 작고 단순한 눈에 깨끗한 선이라 27차와 같은 계열이다.
5. **일러스트를 고르면 작게 그리는 규칙이 꼭 필요하다.** 60~90px에서 살아남으려면 다음을 지킨다.
   - 머리 폭이 키의 45% 이상
   - 최종 크기에서 외곽선 1.5~2px(진한 갈색)
   - 최종 크기에서 눈 하나가 2~3px 이상, 흰자·반짝임 없이 단순하게
   - 큰 머리카락 덩어리로 실루엣 구분, 옷 디테일 최소
   - PC 1080p 키 **약 80~90px**(마왕성 스토리 모바일 65px보다 조금 크게), 모바일은 화면 짧은변 기준 같은 비율

**각 길을 실제로 만드는 방법**

| 길 | 원화 | 방향 | 동작 | 화면 | 위험 |
|---|---|---|---|---|---|
| **HD SD 일러스트(권장)** | Codex 레인 원화(정본 1장, 키 400~512px로 크게) | 정본 1장 → 앞·옆·뒤 3방향(에테르 「3방향」 프롬프트 방식 또는 Codex 편집) | ① 코드 애니메이션(숨쉬기·기울기·스쿼시, 이미 정한 방향) ② 에테르 Sprite Zenith로 시작·끝 프레임 → 동작 시트(필요한 동작만) | 부드럽게 축소(80~90px), 배경은 HD-2D식 조명(빛·그림자·심도 흐림) | 축소하면 얼굴이 뭉개짐 → 위 「작게 그리는 규칙」으로 막고, 실제 크기·어두운 바닥에서 검수 |
| HD-2D 도트 | 28~32칸 도트 정본(사람 손질 필수). 에테르 32/48px 픽셀 전용 모델·PixelLab은 초안용 | 4방향은 칸 단위 손질 | 4~6프레임 손도트 또는 도구 초안 + 손질 | 정수 배율 2×(56~64px) 또는 3×(84~96px) + 3D 조명 배경 | 11-14 실패와 같은 문제(AI가 칸을 못 맞춤). 캐릭터 수가 늘면 손질 비용 폭증 |

**한 줄 요약:** 분위기는 HD-2D 배경 조명에서 가져오고, 캐릭터는 소드 x 스태프 결의 HD SD 일러스트(2~2.3등신)로 그려 80~90px에 맞추는 것이 「귀엽고 읽히고 만들 수 있는」 교집합이다. 사용자가 도트 자체를 원한다면 32칸에 정수 배율 2~3배가 기준이지만, 이미 한 번 실패한 길이라는 점을 감안해야 한다.

---

## 1. 묶음 표 (A·B·C 최우선)

등신은 내가 화면에서 머리 높이와 전체 키를 비교해 잰 값(어림)이다. 「27차와의 거리」는 얼굴 구성·비율·디테일 양 기준(가까움 → 멂).

| 묶음 | 대표 게임(연도) | 등신(실측) | 얼굴·형태 | 27차와 거리 | 60/90/120px에서 | AI로 수십 명 같은 화풍 |
|---|---|---|---|---|---|---|
| **A. HD-2D·도트** (최우선) | 옥토패스 트래블러 1(2018)·2(2023)·0(2025-12), 트라이앵글 스트래티지(2022), 택틱스 오우거 리본(2022) / 사용자 영상: 아케인 어비스, 바르디안, 핵앤슬래시 왕국 | 옥토패스 2.5~3, 택틱스 오우거 약 2.5, 핵앤슬래시 왕국 약 2, 아케인 어비스 약 2.5, 바르디안 약 3 | 원래 키 약 32칸. 눈은 1칸(또는 1×2칸) 점 두 개, 입은 대부분 생략. 얼굴은 약 6×5칸. 머리카락 덩어리가 큼. 테두리는 진한 색 1칸 | 중간. 「작고 단순한 눈, 따뜻한 색」은 같음. 머리는 27차보다 작음(옥토패스). **핵앤슬래시 왕국·카이로소프트 쪽 도트는 27차와 가장 가까움** | 60px 좋음, 90px 좋음, 120px 좋음. 작은 크기에 가장 강함 | 어려움. 진짜 칸 단위 도트는 AI가 못 맞춤(11-14 실험). 픽셀 전용 모델 + 손질 필요 |
| **B. 카오스 제로 나이트메어** (최우선) | 카오스 제로 나이트메어(스마일게이트, 2025) | **3~3.3**(어른 체형을 줄인 치비, 다리 김) | 2D 일러스트 SD. 가는 선, 무채색·흰 머리 위주, 애니풍 눈(중간 크기·반짝임 있음). 움직임은 부드러운 변형(뼈대·메쉬 계열 추정, 확인 못 함) | 멂. 등신이 규칙(2~2.5)을 넘고, 체형이 성인·노출형 | 60px: 뭉개짐(회색 덩어리). 90px: 실루엣만. 120px: 겨우 | 중간. 일러스트라 생성은 쉬우나, 이 결은 디테일이 많아 일관성 유지가 어려움 |
| **C. HD SD 일러스트(비도트)** (최우선) | **소드 x 스태프**(2025, 모바일 방치 RPG), **ForGarden**(EnterGames, 출시 예정), 트릭컬 리바이브(2023), 세븐나이츠 키우기(2023), 브라운더스트2 필드(2023) | 소드 x 스태프 **2~2.3**, ForGarden **약 2.2**, 트릭컬 **약 2**, 세븐나이츠 키우기 약 2.5, 브라운더스트2 약 2.5 | 소드 x 스태프: 깨끗한 가는 진한 선, 셀 채색 + 옅은 그러데이션, **작고 단순한 눈**, 큰 머리카락 덩어리. ForGarden: 붉은·검은 굵은 외곽(스티커처럼), 고딕풍 디테일 많음. 트릭컬: 둥근 큰 머리, 큰 눈·볼터치 | **소드 x 스태프 가까움**(27차와 같은 계열). ForGarden 중간. 트릭컬 중간(눈이 큼) | 소드 x 스태프: 60px 아슬, 90px 좋음, 120px 좋음. ForGarden: 60px 뭉개짐, 90px 중간. 트릭컬: 90px 좋음 | **쉬움~중간.** 정본 1장 + 편집으로 같은 화풍 유지 가능. 소드 x 스태프 결은 디테일이 적어 가장 쉬움 |
| D. 디스가이아 | 디스가이아5(PC 2018), 6(2022), 7(2023) | 5편 손그림 스프라이트 **약 3**, 6·7편 3D 치비 약 2.5 | 굵은 선 손그림 애니풍, 눈 큼·날카로움, 근육·장식 많음 | 멂. 디테일과 등신 모두 다름 | 60px 뭉개짐, 90px 중간, 120px 좋음 | 어려움(디테일 많음) |
| E. 카이로소프트 도트 경영 | 마왕성 스토리(2025 모바일, 2026-02 스팀), 던전 빌리지2(2023) | **2** | 도트, 눈 1칸, 단순한 얼굴, 굵은 검은 테두리 | 가까움(비율·단순함). 단, 도트이고 색이 원색 | 60px 좋음 | 도트라서 A와 같은 문제 |
| F. 카툰·한국 방치형 치비 | 럭키 디펜스(2024), 세븐나이츠 키우기, 쿠키런 킹덤, 블루 아카이브(3D 치비), 던전 타이쿤(2024, 복셀) | 럭키 디펜스 약 1.8, 블루 아카이브 3D 약 2.5 | 굵은 외곽선 카툰, 단순 형태 | 중간~멂 | 럭키 디펜스: 60px에서도 좋음(굵은 형태 덕분) | 쉬움(형태 단순) |

### A와 B는 어디가 같고 어디가 다른가

- **같은 점:**
  - 어두운 배경 위에 작은 캐릭터를 세운다.
  - 조명·빛 효과가 분위기를 만든다(점광원, 빛 번짐, 이펙트).
  - 채도를 낮춘 바탕 위에서 캐릭터 실루엣을 띄운다.
  - 「무대는 크고 캐릭터는 작게」라는 화면 문법이 같다. 사용자가 둘 다 좋다고 한 공통점은 아마 이 **조명과 분위기**다.
- **다른 점:**
  - A는 32칸 도트라 작아도 또렷하다. B는 일러스트라 작으면 회색 덩어리가 된다.
  - A는 2.5~3등신에 몸이 짧다. B는 3~3.3등신에 다리가 긴 어른 체형이다.
  - A는 따뜻한 색, B는 무채색·차가운 색이다.
- **우리에게 쓸 것:** 두 게임 모두 조명·배경의 깊이·이펙트 연출을 가져온다. B의 캐릭터 비율은 쓰지 않는다.

### 사용자 기준 영상 4개 정리 (`board_user_videos.png`)

- **아케인 어비스**(SSF Works, 스팀 2026-11-29 출시 예정): 도트 덱빌딩. 필드 캐릭터는 1080p 기준 약 140px, 약 2.5등신이다. 큰 일러스트 컷도 도트로 그렸다.
- **바르디안**(국산 세로 방치형): 도트 액션. 캐릭터는 폭 1080 기준 약 115px, 약 3등신이다. 대화는 큰 일러스트로 나온다.
- **핵앤슬래시 왕국**: 세로 화면의 2등신 도트다. 폭 1080 기준 약 80px이고 한 화면에 수십 명이 나온다. **크기·비율이 우리와 가장 비슷하다.**
- **HD-2D 추천 TOP7**: 옥토패스 0·1·2, 트라이앵글 스트래티지, 라이브 어 라이브, 드래곤 퀘스트 3·1&2 리메이크를 다룬다. 공식 스크린샷은 A 묶음에 넣었다.

---

## 2. HD-2D 도트 실측 (A 묶음)

원래 칸 수는 두 가지로 잰 뒤 서로 맞춰 봤다.
- 최근접 확대로 칸을 직접 셈.
- 색 경계 간격 분포로 블록 크기를 계산함(`tools/runs.py`, `period.py`).

연출로 흐린 장면이 있어 ±2칸 오차가 있다.

| 게임 | 장면 | 1080p 키 | 블록(화면 px/칸) | 원래 키(칸) | 등신 | 얼굴 |
|---|---|---|---|---|---|---|
| 옥토패스 트래블러 1 | 전투(근접 카메라) | 약 142px | 약 4.4 | **약 32칸** | 약 2.9 | 눈 1×1~1×2칸 점 두 개, 입 없음, 얼굴 약 6×5칸 |
| 옥토패스 트래블러 1 | 마을 | 약 94px | 약 2.9 | **약 32칸** | 약 2.6 | 위와 같음 |
| 옥토패스 트래블러 0 | 연출(근접) | 약 142px | 약 4.5 | 약 32칸 | 약 2.7 | 눈 1칸 + 하이라이트 1칸, 입 1칸(빨강) |
| **옥토패스 트래블러 0** | **마을 꾸미기(위에서 본 경영 화면)** | **약 54px** | 약 1.7 | 약 32칸 | 약 2.7 | 눈 1칸 |
| 택틱스 오우거 리본 | 전장 | 약 83px | 약 2.6(추정) | 약 30~32칸(추정) | 약 2.5 | 눈 1칸, 굵은 검은 테두리 |
| 트라이앵글 스트래티지 | 회의·전장 | 약 75~90px(추정, 심도 흐림이 심함) | 확인 못 함 | 약 32칸 내외(추정) | 약 2.8 | 흐려서 셀 수 없음 |
| 아케인 어비스(사용자 영상) | 필드 | 약 140px(720p×1.5) | 약 4(추정) | 약 32~36칸(추정) | 약 2.5 | 큰 눈 2칸, 애니풍 |
| 핵앤슬래시 왕국(사용자 영상) | 전투 | 폭 1080 기준 약 80px | 확인 못 함(저화질) | 약 24~28칸(추정) | 약 2 | 눈 1칸 |

**우리 게임에 도트를 쓸 때 적당한 원래 키:** **28~32칸**에 **정수 배율 2×**(1080p 56~64px)나 **3×**(84~96px)을 쓴다.
- 32칸이면 옥토패스와 같은 얼굴 해상도(눈 1칸)를 쓸 수 있다.
- 2등신을 지키려면 머리를 약 15~16칸으로 잡는다. 옥토패스보다 머리를 키운 셈이다.
- 24칸 이하로 내려가면 카이로소프트·핵앤슬래시 왕국처럼 더 단순해진다.

**27차·STYLE_TARGET과 같은 계열인가:** 반만 같다.
- 같은 점: 작고 단순한 눈, 얼굴이 머리 아래쪽, 따뜻한 색, 큰 머리카락 덩어리.
- 다른 점: 옥토패스는 머리가 작아(2.5~3등신) 27차의 「큰 머리 2등신」보다 어른스럽다.
- STYLE_TARGET(20칸 격자 도트 2등신)은 옥토패스보다 핵앤슬래시 왕국·카이로소프트 쪽에 더 가깝다.

---

## 3. 크기 실측 표 (`board_size.png`, `work/meas*.png`)

원본 화면의 짧은 변을 1080으로 환산했다. 가로 화면은 높이 1080, 세로 화면은 폭 1080 기준이다. 키는 발끝부터 머리끝(머리카락 포함)까지 재고, 무기는 뺐다.

| 게임 | 원본 | 화면 짧은변 대비 | 1080p 환산 키 | 비고 |
|---|---|---|---|---|
| **마왕성 스토리** PC(스팀 스크린샷) | 1920×1080 | 약 10~13% | **약 110~140px** | 확대 상태의 스크린샷. 갑옷 몬스터 약 140, 사람형 약 110~130. 게임 안에서 확대·축소가 되므로 화면마다 다름 |
| **마왕성 스토리** 모바일(구글 플레이) | 664×1440(세로) | 약 6% | **폭 1080 기준 약 65px** | 기본 배율로 보이는 화면 |
| 던전 빌리지2 | 1280×720 | 약 6% | 약 65px | 같은 회사 도트 |
| 디스가이아5 | 1920×1080 | 약 13~14% | 약 140~150px | 전투 카메라. 3등신 |
| 디스가이아6 | 1920×1080 | 거점 연출 | 약 250px 이상 | 3D 치비 근접. 필드 맵 기본 크기는 확인 못 함 |
| 옥토패스 트래블러0 마을 꾸미기 | 1920×1080 | 약 5% | **약 54px** | 우리 화면과 가장 비슷한 시점 |
| 옥토패스 트래블러1 마을 | 1920×1080 | 약 9% | 약 94px | |
| 택틱스 오우거 리본 | 1920×1080 | 약 8% | 약 83px | |
| 카오스 제로 나이트메어 전투 | 1280×720 | 약 19~21% | 약 200~230px | |
| 소드 x 스태프 필드 | 방송 화면 속 게임 창(짧은변 약 540) | 약 11% | 약 115px | 방송 화면 안 창이라 ±10% |
| ForGarden 전투 | 360×640 세로 | 약 14% | 폭 1080 기준 약 150px | 1대1·레이드는 더 큼 |
| 세븐나이츠 키우기 | 810×1440 | 약 10% | 폭 1080 기준 약 105px | |
| 럭키 디펜스 | 810×1440 | 약 6.5% | 폭 1080 기준 약 70px | |
| 바르디안 | 720×1280 | 약 11% | 폭 1080 기준 약 115px | |
| 핵앤슬래시 왕국 | 590×1280 | 약 7.5% | 폭 1080 기준 약 80px | |
| 아케인 어비스 필드 | 1280×720 | 약 13% | 약 140px | |

**정리:** 「마왕성 스토리보다 조금 크게」를 모바일 기본 배율(65px) 기준으로 잡으면 **1080p에서 약 75~90px**이다. 이 크기에서 실제로 잘 읽히는 예는 다음과 같다.
- 도트: 옥토패스(54~94px), 택틱스 오우거 리본(83px), 핵앤슬래시 왕국(80px)
- 일러스트: 럭키 디펜스(70px, 굵은 형태 덕분), 세븐나이츠 키우기(105px)
- 소드 x 스태프(115px)는 우리 목표보다 조금 크다. 같은 결로 80~90px에 맞추려면 0장의 「작게 그리는 규칙」이 필요하다.

---

## 4. HD SD 일러스트(C 묶음) 게임별 정리

애니메이션 방식은 영상 프레임만 보고 추정했다. 개발사 확인은 없다.

| 게임 | 등신 | 필드 키(1080p) | 선·채색 | 얼굴 | 애니메이션(추정) |
|---|---|---|---|---|---|
| **소드 x 스태프** | 2~2.3 | 약 115px | 가는 진한 선, 셀 채색 + 옅은 그러데이션, 밝은 파스텔 | 작고 단순한 눈(점 + 작은 하이라이트), 작은 입, 얼굴이 머리 아래쪽 | 뼈대·메쉬 변형(부드러운 흔들림) 계열로 보임 |
| **ForGarden**(EnterGames, iOS/Android 출시 예정) | 약 2.2 | 폭 1080 기준 약 150px | 굵은 외곽(붉은 테두리 강조), 고딕·어두운 색, 디테일 많음 | 중간 눈, 표정 큼 | 뼈대 변형 계열 + 이펙트 |
| 트릭컬 리바이브 | 약 2 | 약 150~200px(전투 근접) | 둥근 선, 밝은 색, 볼터치 | 큰 눈 | 뼈대 변형 계열 |
| 세븐나이츠 키우기 | 약 2.5 | 폭 1080 기준 약 105px | 진한 외곽, 갑옷 디테일 많음 | 중간 눈 | 뼈대 변형 계열 |
| 브라운더스트2 필드 | 약 2.5 | 약 150px | 가는 선, 부드러운 채색 | 중간 눈 | 뼈대 변형 계열 |

**같은 결 최신 게임(찾은 것):** 트릭컬 리바이브, 세븐나이츠 키우기, 브라운더스트2를 스토어 스크린샷으로 확인했다. 그 밖에 「우리 단장 뭐함?!」(2025, SD 방치형)은 검색에서만 확인했고 이미지는 받지 않았다.

---

## 5. 에테르 AI(aetherforgeai.com) 요약

**영상 속 방식** (`user_vids/sub.ko.vtt` 기준, 2025-09 무렵 영상)
1. 이미지 생성 스튜디오에 캐릭터 이미지 1장을 올리고, 「앞·옆·뒤 3방향을 만들어 달라」는 프롬프트를 쓴다. 프롬프트는 GPT로 다듬은 것을 추천한다.
2. 결과가 3개 나오면 옆모습 변형이 적은 것을 고른다.
3. 「스프라이트 시트 편집 툴」에서 흰색 여백(패딩) 200을 넣는 전처리를 한다.
4. **Sprite V3**(현재 이름 Zenith)에 **시작 프레임과 끝 프레임**을 넣는다.
   - 같은 그림을 두 번 넣으면 반복 동작(루프)이 된다.
   - 다른 그림을 넣으면 그 끝 자세를 향해 가는 시트가 된다.
   - 동작은 프롬프트로 지정하고, 「AI 모드」를 켜면 프롬프트를 보충해 준다.
5. 편집에서 「오토핏」을 누르면 행·열이 자동으로 맞춰진다. 원하는 프레임만 골라 6프레임 시트로 줄일 수 있고, 미리보기 속도도 조절된다. 결과는 Unity·Godot에 바로 넣을 수 있다고 한다.
6. 「정밀 배경 제거」는 큰 시트에서 번거롭다. 영상 속 사람도 「포토샵이 제일 깨끗하다」고 말했다. 흰 잔상은 피그마에서 흰 외곽 효과로 가렸다.

**공식 페이지 확인(2026-11-15, 로그인·결제 안 함)**
- **기능:** 이미지 생성, 32·48px 픽셀 무제한 생성(자체 모델), 이미지 기반 스프라이트 애니메이션, 동작 리스킨(기존 동작을 새 캐릭터로), 무료 에셋, 전용 IP 모델 학습. 스프라이트 모델은 **Pulsar**(저해상도 미리보기, 싼 토큰)와 **Zenith**(고해상도, Sprite-to-Sprite 다듬기)로 나뉜다.
- **요금:**
  - 첫 구매 70토큰 **$3.99**(신규 한정).
  - 학생·기관 1,000토큰 **₩68,900**(회원 기관은 ₩64,900).
  - 일반 토큰 묶음과 월 구독 가격은 페이지가 로그인 뒤 화면에서 불러와서 **확인 못 했다.**
  - 영상 시점 기준 Sprite 25프레임은 5토큰, 36프레임은 7토큰(변경 예고). 현재 Zenith 단가는 확인 못 했다.
- **상업 이용**(이용약관 「생성 결과물의 이용 범위」, https://aetherforgeai.com/ko/policy/service):
  - 회사는 결과물의 소유권을 주장하지 않는다.
  - 유료·무료 게임에서 상업적으로 자유롭게 쓸 수 있다.
  - 「에테르AI」 표기 의무가 없다.
  - 탈퇴 뒤에도 내려받은 결과물은 계속 쓸 수 있다.
  - 단, 제3자 권리 침해 여부는 사용자 책임이다.
  - 무료 에셋은 「2차 편집 허용, 재배포 금지」다.
- **출력 해상도:** 공개된 수치가 없다. Pulsar는 저해상도, Zenith는 고해상도라는 설명만 있다. 픽셀 모델은 32·48px라고 홈페이지에 적혀 있다(영상에서는 32·40px라고 말함). **정확한 px는 확인 못 했다.**
- **우리에게 맞는 쓰임:** HD SD 일러스트 정본 1장 → 3방향 → 필요한 동작만 시작·끝 프레임으로 시트를 만든다. 결과를 우리 크기(80~90px)로 줄였을 때 프레임마다 얼굴이 흔들리는지는 실제로 돌려 봐야 안다(유료라 시험하지 않았다).

---

## 6. 추천 1~3위

기준: 작게 줄였을 때 귀엽게 읽히는가, 27차를 좋아한 사용자에게 맞는가, 최신 트렌드인가, 만들 수 있는가.

1. **C. HD SD 일러스트 — 소드 x 스태프 결 + HD-2D식 조명 배경.**
   - 27차와 같은 결(작고 단순한 눈, 2~2.3등신, 깨끗한 선)이다.
   - 2025년 모바일 최신작이고, 11-14 결정(일러스트로 간다)과 도구(Codex 원화, 에테르 동작 시트, 코드 애니메이션)에 그대로 맞는다.
   - 약점은 80~90px에서 얼굴이 뭉개질 위험이다. 0장의 「작게 그리는 규칙」으로 막는다.
2. **A. HD-2D 도트 32칸(옥토패스0 마을 꾸미기 방식).**
   - 54~94px에서 가장 또렷하고, 사용자가 좋다고 한 화풍 그 자체다.
   - 다만 2.5~3등신이라 머리를 키워야 하고, AI로 칸을 맞추는 문제(11-14 실패)가 그대로 남는다. 캐릭터 수가 적을 때만 현실적이다.
3. **2등신 귀여운 도트(핵앤슬래시 왕국·마왕성 스토리 결).**
   - 비율과 크기는 우리와 가장 비슷하고 STYLE_TARGET과 같은 계열이다.
   - 대신 HD-2D만큼 고급스럽지 않고, 만드는 방법은 A와 같은 문제를 안는다.

**쓰지 않을 것:**
- B(카오스 제로 나이트메어)의 캐릭터 비율(3등신 이상, 어른 체형)은 쓰지 않는다. 분위기와 조명만 참고한다.
- D(디스가이아)는 3등신에 디테일이 많아 작은 화면에 맞지 않는다.

---

## 7. 못 한 것 · 확인 안 한 것

- 소드 x 스태프·ForGarden 원본 화질 영상은 받지 않았다. 사용자가 뽑아 준 프레임(960×540, 360×640)으로만 쟀다. 방송 화면 속 창이라 크기에 ±10% 오차가 있다.
- 트라이앵글 스트래티지는 심도 흐림이 심해 칸 수를 직접 세지 못했다(추정치).
- 디스가이아 6·7의 기본 필드 줌 크기는 확인 못 했다(스팀 스크린샷이 연출 근접 위주).
- 애니메이션 방식(뼈대인지 프레임인지)은 모두 영상 관찰로 추정한 것이다. 개발사 자료로 확인하지 않았다.
- 에테르 AI의 일반 요금표·월 구독 가격·출력 px는 로그인 뒤에만 보여서 확인 못 했다. 실제 생성 시험도 하지 않았다(결제 금지).
- 1차에서 받은 일부 게임은 판에 넣지 않았다. 명일방주·화이트아웃 서바이벌·가디언 테일즈·뉴럴 클라우드·던전 메이커 등으로, 결이 안 맞거나 SD가 아니었다. 소드마스터 스토리·Defense&Making·Reborn Demon King·Dungeon Maker(스팀)·Demon Lord Reincarnation은 SD가 아니거나 결이 멀어 지웠다.
- 영상 파일은 프레임만 뽑은 뒤 지웠다(`vid/` 비어 있음).

---

## 8. 파일

- 판:
  - 최우선: `board_hd2d.png`, `board_czn.png`, `board_hd_sd.png`, `board_user_videos.png`
  - 나머지: `board_disgaea.png`, `board_kairosoft.png`, `board_cartoon3d.png`, `board_all.png`, `board_size.png`
- 측정 작업판: `work/meas1~6.png`(1080p 눈금자), `work/coord1.png`, `work/m_*.png`(도트 최근접 확대)
- 원본: `raw/<게임>/`(스토어 스크린샷 + `meta.json`), `raw/yt_*.png`(영상 프레임)
- 사용자 제공: `user_sxs/`, `user_vids/`
- 에테르 페이지 사본: `web/aether_*.html`, 자막 정리: `work/aether_sub.txt`
- 도구: `tools/*.py`(판 생성 명세는 `specs/*.json`)

---

## 9. 이미지별 출처

사용자가 준 프레임:
- `user_sxs/f_*.png`: 소드 x 스태프 방송 영상 https://youtu.be/oLzNZYHghyY
- `user_vids/fg_*.png`: ForGarden 쇼츠 https://youtube.com/shorts/ZfUf_3zjObA
- `user_vids/sub.ko.vtt`: 에테르 AI 영상 https://youtu.be/EH6JQLCBedE

스토어 페이지:
- 소드 x 스태프: https://play.google.com/store/apps/details?id=com.zjcs.android.us
- 에테르 이용약관: https://aetherforgeai.com/ko/policy/service
- 에테르 토큰 구매: https://aetherforgeai.com/en/pricing

| 파일 | 게임 | 스토어·영상 | 이미지 URL |
|---|---|---|---|
| `raw/7k_idle/gp00.jpg` | Seven Knights Idle Adventure - Apps on Google Play | https://play.google.com/store/apps/details?id=com.netmarble.skiagb&hl=en&gl=US | https://play-lh.googleusercontent.com/2jd6vFt6-oRbCIbLFer5gdzhKlkiY3Nf16Iy-rr25kDLEz36QBt4jCJIa3yI_Gkd5mmGHbgO2spX3to75weJGA=w2560-h1440 |
| `raw/7k_idle/gp01.jpg` | Seven Knights Idle Adventure - Apps on Google Play | https://play.google.com/store/apps/details?id=com.netmarble.skiagb&hl=en&gl=US | https://play-lh.googleusercontent.com/0vgG9wCJQjhRXRQ-XVfDfaI78ji5YDUZBryF0cJCosiCi9MKCMRPoS_SpQRmZnq8jwkLC0vu1kyWNr2T5Sbl=w2560-h1440 |
| `raw/7k_idle/gp02.jpg` | Seven Knights Idle Adventure - Apps on Google Play | https://play.google.com/store/apps/details?id=com.netmarble.skiagb&hl=en&gl=US | https://play-lh.googleusercontent.com/R8r_l5-7D5-QfueI0rD8cnJ8e6bTZa8nfNHHRDhE9EF7dDcCXc-THXSB_oufsLe8Rnect56pubOrt_oITfphqn4=w2560-h1440 |
| `raw/7k_idle/gp03.jpg` | Seven Knights Idle Adventure - Apps on Google Play | https://play.google.com/store/apps/details?id=com.netmarble.skiagb&hl=en&gl=US | https://play-lh.googleusercontent.com/XHFUyPy-sES3DPvfnzfROvU57H6l4j4uVIr57vW8AIQFlDBaNNCQMLvt_PK_FDXkus9Bx8jKTioKQKunSzC1=w2560-h1440 |
| `raw/7k_idle/gp04.jpg` | Seven Knights Idle Adventure - Apps on Google Play | https://play.google.com/store/apps/details?id=com.netmarble.skiagb&hl=en&gl=US | https://play-lh.googleusercontent.com/f65bBILyDebWoYsRb_iFKOrLHkEXOPXDoJVoCLsURYuv83wgPHKHWDEQkhilLb7ZhjXYm0Zvy34L2Vocx4SZKw=w2560-h1440 |
| `raw/7k_idle/gp05.jpg` | Seven Knights Idle Adventure - Apps on Google Play | https://play.google.com/store/apps/details?id=com.netmarble.skiagb&hl=en&gl=US | https://play-lh.googleusercontent.com/HL8vAyFIbof5n5bGqdRi7GzFuWjsJ06yRhDUgIbwK8dry2QsnpjDarE0bkbdL98uPWugqcrrHevrbr3Ahhap-Q=w2560-h1440 |
| `raw/arcane_abyss/ss00.jpg` | Arcane Abyss | https://store.steampowered.com/app/4966990/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/4966990/89201d5dd1c171e3e4372ab5c957b2c463d7b441/ss_89201d5dd1c171e3e4372ab5c957b2c463d7b441.1920x1080.jpg |
| `raw/arcane_abyss/ss01.jpg` | Arcane Abyss | https://store.steampowered.com/app/4966990/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/4966990/85459ad22d5e03df5c7c5f1db12737249a29632c/ss_85459ad22d5e03df5c7c5f1db12737249a29632c.1920x1080.jpg |
| `raw/arcane_abyss/ss02.jpg` | Arcane Abyss | https://store.steampowered.com/app/4966990/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/4966990/de880982a1ecd9f47f379efd43b3e785c0243e49/ss_de880982a1ecd9f47f379efd43b3e785c0243e49.1920x1080.jpg |
| `raw/arcane_abyss/ss03.jpg` | Arcane Abyss | https://store.steampowered.com/app/4966990/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/4966990/0a784ff8097183974d12e45a6b30a5dcc1f507ac/ss_0a784ff8097183974d12e45a6b30a5dcc1f507ac.1920x1080.jpg |
| `raw/arcane_abyss/ss04.jpg` | Arcane Abyss | https://store.steampowered.com/app/4966990/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/4966990/db8dbebb10a0d8cb53e10a730a449676d0de754f/ss_db8dbebb10a0d8cb53e10a730a449676d0de754f.1920x1080.jpg |
| `raw/arcane_abyss/ss05.jpg` | Arcane Abyss | https://store.steampowered.com/app/4966990/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/4966990/b9fd1f89b90c4a71f93c7435a0edd02a0bf4cb66/ss_b9fd1f89b90c4a71f93c7435a0edd02a0bf4cb66.1920x1080.jpg |
| `raw/arknights/gp00.jpg` | Arknights - Apps on Google Play | https://play.google.com/store/apps/details?id=com.YoStarEN.Arknights&hl=en&gl=US | https://play-lh.googleusercontent.com/M7a4R60i1TrMxgqY3FvU-eZifRrSPFeQFC_pbEnjktbzwKUz_G72uxBHBqnAtbP6tycxhrLBs_Ht2UIlWKX-=w2560-h1440 |
| `raw/arknights/gp01.jpg` | Arknights - Apps on Google Play | https://play.google.com/store/apps/details?id=com.YoStarEN.Arknights&hl=en&gl=US | https://play-lh.googleusercontent.com/bHetRleHRqV8hcw3jiVFrGJRwG7H0EJzMk1KC0dX3hH1M4ytIYXJB3OXWPcmPUehBgluEYqumM3ulIoFby_1u2Y=w2560-h1440 |
| `raw/arknights/gp02.jpg` | Arknights - Apps on Google Play | https://play.google.com/store/apps/details?id=com.YoStarEN.Arknights&hl=en&gl=US | https://play-lh.googleusercontent.com/dIRo98UsCs97OACxqBZTC1a3BlyY_aut0d023r1ciWxt4QqiUG94zjxR5WBLTqO6rk21osLGmvCeq1QrqHKOWg=w2560-h1440 |
| `raw/arknights/gp03.jpg` | Arknights - Apps on Google Play | https://play.google.com/store/apps/details?id=com.YoStarEN.Arknights&hl=en&gl=US | https://play-lh.googleusercontent.com/aMDRHi7H8LiwNgVy7Se6IMqasSX2sd8oP_h-S0Ms1keNQSk8jn-syA8vuLIbif3sJMxgItoW8XItbeiOWsOHpQ=w2560-h1440 |
| `raw/arknights/gp04.jpg` | Arknights - Apps on Google Play | https://play.google.com/store/apps/details?id=com.YoStarEN.Arknights&hl=en&gl=US | https://play-lh.googleusercontent.com/HChTTXNO6GlyH7URY06fYDsT0KYTI7O0aRHrUcTtxBfoNT0xK4LprPUWRMfNn0jG3OQVwhFeNVSwYujnh5Gk4w=w2560-h1440 |
| `raw/arknights/gp05.jpg` | Arknights - Apps on Google Play | https://play.google.com/store/apps/details?id=com.YoStarEN.Arknights&hl=en&gl=US | https://play-lh.googleusercontent.com/gnnRh8CjOUU3fgsAfwkj1Oy4UJptRgDo2dMajDAfPKyVV1s8mYQbc0h-zNH4JgVJzoSyZWQmtHoQRYrvR07ldw=w2560-h1440 |
| `raw/blue_archive/ss00.jpg` | Blue Archive | https://store.steampowered.com/app/3557620/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3557620/fcaf995db5e61d73ce969a2357982c8b479158af/ss_fcaf995db5e61d73ce969a2357982c8b479158af.1920x1080.jpg |
| `raw/blue_archive/ss01.jpg` | Blue Archive | https://store.steampowered.com/app/3557620/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3557620/e9923eb34a6fe946dc37a4bb26076efced1e64e7/ss_e9923eb34a6fe946dc37a4bb26076efced1e64e7.1920x1080.jpg |
| `raw/blue_archive/ss02.jpg` | Blue Archive | https://store.steampowered.com/app/3557620/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3557620/e2025b16711c6d7189015544e02ed7f949beea55/ss_e2025b16711c6d7189015544e02ed7f949beea55.1920x1080.jpg |
| `raw/blue_archive/ss03.jpg` | Blue Archive | https://store.steampowered.com/app/3557620/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3557620/630807f283a58794a7fa8ee75a957def5737d83d/ss_630807f283a58794a7fa8ee75a957def5737d83d.1920x1080.jpg |
| `raw/blue_archive/ss04.jpg` | Blue Archive | https://store.steampowered.com/app/3557620/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3557620/7a1a91dc765403e7746be75a7500e2f916f9118e/ss_7a1a91dc765403e7746be75a7500e2f916f9118e.1920x1080.jpg |
| `raw/blue_archive/ss05.jpg` | Blue Archive | https://store.steampowered.com/app/3557620/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3557620/09261f613a0d17925c7b7bbc82260c31d424ce7b/ss_09261f613a0d17925c7b7bbc82260c31d424ce7b.1920x1080.jpg |
| `raw/browndust2/gp00.jpg` | BrownDust2 - Full Burst RPG - Apps on Google Play | https://play.google.com/store/apps/details?id=com.neowizgames.game.browndust2&hl=en&gl=US | https://play-lh.googleusercontent.com/7lCh_1239q1DCsPUA0YKqusSvL325zcszv-J39phkExq7oJCYTGSXQyk5H3XEfCJbjyetBXzfhS_bxgQHEAkFw=w2560-h1440 |
| `raw/browndust2/gp01.jpg` | BrownDust2 - Full Burst RPG - Apps on Google Play | https://play.google.com/store/apps/details?id=com.neowizgames.game.browndust2&hl=en&gl=US | https://play-lh.googleusercontent.com/icPQtq_YU75-LXWyLzrag3FEkU_cfUf5tDW0cTVaXrGp1ZP89GV3iFGiDCFkQHCkstOZrfwonZLy3Pa23YVLj44=w2560-h1440 |
| `raw/browndust2/gp02.jpg` | BrownDust2 - Full Burst RPG - Apps on Google Play | https://play.google.com/store/apps/details?id=com.neowizgames.game.browndust2&hl=en&gl=US | https://play-lh.googleusercontent.com/KXEQHmssVkYEUaDDIm3JJ5JgXvZceMsNTtjEymtaEQYisJ5wydgwSr8UiJntokgPh-aMghOPxVdFZapWKuLRRg=w2560-h1440 |
| `raw/browndust2/gp03.png` | BrownDust2 - Full Burst RPG - Apps on Google Play | https://play.google.com/store/apps/details?id=com.neowizgames.game.browndust2&hl=en&gl=US | https://play-lh.googleusercontent.com/60bxXyxq3JFvLfq4_UsQwbbi6M-6MZqQ2ahBuwzmYJz4VG8BEbs53MVk7r1dqCAJ0A-5wfCtUBtLkW6rhMiC8A=w2560-h1440 |
| `raw/browndust2/gp04.png` | BrownDust2 - Full Burst RPG - Apps on Google Play | https://play.google.com/store/apps/details?id=com.neowizgames.game.browndust2&hl=en&gl=US | https://play-lh.googleusercontent.com/rV20oa51fsgt1D7iLqI0nByWq2eJbkKSkeoDLG4bKF38WW4xrP22x27Lbbu5Wp2o3lkseMjqcaHjMXQB5fin7w=w2560-h1440 |
| `raw/cookierun_kingdom/gp00.png` | CookieRun: Kingdom - Apps on Google Play | https://play.google.com/store/apps/details?id=com.devsisters.ck&hl=en&gl=US | https://play-lh.googleusercontent.com/LSGAB-LN-nXzuz0db-Kzh6dxm9K8k70g60iYpFltxzr0bzq1i7-QzgneUbFa9U5t6JsMduOsDH-eCSqqyDENL1U=w2560-h1440 |
| `raw/cookierun_kingdom/gp01.png` | CookieRun: Kingdom - Apps on Google Play | https://play.google.com/store/apps/details?id=com.devsisters.ck&hl=en&gl=US | https://play-lh.googleusercontent.com/FeDJ5h0qXSTUAbNgYX-DD7pzwKksL-uZxvT4CliRG7hnog_IGqd93At8-EEL8qQJ0MlSAx7dXT2HXxZfZYhShw=w2560-h1440 |
| `raw/cookierun_kingdom/gp02.png` | CookieRun: Kingdom - Apps on Google Play | https://play.google.com/store/apps/details?id=com.devsisters.ck&hl=en&gl=US | https://play-lh.googleusercontent.com/pEuOsgCyjN-MWdrY-gDCmddavE96w-itPRnjr-sjgGJpnGdH2JofpkvRe-YX_Zyeg0CFRu950_nyMyJmWZqTR74=w2560-h1440 |
| `raw/cookierun_kingdom/gp03.png` | CookieRun: Kingdom - Apps on Google Play | https://play.google.com/store/apps/details?id=com.devsisters.ck&hl=en&gl=US | https://play-lh.googleusercontent.com/rc7g8PfBqI0bZrNNJJr3fOGtKiZm4r-qQDdlbHOO-m6Y3RLWNix6NuxT-pqKJoDVhnHyBMADJsEBeUx3hG_hp7E=w2560-h1440 |
| `raw/cookierun_kingdom/gp04.png` | CookieRun: Kingdom - Apps on Google Play | https://play.google.com/store/apps/details?id=com.devsisters.ck&hl=en&gl=US | https://play-lh.googleusercontent.com/0GMWo22SaR5gY9eX9uqZ00RyJ-6jNTIyd1GnqC_IHOUJh2MfflFpksgDUm1oYC2FhmMuE86j8meZdV4_BHKx=w2560-h1440 |
| `raw/cookierun_kingdom/gp05.png` | CookieRun: Kingdom - Apps on Google Play | https://play.google.com/store/apps/details?id=com.devsisters.ck&hl=en&gl=US | https://play-lh.googleusercontent.com/Jc0zddyI7x3iZ_4UqiduFlKQWJZAyvy9VuSEtL-ocpGWF9Qnyh5YW-X0JCydGwBx_P9gGAiXPDm-p_N6HlEfz10=w2560-h1440 |
| `raw/czn_gp/gp00.jpg` | Chaos Zero Nightmare - Apps on Google Play | https://play.google.com/store/apps/details?id=com.smilegate.chaoszero.stove.google&hl=en&gl=US | https://play-lh.googleusercontent.com/Gb5NpQIxKz1R9FPliSZlpA-f635RPFZCyy0GCFiMDB4ZqBYs44L-R1-upzcPtVmWx5lCsQ7Ckdk8udXaCdp6wxY=w2560-h1440 |
| `raw/czn_gp/gp01.jpg` | Chaos Zero Nightmare - Apps on Google Play | https://play.google.com/store/apps/details?id=com.smilegate.chaoszero.stove.google&hl=en&gl=US | https://play-lh.googleusercontent.com/Dahufz0LS9cWNn5nYKHtT-Iujdh4zq7WX22Ek7nuxwRvdlmdW9YDVeIy7GqMtJq6hZnIBNgbw1LZ5-_73Qf8Lg=w2560-h1440 |
| `raw/czn_gp/gp02.jpg` | Chaos Zero Nightmare - Apps on Google Play | https://play.google.com/store/apps/details?id=com.smilegate.chaoszero.stove.google&hl=en&gl=US | https://play-lh.googleusercontent.com/LujzEpVpkvJFlKpRlE16wkaL9gpm6d1US_IgaNLk7ne-6zlYwhW-LExa1VFDgRuWz9TGcW2AJQBs4b5ixqjQ=w2560-h1440 |
| `raw/czn_gp/gp03.jpg` | Chaos Zero Nightmare - Apps on Google Play | https://play.google.com/store/apps/details?id=com.smilegate.chaoszero.stove.google&hl=en&gl=US | https://play-lh.googleusercontent.com/2VfV2U_RaQSSu78qjK0NUQyYmX9LoXB7yIj0uKKG7I2Rqq9bMuPBxfKs9YIbKmkZU3lhbXNOckP3M7q8h8uauw=w2560-h1440 |
| `raw/czn_gp/gp04.jpg` | Chaos Zero Nightmare - Apps on Google Play | https://play.google.com/store/apps/details?id=com.smilegate.chaoszero.stove.google&hl=en&gl=US | https://play-lh.googleusercontent.com/rRi1D7AWyut1513pRs10VIc4vj48SvFJ42XeWUsQ8hHa9zRbslQ2Jymv79VC-JSJh2pCYGAR2lZIOul6uLFOeA=w2560-h1440 |
| `raw/czn_gp/gp05.jpg` | Chaos Zero Nightmare - Apps on Google Play | https://play.google.com/store/apps/details?id=com.smilegate.chaoszero.stove.google&hl=en&gl=US | https://play-lh.googleusercontent.com/2DrYhSf4dgqtIIWu3jxJAhgR7HzvCPEMqpJ8dJbA1njYMxIAGOnpRY4eyDwbUXsfMzNwCNnHLvT6XDGnowvMAPo=w2560-h1440 |
| `raw/czn_gp/gp06.jpg` | Chaos Zero Nightmare - Apps on Google Play | https://play.google.com/store/apps/details?id=com.smilegate.chaoszero.stove.google&hl=en&gl=US | https://play-lh.googleusercontent.com/p9dYB2V33dtXzDsq7airc-XbVaKZC6pzNVKACXXuURwyj5D0DVYu4IPDh4Utw_fg1oTWwCXr2VN7DtVm2nK8FQ=w2560-h1440 |
| `raw/czn_gp/gp07.jpg` | Chaos Zero Nightmare - Apps on Google Play | https://play.google.com/store/apps/details?id=com.smilegate.chaoszero.stove.google&hl=en&gl=US | https://play-lh.googleusercontent.com/vsK0ZhZt5NVuuqggZN3yA9muuywLDKze64nTSmAD6D3erM3h8Kz2-4FxDa66nxsOsCRASiMnF-a0N5O7IoNDTg=w2560-h1440 |
| `raw/demon_castle_mobile/gp00.png` | Demon Castle Story - Apps on Google Play | https://play.google.com/store/apps/details?id=net.kairosoft.android.demoncastle&hl=en&gl=US | https://play-lh.googleusercontent.com/3bpXGyEhhKtwzGREoBaQ4ewCUo3C8n0LDuI1AEV-OxwHQHDpTSUQnzzVyxaFuWS3s0Hs12EzNn-7D1FOyYBpkUY=w2560-h1440 |
| `raw/demon_castle_mobile/gp01.png` | Demon Castle Story - Apps on Google Play | https://play.google.com/store/apps/details?id=net.kairosoft.android.demoncastle&hl=en&gl=US | https://play-lh.googleusercontent.com/UNldNGYAauLTcx1VtVGGbZ54yDV9diDG6jD-7yETt4VwCMYBoq_eNIjhfm29H4kVNbFmL6noUBdFBwyjG5eiWQ=w2560-h1440 |
| `raw/demon_castle_mobile/gp02.png` | Demon Castle Story - Apps on Google Play | https://play.google.com/store/apps/details?id=net.kairosoft.android.demoncastle&hl=en&gl=US | https://play-lh.googleusercontent.com/qRHjq8jAEhvNRi9pG1_YxHK3xATlbLTkjGoa378g7pB8QRI3Fis6Pt8b0l_Oa3t6CnvjZ9J6UF-YcoqvEk56=w2560-h1440 |
| `raw/demon_castle_mobile/gp03.png` | Demon Castle Story - Apps on Google Play | https://play.google.com/store/apps/details?id=net.kairosoft.android.demoncastle&hl=en&gl=US | https://play-lh.googleusercontent.com/ZlTb2pDWDxOKJ9RBCbtt6xPdUhodzbTYyfICn7Y-nUz6X7TVmFpICJqKlz-Wr9u3xQFlN34SlMqMwOAXVxgs=w2560-h1440 |
| `raw/demon_castle_mobile/gp04.png` | Demon Castle Story - Apps on Google Play | https://play.google.com/store/apps/details?id=net.kairosoft.android.demoncastle&hl=en&gl=US | https://play-lh.googleusercontent.com/GFmhbXOlFJv7obVdbgjl-7NPLblYJH7KmISUausWufqTVLYxKEqDrQTyh_KNXNx0_kHL9I2qVkhyV6qir-5cNA=w2560-h1440 |
| `raw/demon_castle_mobile/gp05.png` | Demon Castle Story - Apps on Google Play | https://play.google.com/store/apps/details?id=net.kairosoft.android.demoncastle&hl=en&gl=US | https://play-lh.googleusercontent.com/PLIyhC8ZLCprpRDVVLRRiTgF1xQqSKWgoBJV2fZc6ZWW_L380-1bx8ARfMhA27HTcsDOKw_B4x6dV3e34lEbLw=w2560-h1440 |
| `raw/demon_castle_mobile/gp06.png` | Demon Castle Story - Apps on Google Play | https://play.google.com/store/apps/details?id=net.kairosoft.android.demoncastle&hl=en&gl=US | https://play-lh.googleusercontent.com/nnu4O_mCFls7J9jLWkR3j52B1IIT9d_bQxnou9NxCR42Tq_YzZ5Z5ilLbzxiP1QdMQwa9BqhAJapfMZ9zp5p_A=w2560-h1440 |
| `raw/demon_castle_mobile/gp07.png` | Demon Castle Story - Apps on Google Play | https://play.google.com/store/apps/details?id=net.kairosoft.android.demoncastle&hl=en&gl=US | https://play-lh.googleusercontent.com/Kp7QlqvAEM6PGu9MmU6Yeb_igPJ6MH70DLS8pNfebpMiTJxXhsPgblpV_m6ozyiJLDIrnGf9GA_Y4ocnuQjcfQ=w2560-h1440 |
| `raw/demon_castle_story/ss00.jpg` | Demon Castle Story | https://store.steampowered.com/app/4212210/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/4212210/0d41b27c999033a407b7612c1959091f7cb7423b/ss_0d41b27c999033a407b7612c1959091f7cb7423b.1920x1080.jpg |
| `raw/demon_castle_story/ss01.jpg` | Demon Castle Story | https://store.steampowered.com/app/4212210/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/4212210/6e07fac2c111a1fa998546d5b8d3ed6d66f53eee/ss_6e07fac2c111a1fa998546d5b8d3ed6d66f53eee.1920x1080.jpg |
| `raw/demon_castle_story/ss02.jpg` | Demon Castle Story | https://store.steampowered.com/app/4212210/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/4212210/89628412f1eb01bdd29e45fcebbbd7286a8b3112/ss_89628412f1eb01bdd29e45fcebbbd7286a8b3112.1920x1080.jpg |
| `raw/demon_castle_story/ss03.jpg` | Demon Castle Story | https://store.steampowered.com/app/4212210/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/4212210/8806c055da5de72e7a89a55c6f616934938e8cc2/ss_8806c055da5de72e7a89a55c6f616934938e8cc2.1920x1080.jpg |
| `raw/demon_castle_story/ss04.jpg` | Demon Castle Story | https://store.steampowered.com/app/4212210/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/4212210/fb1c9211b6b8294d445201ed79740c7ef89f3efc/ss_fb1c9211b6b8294d445201ed79740c7ef89f3efc.1920x1080.jpg |
| `raw/demon_castle_story/ss05.jpg` | Demon Castle Story | https://store.steampowered.com/app/4212210/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/4212210/d71f14ac9df52f800dffe6529dd4d5ce636d159d/ss_d71f14ac9df52f800dffe6529dd4d5ce636d159d.1920x1080.jpg |
| `raw/disgaea4/ss00.jpg` | Disgaea 4 Complete+ | https://store.steampowered.com/app/1233880/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1233880/ss_9ce92e3db880ae0dbde5831a4af2eecbb987488f.1920x1080.jpg |
| `raw/disgaea4/ss01.jpg` | Disgaea 4 Complete+ | https://store.steampowered.com/app/1233880/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1233880/ss_3e0361d154e97c4373a90fd0a83f5461db4d8085.1920x1080.jpg |
| `raw/disgaea4/ss02.jpg` | Disgaea 4 Complete+ | https://store.steampowered.com/app/1233880/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1233880/ss_a13ab9b66d8cb795796b545432fe11e02d4bff67.1920x1080.jpg |
| `raw/disgaea4/ss03.jpg` | Disgaea 4 Complete+ | https://store.steampowered.com/app/1233880/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1233880/ss_c8768d34427fd971b56228b3d3a985d281652b3d.1920x1080.jpg |
| `raw/disgaea4/ss04.jpg` | Disgaea 4 Complete+ | https://store.steampowered.com/app/1233880/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1233880/ss_54e806b3679ac4de710184156491f6216f24c144.1920x1080.jpg |
| `raw/disgaea5/ss00.jpg` | Disgaea 5 Complete | https://store.steampowered.com/app/803600/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/803600/ss_8371d9b797a9748b8fb3c6e39a81670b15dac101.1920x1080.jpg |
| `raw/disgaea5/ss01.jpg` | Disgaea 5 Complete | https://store.steampowered.com/app/803600/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/803600/ss_d28d3c711c922c6679632fd364010e2e85203831.1920x1080.jpg |
| `raw/disgaea5/ss02.jpg` | Disgaea 5 Complete | https://store.steampowered.com/app/803600/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/803600/ss_f83b16917a45e39cbaabb5d7498634dd22695562.1920x1080.jpg |
| `raw/disgaea5/ss03.jpg` | Disgaea 5 Complete | https://store.steampowered.com/app/803600/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/803600/ss_465ca5bc3a2381a1e64a503d8e7ef7df29c7c6bf.1920x1080.jpg |
| `raw/disgaea5/ss04.jpg` | Disgaea 5 Complete | https://store.steampowered.com/app/803600/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/803600/ss_54340e967b73711a6fad4a476c26111ece685c7a.1920x1080.jpg |
| `raw/disgaea6/ss00.jpg` | Disgaea 6 Complete | https://store.steampowered.com/app/1749750/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1749750/ss_82546abfa41e269146fc6bccc2f7a4ebf18d26d6.1920x1080.jpg |
| `raw/disgaea6/ss01.jpg` | Disgaea 6 Complete | https://store.steampowered.com/app/1749750/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1749750/ss_95360e4590b31bca16dda4101a43604b4ff569f3.1920x1080.jpg |
| `raw/disgaea6/ss02.jpg` | Disgaea 6 Complete | https://store.steampowered.com/app/1749750/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1749750/ss_bdb2fad7e900545ba55787699ef223b23705f864.1920x1080.jpg |
| `raw/disgaea6/ss03.jpg` | Disgaea 6 Complete | https://store.steampowered.com/app/1749750/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1749750/ss_1a00d636014237b4bbee21d23e60581f5aaf2160.1920x1080.jpg |
| `raw/disgaea6/ss04.jpg` | Disgaea 6 Complete | https://store.steampowered.com/app/1749750/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1749750/ss_e98ccb79ec0544b65357057515e66fd5bae652c2.1920x1080.jpg |
| `raw/disgaea6/ss05.jpg` | Disgaea 6 Complete | https://store.steampowered.com/app/1749750/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1749750/ss_43a11f11b3981e23adb830c85902d1ed2d3bdff1.1920x1080.jpg |
| `raw/disgaea7/ss00.jpg` | Disgaea 7: Vows of the Virtueless | https://store.steampowered.com/app/2250600/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2250600/ss_0d9faa0e53c5034f51251b19697be931158833d6.1920x1080.jpg |
| `raw/disgaea7/ss01.jpg` | Disgaea 7: Vows of the Virtueless | https://store.steampowered.com/app/2250600/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2250600/ss_8afb5340225f38ea369a3cc77c4b7dfefa5a00f9.1920x1080.jpg |
| `raw/disgaea7/ss02.jpg` | Disgaea 7: Vows of the Virtueless | https://store.steampowered.com/app/2250600/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2250600/ss_5ed75df654b7e7820472b82f263e44df7dc40983.1920x1080.jpg |
| `raw/disgaea7/ss03.jpg` | Disgaea 7: Vows of the Virtueless | https://store.steampowered.com/app/2250600/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2250600/ss_6306b02a3a36c77096e13ff67cb1752394dff5ff.1920x1080.jpg |
| `raw/disgaea7/ss04.jpg` | Disgaea 7: Vows of the Virtueless | https://store.steampowered.com/app/2250600/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2250600/ss_ff868db0ad532835e74cdf62787c9c7d5644da7e.1920x1080.jpg |
| `raw/disgaea7/ss05.jpg` | Disgaea 7: Vows of the Virtueless | https://store.steampowered.com/app/2250600/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2250600/ss_e31bcca6f1eeabe55795d162548c400bc3020821.1920x1080.jpg |
| `raw/dungeon_maker_gc/gp00.png` | Dungeon Maker - Apps on Google Play | https://play.google.com/store/apps/details?id=com.GameCoaster.DungeonMaker&hl=en&gl=US | https://play-lh.googleusercontent.com/QlMsDhBhBEOpGm8K1R3gfEiZN-yzl8pmG-gQaSsXWbTrroaPhAofgK0Riu6TXAp4BX67EpHKs0UF6KUH2axsYQ=w2560-h1440 |
| `raw/dungeon_maker_gc/gp01.png` | Dungeon Maker - Apps on Google Play | https://play.google.com/store/apps/details?id=com.GameCoaster.DungeonMaker&hl=en&gl=US | https://play-lh.googleusercontent.com/xOp-hWvEB4WeSv1BhkXREjJXjFKx0srt0HnfnlQecUuXyDVx8SC5IWOtiqnf_6ISrJPVYGtW9M2cD9fVdH_aE_Y=w2560-h1440 |
| `raw/dungeon_maker_gc/gp02.png` | Dungeon Maker - Apps on Google Play | https://play.google.com/store/apps/details?id=com.GameCoaster.DungeonMaker&hl=en&gl=US | https://play-lh.googleusercontent.com/LdNFmly0HzGeSxDW_0n9SXihJhDmez4MtfzliF8eI17mi2T8wMRrcaPWV2H6900PEBl5Xoc42qyPoEmTZDJr=w2560-h1440 |
| `raw/dungeon_maker_gc/gp03.png` | Dungeon Maker - Apps on Google Play | https://play.google.com/store/apps/details?id=com.GameCoaster.DungeonMaker&hl=en&gl=US | https://play-lh.googleusercontent.com/xxBVCIx0Re3GDjSKJuzdjUrhrnn_umbW5Isz_eK1GA4ebmf_dfqKYS72cX5xCVcWpeWs4xn1c4VnAB8uS9YZ=w2560-h1440 |
| `raw/dungeon_maker_gc/gp04.png` | Dungeon Maker - Apps on Google Play | https://play.google.com/store/apps/details?id=com.GameCoaster.DungeonMaker&hl=en&gl=US | https://play-lh.googleusercontent.com/rif8mY3II42Dqk9VzSs01KyN0OaehmQAUd62rjLajTEuZmmBpNPBu8I1o2o7iHAM__aukrP24nZK_a35pelgMw=w2560-h1440 |
| `raw/dungeon_maker_gc/gp05.png` | Dungeon Maker - Apps on Google Play | https://play.google.com/store/apps/details?id=com.GameCoaster.DungeonMaker&hl=en&gl=US | https://play-lh.googleusercontent.com/qFdm078Xns8Yn3iRzycix-tvgU4eWHEYDI4Jc3ubKpJrT3RYoW_KGuZcS1H2N6-EE7r_DrFbpdGwxgjkfROaPEY=w2560-h1440 |
| `raw/dungeon_squad/gp00.png` | Dungeon Squad - Apps on Google Play | https://play.google.com/store/apps/details?id=com.GameCoaster.DungeonSquad&hl=en&gl=US | https://play-lh.googleusercontent.com/VvC-KzAUo_Fs98gUKWKzTd-MsWcCt4pARrLTm9iS8IdG7sjezAdZqfY3b5e_MuAdFFmjCJKQhOCgGpFZbsAd=w2560-h1440 |
| `raw/dungeon_squad/gp01.png` | Dungeon Squad - Apps on Google Play | https://play.google.com/store/apps/details?id=com.GameCoaster.DungeonSquad&hl=en&gl=US | https://play-lh.googleusercontent.com/zd26yhiDs5UbyGiodhQV34T3k-8y2TO9UsQmEiE89KNjnKBQIrVDCnJZZN8wXKwCvdXaplkdBcTWJ4UejfDyTA=w2560-h1440 |
| `raw/dungeon_squad/gp02.png` | Dungeon Squad - Apps on Google Play | https://play.google.com/store/apps/details?id=com.GameCoaster.DungeonSquad&hl=en&gl=US | https://play-lh.googleusercontent.com/tPcN76zQKUwxsnwuLJU3c2Q19CAMmm8Bm21DZLxq0pLekol74621yuzJSP-S83P5aXWKBX-VQaSjC_V3FgznMw=w2560-h1440 |
| `raw/dungeon_squad/gp03.png` | Dungeon Squad - Apps on Google Play | https://play.google.com/store/apps/details?id=com.GameCoaster.DungeonSquad&hl=en&gl=US | https://play-lh.googleusercontent.com/6M1Txi-fh9wyBuBmmy5sNSCo4X_phw-ytWRLLua0m0Rx8qWJg8-s3U40yJNz_AETe5lO405QPDFEjJnrwFHJlQ=w2560-h1440 |
| `raw/dungeon_squad/gp04.png` | Dungeon Squad - Apps on Google Play | https://play.google.com/store/apps/details?id=com.GameCoaster.DungeonSquad&hl=en&gl=US | https://play-lh.googleusercontent.com/hLM_M1I5M01YxP79uoTyitxo0TCpApfrwYfnMqGCsxXKit4a8gcgbNC7mVwOjJ8H-vwZwggl99yx98Hq0bgp-w=w2560-h1440 |
| `raw/dungeon_tycoon/ss00.jpg` | Dungeon Tycoon | https://store.steampowered.com/app/2400770/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2400770/ss_ccff8e2cf5a1919b14a918064d1263782f41b7a5.1920x1080.jpg |
| `raw/dungeon_tycoon/ss01.jpg` | Dungeon Tycoon | https://store.steampowered.com/app/2400770/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2400770/ss_10e03aa9e6ddd0089ac90f7040a3c827358c256a.1920x1080.jpg |
| `raw/dungeon_tycoon/ss02.jpg` | Dungeon Tycoon | https://store.steampowered.com/app/2400770/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2400770/ss_6a9e58ea63ed054992e09164f216641bfb041124.1920x1080.jpg |
| `raw/dungeon_tycoon/ss03.jpg` | Dungeon Tycoon | https://store.steampowered.com/app/2400770/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2400770/ss_08a3c2bd7ce7f668eda558254b5c11c8eb6994ac.1920x1080.jpg |
| `raw/dungeon_village2/ss00.jpg` | Dungeon Village 2 | https://store.steampowered.com/app/1983710/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1983710/ss_c037a1f686dd65e3051ed911aa7958813ff899a0.1920x1080.jpg |
| `raw/dungeon_village2/ss01.jpg` | Dungeon Village 2 | https://store.steampowered.com/app/1983710/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1983710/ss_24511718b778583aa8e399a5ab8c55f9aa055fa6.1920x1080.jpg |
| `raw/dungeon_village2/ss02.jpg` | Dungeon Village 2 | https://store.steampowered.com/app/1983710/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1983710/ss_d280d7f421a7018202c3e49fa0ec5a514f204726.1920x1080.jpg |
| `raw/dungeon_village2/ss03.jpg` | Dungeon Village 2 | https://store.steampowered.com/app/1983710/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1983710/ss_55d3d61c898378770b798d72737d11434db2b6b3.1920x1080.jpg |
| `raw/dungeon_village2/ss04.jpg` | Dungeon Village 2 | https://store.steampowered.com/app/1983710/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1983710/ss_9523534b11e639d643b9e0507e2618f174318bb6.1920x1080.jpg |
| `raw/guardian_tales/gp00.jpg` | Guardian Tales - Apps on Google Play | https://play.google.com/store/apps/details?id=com.kakaogames.gdts&hl=en&gl=US | https://play-lh.googleusercontent.com/SjGr2WMUjPqFN2BDK9sJipYG0ku7dDi_HTNMizzIcqMP8HRh0s8wx34Id0m37MDf0BZvdP3WVY0dYDY6Yosixg=w2560-h1440 |
| `raw/guardian_tales/gp01.jpg` | Guardian Tales - Apps on Google Play | https://play.google.com/store/apps/details?id=com.kakaogames.gdts&hl=en&gl=US | https://play-lh.googleusercontent.com/SWYgA_LSisXAdoZBVye6oJXN_9WP66SyDReZaB6nc2O5WMs7CZo_DN9aRK4FJTclAUbCi4rlZBWM2aJnHYyzGO0=w2560-h1440 |
| `raw/guardian_tales/gp02.jpg` | Guardian Tales - Apps on Google Play | https://play.google.com/store/apps/details?id=com.kakaogames.gdts&hl=en&gl=US | https://play-lh.googleusercontent.com/tc51YBNS7BxWZ4VjdYAMKU7hVCMbOFi32xR_UwYAJ1mwzePViaPYYMXLr2jYFTMAuYG1etn4HKYIPPk2oJP9=w2560-h1440 |
| `raw/guardian_tales/gp03.png` | Guardian Tales - Apps on Google Play | https://play.google.com/store/apps/details?id=com.kakaogames.gdts&hl=en&gl=US | https://play-lh.googleusercontent.com/fyq37K139ty0_vVemLBcHhaQz6xODuMGcaHq3LsrzLgiEA6go0rAo_MvgWCWtleZDBKMcvK351dhl2jSbepi=w2560-h1440 |
| `raw/lucky_defense/gp00.jpg` | Lucky Defense - Apps on Google Play | https://play.google.com/store/apps/details?id=com.percent.aos.luckydefense&hl=en&gl=US | https://play-lh.googleusercontent.com/Dg8Yy4lJp138biEiRYJnXNd3cLzNNdU_PGasTs1VLu2hOJAsy51SP6OzroayMlaHG2exfwcMqnupbDMC8eCJjuA=w2560-h1440 |
| `raw/lucky_defense/gp01.jpg` | Lucky Defense - Apps on Google Play | https://play.google.com/store/apps/details?id=com.percent.aos.luckydefense&hl=en&gl=US | https://play-lh.googleusercontent.com/QsBWhTrf1jPgPVCKRh2AplDhqfUql5jb3ajjAwWD3joUijaTEmqXQQ3bVdJORtKv5Ih6Xft2PyUY2bsTkU__XQ=w2560-h1440 |
| `raw/lucky_defense/gp02.jpg` | Lucky Defense - Apps on Google Play | https://play.google.com/store/apps/details?id=com.percent.aos.luckydefense&hl=en&gl=US | https://play-lh.googleusercontent.com/_HR4PCdccI996aR1ldUMSj6qhlElA1TreI2cQpIgtX40w_Nwu192PFkpWzPALfzFrNF6PuOMBfLCW6FicwLWSg=w2560-h1440 |
| `raw/lucky_defense/gp03.jpg` | Lucky Defense - Apps on Google Play | https://play.google.com/store/apps/details?id=com.percent.aos.luckydefense&hl=en&gl=US | https://play-lh.googleusercontent.com/3WQyh65l5xbJfMNrFHrZPsaIf19jSfoDZPLBb5uy3-n6h5yzv0HGebvafeiSXnzhJbsT-pXth2eltbtA4dRebw=w2560-h1440 |
| `raw/lucky_defense/gp04.jpg` | Lucky Defense - Apps on Google Play | https://play.google.com/store/apps/details?id=com.percent.aos.luckydefense&hl=en&gl=US | https://play-lh.googleusercontent.com/XWspqykVt_Kd1i2iHKqUQKowgnfb17ren_5r39cSGqT2ttj-dyK_UAHIe_uPzFW0Zqm5tci9vh_6xyeC_xQa5Ck=w2560-h1440 |
| `raw/lucky_defense/gp05.jpg` | Lucky Defense - Apps on Google Play | https://play.google.com/store/apps/details?id=com.percent.aos.luckydefense&hl=en&gl=US | https://play-lh.googleusercontent.com/UMzzjBod5g4rzCJ-eciNJHw3a8uWXKCmQurTzT8Mfm3BW4die9Ru4PyACL0Da7Ln-uWFpC-zoLkSCmuR2xp4wGk=w2560-h1440 |
| `raw/neural_cloud/gp00.png` | Neural Cloud - Apps on Google Play | https://play.google.com/store/apps/details?id=com.sunborn.neuralcloud.en&hl=en&gl=US | https://play-lh.googleusercontent.com/Rmfj0dCVgDpLkGd70yzugAKQyqnYQkDl2YRNGCTZRMgc6IZfyM2Hiqq6qmSpAW-_QxaHJW9uwgFlQrLMp6fb=w2560-h1440 |
| `raw/neural_cloud/gp01.jpg` | Neural Cloud - Apps on Google Play | https://play.google.com/store/apps/details?id=com.sunborn.neuralcloud.en&hl=en&gl=US | https://play-lh.googleusercontent.com/pgH-ceAo8h9D86laULIjlDXcJzE1_uYWzWc_ycICtyAPdWJmduG6-ixZasr_we-d61nUGlv7LcIa4Pdne8rk6Q=w2560-h1440 |
| `raw/neural_cloud/gp02.jpg` | Neural Cloud - Apps on Google Play | https://play.google.com/store/apps/details?id=com.sunborn.neuralcloud.en&hl=en&gl=US | https://play-lh.googleusercontent.com/kRq7PqtUrN45lpZfoUoDHQfvs1gy6kUiHUx2DrlPCqX5wcJT8DZktbctek-7SYjSORPKDpOsXBjdrGpPF2MRq4M=w2560-h1440 |
| `raw/neural_cloud/gp03.jpg` | Neural Cloud - Apps on Google Play | https://play.google.com/store/apps/details?id=com.sunborn.neuralcloud.en&hl=en&gl=US | https://play-lh.googleusercontent.com/7FEInMdOFThWIoglfBdvkw4wYodewgwjD0ncwE9a0fQO0veIlizBcmgcIQaIn8i20NlQdLqOGoDRIqEopUY=w2560-h1440 |
| `raw/neural_cloud/gp04.jpg` | Neural Cloud - Apps on Google Play | https://play.google.com/store/apps/details?id=com.sunborn.neuralcloud.en&hl=en&gl=US | https://play-lh.googleusercontent.com/eCTAtFNjcZ7pVX5dkVEts4n5OVRLwLTq3iyX1A282lJRYspVxQbIDnK0J619nyPB8sDIODi1rKVJ3me8bmUMmw=w2560-h1440 |
| `raw/neural_cloud/gp05.jpg` | Neural Cloud - Apps on Google Play | https://play.google.com/store/apps/details?id=com.sunborn.neuralcloud.en&hl=en&gl=US | https://play-lh.googleusercontent.com/8OVAflB_fPbDyVgl6j64Z_Hd5ApcNHGStmoM_QcewVA3bED7t7XY5ipdQGUpB9dX3AA3wQGhic5ASzRmGuf9gQ=w2560-h1440 |
| `raw/octopath0/ss00.jpg` | OCTOPATH TRAVELER 0 | https://store.steampowered.com/app/3014320/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3014320/b09372df2c53ca10574bdd3f0e04b8dacb4472b5/ss_b09372df2c53ca10574bdd3f0e04b8dacb4472b5.1920x1080.jpg |
| `raw/octopath0/ss01.jpg` | OCTOPATH TRAVELER 0 | https://store.steampowered.com/app/3014320/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3014320/ee821bbdd8209b68d20c625f8c6d7b46edf2f4d6/ss_ee821bbdd8209b68d20c625f8c6d7b46edf2f4d6.1920x1080.jpg |
| `raw/octopath0/ss02.jpg` | OCTOPATH TRAVELER 0 | https://store.steampowered.com/app/3014320/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3014320/de17bfbb3ef959e635cfe30a38e9372e78695f4d/ss_de17bfbb3ef959e635cfe30a38e9372e78695f4d.1920x1080.jpg |
| `raw/octopath0/ss03.jpg` | OCTOPATH TRAVELER 0 | https://store.steampowered.com/app/3014320/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3014320/b80341755a2e70c08f14c76366f2fc642c6c50f8/ss_b80341755a2e70c08f14c76366f2fc642c6c50f8.1920x1080.jpg |
| `raw/octopath0/ss04.jpg` | OCTOPATH TRAVELER 0 | https://store.steampowered.com/app/3014320/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3014320/e250278d3027a536766e64c298743ce2f8b09983/ss_e250278d3027a536766e64c298743ce2f8b09983.1920x1080.jpg |
| `raw/octopath0/ss05.jpg` | OCTOPATH TRAVELER 0 | https://store.steampowered.com/app/3014320/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3014320/ee8c226c839f9e87b57cff29751acb3d28492582/ss_ee8c226c839f9e87b57cff29751acb3d28492582.1920x1080.jpg |
| `raw/octopath0/ss06.jpg` | OCTOPATH TRAVELER 0 | https://store.steampowered.com/app/3014320/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3014320/d766c6bdc9588db64863fd5a5af3527042baceb0/ss_d766c6bdc9588db64863fd5a5af3527042baceb0.1920x1080.jpg |
| `raw/octopath0/ss07.jpg` | OCTOPATH TRAVELER 0 | https://store.steampowered.com/app/3014320/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3014320/e0f8665117a36fddc0a709ea78751a8b53189716/ss_e0f8665117a36fddc0a709ea78751a8b53189716.1920x1080.jpg |
| `raw/octopath1/ss00.jpg` | OCTOPATH TRAVELER™ | https://store.steampowered.com/app/921570/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/921570/ss_d9c13a8f046e48ae57a2f2d6d134850410fe4932.1920x1080.jpg |
| `raw/octopath1/ss01.jpg` | OCTOPATH TRAVELER™ | https://store.steampowered.com/app/921570/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/921570/ss_ce917ab0bc7a665ee24cc05fa42d7c3901196265.1920x1080.jpg |
| `raw/octopath1/ss02.jpg` | OCTOPATH TRAVELER™ | https://store.steampowered.com/app/921570/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/921570/ss_f2d62d746b4733802516c7f76120246ee3e29327.1920x1080.jpg |
| `raw/octopath1/ss03.jpg` | OCTOPATH TRAVELER™ | https://store.steampowered.com/app/921570/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/921570/ss_3484779b5058b6bfac043604c2c831c522435c45.1920x1080.jpg |
| `raw/octopath1/ss04.jpg` | OCTOPATH TRAVELER™ | https://store.steampowered.com/app/921570/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/921570/ss_ce052bd72c04bbfaac2bfbb3d90b44630f4280cf.1920x1080.jpg |
| `raw/octopath1/ss05.jpg` | OCTOPATH TRAVELER™ | https://store.steampowered.com/app/921570/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/921570/ss_4e3218569723259a23262ec23cb0ebb6226e46b2.1920x1080.jpg |
| `raw/octopath1/ss06.jpg` | OCTOPATH TRAVELER™ | https://store.steampowered.com/app/921570/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/921570/ss_b601b741b6b44c09bc74e8049db30ebaa6813a22.1920x1080.jpg |
| `raw/octopath1/ss07.jpg` | OCTOPATH TRAVELER™ | https://store.steampowered.com/app/921570/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/921570/ss_fe9f05cf35e6b4d561c5be76a8b93726ab6be517.1920x1080.jpg |
| `raw/octopath2/ss00.jpg` | OCTOPATH TRAVELER II | https://store.steampowered.com/app/1971650/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1971650/ss_063d6228ccd9256814aec0cd46ebb4c093b56fea.1920x1080.jpg |
| `raw/octopath2/ss01.jpg` | OCTOPATH TRAVELER II | https://store.steampowered.com/app/1971650/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1971650/ss_dd347306294990fbb93e88a9fb6d694a7a2eec13.1920x1080.jpg |
| `raw/octopath2/ss02.jpg` | OCTOPATH TRAVELER II | https://store.steampowered.com/app/1971650/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1971650/ss_ffcc9f56fdf7d36ad4c0414dd2d85ed7389b42fe.1920x1080.jpg |
| `raw/octopath2/ss03.jpg` | OCTOPATH TRAVELER II | https://store.steampowered.com/app/1971650/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1971650/ss_d94d1bdba59a0a021225949f13fa8036b85808a7.1920x1080.jpg |
| `raw/octopath2/ss04.jpg` | OCTOPATH TRAVELER II | https://store.steampowered.com/app/1971650/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1971650/ss_cd859f6ff08f678304dac0d8c36299b0a2f82a32.1920x1080.jpg |
| `raw/octopath2/ss05.jpg` | OCTOPATH TRAVELER II | https://store.steampowered.com/app/1971650/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1971650/ss_dee5d3b75c3e94f48b7bca073e0ed83ca98484d5.1920x1080.jpg |
| `raw/sword_x_staff/gp00.jpg` | Sword x Staff - Apps on Google Play | https://play.google.com/store/apps/details?id=com.zjcs.android.us&hl=en&gl=US | https://play-lh.googleusercontent.com/HnkhPfQMoJO8HG_dZGGpdM_KNfmlaPku7Yux-NNvBR3sews3TIaNtXk4-KCFg77SxA2oUzemXAE7qtQRtHqL=w2560-h1440 |
| `raw/sword_x_staff/gp01.jpg` | Sword x Staff - Apps on Google Play | https://play.google.com/store/apps/details?id=com.zjcs.android.us&hl=en&gl=US | https://play-lh.googleusercontent.com/9s4qsrdA0_ERAijWaHc5refwOSFpvGkli_ZJOOrWx-nNnHXWp10W7J9IrCU8S-uv9pwVCXt_jO4raMvl52-VxA4=w2560-h1440 |
| `raw/sword_x_staff/gp02.jpg` | Sword x Staff - Apps on Google Play | https://play.google.com/store/apps/details?id=com.zjcs.android.us&hl=en&gl=US | https://play-lh.googleusercontent.com/spB4RPotPiiu0dAJ4kHTSDc40N3zttQXyRUNpqOSwL0gEJR0B6WCqT90y2l5p8NVOHf6morwdwi8h0fslvkM=w2560-h1440 |
| `raw/sword_x_staff/gp03.jpg` | Sword x Staff - Apps on Google Play | https://play.google.com/store/apps/details?id=com.zjcs.android.us&hl=en&gl=US | https://play-lh.googleusercontent.com/2Y67aOPgqqCqCaVBYB8kn5SQcum6GXBui7l2HgdmO3bTWRvqSj93eHWpb2m9BTOsfE3Uj75HXee7VP2hP2nHcA=w2560-h1440 |
| `raw/sword_x_staff/gp04.jpg` | Sword x Staff - Apps on Google Play | https://play.google.com/store/apps/details?id=com.zjcs.android.us&hl=en&gl=US | https://play-lh.googleusercontent.com/LbCm-xqHCVw-ExTQ5C5YtWutIbvw0HPeC6KC3ERo9EqNpo1wOw4lXoHR3PTv7bQlH0DRCn1GxpL6oEyTl6D76zA=w2560-h1440 |
| `raw/sword_x_staff/gp05.jpg` | Sword x Staff - Apps on Google Play | https://play.google.com/store/apps/details?id=com.zjcs.android.us&hl=en&gl=US | https://play-lh.googleusercontent.com/FrB983z8NR4h1-cdigYTUacacDiv_wgDk11jMi5zweGMl9qDmP1tjWh_EQdF-N-xUiaMHVofYxz0ZPH5Q0tp0g=w2560-h1440 |
| `raw/sword_x_staff/gp06.jpg` | Sword x Staff - Apps on Google Play | https://play.google.com/store/apps/details?id=com.zjcs.android.us&hl=en&gl=US | https://play-lh.googleusercontent.com/4U4RERBMmc3ofy3GZ7tfR5VgtHJEMxR68t_LI4A5UW1-tF0tjzwXdNnfaWsmKpe_pfWQgXk7H5VpiOj-oQ91Pg=w2560-h1440 |
| `raw/sword_x_staff/gp07.jpg` | Sword x Staff - Apps on Google Play | https://play.google.com/store/apps/details?id=com.zjcs.android.us&hl=en&gl=US | https://play-lh.googleusercontent.com/jFiqqZ13yJzMruYHkx3KTLbQwBnmitp_d1EzNmQJMJDilWWXqpneqhiJzu6AdohWRe4yn0WUMY98_0EDqcoJLQ=w2560-h1440 |
| `raw/tactics_ogre_reborn/ss00.jpg` | Tactics Ogre: Reborn | https://store.steampowered.com/app/1451090/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1451090/ss_1e6d95aea4292f591c408a4d403ef65f907f94fe.1920x1080.jpg |
| `raw/tactics_ogre_reborn/ss01.jpg` | Tactics Ogre: Reborn | https://store.steampowered.com/app/1451090/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1451090/ss_c05515200bdf1e50314f4dc76f1008ffdbd19d8e.1920x1080.jpg |
| `raw/tactics_ogre_reborn/ss02.jpg` | Tactics Ogre: Reborn | https://store.steampowered.com/app/1451090/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1451090/ss_399b976817400a4ff98dcc7e3b59bff25608093d.1920x1080.jpg |
| `raw/tactics_ogre_reborn/ss03.jpg` | Tactics Ogre: Reborn | https://store.steampowered.com/app/1451090/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1451090/ss_549ae5aec75bccd7e1ed242ae8d7c6dde28dc102.1920x1080.jpg |
| `raw/tactics_ogre_reborn/ss04.jpg` | Tactics Ogre: Reborn | https://store.steampowered.com/app/1451090/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1451090/ss_9d77277aa21cb6e923eb88127775b383673e3257.1920x1080.jpg |
| `raw/tactics_ogre_reborn/ss05.jpg` | Tactics Ogre: Reborn | https://store.steampowered.com/app/1451090/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1451090/ss_ac51cdafd39372596a9b0e317f3c17b1a08d2940.1920x1080.jpg |
| `raw/tactics_ogre_reborn/ss06.jpg` | Tactics Ogre: Reborn | https://store.steampowered.com/app/1451090/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1451090/ss_e19996ae0f63d3bbbe4c55d5abac80b4b8933cc6.1920x1080.jpg |
| `raw/tactics_ogre_reborn/ss07.jpg` | Tactics Ogre: Reborn | https://store.steampowered.com/app/1451090/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1451090/ss_f0bec28c1981620229392dddce756caae59e6636.1920x1080.jpg |
| `raw/triangle_strategy/ss00.jpg` | TRIANGLE STRATEGY | https://store.steampowered.com/app/1850510/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1850510/ss_462d6307727e2391acf87f028dab8fb8c50eed07.1920x1080.jpg |
| `raw/triangle_strategy/ss01.jpg` | TRIANGLE STRATEGY | https://store.steampowered.com/app/1850510/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1850510/ss_0cd27b9765dfad7358f7300e50dc6a418f4ae106.1920x1080.jpg |
| `raw/triangle_strategy/ss02.jpg` | TRIANGLE STRATEGY | https://store.steampowered.com/app/1850510/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1850510/ss_93a99846dba83fa1dbc9b55613a0c76392dd1ca8.1920x1080.jpg |
| `raw/triangle_strategy/ss03.jpg` | TRIANGLE STRATEGY | https://store.steampowered.com/app/1850510/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1850510/ss_c30323ca9f6415f57275d48378f5160ce2446cc9.1920x1080.jpg |
| `raw/triangle_strategy/ss04.jpg` | TRIANGLE STRATEGY | https://store.steampowered.com/app/1850510/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1850510/ss_d781a7fcade44bb882ebd98b56278eae090e1a58.1920x1080.jpg |
| `raw/triangle_strategy/ss05.jpg` | TRIANGLE STRATEGY | https://store.steampowered.com/app/1850510/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1850510/ss_d72c3a06c48fcf775c08895bc5c13db5314f12eb.1920x1080.jpg |
| `raw/triangle_strategy/ss06.jpg` | TRIANGLE STRATEGY | https://store.steampowered.com/app/1850510/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1850510/ss_5f0ee3d6a0e9cb829acd9fd066056f787cee61a4.1920x1080.jpg |
| `raw/triangle_strategy/ss07.jpg` | TRIANGLE STRATEGY | https://store.steampowered.com/app/1850510/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1850510/ss_2622f447c38ed99e00e5a5d388158ea43028be55.1920x1080.jpg |
| `raw/trickcal_fz/ss00.jpg` | Trickcal: MochiMochiCheekFighterZ | https://store.steampowered.com/app/5175810/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/5175810/f73584a583be4e89907378e87dd475128afeaf29/ss_f73584a583be4e89907378e87dd475128afeaf29.1920x1080.jpg |
| `raw/trickcal_fz/ss01.jpg` | Trickcal: MochiMochiCheekFighterZ | https://store.steampowered.com/app/5175810/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/5175810/f81ba8084b1afb09863db3a4eaae223e03a3939b/ss_f81ba8084b1afb09863db3a4eaae223e03a3939b.1920x1080.jpg |
| `raw/trickcal_fz/ss02.jpg` | Trickcal: MochiMochiCheekFighterZ | https://store.steampowered.com/app/5175810/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/5175810/06ccda465a691d91a2e4324373dcac7c19fe0ff0/ss_06ccda465a691d91a2e4324373dcac7c19fe0ff0.1920x1080.jpg |
| `raw/trickcal_fz/ss03.jpg` | Trickcal: MochiMochiCheekFighterZ | https://store.steampowered.com/app/5175810/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/5175810/3fef7b8213207eb154d8a8478252b8db66f41524/ss_3fef7b8213207eb154d8a8478252b8db66f41524.1920x1080.jpg |
| `raw/trickcal_fz/ss04.jpg` | Trickcal: MochiMochiCheekFighterZ | https://store.steampowered.com/app/5175810/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/5175810/d3d356a381a36e66238901e82fcf21e55a874fed/ss_d3d356a381a36e66238901e82fcf21e55a874fed.1920x1080.jpg |
| `raw/trickcal_gp/gp00.jpg` | Trickcal:Chibi Go - Apps on Google Play | https://play.google.com/store/apps/details?id=com.bilibili.trickcal&hl=en&gl=US | https://play-lh.googleusercontent.com/o5FIIyYcOqHdWfXFxzLqAOUVVjvBYAAQZGEl2Tn-9_Cmt3trg-BCtQTGGUJN6Sx4BP4CogjFsFIW_DHIv-YvxeM=w2560-h1440 |
| `raw/trickcal_gp/gp01.jpg` | Trickcal:Chibi Go - Apps on Google Play | https://play.google.com/store/apps/details?id=com.bilibili.trickcal&hl=en&gl=US | https://play-lh.googleusercontent.com/XBgCAUs6dL-ZUuuB9msbxuJ8kiZXYWx_oxIDQH39SrtK6pAm_xSkd9SccZnXWz_HeZr3335zSxDKYujb-QUe=w2560-h1440 |
| `raw/trickcal_gp/gp02.jpg` | Trickcal:Chibi Go - Apps on Google Play | https://play.google.com/store/apps/details?id=com.bilibili.trickcal&hl=en&gl=US | https://play-lh.googleusercontent.com/eF0tVO5l94SrGjhX8NfG90q_7MN7oOHRXbNonj8urBqbGps6ilNLuAP5FXA_CqwtfHcuqks9P7U9awneTltD=w2560-h1440 |
| `raw/trickcal_gp/gp03.jpg` | Trickcal:Chibi Go - Apps on Google Play | https://play.google.com/store/apps/details?id=com.bilibili.trickcal&hl=en&gl=US | https://play-lh.googleusercontent.com/LTQT9aiWXba9WtXLIVcUp6jToJYxmj7RTXPu0jlTo7lbuk3SS2LNZuOokBNL1SEknmnAPlwdiPbcQNiXDcbqIw=w2560-h1440 |
| `raw/trickcal_gp/gp04.jpg` | Trickcal:Chibi Go - Apps on Google Play | https://play.google.com/store/apps/details?id=com.bilibili.trickcal&hl=en&gl=US | https://play-lh.googleusercontent.com/Cc2vDEICDYYTA23pOIQn9t6O6FSBVHHpwOY1fKsQ-pBwikkHtDys9GMv9AlpjD0Bc3nyiS0f2TtP2aQHM3i0xg=w2560-h1440 |
| `raw/trickcal_gp/gp05.jpg` | Trickcal:Chibi Go - Apps on Google Play | https://play.google.com/store/apps/details?id=com.bilibili.trickcal&hl=en&gl=US | https://play-lh.googleusercontent.com/xsvRNWDKF7NuVwwvn46bx1HIKXB7R-ax6NyLPBrUV6kl40xQ9E8ARf39F9baeTY2G6I8v327D8b7aX3HldkdT9Q=w2560-h1440 |
| `raw/trickcal_kr/gp00.png` | 트릭컬 리바이브 - Apps on Google Play | https://play.google.com/store/apps/details?id=com.epidgames.trickcalrevive&hl=en&gl=US | https://play-lh.googleusercontent.com/S9mxKbknKR4sSXnkgkJPTMMnK5M4Nb1sDuw1mV5MlrlUb3-uoskoOUCuMuIwbcskDQ7LeKn_ap7lhcZtNEOurw=w2560-h1440 |
| `raw/trickcal_kr/gp01.png` | 트릭컬 리바이브 - Apps on Google Play | https://play.google.com/store/apps/details?id=com.epidgames.trickcalrevive&hl=en&gl=US | https://play-lh.googleusercontent.com/e-QCBRqWeez02LQfFwm7wCLG_OtlTk6kU0W9nJcEuUI4x7x7T2hGyByr9xRGCdUceknDbBdyCsoNx-9ZI4dZGg=w2560-h1440 |
| `raw/trickcal_kr/gp02.png` | 트릭컬 리바이브 - Apps on Google Play | https://play.google.com/store/apps/details?id=com.epidgames.trickcalrevive&hl=en&gl=US | https://play-lh.googleusercontent.com/I87MIE60zYgmWza1K-8RwWKb_Pzq4ehPraKOEax_ds8-rsW6YgDP6aDpALndJU18txKDHaGBzjjDW3UsDyaTYQ=w2560-h1440 |
| `raw/trickcal_kr/gp03.png` | 트릭컬 리바이브 - Apps on Google Play | https://play.google.com/store/apps/details?id=com.epidgames.trickcalrevive&hl=en&gl=US | https://play-lh.googleusercontent.com/AFYsyW7SdB35pntgkx8JrPyKvFVliUqM45TRm8TPF1sx4LSliXRZuaCwjshQ1gLgW26d_3iQ14Kx_5bC9q8J98U=w2560-h1440 |
| `raw/trickcal_kr/gp04.png` | 트릭컬 리바이브 - Apps on Google Play | https://play.google.com/store/apps/details?id=com.epidgames.trickcalrevive&hl=en&gl=US | https://play-lh.googleusercontent.com/pw03lQ-9sD5VcA5rcB3m72jTkCar9saDFc-XBzu9OHQVa2NHAQA49mZlnZ_jFwKLwFDTQgKFL3Tz5B2g0CcL=w2560-h1440 |
| `raw/trickcal_kr/gp05.png` | 트릭컬 리바이브 - Apps on Google Play | https://play.google.com/store/apps/details?id=com.epidgames.trickcalrevive&hl=en&gl=US | https://play-lh.googleusercontent.com/eoF9vWVPTDIrScmClJg2yX83nJjCkOyd-t9nkaJu8BfOsZb3DiXkCl52K61qS3UOLDPZICmezwssMy1kLMSG=w2560-h1440 |
| `raw/trickcal_kr/gp06.png` | 트릭컬 리바이브 - Apps on Google Play | https://play.google.com/store/apps/details?id=com.epidgames.trickcalrevive&hl=en&gl=US | https://play-lh.googleusercontent.com/eyY3nk-jEMFleqWD0UQTSBK9cdeL5CMyDGHSBQTVJyjqUejU4kZptGfY_3p1lysasPPqSsCOwHuBM9Dx4wxwCQ=w2560-h1440 |
| `raw/trickcal_kr/gp07.png` | 트릭컬 리바이브 - Apps on Google Play | https://play.google.com/store/apps/details?id=com.epidgames.trickcalrevive&hl=en&gl=US | https://play-lh.googleusercontent.com/hiUq1BQ4jLSFJKgFXlylOKVctkAUnxeepSgZD5LqyMRqBzvLaVIaN18g8nOz1VbQSeVPDVRS6C3Pi6Z_34mXmQ=w2560-h1440 |
| `raw/whiteout/gp00.jpg` | Whiteout Survival - Apps on Google Play | https://play.google.com/store/apps/details?id=com.gof.global&hl=en&gl=US | https://play-lh.googleusercontent.com/oK9TSIzS6PGKCV7FAQgxVfsrsd0Zq9hdsiFnHtmRvhml3bf8sTVUITQUABnaT8BwVOnLRX28wTmCq9OI9MXA=w2560-h1440 |
| `raw/whiteout/gp01.jpg` | Whiteout Survival - Apps on Google Play | https://play.google.com/store/apps/details?id=com.gof.global&hl=en&gl=US | https://play-lh.googleusercontent.com/OqnriyjEHATMVbRz8H7eEKeZwePUwdDhOAYJCTsYNN6RqpC-mihCQY-xkjPMJgai10w0NQZmlHQvrKqTHyUI=w2560-h1440 |
| `raw/whiteout/gp02.jpg` | Whiteout Survival - Apps on Google Play | https://play.google.com/store/apps/details?id=com.gof.global&hl=en&gl=US | https://play-lh.googleusercontent.com/tXAHB1NV4iPOyB_XuNGt6DaYbqIFuHHyqy7yoZloTTUR1YVg-nev6iT25vQOUtnMrykA5Qhf1vM3V7JkqYrZ3w=w2560-h1440 |
| `raw/whiteout/gp03.jpg` | Whiteout Survival - Apps on Google Play | https://play.google.com/store/apps/details?id=com.gof.global&hl=en&gl=US | https://play-lh.googleusercontent.com/udP-y6FptQLrpvQjFfUrJjXxbU5nxMviXDs4C9htVR5L6X6si2qaGskXSYRskOmWR8Qtn8T-drg185qVjY-T3Q=w2560-h1440 |
| `raw/yt_arcane_01.png` | 유튜브 프레임(arcane) | https://youtu.be/HWgNa49yRlU | (영상 프레임) |
| `raw/yt_arcane_02.png` | 유튜브 프레임(arcane) | https://youtu.be/HWgNa49yRlU | (영상 프레임) |
| `raw/yt_arcane_03.png` | 유튜브 프레임(arcane) | https://youtu.be/HWgNa49yRlU | (영상 프레임) |
| `raw/yt_arcane_04.png` | 유튜브 프레임(arcane) | https://youtu.be/HWgNa49yRlU | (영상 프레임) |
| `raw/yt_arcane_05.png` | 유튜브 프레임(arcane) | https://youtu.be/HWgNa49yRlU | (영상 프레임) |
| `raw/yt_arcane_06.png` | 유튜브 프레임(arcane) | https://youtu.be/HWgNa49yRlU | (영상 프레임) |
| `raw/yt_arcane_07.png` | 유튜브 프레임(arcane) | https://youtu.be/HWgNa49yRlU | (영상 프레임) |
| `raw/yt_arcane_08.png` | 유튜브 프레임(arcane) | https://youtu.be/HWgNa49yRlU | (영상 프레임) |
| `raw/yt_czn_01.png` | 유튜브 프레임(czn) | https://youtu.be/7-QM7H_EkXc (01~07) · https://youtu.be/zKwNChksmlc (08~10) | (영상 프레임) |
| `raw/yt_czn_02.png` | 유튜브 프레임(czn) | https://youtu.be/7-QM7H_EkXc (01~07) · https://youtu.be/zKwNChksmlc (08~10) | (영상 프레임) |
| `raw/yt_czn_03.png` | 유튜브 프레임(czn) | https://youtu.be/7-QM7H_EkXc (01~07) · https://youtu.be/zKwNChksmlc (08~10) | (영상 프레임) |
| `raw/yt_czn_04.png` | 유튜브 프레임(czn) | https://youtu.be/7-QM7H_EkXc (01~07) · https://youtu.be/zKwNChksmlc (08~10) | (영상 프레임) |
| `raw/yt_czn_05.png` | 유튜브 프레임(czn) | https://youtu.be/7-QM7H_EkXc (01~07) · https://youtu.be/zKwNChksmlc (08~10) | (영상 프레임) |
| `raw/yt_czn_06.png` | 유튜브 프레임(czn) | https://youtu.be/7-QM7H_EkXc (01~07) · https://youtu.be/zKwNChksmlc (08~10) | (영상 프레임) |
| `raw/yt_czn_07.png` | 유튜브 프레임(czn) | https://youtu.be/7-QM7H_EkXc (01~07) · https://youtu.be/zKwNChksmlc (08~10) | (영상 프레임) |
| `raw/yt_czn_08.png` | 유튜브 프레임(czn) | https://youtu.be/7-QM7H_EkXc (01~07) · https://youtu.be/zKwNChksmlc (08~10) | (영상 프레임) |
| `raw/yt_czn_09.png` | 유튜브 프레임(czn) | https://youtu.be/7-QM7H_EkXc (01~07) · https://youtu.be/zKwNChksmlc (08~10) | (영상 프레임) |
| `raw/yt_czn_10.png` | 유튜브 프레임(czn) | https://youtu.be/7-QM7H_EkXc (01~07) · https://youtu.be/zKwNChksmlc (08~10) | (영상 프레임) |
| `raw/yt_hackslash_01.png` | 유튜브 프레임(hackslash) | https://youtu.be/qsR98PGTzxM | (영상 프레임) |
| `raw/yt_hackslash_02.png` | 유튜브 프레임(hackslash) | https://youtu.be/qsR98PGTzxM | (영상 프레임) |
| `raw/yt_hackslash_03.png` | 유튜브 프레임(hackslash) | https://youtu.be/qsR98PGTzxM | (영상 프레임) |
| `raw/yt_hackslash_04.png` | 유튜브 프레임(hackslash) | https://youtu.be/qsR98PGTzxM | (영상 프레임) |
| `raw/yt_hackslash_05.png` | 유튜브 프레임(hackslash) | https://youtu.be/qsR98PGTzxM | (영상 프레임) |
| `raw/yt_hackslash_06.png` | 유튜브 프레임(hackslash) | https://youtu.be/qsR98PGTzxM | (영상 프레임) |
| `raw/yt_hackslash_07.png` | 유튜브 프레임(hackslash) | https://youtu.be/qsR98PGTzxM | (영상 프레임) |
| `raw/yt_hd2dtop7_01.png` | 유튜브 프레임(hd2dtop7) | https://youtu.be/i_QqaETOxNs | (영상 프레임) |
| `raw/yt_hd2dtop7_02.png` | 유튜브 프레임(hd2dtop7) | https://youtu.be/i_QqaETOxNs | (영상 프레임) |
| `raw/yt_hd2dtop7_03.png` | 유튜브 프레임(hd2dtop7) | https://youtu.be/i_QqaETOxNs | (영상 프레임) |
| `raw/yt_hd2dtop7_04.png` | 유튜브 프레임(hd2dtop7) | https://youtu.be/i_QqaETOxNs | (영상 프레임) |
| `raw/yt_hd2dtop7_05.png` | 유튜브 프레임(hd2dtop7) | https://youtu.be/i_QqaETOxNs | (영상 프레임) |
| `raw/yt_hd2dtop7_06.png` | 유튜브 프레임(hd2dtop7) | https://youtu.be/i_QqaETOxNs | (영상 프레임) |
| `raw/yt_hd2dtop7_07.png` | 유튜브 프레임(hd2dtop7) | https://youtu.be/i_QqaETOxNs | (영상 프레임) |
| `raw/yt_hd2dtop7_08.png` | 유튜브 프레임(hd2dtop7) | https://youtu.be/i_QqaETOxNs | (영상 프레임) |
| `raw/yt_hd2dtop7_09.png` | 유튜브 프레임(hd2dtop7) | https://youtu.be/i_QqaETOxNs | (영상 프레임) |
| `raw/yt_hd2dtop7_10.png` | 유튜브 프레임(hd2dtop7) | https://youtu.be/i_QqaETOxNs | (영상 프레임) |
| `raw/yt_hd2dtop7_11.png` | 유튜브 프레임(hd2dtop7) | https://youtu.be/i_QqaETOxNs | (영상 프레임) |
| `raw/yt_hd2dtop7_12.png` | 유튜브 프레임(hd2dtop7) | https://youtu.be/i_QqaETOxNs | (영상 프레임) |
| `raw/yt_vardian_01.png` | 유튜브 프레임(vardian) | https://youtu.be/mSW6wjvsi2s | (영상 프레임) |
| `raw/yt_vardian_02.png` | 유튜브 프레임(vardian) | https://youtu.be/mSW6wjvsi2s | (영상 프레임) |
| `raw/yt_vardian_03.png` | 유튜브 프레임(vardian) | https://youtu.be/mSW6wjvsi2s | (영상 프레임) |
| `raw/yt_vardian_04.png` | 유튜브 프레임(vardian) | https://youtu.be/mSW6wjvsi2s | (영상 프레임) |
| `raw/yt_vardian_05.png` | 유튜브 프레임(vardian) | https://youtu.be/mSW6wjvsi2s | (영상 프레임) |
| `raw/yt_vardian_06.png` | 유튜브 프레임(vardian) | https://youtu.be/mSW6wjvsi2s | (영상 프레임) |
| `raw/yt_vardian_07.png` | 유튜브 프레임(vardian) | https://youtu.be/mSW6wjvsi2s | (영상 프레임) |
| `raw/yt_vardian_08.png` | 유튜브 프레임(vardian) | https://youtu.be/mSW6wjvsi2s | (영상 프레임) |