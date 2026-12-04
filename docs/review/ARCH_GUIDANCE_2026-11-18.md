# 마왕성 키우기 화면 안내 구조 검토 · 2026-11-18

## 0. 결론 먼저

같은 순간의 할 일을 여러 모듈이 각자 고른다. 0장의 단계 하나를 고쳐도 1장의 첫 사용 안내와 목표 추적기는 그 결정을 물려받지 않는다.  
표시 허가가 띠·카드·말풍선·월드 글마다 다르다. 각 칸이 자기 상한을 지켜도 한 화면의 안내량은 제한되지 않는다.  
시간 정지와 화면 수명이 서로 다른 곳에 걸려 있다. 저장을 불러오거나 설계를 건너뛸 때는 각 모듈의 상태를 일일이 해제해야 한다.  
권고안은 한 프레임에 안내 결정본 하나를 만들고, 모든 표시기가 같은 행동·대상·허가를 읽게 하는 것이다.  
정지는 소유자가 있는 토큰으로 합산하고, 판이나 날이 바뀔 때 이전 범위의 토큰·입력·화면을 함께 폐기한다.  
첫 이행 지점은 이미 공통 선택 함수가 있는 T5·T6이다. 여기서 띠와 말풍선의 동기화를 검증한 뒤 첫 사용 안내와 새벽으로 넓힌다.

## 1. 지금 구조 지도

기준은 `d24c1f1`의 정적 호출 경로다. 감사와 재계획, WHY_SLOW 원인 7 및 DECISIONS는 지정된 프로젝트 문서에서, J1·UT1 구현 기록과 아래 코드 줄 번호는 추출본에서 확인했다. 서버·브라우저 재현은 수행하지 않았다.

**행동 선택 7곳, 낮 시뮬레이션 정지 입력 6곳으로 총 13개 판정 경로**다. 앞 수치는 같은 시점에 서로 다른 행동을 지시할 수 있는 정책 단위다. ① 0장 T.step, ② GUIDE/s.guide, ③ GUIDE 종료 뒤 밤 상황 권고, ④ 첫 사용 FQ.cur, ⑤ unlockIntros 첫 실행 권고, ⑥ nowTask의 월드 대상, ⑦ todoItems/TodoLine의 대표 행동이다. ⑥이 비면 ⑦은 의뢰·변덕 등을 고를 수 있다. ②·③은 같은 함수의 서로 다른 정책이다. 순수 보조 함수, 표시 복사본, 부가 소식·카드·연출은 제외했다. 뒤 수치는 낮 runSim 직전 독립적으로 시간을 막는 조건의 수다. 따라서 13은 저장 필드 수나 동시에 보이는 UI 수가 아니다.

