> 원본 위치: `C:\ArcaneScratch\weapon-grip-research-1115\` (사례판·도식 png·자료는 저장소 밖). 클로드2 조사 레인 산출물(11-15).

# 분리형 무기를 「쥔 것처럼」 보이게 하는 법 — 외부 사례 조사 (2026-11-15)

> 이어받은 조사. 앞선 조사자가 모은 `raw/`·`work/` 자료를 먼저 보고, 공식 예제 데이터·공개 소스·공개 영상 프레임을 직접 열어 판단했다.
> 게임 내부 데이터 추출은 하지 않았다. 확인하지 못한 것은 8장에 따로 적었다.

산출물
- `board_cases.png` — 사례판 9칸(칸마다 게임·툴 이름과 출처)
- `board_hand_layers.png` — 손 구조 도식(hero 실제 조각, 우리용 제안 조각, 휘두르기 층 순서 6단계, 방법 비교)
- `demo_grip_ABCD.png` — **우리 전사 그림으로 직접 만든 비교**(A 지금 / B 무기 위 / C 쉬는 주먹 잘라 끼움 / D 쥐는 주먹 두 층). 180px·90px 실제 크기 포함
- `crops/` 공식 예제 아틀라스에서 잘라 낸 손·무기 조각, `frames/` 영상 프레임(영상 파일은 모두 지움), `work/scripts/` 위 그림을 만든 스크립트

---

## 0. 결론 먼저

1. **「쥔 것처럼」 보이는 핵심은 손가락 디테일이 아니라 세 가지다.**
   ① 무기가 팔·손목과 **같이** 돈다(무기 혼자 돌지 않는다).
   ② 자루가 주먹을 **뚫고 지나간다** — 자루 윗부분(또는 폼멜)이 주먹 반대편으로 나와 보이고, 자루가 주먹 테두리 위를 지나간다.
   ③ 쥐는 점이 주먹 **중심**에 정확히 있다.
2. 업계 표준은 **손을 두 층으로 나눠 무기를 끼우는 방식**이다. Spine 공식 예제 hero(`hand2` 뒤층 + `fingers` 앞층), 공식 튜토리얼 Spine Tips #10(`hand-front-fingers-holding`), 메이플스토리(`handBelowWeapon` / `handOverWeapon` 층)가 모두 이 방식이다.
3. **키 90px에서는 손가락 층 구분이 거의 안 보인다**(게임 화면 프레임에서 손은 3~6px 덩어리). 그래서 최소 구성은 「팔 한 조각(주먹 포함) + 무기 + 앞 손가락 띠」이고, 그 대신 **팔이 어깨에서 같이 도는 것**이 필수다.
4. 우리 시험이 떠 보인 이유는 넷이다(9칸 사례판 ⑨, `demo_grip_ABCD.png` A).
   - 주먹이 몸통 그림에 구워져 있다 → 팔·손목은 고정이고 칼만 돈다.
   - 칼이 **몸 전체보다 아래 층**이다 → 35° 기울어진 자루 윗부분과 폼멜이 몸통에 가려, 주먹 아래로 칼날만 삐져나온 모양이 된다.
   - 쥐는 점이 주먹 그림 중심에서 약 28px(1024 캔버스 기준) 어긋나 있다.
   - 주먹이 정면을 본 「쉬는 주먹」이라 자루가 지나갈 구멍 방향이 없다. 그래서 이 주먹을 잘라 띠를 만들어도 어색하다(C, 실패).

   D처럼 **쥐는 모양으로 그린 주먹**을 두 층으로 쓰고 자루를 몸 위로 올리면, 90px에서도 폼멜이 주먹 위로 나와 「쥔 칼」로 읽힌다.

---

## 1. 쥐는 손 구조 — 방법별 표

| 방법 | 사용 사례(직접 확인) | 장점 | 단점 | 90px 효과 | AI 생성 궁합 |
|---|---|---|---|---|---|
| **① 끼우기(손 뒤층 + 앞층)** | Spine 공식 hero: `hand2` → `weapon-sword` → `fingers`. 메이플: 몸에 `handBelowWeapon` / `handOverWeapon` 층이 있다. CGWORLD SD 엘프: 손가락 뼈를 웨이트 순서에서 손바닥 앞에 둔다. | 무기를 바꿔도 손은 그대로다. 자루가 주먹 테두리 위를 지나가 「끼워진」 느낌이 확실하다. | 손 그림을 두 장으로 나눠야 한다. 자루 폭을 표준화해야 앞층이 맞는다. | 중간. 손가락 줄은 안 보이지만, 자루가 주먹 위·아래로 나와 보이는 효과는 남는다. | **좋음.** 「초록 막대를 쥔 주먹」을 한 장 생성한 뒤 색으로 막대를 지워 두 층으로 자르면 된다(6.2). |
| **② 앞 손가락만 얹기(①의 축약)** | Spine Tips #10 mix-and-match: 손 슬롯에 쥘 때 쓰는 `hand-front-fingers-holding` 부착물을 둔다. | 조각이 하나만 늘어난다. 평소 손과 쥔 손가락을 바꿔 끼우면 된다. | 손 본체는 무기 뒤에 있으므로, 앞층이 작으면 ①보다 끼워진 느낌이 약하다. | ①과 거의 같다. | 좋음. |
| **③ 무기에 쥔 손을 그려 넣음(한 조각)** | Spine 공식 spineboy: `gun` 그림 안에 손이 있고 `rear-bracer`(손목) 뼈에 붙는다. | 손과 무기가 절대 어긋나지 않는다. 가장 단순하다. | 무기 × 캐릭터(피부색·장갑)마다 다시 그려야 한다. 손목이 무기와 한 몸으로만 돈다. | 좋음(어긋날 일이 없다). | 나쁨. 손 스타일을 캐릭터마다 맞추기 어렵고 무기를 바꿀 수 없다. |
| **④ 프레임마다 미리 그린 무기 + 층 이름** | 메이플스토리: 무기를 동작·프레임별로 그리고, 프레임마다 `z`값(weaponBelowArm / weapon / weaponOverHand / weaponOverGlove / weaponOverBody / weaponBelowBody)을 붙인다. Mana Seed: 무기 시트와 앞/뒤로 옮길 프레임 안내서가 있다. | 회전 리깅 없이도 정확하다. 손 모양도 프레임마다 맞춰 그린다. | 무기 하나에 프레임 수십 장이 필요하다. | 좋음. | **나쁨.** 우리는 코드 애니메이션이라 맞지 않는다. 층 이름 체계만 참고한다. |
| **⑤ 지금 우리 방식: 쉬는 주먹 + 무기 전체를 몸 아래** | 우리 시험(11-13) | 그림 수가 가장 적다. | 이 조사의 문제점(0장 4번) 전부. | 나쁨. 칼날만 삐져나온다. | — |
| **⑥ 손 바꿔 끼우기(attachment swap)** | spineboy `front-fist-closed` / `front-fist-open`. Spine Tips #10: 쥘 때만 손가락 부착물로 바꾼다. | 평소 손(펼침)과 쥔 손을 둘 다 쓸 수 있다. | 그림이 한 장 더 필요하다. | 낮음(평소 손과 쥔 손이 90px에서는 비슷하다). | 좋음. |
| **⑦ IK / 제약으로 손을 무기에 고정** | Spine 블로그 「Holding a two-handed weapon」: 무기 뼈를 root 아래에 두고, 손 IK 목표를 무기 위 뼈로 정하고, 손 회전은 transform 제약으로 맞춘다. CGWORLD 엘프: `arm_grip` → `arm_weapon` 뼈에 transform 제약을 걸고 mix 0/100으로 쥠·놓음·바꿔 쥠을 전환한다. | 양손 무기와 무기 던지기·바꿔 쥐기에 필요하다. | 계산이 늘고, 제약 순서를 틀리면 깨진다(포럼 8855). | — | 무관(코드 문제). |

**정리.** 우리는 **①(또는 ②)+⑥** 조합이 맞는다. ③은 무기 교체를 포기해야 하고, ④는 코드 애니메이션과 맞지 않는다.

---

## 2. 층 순서 바꾸기(draw order)

| 도구 | 방법 | 주의(출처) |
|---|---|---|
| **Spine** | 그리기 순서는 **슬롯 목록**이다. 애니메이트 모드에서 순서를 바꾼 뒤 Draw Order에 키를 찍는다(키 하나 = 목록 전체). +/- 키로 한 칸씩, shift로 5칸씩 옮긴다(Slots 사용자 안내서). | ① 섞기(mix) 도중에는 **다음 애니의 층 순서 키만** 쓰여서 순서가 튄다. 해결: 모든 애니의 시작과 끝을 같은 순서로 맞춘다(포럼 4917, Mitch). ② 윗 트랙의 층 순서 키가 아래 트랙의 키를 덮는다(포럼 12439). ③ 4.2의 층 순서 폴더에 슬롯을 넣으면 애니 순서가 깨진다는 보고가 있다(포럼 26156, 재현은 미확정). ④ 스켈레톤끼리는 섞을 수 없고, 한 스켈레톤 안에서만 순서를 섞을 수 있다(포럼 11916, Nate). |
| **spine-unity** | 다른 오브젝트를 캐릭터 사이에 끼우려면 `SkeletonRenderSeparator`나 서브메시 분리를 쓴다(포럼 5125, 14363). | — |
| **Unity 2D** | Sprite Renderer의 `Order in Layer`를 애니메이션 키로 찍는다. 캐릭터 전체는 `Sorting Group`으로 묶는다. 다른 방법: 팔을 하나 더 복제해 뒤 층에 두고 보이기를 바꾼다. | `Order in Layer` 키가 0으로 돌아가는 버그 보고가 있다(Unity issue tracker). |
| **픽셀 종이인형** | 애니메이션 이벤트로 도구 층(Tool A/B)의 정렬 층을 바꾼다(Paper Doll for Unity 제작자 답변). | 손은 몸 그림에 포함한다. |
| **메이플** | 프레임마다 무기 그림에 `z` 층 이름을 단다. 런타임이 정해진 순서표에 끼워 그린다(HeavenClient `CharLook::draw`). | 양손 무기는 팔을 먼저 그리고 무기를 그 위에 그린다(코드의 `is_twohanded` 분기). |
| **Soulbound** | 「보는 방향과 든 무기에 따라 층 순서가 바뀐다」(개발 블로그). | — |

**우리 적용.**
- 손 묶음(뒤층·무기·앞층)은 **안쪽 순서를 절대 바꾸지 않는다.**
- 묶음 전체(필요하면 팔까지)의 순서만 FRONT / BACK 두 상태로 바꾼다(`board_hand_layers.png` 3번).
- 바꾸는 순간은 무기가 몸 실루엣 뒤로 숨는 프레임이나, 가장 빠른 프레임(궤적 이펙트가 덮을 때)으로 잡는다.
- 한 동작은 FRONT로 시작해서 FRONT로 끝낸다.

---

## 3. 뼈대 연결

**Spine hero 실제 구조(hero-pro.json):**
- 뼈: `body` → `upper-arm2` → `forearm2` → `hand2` → `weapon-sword`
- 슬롯 순서: `upper-arm2` < `hand2` < `weapon-sword` < `handle` < `fingers` < `forearm2` < … < `body` … < `hand1`
  - 칼을 든 팔(2번)은 몸보다 아래에 그린다. 바라보는 쪽에서 먼 팔이다.

**hero `attack` 애니(0.4초, 키 6개)의 회전 범위(직접 계산):**

| 부위 | 회전 범위 | 폭 |
|---|---|---|
| 위팔 | −46.8° ~ +101° | 약 148° |
| 아래팔 | 1° ~ 87.6° | 약 87° |
| 손 | −12.9° ~ 19° | 약 32° |
| 몸통 | −32° ~ 13° | 약 45° |
| 무기 뼈 | 키 0개 | — |

→ 무기 각도는 **어깨·팔꿈치·손목·몸통 회전의 합**으로 나온다. 우리 시험은 정반대로, 무기 각도만 바꿨다.

**제약 순서:** IK를 먼저 계산하고, 그다음 transform 제약으로 무기를 손에 붙인다. 손 위치가 먼저 정해져야 하기 때문이다(포럼 8855, Søren).

**SD처럼 팔이 짧을 때:**
- CGWORLD SD 엘프는 팔을 **메시 한 장**으로 두고, 위팔·아래팔·손·손가락·엄지 뼈를 심어 휜다. 손은 벙어리 손이다.
- 우리 PixiJS에서 메시 변형까지 가면 일이 커진다. 그래서 다음을 추천한다.
  - **90px에서는 팔 한 조각(위팔+아래팔)을 어깨 피벗으로 돌린다.** 팔꿈치는 나누지 않는다.
  - 호(arc)는 「어깨 + 손목 + 몸 기울기」로 만든다. 나누는 비율은 hero처럼 어깨 약 60%, 손목 약 25%, 몸 약 15%.
- Spine 「How to cut your assets」 지침:
  - 관절이 겹치는 끝은 **둥글게** 그린다(어깨 쪽 끝을 원으로).
  - 앞뒤로 넘나드는 것은 **별도 층**으로 둔다.
  - **가려지는 부분까지** 그린다.

---

## 4. SD 모바일 게임 실제 사례 — 확인한 것과 못 한 것

| 게임 | 무엇을 봤나 | 판단 |
|---|---|---|
| **메이플스토리** | HeavenClient 공개 소스의 층 열거형과 그리기 순서. maplestory.io 렌더 6프레임(앞선 조사자 수집) | 손 2층(`handBelowWeapon` / `handOverWeapon`) + 팔층 + 무기 프레임 그림 + 프레임별 `z`. 렌더 그림에서 주먹이 자루 위를 덮는다. **확인.** |
| **트릭컬 리바이브** | 소개 PV 2편(폴랑·피라) 프레임, 전투 영상 프레임 | PV 연출에서는 둥근 벙어리 손이 장면에 따라 총대 앞이나 뒤에 온다. 손이 총대 폭의 약 2배다. 전투 화면에서는 캐릭터가 작고 이펙트가 많아 손 구조를 판단할 수 없다. **인게임 조각 분할은 미확인.** |
| **소드 x 스태프** | 클래스 소개 영상과 플레이 영상 720p 프레임 | 전투 화면에서 손은 몇 px 덩어리이고 무기는 몸길이만큼 크다. 분할 구조는 **미확인**(공개 자료 없음). |
| **쿠키런: 킹덤** | 플레이 영상 2편 프레임 | 캐릭터가 너무 작고 이펙트가 많아 **판단 불가.** |
| **세븐나이츠 키우기** | 플레이 영상·콜라보 영상 프레임 | 캐릭터가 작아 **판단 불가.** 2D인지 3D인지도 공식 자료로 확인하지 못했다. |
| **아크나이츠 SD** | 위키(arknights.wiki.gg)에 공개된 SD 스프라이트 webm | 내려받기가 **403(차단)**. 우회하지 않았다. **미확인.** |
| **블루 아카이브 SD / 브라운더스트2 SD** | 검색만 함 | 공식 해부 글을 찾지 못했다. **미확인.** 블루 아카이브 전투 SD는 3D라는 기억이 있지만 확인하지 않았다. |

→ 상용 SD 게임은 내부 조각 분할을 공개하지 않는다. 그래서 **구조 근거는 공식 Spine 예제(hero, spineboy, mix-and-match), CGWORLD SD 엘프, 메이플(공개 소스)에 둔다.**
게임 영상에서 얻은 근거는 하나다: **「실제 배율에서는 손 디테일이 보이지 않는다」.**

---

## 5. 커뮤니티 노하우·실패담(출처 9장)

- **층 순서 키가 Unity에서 튄다.** 원인은 섞기 중 다음 애니의 순서 키만 쓰이는 것이다. 모든 애니를 같은 순서로 시작·끝내라(Spine 포럼 4917).
- **양손 무기:** 무기 뼈를 몸 계층 밖(root)에 두고, 손 IK 목표를 무기 위 뼈로 한다. 손 회전은 transform 제약으로 무기를 따르게 한다. 설정 모드에서는 mix를 0으로 둬서 맨손 애니를 방해하지 않게 하고, 쥘 애니에서만 mix를 100으로 키를 찍는다(Spine 블로그 + 포럼 13089, 10525).
- **쥐기를 풀 때 손이 원래 자리로 튄다.** 해결: 제약 mix를 0으로 둔 프레임에서 손을 원하는 곳에 놓고 키를 찍은 뒤, 그 키를 앞쪽으로 옮긴다. Esoteric 직원(Erika)이 「꼼수가 아니라 정상 사용법」이라고 답했다(포럼 13089).
- **무기 쥐는 위치가 무기마다 다를 때:** 손 뼈 IK를 스킨별로 전환한다(포럼 24879 요약, 검색 결과로만 확인).
- **들고 걷기:** 「들기」 애니를 윗 트랙에 두고, 걷기·대기를 아래 트랙에 둔다. 들기 애니에는 들기에 필요한 키만 넣는다(NotSlot 8방향 튜토리얼 4편).
- **앞뒤로 넘나드는 것은 한 그림에 그리지 마라. 관절 끝은 둥글게(Spine 「How to cut your assets」).**
- **손가락을 따로 빼 물건 앞에 두는 방식:** Toon Boom·After Effects 포럼에서도 같은 방식을 쓴다(검색 요약으로만 확인, 원문 포럼은 이전·폐쇄).

---

## 6. 우리 추천안

### 6.1 조각 목록(캐릭터 1명, 무기 든 손 1개 기준)

| # | 조각 | 내용 | 피벗 | 비고 |
|---|---|---|---|---|
| 1 | `body` | 머리·몸통·다리·반대팔(방패 팔 포함 가능). **무기 든 팔은 뺀다.** | 발 가운데 | 몸 기울기용 |
| 2 | `arm` | 위팔+아래팔 **한 조각.** 곧게 아래로 뻗은 상태. 어깨 끝은 원형. | **어깨 관절 원의 중심** | 90px 최소 구성이면 끝에 주먹 뒤층을 붙여 한 장으로 해도 된다. |
| 3 | `hand_back` | 쥔 주먹 전체(옆모습) + 자루가 들어가는 구멍(어두운 타원) | **쥐는 점 = 주먹 안 자루 구멍의 중심** | 4번과 같은 캔버스·같은 피벗 |
| 4 | `hand_front` | 앞 손가락 띠 + 엄지 | 3번과 동일 | 3번 그림에서 잘라 낸다 |
| 5 | `weapon_*` | 무기마다 1장. **세로로 곧게**(칼끝 아래 또는 위로 통일), 자루 폭 표준 | **자루 가운데**(주먹이 쥘 구간의 중심) | 무기 json에 `grip`(px)과 `handleWidth`를 기록 |
| (6) | `hand_open` | 평소 펼친 손(선택) | 3번과 동일 | 무기를 내려놓을 때 바꿔 끼움 |

**규칙**
- 자루 폭은 **주먹 폭의 40~50%**다. hero는 약 40%, 우리 D안은 48%다. 지금 칼은 63%라 너무 두껍다.
- 자루를 굵기 2종(얇음: 단검·검 / 굵음: 지팡이·도끼)으로 표준화하면 `hand_front` 하나로 모든 무기에 맞는다.
- 자루 윗부분(또는 폼멜)이 주먹 반대편으로 **반드시 나오게** 자루 길이를 정한다. 주먹 높이의 1.5배 이상.

### 6.2 AI 그림 생성으로 만드는 법

1. **몸:** 무기 팔을 몸에서 떨어뜨린 차렷(A자) 자세로 생성한다. 팔을 마스크로 따로 떼고, 몸의 빈 곳은 인페인트한다. 또는 처음부터 「한 팔 없는 몸」+「팔 단독」으로 따로 생성한다.
2. **팔:** 「곧게 내린 소매 팔, 손 없음, 어깨 끝 둥글게」. 같은 선 굵기·채색으로 생성한다.
3. **쥔 주먹:** 「옆에서 본 SD 벙어리 주먹이 **순수 초록(#00FF00) 세로 막대**를 쥔 그림」을 생성한다. 막대 폭은 표준 자루 폭이다. 그다음 스크립트로 나눈다.
   - `hand_back` = 주먹 전체에서 초록 픽셀을 「구멍 안 그림자색」으로 바꾼 것.
   - `hand_front` = 막대가 지나가는 세로 띠 안에서 **초록이 아닌 주먹 픽셀**(=막대를 덮은 손가락)과 2px 외곽선.
   - 두 장이 한 그림에서 나오므로 피벗이 저절로 같다.
4. **무기:** 「세로로 곧은 무기 단독, 손 없음, 평평한 배경」. 자루 폭 규격을 프롬프트와 후처리 검사로 맞춘다.
5. 검사 스크립트로 확인할 것: 자루 폭 비율, 쥐는 점이 주먹 구멍 중심에 오는지, 무기가 세로로 서 있는지.

### 6.3 층 순서 표

| 상태 | 아래 → 위 | 쓰는 때 |
|---|---|---|
| **FRONT**(기본) | `body` < `arm` < [`hand_back` < `weapon` < `hand_front`] | 대기, 내려치기, 따라가기, 복귀 |
| **BACK** | [`hand_back` < `weapon` < `hand_front`] < `arm` < `body` | 뒤로 젖혀 칼이 머리·몸 뒤로 가는 동안 |
| (선택) **OVER_TORSO** | `torso` < `arm` < [묶음] < `head` | 머리를 따로 뗐다면. 칼날만 머리 뒤로 보내고 팔은 몸 앞에 둘 때 |

대괄호 안(손 묶음)의 순서는 어떤 상태에서도 바뀌지 않는다.
먼 팔(바라보는 쪽 반대 팔)로 무기를 들면 기본 상태를 BACK으로 둔다.

### 6.4 휘두르기 한 번 키프레임 예(오른쪽을 보는 캐릭터, 가까운 팔, 옆으로 베기, 총 450ms)

각도는 「앞쪽(바라보는 쪽)으로 든 각도」다. 어깨 0° = 팔이 아래로 늘어진 상태, 손목 0° = 무기가 팔과 일직선.
PixiJS에서는 오른쪽을 볼 때 `rotation = −각도`(라디안)다. 왼쪽을 볼 때는 컨테이너를 `scale.x = −1`로 뒤집는다.

| # | 시간(ms) | 어깨 | 손목 | 몸 기울기 | 층 | 이징 / 효과 |
|---|---|---|---|---|---|---|
| 0 대기 | 0 | +15° | +30° | 0° | FRONT | — |
| 1 예비동작 | 0→120 | −120°(뒤로 젖힘) | −40° | −6° | **80ms에 BACK** | ease-out |
| 2 정점 멈춤 | 120→170 | −135° | −50° | −7° | BACK | 거의 정지(기대감) |
| 3 내려치기 | 170→230 | +70° | +40° | +8° | **180ms에 FRONT** | ease-in, 궤적 이펙트 170~260ms |
| 4 따라감 | 230→320 | +95° | +60° | +10° | FRONT | ease-out, 맞히는 순간 1~2프레임 정지 가능 |
| 5 복귀 | 320→450 | +15° | +30° | 0° | FRONT | ease-in-out |

회전량 분배는 어깨 약 60%, 손목 약 25%, 몸 약 15%다. 무기 자체에는 키를 넣지 않는다(hero와 같다).

### 6.5 PixiJS 조립(개념 코드)

```js
// rig = 발 위치. torso = 몸 기울기. 그 아래 body·arm을 zIndex로 정렬
function makeRig(tex, def) {
  const rig = new Container();
  const torso = new Container();
  torso.sortableChildren = true;
  rig.addChild(torso);

  const body = new Sprite(tex.body);
  body.anchor.set(def.body.ax, def.body.ay);     // 발 가운데
  body.zIndex = 10;

  const arm = new Container();                     // 어깨 관절
  arm.position.set(def.shoulder.x, def.shoulder.y);
  arm.zIndex = 20;
  const armSprite = new Sprite(tex.arm);
  armSprite.anchor.set(def.arm.ax, def.arm.ay);   // 어깨 원 중심
  arm.addChild(armSprite);

  const grip = new Container();                    // 손목 = 쥐는 점
  grip.position.set(def.grip.x, def.grip.y);       // arm 기준 좌표
  const handBack = new Sprite(tex.handBack);
  const weapon = new Sprite(tex.weapon);
  const handFront = new Sprite(tex.handFront);
  handBack.anchor.set(def.hand.ax, def.hand.ay);
  handFront.anchor.set(def.hand.ax, def.hand.ay);
  weapon.anchor.set(def.weapon.gx, def.weapon.gy); // 자루 가운데
  grip.addChild(handBack, weapon, handFront);      // 안쪽 순서 고정
  arm.addChild(grip);

  torso.addChild(body, arm);
  return { rig, torso, arm, grip, weapon };
}

