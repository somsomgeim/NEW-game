# 시장 비교 — 던전 디펜스·던전 경영·마왕 쪽 + 모바일 SD 디펜스 (2026-11-26)

조사 레인 산출물(조사 지도 `research/RESEARCH_MAP_2026-11-25.md` 01번 칸). 수치는 2026-11-25 밤에 모았다. 웹 조사와 문서 쓰기만 했고 게임 코드는 건드리지 않았다.
겹치지 않게 본 것: `TRENDING_GAMES_2026-11-13`(지금 뜨는 게임 전체), `DEMON_CASTLE_GENRE_2026-11-13`(장르 지도·마왕성 스토리 정체), `DUNGEON_MECHANICS_2026-11-13`(메커니즘). 이 문서는 **값·평가 수·판매·「무엇으로 팔렸나/욕먹었나」를 한 표로** 두는 일만 한다.

**표기**
- **[상점]** Steam 상점 페이지와 상점 API에서 직접 받은 값이다. 평가 수는 상점 페이지의 「모든 평가」(Steam 구매자, 모든 언어) 숫자다. 값은 정가다(할인 전, 미국 $ / 한국 ₩).
- **[평가글]** Steam 커뮤니티의 「가장 도움 됨」 상위 긍정·부정 평가(영어) 4~6개, 또는 App Store 한국 「가장 도움 됨」 평가 100개 가운데 1~2점·5점 글을 직접 읽고 줄인 것이다. 표본이 작아서 경향만 본다.
- **[보도]** 기사·보도자료. **[SteamSpy]** 소유자 범위 추정이다. 2018년 Steam 정책 변경 뒤로는 크게 틀릴 수 있어 참고로만 둔다. **[요약만]** 검색 요약으로만 보고 원문을 열지 못했다.
- 찾지 못한 칸은 「못 찾음」이다. 찜(위시리스트) 수는 개발사가 직접 밝힌 경우만 적었다.

---

## 0. 결론 5줄

1. **값은 1~3인 인디 기준 $9.99~$19.99(₩9,900~₩21,500)에 몰려 있다.** 이 장르에서 평가 수천 개 이상으로 크게 팔린 소규모 작품(Thronefall·Dome Keeper·Gnomes)은 모두 이 구간이다. Dungeons 4($49.99)처럼 큰 퍼블리셔 작품만 위에 있다. (값을 정하자는 말이 아니라 비교 구간이다.)
2. **이 장르가 욕먹는 이유는 거의 같다.** ① 몇 시간 뒤 같은 전략이 되풀이된다(Gnomes·Thronefall·Legend of Keepers·Dome Keeper) ② 성장이 노가다나 「+1 숫자」다(Dungeon Warfare 2·Rogue Tower) ③ 할 일이 없는 시간·꾸밈만 있는 콘텐츠(Dungeon Tycoon) ④ 게임을 멈추는 팝업과 너무 바쁜 화면(마왕성 스토리·Dungeon Village 2). ①~③은 재검토 문서의 R1~R3와 같은 병이고, ④는 HUD 문서(`HUD_UX_REFS_2026-11-26.md`)의 주제다.
3. **팔린 이유도 겹친다.** 「규칙은 간결한데 조합이 깊다」, 「다 끝낸 느낌의 완성된 작은 게임」, 「악당 쪽 시점 + 귀여운 몬스터」다. 큰 성공작(Thronefall 100만 장+, Dome Keeper 100만 명)은 모두 **두 겹(짓기+막기, 캐기+막기)이 한 시계 안에서 서로를 미는** 구조다.
4. **겹치는 위험 1순위는 이름이다.** 2026-10-05 iOS에 「**던전 컴퍼니: 마왕성 키우기**」(방치형)가 이미 나왔다. 우리 가제 「마왕성 키우기」와 글자가 같다. 카이로소프트 「마왕성 스토리」(한국어판 2025-11)는 줄기(마왕성·함정·몬스터·모험가·랭크 승급)가 우리와 같다.
5. **우리 차별점 후보는 셋이다.** 「한 칸씩 파는 미로가 곧 기지」, 「집사가 직접 줍는 손맛」, 「내가 고른 손님·갈래·명당으로 판마다 다른 던전」이다. 마지막 것은 ①번 욕(같은 전략 반복)에 대한 답이 되지만, 아직 만들고 있는 중이라 사람 플레이로 확인한 적은 없다.

