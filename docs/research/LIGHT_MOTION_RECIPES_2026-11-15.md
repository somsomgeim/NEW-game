> 원본 위치: `C:\ArcaneScratchesearch-light-motion-1115\` (조명·동작 판 png·프레임은 저장소 밖). 클로드2 조사 레인 산출물(11-15).

# 조명·동작 조사 보고 (2026-11-15)

- 범위: 웹 검색, 공개 페이지·코드 읽기, 유튜브 영상 일부(480p 30초 이하) 프레임 관찰.
- 하지 않은 것: 로그인·구매·게시, PixiJS 실제 구현·성능 측정.
- 기존 문서와 겹치는 내용은 다시 조사하지 않았다.
  - `ILLUST_SPRITE_PIPELINE_2026-11-14.md` 2장: 메시 종류, 단계 A~D, pixi-filters 목록, 번쩍임 셰이더 원리
  - `ILLUST_SPRITE_COMMUNITY_2026-11-14.md`: 통째 흔들기 실패 사례
- 표시 규칙
  - **[출처]** 원문을 직접 읽었다.
  - **[검색 요약]** 검색 결과 요약만 봤다.
  - **[시연]** 우리 그림으로 직접 합성해 봤다. 파이썬으로 흉내 낸 것이고, PixiJS 화면은 아니다.
  - **[제안]** 출처가 없는 우리 쪽 판단이다.

## 산출물

| 파일 | 내용 |
|---|---|
| `board_lighting.png` (2400×3413, 4.9MB) | 위쪽: 우리 90px 캐릭터로 만든 조명 단계별 시연 6칸. 아래쪽: 실제 게임·블로그 화면 12장 |
| `board_motion.png` (2400×5799, 8.3MB) | 위쪽: 아래 레시피 숫자를 우리 컷아웃에 적용한 프레임 10줄. 아래쪽: 트릭컬·Ratopia 영상 프레임, 우리 f7 리그 시험 |
| `demo_light.jpg`, `demo_light_final.png`, `demo_motion.jpg` | 시연 원본 |
| `frames/` | 영상에서 뽑은 프레임(영상 파일은 지웠다) |
| `img_dl/` | 사례 스크린샷 원본(Steam 공식 스크린샷, 블로그 그림) |
| `scripts/` | 시연·판을 만든 파이썬 스크립트. 경로가 세션 임시 폴더로 박혀 있어 다시 돌리려면 경로를 고쳐야 한다 |

---

## 요약 6줄

1. **3D 디오라마 없이도 「HD-2D 같은 분위기」의 8할은 2D 레이어로 난다.**
   - 쓰는 레이어: 어둠 레이어(곱하기 라이트맵), 가산 빛 스프라이트, 그림자 블롭, 비네트, 가장자리만 미리 흐린 띠.
   - 추가 그림 작업은 빛 모양 텍스처 몇 장뿐이다.
   - Darkest Dungeon이 「그림 배경 + 어둠 + 불빛 하나 + 비네트」만으로 이 분위기를 낸 대표 사례다(스크린샷 확인).
2. **[시연] 가장 큰 함정은 캐릭터 가독성이다.**
   - 배경과 같은 어둠을 90px 캐릭터에도 곱하면 성직자·고블린이 바닥에 묻힌다(판 ②~④).
   - 그래서 **캐릭터는 라이트맵을 약하게(최저 밝기 약 0.7) 받게 따로 합성**해야 한다(판 ⑤·⑥).
   - 이렇게 해도 마법진의 보랏빛은 캐릭터에 묻어나서 「빛 안에 서 있다」는 느낌은 남는다.
3. **노멀맵 조명과 진짜 피사계 심도는 지금 단계에서 뺀다.**
   - 노멀맵: 손그림이면 비싸다(Siege and the Sandfox, 타일셋만 3인월). 자동 생성은 플라스틱·금속처럼 번들거린다.
   - 피사계 심도: 반투명 2D 스프라이트에서 후처리 방식은 깨진다(Moo Lander 개발 글). 다만 위·아래 띠를 미리 흐려 두는 방식은 싸다.
4. **코드 동작은 「예비 → 빠른 본동작 → 멈춤 → 늦은 복귀」 비대칭 타이밍과 부피 유지 찌그러짐이 핵심이다.**
   - 아래 표의 숫자는 Juicy Breakout 원본 코드, 아케인 실측값, 검색으로 모은 범위, 영상 관찰을 합친 출발값이다.
5. **「한 장 흔들기」의 한계는 실제로 재현됐다.**
   - 우리 f7 시험(몸 1장 + 분리 칼)은 칼만 고정된 주먹을 축으로 돌아서 「인형이 막대를 흔든다」.
   - 트릭컬은 몸통은 거의 그대로 두고 **머리카락·리본·날개 같은 부속 조각과 얼굴 교체**로 살아 보인다.
6. **추천 분리 단계**
   - 잡몹: 1장 + 무기 1개
   - 이름 있는 몬스터·일꾼: 4조각
   - 주인공급(마왕·집사·영웅): **8조각 + 얼굴 교체 3장**
   - 다리보다 **머리 분리**가 효과 대비 비용이 가장 좋다(2.2등신이라 머리가 키의 약 45%).

---

## 주제 1. 2D 던전 배경에 조명 넣기

### 1.1 방법 표

공통 비용 기준은 「화면 전체를 한 번 더 그리는 횟수(풀스크린 패스)」다. 1080p에서 실제 ms는 **측정하지 않았다**.

| 방법 | 어떻게 (PixiJS v8 기준) | 성능 비용 | 그림 작업량 | 90px 캐릭터와 | 디오라마 공수 회피 | 근거 |
|---|---|---|---|---|---|---|
| **어둠 레이어(라이트맵)** | ① 렌더 텍스처(절반 해상도 가능)를 어두운 기본색(예: 0x4D4A66, 밝기 약 0.3)으로 지운다. ② 빛 텍스처를 `blendMode='add'`로 그린다. ③ 이 텍스처를 월드 위에 `'multiply'`로 덮는다. pixi-filters의 `SimpleLightmapFilter`(lightMap·color·alpha)도 같은 일을 한다 | 빛 수십 개를 작은 텍스처에 그리는 1회 + 합성 1회 | 빛 모양 텍스처 3~5장(둥근 것, 납작한 타원, 문틈 모양). 그림 0장 | **캐릭터에도 그대로 곱하면 안 읽힌다[시연].** 배경과 캐릭터 컨테이너를 나눠, 캐릭터에는 `0.68 + 0.42 × 라이트맵`처럼 약하게 준다 | 완전 회피. 조명이 그림과 따로 놀아도 그림을 다시 그릴 일이 없다 | 어둠 텍스처 + 가산 빛 + 곱하기 덮기 패턴은 Defold·MonoGame·Unity·Godot 포럼에 공통으로 나온다 [검색 요약]. v8 기본 블렌드에 add·multiply가 있고, 고급 모드는 따로 import한다 [검색 요약]. 곱하기 모드에서 타일맵이 사라졌다는 보고가 있다(해결 여부 미확인) |
| **횃불 깜빡임** | 빛 스프라이트의 크기 1±0.04, 알파 0.9±0.08을 **부드러운 노이즈**(초당 6~10번 흔들림)로 움직인다. 무작위 값을 매 프레임 쓰지 않는다 | 거의 0 | 0 | 영향 없음 | 회피 | Unity URP 글(펄린 노이즈 깜빡임), Dwerve(`SpriteAlphaFlicker`) [검색 요약]. 숫자는 [제안] |
| **빛 스프라이트 더하기(가산)** | 불꽃 심지, 마법진 문양, 불씨 파티클을 **어둠 레이어 위에** `'add'`로 그린다. 같은 블렌드끼리 모아야 그리기 호출이 덜 끊긴다 | 개수만큼. 블렌드가 바뀔 때마다 배치가 끊긴다 | 빛 그림 몇 장 | 캐릭터 위에 겹치면 하얗게 날아가므로 캐릭터 뒤나 발밑에만 둔다 [제안] | 회피 | Dwerve(불씨 파티클 Additive, 빛 #FFAF64, 글로우 #CD7319) [출처] |
| **그림자 블롭** | 미리 흐린 검은 타원 PNG 1장. 너비는 캐릭터 너비의 약 0.6, 높이는 그 약 0.24, 알파 0.35~0.45. 점프하면 크기 `1−높이/40px`, 알파도 함께 낮춘다 | 거의 0(일반 스프라이트) | 1장 | **가장 효과 큼.** 발이 바닥에 붙어 보이고 미끄러짐도 덜 보인다 | 회피 | 트릭컬 전투 화면에서 모든 유닛 발밑 타원 확인 [영상]. Graveyard Keeper는 해 1 + 가까운 불빛 3에 따라 도는 그림자 스프라이트를 최대 4개 쓰고, 모양은 약 10종을 공용한다 [출처] |
| **세로 그라데이션 틴트** | 캐릭터 아래쪽을 0.8~0.85배로 어둡게 곱한다. 위쪽 색은 방의 환경색으로 둔다. ColorMatrix 대신 메시 정점색이나 작은 셰이더로 처리 | 거의 0 | 0 | 발쪽이 어두워져 바닥에 붙어 보인다 | 회피 | Broken Age(모든 장면), Monkey Island SE [출처: Game Developer 「Dynamic 2D Character Lighting」] |
| **빛 번짐(bloom)** | `AdvancedBloomFilter`(threshold·bloomScale·brightness·blur·quality). 화면 전체보다 **FX 컨테이너에만** 걸거나 절반 해상도로 쓴다 | 추출 + 블러 여러 번 + 합성. 필터 중 가장 비쌈 | 0 | 밝은 옷(성직자 흰 로브)이 번질 수 있어 threshold를 0.7 이상으로 둔다 [시연] | 회피 | pixi-filters v6 = PixiJS v8용 [검색 요약]. 옵션 이름은 공식 문서 [출처] |
| **비네트** | 미리 만든 방사형 어둠 PNG 한 장을 맨 위에 곱하기(또는 검정 알파)로 깐다. `CRTFilter`의 vignetting 기능을 쓰지 않는다 | 거의 0 | 1장 | 화면 가장자리 유닛이 어두워지므로 세기는 0.4~0.55, 모서리만 [제안] | 회피 | Dwerve(후처리로 비네트·색보정) [출처]. Darkest Dungeon·옥토패스 화면 [스크린샷] |
| **가짜 피사계 심도(위·아래 흐림)** | **미리 흐린 레이어로 만든다.** 뒷벽 위쪽 띠와 맨 앞 전경 실루엣(기둥·잔해)만 블러를 구운 PNG를 둔다. 실시간은 `TiltShiftFilter`(start·end·blur·gradientBlur) | 구운 방식이면 0. 실시간이면 2회 | 흐린 판 1~2장(자동 생성 가능) | **놀이 영역에 걸면 90px 유닛이 안 읽힌다.** 옥토패스는 카메라가 주인공을 따라가서 되지만, 경영·디펜스는 화면 전체가 놀이 영역이다. 가장자리만 약하게 [제안] | 회피 | Moo Lander: 반투명 스프라이트는 Z가 하나로 정해지지 않아 후처리 DOF가 깨진다. 흐림 단계를 미리 구워 바꿔 끼웠다(2·4·…·30px). 실시간 스프라이트 블러는 140 → 60fps 아래로 떨어졌다 [출처: 80.lv]. TiltShiftFilter 효과 범위 이슈 #458 미해결 [검색 요약] |
| **색 보정 LUT** | `ColorMapFilter` 한 번으로 방·시간대마다 분위기를 바꾼다 | 1회 | LUT 그림(스크린샷에 포토샵 보정을 입혀 추출) | 캐릭터 색도 같이 바뀐다 | 회피 | Graveyard Keeper: LUT 10장으로 시간대 표현 [출처] |
| **노멀맵 조명** | `pixijs-light2d`(PixiJS v8, MIT, v1.0.3, 2026-02-12): 점광원, 환경광, 노멀맵, 1D 그림자맵, 커스텀 배치 파이프. `LightSprite`에 normalMap 텍스처를 넣는다. 원조 `pixi-lights`는 v7까지만 지원 | 빛 수에 비례. 그림자는 빛 4개를 한 번에 그림 | **그림마다 노멀맵이 한 장 더 필요.** 손그림: Siege and the Sandfox는 32px 타일셋 전체에 3인월. 자동(Laigter·Sprite DLight): 빠르지만 「번들거림·금속처럼 보임」, 어두운 외곽선 근처가 뭉개짐 | 작은 캐릭터에는 효과가 적다. AI 일러스트에 자동 노멀을 입히면 질감이 깨질 위험[제안]. 캐릭터가 꼭 필요하면 Monkey Island SE식(알파 마스크를 흐려 높이로 보고 노멀 계산, 추가 그림 0장) | **부분 회피.** 3D 모델은 없지만 「그림마다 두 번째 그림」이라는 새 작업 줄이 생긴다. 아케인의 문제와 같은 구조 | light2d npm·README [출처]. Laigter·xDasher·Siege&Sandfox [출처]. pixi-lights v7 한정 [검색 요약]. Eastward는 손으로 그린 범프맵 + 자체 엔진 [검색 요약] |

### 1.2 아케인 3D 디오라마에서 무엇이 비쌌나

출처: 옛 저장소 `docs/design/redesign-r2/impl/DIORAMA3D_REPORT_KO.md`(10-20)를 읽기만 했다.

- **성능은 문제가 아니었다.** 1080p 약 3ms(RTX 4080 SUPER). 드로우콜 약 1,400.
- **비용은 「무대 조각을 만드는 사람의 시간」이었다.**
  - 10층 기준: 새 조각 약 25종 + 배치 10개 = **약 25~40시간**.
  - PV 수준 질감은 「아트 에셋(모델·질감) 제작 라인이 새로 생긴다」. 이 비용은 위 시간에 들어 있지 않다.
- **인물이 오려 붙인 것처럼 보였다.** 인물은 정수 배율 픽셀인데 무대는 연속 해상도라 밀도가 달랐다.
- **원근 때문에 생긴 문제**
  - 원근을 쓰면 인물 배율이 거리에 따라 달라졌다.
  - 벽 뒤에 강이 가려지는 「가림」 관리도 필요했다.
- 그 뒤 R2에서 「2.5D 디오라마 필드는 빠짐」이 기록됐다(`IMPLEMENTATION_APPROACH_REVIEW_KO.md`).

**우리 2D 방식이 이 비용을 피하는 이유 [제안]**

- 방 배경은 일러스트 1장(캐릭터와 같은 매체, 같은 생성 경로)이다. 그래서 밀도 차이와 「오려 붙임」 문제가 구조적으로 작다.
- 조명은 그림과 분리된 코드 레이어라서, 방이 늘어도 조명 작업은 빛 위치 몇 개를 찍는 일뿐이다.
- 카메라가 고정 시점이라 가림 문제가 없다.
- 단점: 카메라를 돌리거나 줌으로 각도를 바꾸는 연출은 못 한다. 필살기 줌은 2D 확대로만 가능하다.

### 1.3 주의

- 사용자는 아케인 때 타격 이펙트에서 **원·동그라미 이펙트**와 **그러데이션·가산 발광**을 싫어했다(HANDOFF 1.1).
  - 이번 시연의 마법진 고리 발광(판 ⑤)은 그 취향에 걸릴 수 있다.
  - [제안] 조명은 **분위기용(배경·바닥)** 에만 쓴다. 타격 이펙트는 지금처럼 또렷한 모양으로 둔다.
  - [제안] 빛 웅덩이도 완전한 원보다 타원·문틈·창살 모양처럼 출처가 보이는 모양으로 만든다.
- PixiJS에서 곱하기 블렌드 + 렌더 텍스처 조합의 실제 품질·성능, 모바일 부하는 **확인하지 못했다**. 시제품에서 바로 확인할 1순위다.

### 1.4 추천 조합

**추천 A — 「싼 HD-2D」 (지금 시제품용)**

배경 일러스트 1장(불빛 자리를 그림에 약하게 그려 둠) 위에 아래 순서로 쌓는다.

1. 바닥 그림자 블롭(곱하기, 캐릭터마다 1장)
2. 캐릭터 컨테이너(세로 그라데이션 틴트)
3. **어둠 라이트맵**: 배경에는 그대로 곱하고, 캐릭터에는 약하게(`0.68+0.42×L`)
4. 가산 빛 스프라이트(불꽃 심지·마법진 문양·불씨)
5. bloom은 FX 컨테이너에만, 절반 해상도로
6. 미리 흐린 위쪽 뒷벽 띠·앞쪽 전경 실루엣
7. 비네트 PNG 1장

- 실시간 필터는 bloom 하나. 나머지는 스프라이트와 블렌드 모드뿐이다.
- 모바일에서는 bloom을 끄고 가산 스프라이트로만 낸다.
- 시연 결과는 `board_lighting.png` ⑤·⑥.

**추천 B — A + 「움직이는 빛」 (재미 판정 뒤 선택)**

- A에 방마다 LUT(`ColorMapFilter`)로 낮·밤·경보 상태를 더한다.
- 이동하는 광원(횃불을 든 침입자, 마법)이 필요해지면 그때 **배경 소품·벽에만** 노멀맵을 붙인다(pixijs-light2d).
- 캐릭터에는 노멀맵을 붙이지 않는다.

---

## 주제 2. 코드로 SD 캐릭터 동작 만들기

### 2.1 공통 규칙

- **기준점(pivot)은 발 가운데 아래(발바닥 선).**
  - 예외: 쓰러짐은 넘어가는 쪽 발끝(그림 너비의 약 0.6~0.85 지점).
  - 예외: 무기는 손잡이.
- **부피 유지**: 세로 `sy`를 바꾸면 가로는 `sx ≈ 1/sy`(강하게) 또는 `1 + (1−sy)×0.8`(부드럽게).
  - Juicy Breakout 공은 상한·하한을 0.85~1.35로 잘라 쓴다 [출처: 원본 코드 `Ball.as`].
- **타이밍은 비대칭으로**: 들어갈 때 빠르게(ease-out 또는 ease-in-cubic으로 때림), 돌아올 때 느리게(ease-out, elastic, back).
- **유닛마다 주기를 ±10~15% 흩뜨린다.** 수십 명이 같은 박자로 숨쉬면 기계처럼 보인다 [제안].
- **이동 속도와 걸음 주기를 묶는다.** 한 걸음 동안 몸이 나아가는 거리 = 속도 × 걸음 주기. 사용자가 「미끄러짐」을 바로 지적하기 때문이다(HANDOFF 1.1).
- 키 90px 기준 1px = 키의 약 1.1%. 아래 %는 키 대비 값이다.

### 2.2 출처에서 가져온 기준 숫자

| 출처 | 값 |
|---|---|
| Juicy Breakout (Jonasson·Purho) 원본 코드 `Block.as` | **젤리**: 50ms 동안 가로 +20%(quad in-out) → 600ms Elastic.easeOut으로 1.0. 세로는 50ms 늦게 같은 동작 |
| 같은 코드 `Ball.as` | 충돌 순간 **밝기 오프셋 +255(완전 흰색)** → 700ms Back.easeOut으로 원래 색. 속도에 비례해 늘이기, 상한·하한 0.85~1.35 |
| 같은 코드 `Freezer.as` | 히트스톱 = 「느려지기 → 유지 → 풀리기」 3단(fade-in·duration·fade-out ms, 속도 배수) |
| 아케인 실측(HANDOFF 1.3, 사용자가 괜찮다고 한 값) | 번짐 2프레임: 0~45ms 꽉 찬 모양, 45~95ms 가장자리만. 크기는 무기 길이 정도로(너무 크면 「흰 달」). 불꽃 0.1~0.17초, ±40°, 평타 5·강타 8·스킬 12개. **맞은 쪽 반동: 35ms 안에 튀고 180ms 안에 원위치** |
| Raymond Schlitter 픽셀 칼 공격 6프레임 | 200·50·50·50·150·50ms(합 550ms). 휘두른 끝 프레임을 길게 유지하면 무게가 생긴다. 번짐은 「적고 빠르게」 [검색 요약] |
| Aztez | 실제 휘두름은 6프레임(약 100ms) 이하. 맞는 순간 공격자·피격자 둘 다 몇 프레임 멈춤 [출처] |
| 게임 필 글 모음 | 히트스톱 약공격 30~50ms, 강공격 60~100ms, 치명타 100~150ms. 흰 번쩍임 60~150ms. 한 번의 타격 반응은 「약 100ms 안에 5~8가지가 함께」. 한쪽만 멈추면 렉처럼 보인다 [검색 요약] |
| 픽셀 타이밍 표 | 대기 숨쉬기 1~2초 반복, 걷기 프레임당 100~150ms, 달리기 60~100ms [검색 요약] |
| 영상: 트릭컬 공격 | 고개를 숙이는 예비 1~2프레임 → 화면을 덮는 흰 섬광 2프레임(15fps 기준 약 130ms. 영상이 1.5배속이라 실제 게임 시간은 약 200ms) → 복귀 [영상] |
| 영상: Ratopia 채굴 | 한 번 찍는 주기 약 1.0초. 찍을 때마다 흙먼지 약 300ms + 진행 막대 감소 [영상] |

### 2.3 동작별 레시피 (출발값. 화면 기준 60fps)

`board_motion.png` A구역이 이 숫자 그대로 그린 프레임이다(시연 키 140px).

| 동작 | 단계별 시간(ms) | 이징 | 늘이기·찌그러뜨리기·이동 | 기준점 | 겹쳐 쓰는 것 |
|---|---|---|---|---|---|
| **대기(숨쉬기)** | 1,600 주기(잡몹 1,200~1,400, 유닛마다 ±15%) | sine in-out | 세로 1±0.025, 가로 1∓0.012. 메시(단계 B)면 **상체만**(발 쪽 가중치 0) | 발 | 눈 깜빡임: 2.5~4.5초마다 감은 눈 100ms(얼굴 교체가 있을 때). 머리 조각은 몸보다 80~120ms 늦게 |
| **걷기** | 한 걸음 380(왼발·오른발 한 주기 760) | 튀어 오름은 \|sin\|. 착지 찌그러짐 복귀는 70ms ease-out | 튀어 오름 키의 4%(90px면 3~4px). 착지 세로 0.94 → 공중 1.03. 진행 방향으로 3° 기울이고 걸음마다 ±4° 흔들기 | 발 | 머리 조각 2~3px 늦게 따라옴. 그림자 블롭은 튀는 높이만큼 작아짐 |
| **달리기** | 한 걸음 240 | 같음 | 튀어 오름 7%, 착지 0.90, 공중 1.06, 앞으로 9° + ±3° | 발 | 두 걸음마다 발뒤 먼지 1개. 출발: 80ms 웅크림(0.92) → 늘어남. 멈춤: 120ms 동안 뒤로 −6° 미끄러지듯 버팀 → 250ms elastic으로 바로 섬 |
| **운반(머리 위 짐)** | 걸음 = 380×(1+0.4×무게). 무게 0.6이면 약 476 | 짐은 **감쇠 스프링 사슬**: 몸 → 짐1 → 짐2 → 짐3. 시연 값 k=0.0016/ms², 감쇠 0.055/ms(주기 약 160ms, 살짝 출렁) | 튀어 오름 = 4%×(1−0.5×무게). 착지 0.90(무거울수록 깊게: 1−(0.06+0.06×무게)). 짐 기울기 = 몸 흔들기 ×1.25를 늦게 따라감. 상한 ±8°(가벼움)~±14°(무거움, 비틀거림) | 몸: 발. 짐: 머리 위 중심 | 짐을 하나 얹을 때: 짐 크기 0 → 1.25(120ms back-out) → 1.0. 몸 0.92로 80ms 눌림. 무게가 한계를 넘으면 걸음 주기를 1.6배 이상으로, 좌우 비틀 ±6° |
| **채집(곡괭이질)** | 900 반복: 들기 350 → 내려찍기 70 → 멈춤 60 → 복귀 420 | 들기 sine in-out, 찍기 **cubic-in**, 복귀 cubic-out(찌그러짐은 elastic) | 도구 +30° → −110° → +60°. 몸 뒤로 −6°·세로 1.04 → 앞으로 +8°·**세로 0.92**(맞는 순간) | 몸: 발. 도구: 손잡이 | 맞는 순간: 대상 흰 번쩍임 60ms, 대상 ±2px 떨림 120ms, 파편 4~6개 270ms, 흙먼지 300ms, 숫자·자원 튀어나옴 |
| **휘두르기** | 예비 200 → 멈칫 40 → **휘두름 70** → 히트스톱 60(강타 90~120) → 마무리 정지 120 → 복귀 220. 합계 약 710 | 예비 quad-out, 휘두름 **cubic-in**, 복귀 back-out(s=1.2) | 예비: 뒤로 12°·3px 물러남·가로 0.94·세로 1.06. 휘두름: 앞으로 −14°·**10px 전진(11%)**·가로 1.10·세로 ≈0.92 | 몸: 발. 무기: 손잡이. 팔이 있으면 어깨 | **번짐 2프레임**(0~45ms 꽉 참, 45~95ms 가장자리. 무기 길이 안쪽 초승달, 몸 뒤에 그림). 맞은 지점 ±40° 불꽃. 공격자도 히트스톱에 같이 멈춤. 착지 먼지. [시연] 번짐을 몸 앞에 크게 그리면 「흰 달」이 되어 몸을 덮는다 |
| **맞기** | 흰 번쩍임 1.0을 50 유지 → 100 동안 지수 감소(τ≈30). 밀림 35 → 복귀 180. 찌그러짐 60 유지 → 250 elastic | 밀림 quad-out, 복귀 sine in-out | 맞은 방향으로 가로 **0.86**, 세로 ≈1.09. 뒤로 8° 젖힘. 밀림 키의 7%(90px면 6px) | 발 | 번쩍임은 RGB만 흰색으로 섞고 **알파는 유지**. 히트스톱 50~90ms를 공격자와 함께. 강타는 밀림 대신 ±2px 떨림 120ms(제자리 진동, 고무줄 금지). 체력바 흔들기 |
| **쓰러짐** | 번쩍임 60 → 120 동안 뜀 → 280 동안 넘어짐 → 착지 찌그러짐 60 → 튕김 100 → 누움 500 → 400 동안 흐려짐 | 뜀 quad-out, **넘어짐 quad-in(중력)**, 착지 elastic | 뜀 키의 7%. 회전 0 → 10° → 88° → 80° → 88°(작게 한 번 튕김). 착지 세로 0.88 | **넘어가는 쪽 발끝**(그림 너비 0.6~0.85) | 착지 먼지 3덩이. 그림자 블롭이 누운 몸 길이로 늘어남. 사라질 때 알파 감소 또는 80ms 간격 깜빡임 3번 |
| **기쁨(점프)** | 웅크림 100 → 점프 220 → 꼭대기 60 → 낙하 180 → 착지 80 → elastic 300. 두 번째 점프는 높이 60% | 웅크림 quad-out, 상승 quad-out, 낙하 quad-in, 복귀 elastic | 웅크림 0.88/1.10 → 상승 중 세로 1.10/0.94 → 꼭대기 1.0 → 착지 0.88. 점프 높이 키의 20% → 12% | 발 | 아이콘(♪·하트) 크기 0 → 1.35(120ms back-out, s=2.0) → 1.0(100ms) → 위로 12px 뜨며 300ms 동안 사라짐(500ms 뒤부터). 얼굴 교체(웃는 눈) |
| **놀람** | 60ms 만에 세로 1.12 → 200 유지 → 300 elastic 복귀. 동시에 6% 뜀(60 상승 / 120 낙하) | quad-out, elastic | 세로 1.12·가로 ≈0.91. 좌우 ±2px 떨림 120ms(30ms 간격) | 발 | 「!」 30ms 늦게 튀어나옴(같은 팝 곡선). 얼굴 교체(동그란 눈), 땀방울 |

### 2.4 「비틀거리는 정지 그림」을 넘으려면 어디까지 쪼개나

**근거**

- **우리 f7 시험**(몸 1장 + 분리 칼, `board_motion.png` B구역)
  - 칼이 고정된 주먹을 축으로만 돈다. 어깨·팔·상체 예비 동작이 없어 「막대를 흔드는 인형」으로 보인다.
  - f7 보고서도 「손목이 같이 꺾이지 않아 큰 회전에서 어색」하다고 적었다.
- **트릭컬**(Spine, 영상 15fps 관찰)
  - 전투 중 **몸통 위치는 거의 안 움직인다.**
  - 쌍갈래 머리·리본·날개가 2~3프레임 주기로 따로 흔들린다.
  - 공격은 「고개 숙임 1~2프레임 + 섬광」으로 읽힌다.
  - 감정은 **얼굴 교체**(^^, ><, 땀)와 고개 기울임으로 읽힌다.
  - 정리: 「부속 조각이 따로 늦게 움직임」과 「얼굴」이 생명감의 대부분이다.
- **기존 조사**
  - Don't Starve는 부위 약 12개.
  - Where The Arc Falls는 부위 + 메시 + IK로 바꾸고 나서 손맛이 났다.
- **[시연] 이번 프레임 판**
  - 통째 트윈만으로도 맞기·쓰러짐·기쁨·놀람은 꽤 읽힌다. 몸 전체가 반응하는 동작이라서다.
  - 휘두르기·채집처럼 **팔이 주인공인 동작**은 통째 방식으로는 부족하다.

**[제안] 등급별 분리**

| 등급 | 조각 | 얼굴 교체 | 메시 | 이유 |
|---|---|---|---|---|
| 잡몹·일꾼 무리(고블린·슬라임·침입자 졸개) | 1장 + 무기·도구 1개 | 없음 | 선택. 상체만 숨쉬기용 격자 4×6 | 수십 명이 동시에 움직이고 화면에서 오래 보지 않는다. Bullet Girl·Super Auto Pets가 이 수준으로 출시했다 |
| 이름 있는 몬스터·전문 일꾼 | **4조각**: 머리(+앞머리), 몸통+다리, 앞팔+도구, 뒷머리·꼬리 같은 흔들림 조각 1개 | 1장(감은 눈) | 몸통 상체 | 머리가 늦게 따라오는 것과 흔들림 조각만으로 「정지 그림」 느낌이 크게 줄어든다. 앞팔이 있으면 채집·운반이 산다 |
| 주인공급(마왕 벨, 집사 라카즈엘, 영웅) | **8조각**: 머리, 뒷머리/장식 1~2(벨: 날개·꼬리, 라카즈엘: 코트 자락), 몸통, 앞팔, 뒷팔, 다리 2개(또는 하체 1 + 메시), 무기 | **3장**(평소·감은 눈·감정 1~2) | 머리카락·코트 자락은 `MeshRope`·격자 | 휘두르기에 어깨 → 팔 → 무기 순서의 회전이 들어간다. 다리가 있으면 걷기에서 발이 실제로 땅을 디뎌 미끄러짐이 줄어든다. 2.2등신이라 다리는 키의 약 20%(90px면 18px)여서 다리는 2조각이면 충분 |

- **효과 대비 비용 순서 [제안]**
  1. 머리 분리
  2. 얼굴 교체
  3. 흔들림 부속 1개
  4. 앞팔
  5. 다리
- 그림 쪽 요구는 기존 조사(커뮤니티 문서 3장)와 같다: **팔을 몸에서 떼어 그린 기준 자세**, 머리카락은 큰 덩어리, 무기는 따로.

---

## 확인 못 한 것

- PixiJS v8에서 곱하기 라이트맵, bloom, 미리 흐린 레이어의 실제 프레임 비용(PC·모바일): **측정 안 함.** 이번 시연은 파이썬 합성이다.
- 곱하기 블렌드에서 타일맵이 사라진다는 보고(html5gamedevs)가 v8에서도 일어나는지.
- pixijs-light2d의 실제 유지보수 상태와 Spine 없이 쓸 때의 의존성(README에 `spine-pixi-v8`가 peer dependency로 적혀 있음).
- Sword x Staff는 받은 구간이 192×426 저화질이라 관찰하지 못했다. 쿠키런 킹덤은 받은 구간이 스토리 장면이라 동작을 못 봤다. 마왕성 스토리(카이로소프트)는 도트이고 화면이 작아 이번 레시피에는 쓰지 않았다.
- Hollow Knight가 「부드러운 투명 도형」으로 빛을 냈다는 것까지만 확인했다(Unity 사례). 가산 블렌드인지, 흐린 전경을 썼는지는 확인 못 했다.
- Darkest Dungeon·Children of Morta의 실제 조명 구현 방식(개발 글을 못 찾음). 화면만 확인했다.
- Vlambeer 「Art of Screenshake」 30가지 목록 원문(재현 데브로그가 404). 숫자는 다른 출처로 채웠다.
- 레시피 숫자는 출처 범위와 아케인 실측을 묶은 **출발값**이다. 사용자가 원래 속도로 보고 고쳐야 한다.

## 출처

**조명**
- PixiJS filters 문서(필터·옵션 목록): https://pixijs.io/filters/docs/
- pixi-filters 릴리스(v6 = PixiJS v8): https://www.github.com/pixijs/filters/releases , TiltShift 이슈: https://www.github.com/pixijs/filters/issues
- PixiJS v8 필터·블렌드 가이드: https://pixijs.com/8.x/guides/components/filters.md
- 곱하기 블렌드 문제 보고: https://html5gamedevs.com/topic/52329-pixijs-tilemap-doesnt-render-when-using-multiply-mode-in-the-lights-sample
- pixijs-light2d(npm 레지스트리 메타·README): https://www.npmjs.com/package/pixijs-light2d , https://github.com/haiyoucuv/pixijs-light2d
- pixi-lights(v7 한정): https://www.npmjs.com/package/pixi-lights
- Graveyard Keeper 그래픽 효과: https://slava.lazybeargames.com/graveyard-keeper-how-the-graphics-effects-are-made
- Dwerve 동적 2D 조명: https://www.gamedeveloper.com/design/art-design-deep-dive-dynamic-2d-lighting-in-dwerve
- Broken Age·Monkey Island SE 2D 캐릭터 조명: https://www.gamedeveloper.com/programming/dynamic-2d-character-lighting
- xDasher 4가지 조명: https://pixel-beef.itch.io/xdasher/devlog/192949/4-things-we-did-to-add-light-and-depth-to-our-pixel-art-game
- Siege and the Sandfox 손그림 노멀맵: https://www.gamedeveloper.com/art/adding-depth-to-2d-with-hand-drawn-normal-maps-in-i-the-siege-and-the-sandfox-i-
- Moo Lander 2D 피사계 심도: https://80.lv/articles/depth-of-field-in-unity-for-2d-games-with-semi-transparent-sprites
- 위·아래 흐림 셰이더: https://godotshaders.com/?p=5210 , https://godotshaders.com/shader/depth-based-tilt-shift/
- 라이트 레이어 패턴: https://forum.defold.com/t/simple-2d-lighting/14545 , https://uhiyama-lab.com/en/notes/unity/unity-2d-lighting-urp/ , https://docs.monogame.net/articles/tutorials/advanced/2d_shaders/08_light_effect/index.html
- Laigter: https://azagaya.itch.io/laigter
- Children of Morta 아트: https://techraptor.net/content/how-dead-mage-created-the-art-for-children-of-morta
- Eastward: https://www.gamedeveloper.com/art/eastward-s-creators-share-insights-on-making-pixel-art-adventures
- Hollow Knight(Unity 사례): https://unity.com/madewith/hollow-knight
- Steam 공식 스크린샷(앱 1971650 옥토패스 트래블러 II, 262060 Darkest Dungeon, 330020 Children of Morta): https://store.steampowered.com/api/appdetails?appids=1971650 등

**동작**
- Juicy Breakout 원본 코드(zlib): https://github.com/grapefrukt/juicy-breakout (`Block.as` jellyEffect, `Ball.as`, `Freezer.as`, `Settings.as`)
- Aztez 공격 해부: https://aztez.com/blog/2014/01/06/anatomy-of-a-successful-attack/
- Slynyrd 칼 공격(550ms): https://www.slynyrd.com/blog/2025/5/23/pixelblog-56-top-down-character-attack-animation
- GDQuest 공격 손맛: https://www.gdquest.com/library/juicy_attack
- 히트스톱·번쩍임 범위: https://uhiyama-lab.com/en/notes/godot/hit-feedback-hitstop/ , https://forum.godotengine.org/t/game-feel-checklist-for-godot-4-hit-stop-trauma-shake-coyote-time-and-more/145340
- 애니메이션 원칙·타이밍: https://www.sprite-ai.art/guides/animation-principles , https://cxong.github.io/2023/03/12-principles-of-animation
- 영상(구간만 받아 프레임 추출 후 영상 삭제)
  - 트릭컬 리바이브 전투: https://www.youtube.com/watch?v=5iDk2nhEFSw (20~50초)
  - 트릭컬 로비 반응: https://www.youtube.com/watch?v=pNSW4eRps38
  - Ratopia: https://www.youtube.com/watch?v=Y6oZ6jSuL34 (600~630초)
  - Sword x Staff: https://www.youtube.com/watch?v=7Mr7mpT52nI (저화질이라 관찰 실패)
  - 쿠키런 킹덤: https://www.youtube.com/watch?v=oOLSNg7e8o0 (스토리 장면이라 관찰 실패)
  - 마왕성 스토리: https://www.youtube.com/watch?v=nAvz9EP4EBg
  - Oxygen Not Included: https://www.youtube.com/watch?v=3dvTks_DZ60 (화면이 작아 관찰 실패)
- 옛 아케인 기록(읽기만): `C:\Users\JAEWAN\projects\arcane-tactics-lab\docs\design\redesign-r2\impl\DIORAMA3D_REPORT_KO.md`, `...\gdd\IMPLEMENTATION_APPROACH_REVIEW_KO.md`
- 우리 f7 리그 시험: `C:\ArcaneScratch\concept-art-1113\f7_lineup\REPORT_KO.md`, `warrior_rig_frames.png`