|모듈과 근거 (src/ 기준)|상태와 쓰는 곳|읽는 곳과 시점|
|---|---|---|
|mod/tutor.js:32,76,316,421,996,1024,1188|낮·밤 사건과 틱이 T.step·진행량을 갱신. LINES와 spotDef가 문장·대상 생성|매 프레임 spot에 전달, 띠는 0.15초마다, 정지 테두리는 0.2초마다 읽음|
|sys/teachgate.js:8,33,108,125|설계 단계·첫 사용 가능 여부·T5/T6 세부 상태의 순수 판정|tutor와 spotlight에서 설계/대상/적 상태가 필요할 때 호출|
|main.js:3827,3840,4707 / ui.js:116|guideText가 출력 중 s.guide까지 전진. 종료 뒤 밤에는 배치·먹이·함정 문제 중 하나 선택|HUD 갱신 및 info_tutor 추적기. 도움말 조작도 s.guide 변경(info_tutor.js:785)|
|mod/spotlight.js:17,21,111,233,286,334,387,483,526|tutorDef 또는 개방 감지 FQ → SP.def·hole·글 캐시. TIP은 첫 팁 대기. noticeBusy 등록자가 가용 여부에 참여|프레임에 DOM, 입력 캡처는 구멍·허용 키, 낮 루프는 freeze 참조|
|mod/info_tutor.js:103,123,147,195,222 / sys/nowtask.js:31 / core/todoline.js / sys/goalsig.js:14|0.5초마다 NOW.task, 위젯이 목표 후보를 다시 조합. TD.line은 접힘 이력, AF는 목표 서명|월드 화살표는 NOW, 0.2초 추적기는 intro·guide·대표 목표 중 선택. goalSig는 접힘 비교용|
|mod/info_tutor.js:284,357,387,431,495,585|사건·폴링이 Q.queue/cur/folded와 봤음 이력 관리|카드 위젯·모달과 선반. 프레임에서 접힘, 0.5초마다 pump|
|core/infoq.js:8,36,97 및 InfoQ / mod/infoq.js:18,29,215,261,284,295|post→band/news의 대기·현재·쿨다운·가르침 예산. mod가 DOM으로 정지/점유 추정|프레임 step, 실제 그릴 때 drawn, 끝에 콜백. title/end에서 큐 초기화|
|mod/notify.js:26,38,97,126|notify와 toast 래퍼가 기록을 모으고 화면 소식을 전달|종·목록과 소식 칸. 기록 자체는 현재 행동을 선택하지 않음|
|mod/daybands.js:65,90,148,151,205,227 / mod/tutor.js:711,777,819|아침·정산, DL.last와 SUM.data/open, 장 클리어와 동료 소개가 각기 시작·종료|위젯·상세 요약, 프레임이 새벽 띠 게시. DAWN은 조용해진 뒤 첫 웨이브까지 유예|
|mod/unlock.js:21,56 / mod/unlock_fx.js:14,85,116,176,236|개방 게이트와 표시 수명 분리. 프레임이 unlockNew를 B.queue와 s.unlockIntros로 배포. 사용 사건이 완료 표시|띠와 NEW, tracker가 currentIntro를 읽음|
|mod/barks.js:15,25,91,137,236,357,502|사건·한가한 시간에 B.list에 대사, 발화자·상황별 재사용 시간|프레임에 PIXI 대사 위치·수명 갱신. 자체 상한 1. 튜토리얼의 DOM 말풍선은 별도|
|mod/guidefix.js:26 / mod/flowband.js:28,48,77,88 / mod/chain.js:279,533 / mod/build.js:12|짐·설계·공정·일꾼 상태로 overlay marks를 매번 생성. chain은 별도 PIXI 라벨도 보유|view.js:1934,1939가 경로 끝과 marks를 그리며 :1970은 방 라벨을 유지|
|core/worldtext.js:10,34,64 / fx.js:237,382 / view.js:1882,1896|FX가 살아 있는 배너와 숫자 자리를 관리. 화면 쪽은 라벨 충돌 상자 제공|배너 추가/재배치 시 충돌 판정. 경로·무리·방 이름을 뽑는 선택기는 별도|
|main.js:479,1169,2541,4627,4633,4681 / ui.js:213 / core/trans.js|① G.paused(사용자·튜토·복구) ② G.build(설계) ③ 차단 모달(DOM 자식) ④ G.trans.cur(hold/wrap) ⑤ SP.def.freeze ⑥ G.cardUntil과 시뮬 시작 시각|낮 전진 직전 여섯 조건. 밤은 전환·설계·차단·시작 카드 네 조건. dayEndStep은 전환 잠금을 별도 참조. infoPaused는 알림 수명용|
|mod/saves_ui.js:214 / mod/saves.js:326 / main.js:1241 / mod/daysave.js:39,75 / main.js:1157|슬롯은 resumeGame에서 T와 전환 정리. 임시 낮은 비튜토 시뮬을 pack/unpack해 resumeDay로 직접 복원|불러오기 시 재설정 주체가 다름. 임시 낮 복구의 의도적 일시정지(main.js:1169) 보존 필요|

아래 부록은 안내를 내보낼 수 있는 주변 모듈까지 찾기 위한 호출 지점 색인이다. 예컨대 이야기·전투 HUD·위협 경보도 띠와 같은 자리를 쓴다. 한 모듈에 등록점이 여러 개일 수 있다.