---

## 1. 표 A — PC(Steam) 던전 디펜스·던전 경영·마왕 쪽

| 게임 (개발) | 출시 | 플랫폼 | 값 (US / KR) | Steam 평가 (수·긍정) | 판매·찜 추정 | 무엇으로 팔렸나 | 무엇으로 욕먹었나 |
|---|---|---|---|---|---|---|---|
| **마왕성 스토리** Demon Castle Story (Kairosoft) | Steam 2026-02-08. 모바일 일본 2025-08, 한국어 2025-11-25 | Win · iOS · Android · Switch 2 | $12.99 / ₩14,500. iOS 한국 ₩7,700 | 294 · 79% [상점] | 못 찾음. App Store 한국 4.92점(600개) | 몬스터 조합·함정 배치의 자유, 엉뚱한 몬스터, 「카이로 게임 중 최고」 [평가글] | 「2초마다 확인을 눌러야 한다」(이벤트 창), 「화면이 너무 바쁘다」, 터치 전제 조작, 느리고 쉬움 [평가글]. 앞 조사: 함정 시너지 없음·중반 반복 |
| **Dungeon Warfare** (Valsar) | 2015-11-04 | Win · Mac · Linux · 모바일 | $9.99 / ₩9,900 | 1,943 · 96% [상점] | 10만~20만 [SteamSpy] | 함정이 많고 각각 다르게 키움, 순수 디펜스의 깊이 [평가글] | 「판이 내 도구를 거스른다 — 새 함정이 그 판에서 쓸모가 없다」, 정해진 답이 있는 판 [평가글] |
| **Dungeon Warfare 2** (Valsar) | 2018-07-06 | Win · Mac · 모바일 | $14.99 / ₩15,500 | 1,136 · 89% [상점] | 10만~20만 [SteamSpy] | 손으로 만든 판 60개+ 와 끝없는 생성 던전, 함정 33종 [상점·앞 조사] | 「1편 레벨 팩 같다」, 「전략 대신 노가다 — 앞 판을 되풀이해 경험치를 모아야 다음 판을 깬다」, 방해하는 적이 너무 많음 [평가글] |
| **Dungeon Warfare 3** (Excidium·Valsar) | 2025-08-29 | Win · Mac | $18.99 / ₩20,500 | 700 · 78% [상점] | 못 찾음 | 다양한 보스전, 「더 많은 DW」 [평가글] | 2편보다 성장 트리가 얕음, 카드식 월드맵이 번거로움, 다 깨면 미궁 반복뿐 [평가글] |
| **Legend of Keepers** (Goblinz) | 1.0 2021-04-29 (앞서 해보기 2020-03) | Win · Mac · Linux · 콘솔 | $19.99 / ₩20,500 | 1,617 · 76% [상점] | 앞서 해보기 첫 달 3.3만 장+ [보도·URL 제목]. 1.0 첫 주 매출 $56.4만 [보도] | 악당 주인공 + 로그라이트, 방이 한 줄인 던전, 그림·목소리 [평가글] | 「최적 전략이 하나뿐」, 깊이·다양성 부족, 미완성 느낌에 DLC [평가글] |
| **Dungeons 4** (Realmforge / Kalypso) | 2023-11-09 | Win · 콘솔 | $49.99 / ₩59,000 | 1,224 · 85% [상점] | 20만~50만 [SteamSpy] | 시리즈를 다듬은 규모, 맵 편집기 [평가글] | 3편과 같고 새 콘텐츠가 적음, 진영끼리 시너지 없음, 약관 개인정보 조항 [평가글] |
| **Dungeon Tycoon** (Lunheim, 2인) | 2024-09-25 | Win · Mac | $14.99 / ₩16,500 | 1,497 · 78% [상점] | 10만~20만 [SteamSpy] | 던전을 꾸미고 숫자가 오르는 경영 [평가글] | 「데모 같다」, 「꾸밈 위주라 게임에 영향이 없다」, 「영업 시간에 할 일이 없어 최고 속도로 돌렸다」, 버그와 유료 DLC [평가글] |
| **War for the Overworld** (Brightrock) | 2015-04-02 | Win · Mac · Linux | $29.99 / ₩32,000 | 4,093 · 86% [상점] | 100만~200만 [SteamSpy] | 던전 키퍼의 정신적 후속작 [평가글] | 「느긋한 던전 관리가 아니라 손이 아주 많이 가는 게임」 [평가글] |
| **Evil Genius 2** (Rebellion) | 2021-03-30 | Win · 콘솔 | $39.99 / ₩41,000 | 7,580 · 68% [상점] | 50만~100만 [SteamSpy] | 악당 기지 짓기 풍자 [평가글] | 「캠페인 중반부터 슈퍼 요원이 내 방어를 무시한다」, 게으른 설계, 버그 [평가글] |
| **Orcs Must Die! 3** (Robot) | Steam 2021-07-23 | Win · 콘솔 | $29.99 / ₩31,000 | 5,004 · 86% [상점] | 200만~500만 [SteamSpy] | 함정 연쇄 손맛, 협동 [평가글] | 「2편의 비싼 DLC 같다」, 함정이 약하고 비쌈, 새 함정이 적음 [평가글] |
| **Dungeon Village 2** (Kairosoft) | Steam 2023-05-14 | Win · 모바일 · 콘솔 | $8.99 / ₩12,000 | 675 · 86% [상점] | 5만~10만 [SteamSpy] | 모험가 마을 키우기, 지켜보는 재미 [평가글] | 「팝업 알림이 너무 많고 게임을 멈춘다」, 모바일판을 그대로 옮김 [평가글] |
| **Dungeon of the Endless** (Amplitude) | 2014-10-27 | Win · Mac · 콘솔 | $11.99 / ₩12,900 | 6,603 · 87% [상점] | 100만~200만 [SteamSpy] | 「문 하나 열 때마다 한 턴」인 로그라이크 디펜스 [평가글] | 판 사이 튕김, 실행 때 광고 영상 [평가글] |