function applyPose(r, pose) {                      // pose = 키프레임 보간 결과
  r.torso.rotation = -deg(pose.lean);
  r.arm.rotation = -deg(pose.shoulder);
  r.grip.rotation = -deg(pose.wrist);
  r.arm.zIndex = pose.layer === 'FRONT' ? 20 : 5;  // 묶음 전체가 팔과 함께 이동
}
```

- 무기 바꾸기: `weapon.texture`와 `weapon.anchor`만 바꾼다(무기 json의 grip 값).
- 90px에서 회전하는 조각이 지글거리면 원본 1024 그림을 그대로 줄이지 않는다. **표시 크기의 약 2배로 미리 줄인 텍스처**를 쓴다. 회전 조각에는 픽셀 반올림을 끈다. 이 두 가지는 아직 시험하지 않았다.

### 6.6 키 90px 최소 구성

- 조각: **`body` + `arm`(주먹 뒤층 포함 한 장) + `weapon` + `hand_front`** — 그림 4장, 회전 노드 3개(몸·어깨·손목). `hand_front`는 생성이 아니라 잘라 낸다.
- 꼭 지킬 것:
  - ① 팔이 어깨에서 돈다.
  - ② 자루가 주먹 위·아래로 나온다(`demo_grip_ABCD.png` D의 90px 참고).
  - ③ FRONT/BACK 전환은 2번만 한다.
  - ④ 내려치는 프레임에 궤적 이펙트를 넣는다.
- 큰 화면(초상·180px 이상)에서는 `hand_back`을 팔에서 떼고, 필요하면 아래팔도 나눈다.

### 6.7 다음 시험 제안(아직 안 함)

전사 1명을 6.1 조각으로 다시 생성한다. 6.4 키프레임으로 90px·180px GIF를 만든다. 사용자가 원래 속도로 보고 판정한다.
비교 대상은 지금 GIF(`concept-art-1113/f7_lineup/warrior_rig_anim_90px.gif`)다.

---

## 7. 이번에 직접 만든 비교 그림에 대해

`demo_grip_ABCD.png`는 우리 전사 그림으로 만든 **정지 비교**다. 같은 몸·같은 칼·같은 35° 자세다.
- A: 지금 방식
- B: 칼을 위에 올림
- C: 기존 쉬는 주먹을 잘라 앞 띠로 사용 → 실패
- D: 쥐는 주먹을 코드로 그린 도식으로 두 층 사용

한계
- D의 주먹은 AI 그림이 아니라 같은 색으로 그린 도식이다.
- D의 주먹 아래로 원래 쉬는 주먹의 일부(말린 손가락 선)가 조금 보인다.
- **움직임 비교(팔이 같이 도는 것)는 이 판에 없다.** 기존 몸 그림에서 팔을 떼어 낼 수 없어서다(팔이 몸에 구워져 있다).

---

## 8. 확인하지 못한 것

- 트릭컬, 소드 x 스태프, 쿠키런: 킹덤, 세븐나이츠 키우기, 브라운더스트2, 블루 아카이브, 아크나이츠의 **실제 인게임 조각 분할**. 공개 해부 글·GDC 발표·개발 블로그를 찾지 못했다. 아크나이츠 위키 스프라이트는 403으로 받지 못했고 우회하지 않았다.
- Spine Tips #10 프로젝트 파일(무기 쥐기 버전 mix-and-match). 영상 화면에서 부착물 이름만 확인했다. 공개 저장소 4.2/4.3 예제에는 쥐기용 아이템이 없었다.
- Mana Seed 안내서 그림, Soulbound 블로그의 그림. 글만 확인했다.
- Reddit(r/gamedev, r/Unity2D) 원문 실패담. 검색에 걸린 글이 없었다.
- 한국 개발 블로그의 해당 주제 글. 찾지 못했다.
- 6.5 코드는 개념 코드다. 실행 시험을 하지 않았다.
- 영상 구간을 받을 때 `--max-filesize`가 구간 받기에 적용되지 않아, 처음 두 구간이 20~26MB로 받아졌다. 바로 지웠고, 이후 720p 이하로 제한해 모두 10MB 이하였다. 영상 파일은 전부 지웠다.

---

## 9. 출처

**공식 Spine 자료**
- Spine 예제 hero / spineboy(아틀라스·json): https://github.com/EsotericSoftware/spine-runtimes/tree/4.2/examples (앞선 조사자 수집, `raw/spine_hero`, `raw/spineboy`)
- mix-and-match 예제: https://raw.githubusercontent.com/EsotericSoftware/spine-runtimes/4.2/examples/mix-and-match/export/ (`raw/mixandmatch`)
- Holding Items — Spine Tips #10: https://esotericsoftware.com/blog/Holding-Items-Spine-Tips-10 · 영상 https://www.youtube.com/watch?v=QhsngyjinXs (`frames/spinetips10`)
- Holding a two-handed weapon: https://esotericsoftware.com/blog/Holding-a-two-handed-weapon · 포럼 https://esotericsoftware.com/forum/d/13089
- How to cut your assets for animation: https://esotericsoftware.com/blog/How-to-cut-your-assets-for-animation
- Slots / Draw order 사용자 안내서: https://esotericsoftware.com/spine-slots
- Keyable draw order: https://esotericsoftware.com/blog/keyable-draw-order

**Spine 포럼**
- 4917 층 순서가 Unity에서 튐: https://esotericsoftware.com/forum/d/4917
- 5125 스프라이트 사이 끼우기: https://esotericsoftware.com/forum/d/5125
- 8855 제약 순서: https://esotericsoftware.com/forum/d/8855
- 10525 양손 고정: https://esotericsoftware.com/forum/d/10525
- 11916 스켈레톤 간 순서: https://esotericsoftware.com/forum/d/11916
- 12439 트랙과 층 순서: https://esotericsoftware.com/forum/d/12439
- 14363 RenderSeparator: https://esotericsoftware.com/forum/d/14363
- 26156 층 순서 폴더: https://esotericsoftware.com/forum/d/26156
- 24879: https://esotericsoftware.com/forum/d/24879

**SD 리깅 해설**
- CGWORLD 「Spineではじめる、動くイラスト制作」 SD 엘프:
  - https://cgworld.jp/regular/201909-spine2.html
  - https://cgworld.jp/regular/201910-spine3.html
  - https://cgworld.jp/regular/201911-spine4.html
  - https://cgworld.jp/regular/201912-spine5.html
- NotSlot Spine 8 Direction Character Part 4: https://notslot.com/tutorials/2020/04/spine-8-direction-character-part-4

**메이플스토리**
- HeavenClient(공개 클라이언트 소스): https://github.com/ryantpayton/HeavenClient (`raw/maplestory_heavenclient`)
- maplestory.io 렌더(앞선 조사자 수집, `raw/maplestory_io`)

**픽셀 종이인형 계열**
- Mana Seed Character Base: https://seliel-the-shaper.itch.io/character-base
- Paper Doll for Unity 댓글: https://direpixel.itch.io/paper-doll-for-unity/comments
- Soulbound: https://soulbound.game/news/how-we-built-a-pixel-art-character-and-cosmetic-system/

**Unity**
- 2D 정렬: https://docs.unity3d.com/Manual/2d-renderer-sorting.html
- Sorting Group: https://docs.unity3d.com/Manual/sprite/sorting-group/use-sorting-groups.html
- 애니메이션 중 정렬 바꾸기 토론: https://discussions.unity.com/t/how-can-i-change-the-sorting-layer-order-of-a-sprite-during-an-animation/118812
- Order in Layer 키 버그: https://issuetracker.unity3d.com/issues/2d-sorting-layer-order-in-layer-key-resets-to-0-in-animation-window-and-in-inspector

**게임 영상(프레임만 추출, 영상 삭제)**
- 트릭컬: https://www.youtube.com/watch?v=n979W6PlbRw · https://www.youtube.com/watch?v=RRC37gIY2y0 · https://www.youtube.com/watch?v=wB4gPVQy8uc
- 소드 x 스태프: https://www.youtube.com/watch?v=8FLBPkaQB2M · https://www.youtube.com/watch?v=MUxpn0MOMxc
- 쿠키런: 킹덤: https://www.youtube.com/watch?v=1uQoHSrRCXg · https://www.youtube.com/watch?v=lSjFioWvGR8
- 세븐나이츠 키우기: https://www.youtube.com/watch?v=soTZfEAfl0w · https://www.youtube.com/watch?v=MJrCPV-0mdg
- Spine 기사 애니(층 순서 전환 참고): https://www.youtube.com/watch?v=h_jpQU-PHJc