```text
입력·시뮬 사건 ─┬─ tutor T ── LINES → 띠 위젯
                │        └─ spotDef ─┐
                ├─ 개방 → FQ ────────┴→ SP → DOM 구멍·말풍선·시간 잠금
                ├─ 개방 → unlockIntros ─┐
                ├─ s.guide / NOW / 목표 ┴→ 추적기       NOW → 월드 화살표
                ├─ post → InfoQ → 띠·소식     Q → 카드     B.list → PIXI 대사
                └─ overlay marks / 방 이름 / FX → 월드 글
낮 프레임 → 여섯 정지 조건 → 시뮬 진행 여부 → HUD 갱신 → runFrame
```

## 2. 버그 계열별 원인

|계열|관측과 코드가 말해 주는 범위|
|---|---|
|서로 다른 단계 안내(GAP-03)|감사는 T6 옆 T1을 보고했다. J1 기록은 숨은 DOM을 수집했을 가능성을 적었다. 현 스냅숏의 tutor.js:1196–1206은 SP가 활성일 때 띠를 숨기고 :63–64와 :1072–1082가 같은 두 선택기를 쓴다. 그러나 띠와 spot은 각자 틱에 계산하며 main.js:4707의 옛 안내 DOM도 갱신된다. 서로 다른 텍스트 노드가 있다는 사실만으로 동시 노출을 판정할 수 없다.|
|새벽 8개 겹침(GAP-07), 새 기능 상자 장기 점유(GAP-23)|8개는 감사 당시 관측값이다. daybands.js:151, unlock_fx.js:128–139, info_tutor.js:495, tutor.js:819가 같은 경계에서 다른 표시를 준비한다. noticeBusy(tutor.js:778–782)와 DAWN.quietAt(:785–805)는 J1의 순차화·웨이브 유예다. info_tutor.js:288은 펼친 낮 카드를 첫 5초만 바쁘다고 본다. 카드 접힘은 별도 8초다. unlock_fx.js:140–154의 완료·이틀 만료 조건은 tracker(:245–249)의 화면 노출 시간 제한이 아니다.|
|말풍선 글이 지난 상태에 머묾|T5 안에서도 손·고블린·충전이 바뀌고 T6 안에서도 왕관·잔여 적이 바뀐다(sys/teachgate.js의 t5Guide·t6Guide). 단계 진입 때 찍은 문장은 유효기간이 더 짧다. spotlight.js:135–142는 같은 ID에서도 .sp-tx를 갱신하도록 고친 지점이다. 여기서 고친 대상은 barks.js의 발화 큐와 다르다.|
|불러온 판 위에 튜토리얼 잔류|저장은 게임 상태를 교체하지만 tutor.js:32와 spotlight.js:286,334는 모듈 수명이다. J1 수정인 main.js:1245–1252 → tutor.js:873–886이 해당 상태를 명시적으로 종료한다. 다른 예로 infoq.js:295–302는 title/end, info_tutor.js:589–613은 날짜/타이틀을 기준으로 청소한다. 같은 날짜에서 슬롯을 바꾸면 날짜 비교는 경계 신호가 될 수 없다. 남은 모든 큐가 실제로 재현됐다는 뜻은 아니다.|
|건너뛴 뒤 시간이 멈춤|tutor.js:336,357이 설계 학습에서 G.paused에 직접 쓰며 main.js:4636은 설계와 SP 정지도 독립적으로 검사한다. skipTutor(:898–916)가 배속·설계·도구·정지를 복구한 뒤 새벽으로 보낸다. J1 기록은 예전 설계 열린 채 skip 사례의 수정까지 확인한다. 다른 소유자의 정지를 구별할 정보가 불리언에 없다.|
|월드 글 홍수(GAP-08), 클릭 안내와 실제 동작 불일치(GAP-14)|worldtext.js:34–62가 받는 live는 배너 목록이다. guidefix.js:39, flowband.js:77,88, chain.js:533–539는 자기 조건으로 글을 더하고 view.js:1939는 marks를 순회한다. 방 이름 캐시는 :1970에 따로 있다. 배너 상한 3으로는 이 합계를 제한할 수 없다. GAP-14는 J1에서 집기와 상세 조작을 분리했다. spot 입력 필터(spotlight.js:233)와 실제 resident_ui.js 입력 처리도 같은 대상·허용 행동을 읽어야 한다.|

## 3. 목표 구조