## 2. 표 B — 디펜스 인디(1~3인 또는 비슷한 규모) — 「어떻게 팔렸나」 기준점

| 게임 (개발) | 출시 | 플랫폼 | 값 (US / KR) | Steam 평가 (수·긍정) | 판매·찜 | 무엇으로 팔렸나 | 무엇으로 욕먹었나 |
|---|---|---|---|---|---|---|---|
| **Thronefall** (Grizzly Games, 2인) | 1.0 2024-10-11 (앞서 해보기 2023-08-02) | Win · Mac · Switch | $12.99 / ₩14,500 | 11,254 · 96% [상점] | 100만 장+ (2025-02) [보도] | 「단순한데 짓기 조합의 여지가 있다」, 값이 싸다 [평가글] | 「몇 시간 뒤 다 비슷하게 흘러간다」, 단점이 붙은 특전, 편의 기능 부족 [평가글] |
| **Dome Keeper** (Bippinbits, 2인) | 2022-09-27 | Win · Mac · Linux · 콘솔 | $17.99 / ₩19,500 | 11,988 · 93% [상점] | 출시 전 찜 18만~19만, 출시 직후 매출 100만 달러(같은 기사 안에서 「하루」·「첫 주」가 엇갈림) [보도]. 100만 명(2024-09) [보도] | 캐러 내려갔다 습격 전에 돌아오는 긴장, 음악 [평가글] | 「콘텐츠가 너무 적다 — 판마다 바뀌는 게 무기 선택뿐」, 「고리 자체가 얕다」 [평가글] |
| **Gnomes** (DYSTOPIAN, 2인) | 2025-04-04 | Win | $9.99 / ₩9,900 | 1,807 · 95% [상점] | 출시 때 찜 14,510, 총매출 $367,484 [보도] | 「완성된 게임 같다」, 간결한 규칙 [평가글] | 「웨이브마다 다시 옮기기 귀찮다」, 「몇 시간 재밌다가 같은 전략 반복」 [평가글] |
| **Rogue Tower** (Die of Death Games) | 2022-01-28 | Win | $14.99 / ₩15,500 | 4,392 · 80% [상점] | 매출 약 $170만 추정 [보도·추정 사이트] | 길이 계속 자라는 로그라이크 디펜스 [상점] | 「적 세기 패치로 재미가 빠졌다」, 「시간을 존중하지 않는다」, 「기술 트리가 +1 피해 줄 위주」 [평가글] |
| **Kingdom Rush 5: Alliance** (Ironhide, 큰 팀) | 2024-07-25 | Win · Mac · iOS · Android | $19.99 / ₩21,500. iOS ₩11,000 | 1,941 · 85% [상점] | 시리즈 6,300만 다운로드 [보도] | 시리즈 신뢰, 손그림 판 [평가글] | 「짧다」, 「시리즈 복붙」, 모바일은 영웅·타워 절반이 따로 유료 [평가글] |
| **Kingdom Rush 6: Genesis** (Ironhide) | 2026-09-24 | Win · Mac | $19.99 / ₩21,000 | 1,104 · 92% [상점] | 못 찾음 | 「판마다 고유한 장치와 기믹」, 어려움 [평가글] | 「여러 빌드로 시험하지 않은 판」, 최고 난이도를 다 깨야 여는 구조 [평가글] |

## 3. 표 C — 모바일 SD 디펜스 (겉모습 같은 결)

모바일은 Steam 평가가 없어서 App Store 한국 평점(평가 수)을 넣었다. 판매는 다운로드·매출 보도로 대신했다.

| 게임 (개발) | 출시 | 플랫폼 | 값 | App Store 한국 평점 (수) | 다운로드·매출 | 무엇으로 팔렸나 | 무엇으로 욕먹었나 |
|---|---|---|---|---|---|---|---|
| **운빨존많겜** (111퍼센트) | 2024-05-23 | iOS · Android | 무료(광고 제거·배속 구독) | 4.46 (80,714) | 누적 750만 다운로드·매출 1,200억 원+ (2025-04) [보도]. 한국 전략 장르 매출 1위 [보도] | 운에 맡긴 소환·합성 + 둘이 협동, 「신화」 소환 순간 [상점 화면·평가글] | 잠수·트롤 협동 상대, 높은 단계일수록 안 뜨는 확률, 서버 [평가글] |
| **랜덤 다이스: 디펜스** (111퍼센트) | 2019-08-29 | iOS · Android | 무료 | 3.89 (70,834) | 못 찾음(2021 1분기 유럽 매출 하락 보도만) [보도] | 주사위 소환·합성 디펜스 [상점 화면] | 네트워크 끊김, 맞지 않는 매칭, 협동 비매너 [평가글] |
| **러쉬 로얄** (MY.GAMES) | 2020-10-11 | iOS · Android | 무료 | 4.09 (2,391) | 누적 매출 $5억·다운로드 1억 500만 (2026-06 보도자료) [보도] | 카드 덱 + 합성 디펜스 대전 [상점 화면] | 「과금 없이 못 한다」, 광고, 「랜덤 다이스 복사」, 균형을 깨는 아이템 [평가글] |
| **냥코 대전쟁** (PONOS) | 2014-07-03 (한국 iOS) | iOS · Android · Switch | 무료 | 4.08 (15,783) | 1억 1천만 다운로드(2025-12) [보도]. 누적 매출 $7억+ [보도] | 단순한 전투, 엉뚱한 냥코, 긴 이야기·도감 [상점 화면·평가글] | 문의 응답이 느림(낮은 평가 자체가 100개 중 1개로 적음) [평가글] |
| **명일방주** (Hypergryph / Yostar) | 2020-01-15 (한국) | iOS · Android | 무료 | 4.21 (3,195) | 전 세계 약 $11억(2020-01~2023-11) [보도·요약만]. 일본만 $5억+ (2024-08) [보도] | 칸 배치 전략, 이야기·캐릭터 [평가글] | 캐릭터 세기 인플레이션, 새로 들어오기 어려움, 광고가 비호감 [평가글] |
| **던전메이커** (GameCoaster, 4인) | 2018-03-17 | iOS · Android | 유료 ₩6,600 | 4.22 (1,535) | 25만 다운로드·약 20억 원(2018 보도) [요약만] | 마왕 쪽 로그라이크 던전 짓기, 운명 카드 [상점 화면] | 「유료인데 과금 유도·배속까지 뽑기」, 노가다, 업데이트 너프 [평가글] |
| **킹덤 러쉬 5** (모바일판) | 2024-07-25 | iOS · Android | ₩11,000 + 영웅·타워 따로 | 4.86 (1,609) | 시리즈 6,300만 다운로드 [보도] | 시리즈 품질 [평가글] | 「하루 만에 끝난다」, 「Steam판보다 비싸다」, 확장·영웅 따로 결제 [평가글] |
| **던전 컴퍼니: 마왕성 키우기** (개인 개발자) | 2026-10-05 | iOS | 무료(가챠) | 평가 없음 | 못 찾음 | 「마왕성은 회사」 방치형, 간부 30종·몬스터 30종 [상점 설명] | 못 찾음 — **이름 겹침 확인용으로 넣었다** |