게임 상태·웨이브·목표 달성 여부의 소유권은 기존 시뮬에 둔다. 새 `GuidanceDirector`는 **현재 가르칠 행동, 표시 허가, 안내가 소유한 정지 수명**을 결정한다. 도메인 사건 처리 후 한 번 결정하고 UI·입력은 같은 revision을 읽는다. 입력이 즉시 단계를 끝내면 다음 입력을 받기 전에 다시 결정한다.

```ts
type Scope = { session: number, day: number, lesson: number }
type Task = { id: string, variant: string, text: string, targetId?: string, actions: string[] }
type Intent = { key: string, scope: Scope, tier: 'A'|'B'|'C'|'D'|'E',
  slot: 'status'|'waves'|'task'|'band'|'news', taskId?: string, ttl?: number }
type Frame = { revision: number, scope: Scope, task: Task|null,
  slots: Partial<Record<Intent['slot'], Intent>>, world: LabelGrant[], frozen: boolean }
advance(facts: GameFacts, events: GameEvent[], dt: Clocks): Frame
post(intent: Intent): void
acquire(reason: Reason, owner: Owner, scope: Scope): Token
release(token: Token): void
boundary(kind: 'skip'|'load'|'newDay'|'title', next: GameFacts): Frame
ackDraw(key: string, revision: number): void
```

- 진행 상태는 지속 데이터(기존 s.guide·seen·개방·날짜별 소비 예산)와 실행 상태(scope, step, 현재 task, 대기열, 표시 이력, 토큰 집합)로 나눈다. 저장에는 DOM·PIXI 참조, 콜백, 토큰, 펼친 카드가 들어가지 않는다. 이전 저장의 선택 필드는 기본값으로 읽는다.
- ① 상태줄과 ② 웨이브는 고정 정보, ③은 행동 하나와 +N, ④ 띠와 ⑤ 소식은 칸마다 한 건이다. 같은 행동은 띠/말풍선 중 한 곳만 문장으로 설명한다. 화살표·구멍은 그 행동의 targetId를 공유한다. A가 선택을 요구하면 입력과 관련 시계를 잠그고, B는 낮은 등급보다 우선하며 E는 기록으로 보낸다. 기존 InfoQ의 선점·쿨다운·미출력 환급을 재사용한다.
- 새벽 자동 표시는 어제 결과 한 줄, 오늘 입구별 침공, 현재 행동까지 3묶음이다. 같은 의미는 한 키로 합치고 나머지는 요약·기록 또는 새벽 이후에 배정한다. 첫 웨이브의 10초 유예는 시뮬 정지와 독립시킨다. 새 기능의 미실행 이력은 유지하되 노출 후 30초에는 접힌 상태로 보내는 것을 제안한다. 처음 보는 카드의 8초 접힘과 구분한다.
- acquire마다 고유 토큰을 발급한다. 같은 이유 두 건 중 하나만 release해도 나머지 정지는 유지한다. release는 멱등이다. 낮·밤 적용 범위, 시뮬·표시 TTL·입력 잠금을 따로 선언한다. 전환 완료 콜백에는 기존 trans.gen 가드를 유지한다.
- 경계에서는 먼저 해당 scope를 무효화하고 예약·입력 구멍·큐·일시 배속·캐시를 회수한 뒤, 새 사실로 첫 Frame을 발행한다. load/title은 판 전체, skip은 해당 수업, newDay는 지난날 범위다. 날짜가 같아도 load는 새 세대다. 사용자 정지나 복원 직후의 정지는 새 소유권으로 명시한다. 이전 콜백이 새 판을 진행시킬 수 없어야 한다.

## 4. 옮겨 가는 길

각 행은 단독 병합 후 기존 표시기로 플레이할 수 있는 단위다. 새 파일 중심으로 시작하고 main.js의 접점은 한 담당자가 순차 병합한다.