---

## 4. 겹치는 위험

| # | 위험 | 근거 | 우리에게 |
|---|---|---|---|
| W1 | **이름 「마왕성 키우기」가 이미 쓰였다** | App Store 「던전 컴퍼니: 마왕성 키우기」(2026-10-05, 방치형). 앞 조사: 「마왕성 스토리」, 「마왕의 딸 키우기」, 「마왕 슬라임 키우기」 | 가제를 바꿀 때 검색 결과에서 묻히지 않는 이름이 필요하다. 이름 결정은 사용자 몫이라 여기서는 위험만 적는다 |
| W2 | **줄기가 「마왕성 스토리」와 같아 보인다** | 마왕성 · 함정 · 몬스터 · 모험가 · 랭크 승급(★1~★5 시험) [앞 조사 `DUNGEON_MECHANICS` 1.5] | 상점 첫 화면 한 장에 「바위를 파서 만든 미로에 모험가가 줄줄이 걸린다」가 보여야 차이가 읽힌다. 카이로식 탑뷰 방·벽 구조와 다르다는 것이 그림으로 보여야 한다 |
| W3 | **「몇 시간 뒤 같은 전략」** | Gnomes·Thronefall·Legend of Keepers·Dome Keeper 부정 평가가 모두 이 말 | 재검토 R1~R3와 같은 병. 새 M1의 ③ 엮임·④ 갈래·⑤ 명당이 이 욕을 막으려는 장치다. 사람 플레이로만 판정할 수 있다 |
| W4 | **노가다·「+1」 성장** | DW2 「앞 판 반복으로 경험치」, Rogue Tower 「+1 피해 트리」·「적 세기 패치로 재미가 빠짐」 | 재검토 X1(숫자만 오르는 연구 빼기)·K8(적이 몰래 세지지 않음)과 같은 쪽. 지켜야 할 것을 남이 깨서 욕먹은 사례다 |
| W5 | **할 일 없는 시간·꾸밈만** | Dungeon Tycoon 「영업 시간에 할 일이 없다」·「꾸밈이 게임에 영향 없다」 | 기지 쪽(건물·꾸밈)이 방어에 꽂히지 않으면 같은 욕을 먹는다 → 재검토 R4·C5 |
| W6 | **팝업·바쁜 화면** | 마왕성 스토리 「2초마다 확인」·「화면이 너무 바쁘다」, Dungeon Village 2 「팝업이 게임을 멈춘다」 | `HUD_UX_REFS_2026-11-26.md`에서 우리 화면과 견줬다 |
| W7 | **시리즈 피로(우리는 아직 해당 없음)** | DW2·DW3·OMD3·Dungeons 4·KR5 모두 「전작과 같다」가 1순위 욕 | 첫 작이라 직접은 아니지만, 장이 넘어가도 「같은 걸 한 번 더」면 장마다 같은 욕을 받는다(재검토 끊김 ③) |
| W8 | **유료 + 과금** | 던전메이커·킹덤 러쉬 5 모바일 「유료인데 또 결제」 | 출시 방식은 M4 결정이다. 「한 번 사면 끝」인 마왕성 스토리는 낮은 평가가 거의 없었다(App Store 100개 중 0개) |
| W9 | **AI 사용 공개** | Steam 2025 신작의 약 20%가 생성형 AI 사용을 공개했다 [보도]. 1인 + AI 코드 게임 「HEXSTORM」은 출시 몇 시간 만에 AI 반대 평가로 긍정 55%까지 떨어졌다가 패치·값 인하 뒤 회복했다 [보도]. Farm TD는 리뷰에서 「AI 그림이 가장 먼저 눈에 띈다」는 지적을 받았다 [보도] | 상점의 AI 공개 문구와 첫 화면 그림 품질이 첫 평가를 좌우할 수 있다. 문구는 M4에서 정한다 |

## 5. 우리 차별점 (후보 — 근거와 함께)

| # | 차별점 | 비교작은 어떻게 하나 | 상태 |
|---|---|---|---|
| D1 | **한 칸씩 파는 미로 = 기지 = 던전** | DW·OMD·Kingdom Rush는 정해진 판 위에 놓는다. 마왕성 스토리는 벽으로 방을 나눈다. Dungeons 4·War for the Overworld는 RTS식 굴착이고 「손이 너무 간다」는 욕을 먹는다 | 있음(M0) |
| D2 | **집사가 직접 줍는 손맛(두두두) + 디펜스가 한 시계** | 경영형(Dungeon Tycoon·마왕성 스토리)은 「할 일 없음」·「확인 누르기」로 욕먹는다. 큰 성공작 Dome Keeper·Thronefall은 「손으로 하는 일 + 막기」가 한 시계다 | 있음(M0). 사용자 「많이 재밌어지긴 했어」 |
| D3 | **판마다 다른 던전 — 내가 고른 손님·갈래·명당** | 비교작의 1순위 욕이 「같은 전략 반복」이다(W3). Loop Hero·Hades식 「내가 부르는 위협」은 이 장르(던전 디펜스)에서 찾지 못했다(던전메이커 운명 카드가 가장 가깝다) | 만드는 중(새 M1 ①③④⑤). 확인 전 |
| D4 | **모바일 SD 그림 결을 PC 던전 디펜스에** | Steam 던전 쪽 비교작은 픽셀(DW·Legend of Keepers·마왕성 스토리, 상점 태그 Pixel Graphics) 아니면 3D(Dungeons·OMD)다. SD 2:1 쿼터뷰는 표 A에 없다 | 그림 마감은 M2로 미룸(재검토 5절) |

차별점 D1·D2는 이미 있는 것이고, D3은 「팔린 이유 + 욕먹은 이유」를 함께 노리는 자리라 가장 크지만 가장 불확실하다.

---

## 6. 찾지 못한 것

- 찜(위시리스트) 수: Dome Keeper·Gnomes 외에는 못 찾음. 마왕성 스토리·Dungeon Tycoon·Dungeon Warfare 3의 판매 수도 못 찾음.
- SteamSpy 범위는 일부가 평가 수와 어긋난다(예: 마왕성 스토리 0~2만인데 평가 294개). 그래서 표에서 마왕성 스토리·DW3·KR6의 SteamSpy 값은 뺐다.
- Thronefall·Kingdom Rush 6의 정확한 개발 기간과 모바일 게임별 국가 매출은 못 찾음.
- 트릭컬 리바이브·쿠키런 킹덤은 디펜스가 아니라서 이 표에서 뺐다(HUD 문서에서 겉모습만 비교).
- 평가글은 「가장 도움 됨」 상위 몇 개만 읽었다. 전체 평가를 세어 분류한 것이 아니다.