|단계·기간|변경 파일(src/ 기준, 시험은 scripts/)|위험과 완료 증거|
|---|---|---|
|1 관측 0.5일|core/guidance.js 신설, mod/infoq.js, mod/spotlight.js|숨은 DOM까지 셀 위험. revision·표시 승인·실제 그리기를 분리해 숨은 띠는 0건인지 검사|
|2 0장 행동 1일|sys/teachgate.js, mod/tutor.js, mod/spotlight.js|허용 클릭을 잃을 위험. T3 탭→도구→칸, T5 집기→내려찍기, T6 마지막 적 소멸을 표로 검증|
|3 대표 목표 1일|mod/info_tutor.js, mod/unlock_fx.js, core/todoline.js, main.js의 guideText 접점|저장 진행이 두 번 오를 위험. 행동 전이는 한 번, 띠·화살표·클릭 대상 revision 일치. 기존 guide=99 저장 검사|
|4 새벽 분배 1일|core/infoq.js, mod/infoq.js, mod/daybands.js, mod/info_tutor.js, mod/unlock_fx.js|미노출 카드를 본 것으로 처리할 위험. 8개 동시 입력→3묶음 이하, 나머지 키·기록과 예산 확인|
|5 정지 토큰 1일|core/trans.js 옆 core/freeze.js 신설, main.js의 전진 조건, mod/spotlight.js, mod/tutor.js|밤 시간 또는 전환 중복 진행 위험. 여섯 입력을 기존 판정과 나란히 비교한 뒤 전환. 중첩 해제·밤·복원 정지 시험|
|6 경계 통합 1일|main.js의 resumeGame/resumeDay/새벽, mod/tutor.js, mod/infoq.js, mod/spotlight.js, mod/info_tutor.js|같은 날짜 저장·스킵 시 예전 항목 재등장 위험. A→B→A, 같은 슬롯 두 번 복원, 첫 밤 skip 후 토큰·대기열·입력 검사|
|7 월드 글 1일|core/worldtext.js 옆 라벨 선택기, view.js, mod/chain.js, mod/guidefix.js, mod/flowband.js|강조가 필요한 짐·위험 표지 유실 위험. 같은 투영 좌표로 제출한 후보에서 위험 우선·휴식 글 ≤3·호버 상세 복귀 검사|

## 5. 자동 검사 제안

- 개발 모드에서 프레임마다 taskId/revision, 텍스트 표시자, 슬롯과 scope, 발급 토큰·소유자, 실제 그려진 월드 글을 남긴다. 하나의 행동 문장을 두 표시기가 그리거나 허가 없는 키가 입력을 통과하면 그 프레임의 후보·선택·탈락 이유를 출력한다. DOM은 상위 요소의 숨김까지, PIXI는 부모 가시성과 화면 밖 여부까지 반영한다.
- scripts/test_teachgate.mjs와 test_nowtask.mjs에 T5의 손·충전·쓰러짐, T6의 예고→왕관→잔여 적→없음, 설계 닫기 직후 같은 웨이브에서 shock 금지를 추가한다. 같은 상태에서는 호출 횟수와 관계없이 같은 결정을 기대한다.
- scripts/test_infoq.mjs에 새벽 일괄 투입 순서 바꾸기, 중복 키, 높은 등급 선점, 미노출 예산 환급, 호버 중 8초 경과를 넣는다. 하루 가르침 5와 8일째 실제 화면 덩어리 ≤12는 다른 지표다(Y-117·118). M1-a 플레이 판정은 3일까지, 8일 예산은 합성 상태로 회귀 검사한다.
- scripts/test_trans.mjs에 세대 만료 콜백, 같은 이유 토큰 2개, 중복 release, load/skip/newDay 직후 만료 범위 토큰 0을 넣는다. 새로 정지를 요청한 주체가 없으면 다음 유효 dt에 시뮬 시간이 증가해야 한다. 기존 전환 다음 단계가 두 번 실행되지 않는지도 센다.
- 새 scripts/test_guidance_lifecycle.mjs에서 렌더러 대역으로 같은 날짜 슬롯 교체, 임시 낮 복구, T3 설계 중 skip, 첫 밤 skip, 새벽을 이어 실행한다. 직전 scope의 카드·말풍선·구멍·예약·토큰은 첫 새 프레임부터 0, 첫 웨이브는 소개 종료 후 유예를 지킨다.
- scripts/test_worldtext.mjs에는 배너와 별도로 휴식 상태의 방·일꾼·공정·짐·대사 후보를 함께 넣는다. 실제 승인한 글 ≤3, 투영 사각형 겹침 0, 호버 종료 후 원래 수로 복귀를 검사한다. 합성 검사와 별도로 기존 플레이 기록기는 보이는 노드와 taskId를 짝지어 독립 QA에 제공한다.

## 6. 하지 말 것 / 남길 것

M1-a는 0장과 1장 1~3일이다. 1장 4일 이후 콘텐츠는 후속 범위이고 2장 이후는 동결한다. 전투 AI·밸런스·rig.js·fx.js의 타격 연출·저장 형식 전면 개편을 이 작업에 넣지 않는다. teachgate의 단계 규칙, nowTask 후보, TodoLine 접힘, InfoQ, trans의 세대 검사, 기존 슬롯 저장과 도감 재열기는 각각 기존 동작의 기준으로 남긴다. 렌더러에는 내용과 대상의 결정본을 전달하고, 좌표 변환·초상·그림·레이아웃은 기존 표시기가 담당한다.


### 부록. 모듈별 표시 접점 색인

경로 기준은 `src/`다. 각 종류의 앞 세 호출만 싣는다. 효과 전용 글과 사용자가 직접 여는 패널도 검색되므로 이 표의 행 수는 안내 출처 수에 포함하지 않는다.

|파일|호출 종류와 줄 번호|
|---|---|
| `core/hooks.js` | 월드 표지·글 200 / 위젯·패널·대화 166 |
| `lower_view.js` | 월드 표지·글 114, 210, 394 |
| `main.js` | 띠·소식·기록 213, 614, 653 / 월드 표지·글 1894, 2473, 2527 / 위젯·패널·대화 549, 932, 934 / 정지·전환 479, 512, 554 |
| `mod/barks.js` | 월드 표지·글 183 |
| `mod/baserooms.js` | 월드 표지·글 12, 32 |
| `mod/battle.js` | 월드 표지·글 444 |
| `mod/battle_hud.js` | 띠·소식·기록 320, 450 / 월드 표지·글 126 / 위젯·패널·대화 148, 211, 268 |
| `mod/battle_settle.js` | 월드 표지·글 274, 286, 292 / 위젯·패널·대화 260 |
| `mod/belleave.js` | 월드 표지·글 25, 33 |
| `mod/belthreat.js` | 월드 표지·글 7 |
| `mod/build.js` | 띠·소식·기록 31 / 월드 표지·글 7, 16, 23 |
| `mod/chain.js` | 띠·소식·기록 555 / 월드 표지·글 73, 127, 383 |
| `mod/clues.js` | 월드 표지·글 7, 17 |
| `mod/content.js` | 띠·소식·기록 189, 199, 208 / 월드 표지·글 26, 33, 128 / 위젯·패널·대화 185 |
| `mod/crops.js` | 월드 표지·글 89 |
| `mod/daybands.js` | 띠·소식·기록 166, 314 / 월드 표지·글 298, 320, 329 / 위젯·패널·대화 65, 90, 227 |
| `mod/daynight.js` | 띠·소식·기록 283, 305, 314 / 월드 표지·글 191, 196, 396 / 위젯·패널·대화 86, 223, 352 |
| `mod/daysave.js` | 띠·소식·기록 77, 84, 89 |
| `mod/daywork.js` | 월드 표지·글 49, 58, 119 |
| `mod/depthfx.js` | 월드 표지·글 11, 66 |
| `mod/endless.js` | 띠·소식·기록 30, 66, 69 / 위젯·패널·대화 35 |
| `mod/equip.js` | 띠·소식·기록 524, 771 / 월드 표지·글 792 / 위젯·패널·대화 514, 705 |
| `mod/errguard.js` | 띠·소식·기록 36, 45, 47 / 위젯·패널·대화 61 / 정지·전환 58 |
| `mod/events.js` | 띠·소식·기록 25, 31, 79 / 월드 표지·글 312, 318, 422 / 위젯·패널·대화 80, 92, 101 |
| `mod/facility.js` | 띠·소식·기록 26, 32, 348 / 월드 표지·글 575 / 위젯·패널·대화 37, 313, 431 |
| `mod/farmgrow.js` | 월드 표지·글 78, 132 |
| `mod/flowband.js` | 월드 표지·글 28, 48, 52 |
| `mod/g8rooms.js` | 띠·소식·기록 16 / 월드 표지·글 25, 32, 34 |
| `mod/guidefix.js` | 월드 표지·글 26, 39, 61 |
| `mod/hold.js` | 띠·소식·기록 41 / 월드 표지·글 51, 73, 92 |
| `mod/info_codex.js` | 위젯·패널·대화 395, 401 |
| `mod/info_records.js` | 위젯·패널·대화 228, 233, 239 |
| `mod/info_state.js` | 띠·소식·기록 49, 55 / 위젯·패널·대화 28 |
| `mod/info_tutor.js` | 띠·소식·기록 800 / 월드 표지·글 123 / 위젯·패널·대화 222, 431, 481 |
| `mod/infoq.js` | 위젯·패널·대화 204 |
| `mod/killtrace.js` | 월드 표지·글 31, 59, 75 |
| `mod/lower.js` | 띠·소식·기록 339, 393, 432 / 월드 표지·글 170, 230, 233 / 위젯·패널·대화 372 |
| `mod/ngplus.js` | 위젯·패널·대화 61 |
| `mod/notify.js` | 띠·소식·기록 88 / 위젯·패널·대화 208, 213, 220 |
| `mod/pausepeek.js` | 월드 표지·글 15, 37, 54 |
| `mod/pick.js` | 띠·소식·기록 31 / 위젯·패널·대화 49 |
| `mod/raid.js` | 띠·소식·기록 65 / 위젯·패널·대화 69, 79, 85 |
| `mod/recover.js` | 월드 표지·글 31, 48, 58 |
| `mod/resident.js` | 월드 표지·글 332, 338, 357 |
| `mod/resident_ui.js` | 띠·소식·기록 199, 319, 395 / 월드 표지·글 690 / 위젯·패널·대화 92, 94, 201 |
| `mod/route.js` | 띠·소식·기록 683, 739, 788 / 월드 표지·글 251, 256, 448 |
| `mod/saves.js` | 띠·소식·기록 292 |
| `mod/saves_ui.js` | 띠·소식·기록 141, 144, 153 / 위젯·패널·대화 127 |
| `mod/settings.js` | 띠·소식·기록 233, 289, 299 / 위젯·패널·대화 216 |
| `mod/shell.js` | 위젯·패널·대화 39, 57, 189 |
| `mod/spotlight.js` | 띠·소식·기록 460, 502 / 월드 표지·글 549 / 위젯·패널·대화 527 / 정지·전환 295 |
| `mod/status.js` | 월드 표지·글 233, 237 / 위젯·패널·대화 226, 245, 249 |
| `mod/story.js` | 띠·소식·기록 157, 188, 202 / 월드 표지·글 201, 242 / 위젯·패널·대화 117 / 정지·전환 113, 119 |
| `mod/tension.js` | 띠·소식·기록 52, 54, 238 / 월드 표지·글 634, 648, 653 / 위젯·패널·대화 121, 174, 244 |
| `mod/tension_pages.js` | 위젯·패널·대화 223 |
| `mod/tonight.js` | 위젯·패널·대화 31 |
| `mod/traitfx.js` | 월드 표지·글 14, 19 |
| `mod/traplock.js` | 띠·소식·기록 11, 17 / 월드 표지·글 22, 29, 42 |
| `mod/trapopt.js` | 띠·소식·기록 56 |
| `mod/tutor.js` | 띠·소식·기록 414, 665, 698 / 월드 표지·글 839, 841, 1228 / 위젯·패널·대화 121, 178, 701 / 정지·전환 336, 357, 369 |
| `mod/undo.js` | 위젯·패널·대화 186 |
| `mod/unlock_fx.js` | 띠·소식·기록 182 / 위젯·패널·대화 236 |
| `mod/whim.js` | 띠·소식·기록 50 / 월드 표지·글 22, 40, 48 |
| `mod/workercarry.js` | 월드 표지·글 74 |
| `view.js` | 월드 표지·글 173, 192, 195 |