## 7. 출처

Steam 상점(값·출시일·평가 수, 2026-11-25 수집): [마왕성 스토리](https://store.steampowered.com/app/4212210/) · [Dungeon Warfare](https://store.steampowered.com/app/355980/) · [Dungeon Warfare 2](https://store.steampowered.com/app/698540/) · [Dungeon Warfare 3](https://store.steampowered.com/app/3419220/) · [Legend of Keepers](https://store.steampowered.com/app/978520/) · [Dungeons 4](https://store.steampowered.com/app/1643310/) · [Dungeon Tycoon](https://store.steampowered.com/app/2400770/) · [War for the Overworld](https://store.steampowered.com/app/230190/) · [Evil Genius 2](https://store.steampowered.com/app/700600/) · [Orcs Must Die! 3](https://store.steampowered.com/app/1522820/) · [Dungeon Village 2](https://store.steampowered.com/app/1983710/) · [Dungeon of the Endless](https://store.steampowered.com/app/249050/) · [Thronefall](https://store.steampowered.com/app/2239150/) · [Dome Keeper](https://store.steampowered.com/app/1637320/) · [Gnomes](https://store.steampowered.com/app/3133060/) · [Rogue Tower](https://store.steampowered.com/app/1843760/) · [Kingdom Rush 5](https://store.steampowered.com/app/2849080/) · [Kingdom Rush 6](https://store.steampowered.com/app/4259190/)

Steam 평가글(가장 도움 됨 상위, 영어): `https://steamcommunity.com/app/<위 appid>/negativereviews/?browsefilter=toprated` 와 `.../positivereviews/...` — 예: [마왕성 스토리 부정](https://steamcommunity.com/app/4212210/negativereviews/?browsefilter=toprated&filterLanguage=english) · [DW2 부정](https://steamcommunity.com/app/698540/negativereviews/?browsefilter=toprated&filterLanguage=english) · [Dungeon Tycoon 부정](https://steamcommunity.com/app/2400770/negativereviews/?browsefilter=toprated&filterLanguage=english) · [Gnomes 부정](https://steamcommunity.com/app/3133060/negativereviews/?browsefilter=toprated&filterLanguage=english) · [Thronefall 부정](https://steamcommunity.com/app/2239150/negativereviews/?browsefilter=toprated&filterLanguage=english) · [Dome Keeper 부정](https://steamcommunity.com/app/1637320/negativereviews/?browsefilter=toprated&filterLanguage=english) · [Rogue Tower 부정](https://steamcommunity.com/app/1843760/negativereviews/?browsefilter=toprated&filterLanguage=english) · [Dungeon Village 2 부정](https://steamcommunity.com/app/1983710/negativereviews/?browsefilter=toprated&filterLanguage=english)

SteamSpy: `https://steamspy.com/app/<appid>` (예: [Dungeon Warfare 2](https://steamspy.com/app/698540))

App Store 한국(평점·평가 수·화면, iTunes 검색 API로 수집): [운빨존많겜](https://apps.apple.com/kr/app/id6482291732) · [랜덤 다이스](https://apps.apple.com/kr/app/id1462877149) · [러쉬 로얄](https://apps.apple.com/kr/app/id1526121033) · [냥코 대전쟁](https://apps.apple.com/kr/app/id848091833) · [명일방주](https://apps.apple.com/kr/app/id1473903308) · [던전메이커](https://apps.apple.com/kr/app/id1359652100) · [킹덤 러쉬 5](https://apps.apple.com/kr/app/id1622869542) · [마왕성 스토리](https://apps.apple.com/kr/app/id6749560544) · [던전 컴퍼니: 마왕성 키우기](https://apps.apple.com/kr/app/id6803359326). 평가글은 `https://itunes.apple.com/kr/rss/customerreviews/id=<id>/sortby=mosthelpful/json`

판매·매출 보도:
- Thronefall 100만 장·2인 — [Games Market](https://www.gamesmarket.global/indie-hit-thronefall-sells-over-one-million-copies-588b03986d04328e71544cbcb1d1b454/)
- Dome Keeper 찜·첫 주 — [How To Market A Game](https://howtomarketagame.com/2022/10/17/how-dome-keeper-achieved-a-million-dollar-launch/), 100만 명 — [GamingOnLinux](https://www.gamingonlinux.com/2024/09/dome-keeper-hits-1-million-players-multiplayer-and-modding-support-to-come)
- Gnomes 찜·매출 — [How To Market A Game](https://howtomarketagame.com/2025/08/13/gnomes-tower-defense-with-10-month-dev-time-hits-367484/), [GamesRadar](https://www.gamesradar.com/games/strategy/2-devs-spent-10-months-making-a-roguelike-tower-defense-game-and-its-soaked-up-over-usd360-000-on-steam-as-players-construct-impossibly-dense-labyrinths-for-the-gnome-gods)
- Legend of Keepers — [GamingOnLinux 2020-03](https://gamingonlinux.com/2020/03/legend-of-keepers-from-goblinz-studio-manages-to-sell-over-33k-copies-in-less-than-a-month), [GameDiscover](https://newsletter.gamediscover.co/p/in-depth-how-legend-of-keepers-hit)
- Rogue Tower 매출 추정 — [games-stats](https://games-stats.com/steam/game/rogue-tower/)
- Kingdom Rush 시리즈 6,300만 — [PocketGamer.biz](https://www.pocketgamer.biz/ironhide-co-founder-pablo-realini-talks-kingdom-rush-5-and-premiums-place-in-2024), [GamesPress](https://www.gamespress.com/Kingdom-Rush-Series-Headlines-Steam-Tower-Defense-Fest)
- 운빨존많겜 — [Sensor Tower](https://sensortower.com/ko/blog/Lucky-Defense-has-become-the-highest-grossing-Korean-strategy-game), [바이라인네트워크 2025-04](https://byline.network/2025/04/15-443/)
- 랜덤 다이스·러쉬 로얄 2021 — [Sensor Tower](https://sensortower-china.com/blog/2021-q1-unified-top-5-tower%20defense%20games-revenue-europe-6012932d241bc16eb85e0db8) [요약만]; 러쉬 로얄 $5억 — [Game Developer 보도자료](https://www.gamedeveloper.com/press-release/rush-royale-achieves-500-million-in-lifetime-revenue)
- 냥코 대전쟁 — [Anime News Network 2025-12](https://www.animenewsnetwork.com/press-release/2025-12-26/the-battle-cats-celebrates-110-million-downloads-worldwide/.232521), [WN Hub](https://wnhub.io/news/finance/item-44495)
- 명일방주 — [Sensor Tower](https://sensortower.com/ja/blog/arknights-and-yostar-strengths) [요약만], [GameBusiness.jp](https://www.gamebusiness.jp/article/2024/10/08/23561.html)
- 던전메이커 2018 — [엑스포츠뉴스](https://www.xportsnews.com/article/985562) [요약만]
- AI 공개 비율 — [Tom's Hardware](https://www.tomshardware.com/video-games/pc-gaming/1-in-5-steam-games-released-in-2025-use-generative-ai-up-nearly-700-percent-year-on-year-7-818-titles-disclose-genai-asset-usage-7-percent-of-entire-steam-library); HEXSTORM — [WN Hub](https://wnhub.io/news/Generative_AI/item-51792); Farm TD — [Niche Gamer](https://nichegamer.com/reviews/farm-td-review) [요약만]

## ROADMAP 반영 칸
- W1(이름) → M4 출시 준비(상점·이름) 전에 사용자 결정. W3~W5 → 새 M1 관문 「두 번 한 판의 던전이 다르게 생겼는가」와 같은 축. W6 → `HUD_UX_REFS_2026-11-26.md`. W9 → M4 상점 문구.
