# 제작 규모 — 비슷한 규모 인디 던전·디펜스 게임이 출시까지 만든 양과 우리 9장 계획 (2026-11-26)

조사 레인 산출물(조사 지도 `research/RESEARCH_MAP_2026-11-25.md` 12번 칸).
겹치지 않게 본 것: `AI_GAMEDEV_PITFALLS_2026-11-17`(재미 검증 전 넓히기의 위험·AI 작업 함정). 여기서는 **양(장·적·함정·시간)과 기간**만 본다.
우리 계획의 근거: `design/PROGRESSION_SPINE_2026-11-25.md`(장별 표), `ROADMAP.md` 3장(M2~M6), `design/GAME_FUNDAMENTALS_REVIEW_2026-11-25.md` 4~5절(3막 9장·새 M1).

**표기:** 링크가 붙은 줄은 이번에 열었거나 상점·평가를 직접 읽었다. **[요약만]**은 검색 요약으로만 봤다. 「못 찾음」은 찾지 못한 칸이다. **이 문서의 숫자는 남의 게임 사실이고, 우리 목표 숫자가 아니다.**

---

## 0. 결론 5줄

1. **1~2인 팀이 크게 성공한 디펜스 게임은 「두 겹」짜리 작은 게임이었다.** Thronefall(2인, 짓기+막기, 10판), Dome Keeper(2인, 캐기+막기, 여가 6개월 + 전업 8개월 계획), Gnomes(2인, 배치+농사, 약 10개월)다. 모두 출시 뒤 「콘텐츠가 적다」·「몇 시간 뒤 비슷하다」는 욕을 들었지만 그래도 크게 팔렸다.
2. **손으로 만든 판이 많은 작품은 대개 큰 팀이거나 시리즈 후속작이다.** Kingdom Rush 5(22~25판·영웅 15~16·탑 17~18, 큰 스튜디오), Dungeon Warfare 2(손 판 60개+·함정 33종, 1편 3년 뒤 후속). 소규모 첫 작은 **생성 판**(Gnomes·Rogue Tower·DW2 끝없는 던전)이나 **적은 판 + 깊은 규칙**(Thronefall 10판)으로 양을 대신했다.
3. **우리 계획은 비교작보다 겹이 많다.** 디펜스 + 기지 경제 + 집사 손 조작 + 연구 + 9장 이야기 + 공격 판(3장~) + 월드맵·다른 마왕성 + 회차, 그 뒤 M5 샌드박스·M6 온라인이다. 비교작 가운데 이만큼 겹을 첫 출시에 낸 1~3인 사례는 **찾지 못했다.**
4. **AI를 쓴 1인 사례는 아직 작다.** 코드 전부를 AI 도움으로 쓴 HEXSTORM은 약 1,000시간에 첫 주 약 1,200장이었고, AI 반대 평가로 한때 긍정 55%까지 떨어졌다. 다른 사례(Curve Clash)의 교훈은 「가장 좋았던 결정은 만들지 않기로 한 것들」, 「싱글 한 모드로 재미부터」였다.
5. **줄일 곳 제안(4절):** ① 공격 판·월드맵을 출시 범위 밖(M5)으로 ② 장마다 「새 것 꾸러미」 틀을 하나로 고정 ③ 판은 손으로 그리지 않고 규칙(바위 속 지도 함수)으로 ④ 함정 종류 수보다 갈래·엮임으로 깊이 ⑤ 1막(1~3장)을 먼저 내는 출시 경로를 사용자 결정 후보로. 모두 「안」이고 숫자 목표는 없다.

---

## 1. 비슷한 규모 작품이 만든 양

| 게임 | 팀 | 개발 기간 | 출시 때 콘텐츠 | 길이·되풀이 | 결과 | 출처 |
|---|---|---|---|---|---|---|
| **Gnomes** (턴제 로그라이크 디펜스) | 2인(아트·디자인·음악 1, 엔진·디자인 1) | 약 10개월(2024-06 → 2025-04-04). 돈 약 $700(등록비·캡슐 그림, 인건비 제외) | 생성 바이옴, 유물, 작물 인접 보너스. 판·적·유닛 수는 못 찾음. 출시 때 영어만 | 「몇 시간 재밌다가 같은 전략」 [평가글] | 출시 때 찜 14,510, 총매출 $367,484. Steam 1,807개 95% | [How To Market A Game](https://howtomarketagame.com/2025/08/13/gnomes-tower-defense-with-10-month-dev-time-hits-367484/), [GamesRadar](https://www.gamesradar.com/games/strategy/2-devs-spent-10-months-making-a-roguelike-tower-defense-game-and-its-soaked-up-over-usd360-000-on-steam-as-players-construct-impossibly-dense-labyrinths-for-the-gnome-gods), [Steam](https://store.steampowered.com/app/3133060/) |
| **Dome Keeper** (캐기 + 막기) | 2인 전업(코드·디자인 1, 그림 1) + 음악 외주 | 여가 약 6개월 + 전업 8개월 계획. Steam 페이지 2021-05 → 출시 2022-09-27 | 판·적 수 못 찾음. 20개 언어 | 「콘텐츠가 너무 적다 — 판마다 바뀌는 게 무기 선택뿐」 [평가글] | 출시 전 찜 18만~19만, 100만 명(2024-09). Steam 11,988개 93% | [How To Market A Game](https://howtomarketagame.com/2022/10/17/how-dome-keeper-achieved-a-million-dollar-launch/), [GamingOnLinux](https://www.gamingonlinux.com/2024/09/dome-keeper-hits-1-million-players-multiplayer-and-modding-support-to-come), [Steam 평가](https://steamcommunity.com/app/1637320/negativereviews/?browsefilter=toprated&filterLanguage=english) |
| **Thronefall** (짓기 + 막기) | 2인 | 시작 시점 못 찾음. 앞서 해보기 2023-08-02(4판) → 1.0 2024-10-11(10판) | 10판, 판마다 새 건물 2·새 적 2~4·가끔 보스(팬 위키) | 「몇 시간 뒤 다 비슷하게 흘러간다」 [평가글] | 100만 장+(2025-02). Steam 11,254개 96% | [Games Market](https://www.gamesmarket.global/indie-hit-thronefall-sells-over-one-million-copies-588b03986d04328e71544cbcb1d1b454/), [팬 위키 맵](https://throne-fall.github.io/game-content/maps), [GamesPress](https://www.gamespress.com/The-full-version-of-indie-super-hit-Thronefall-is-out-on-PC-Switch) [요약만] |
| **Loop Hero** (덱 + 자동 전투) | 핵심 4 + 도움 4 | 약 1.5년(2019 게임잼 → 2021-03-04) | 원 계획 보스 4. 카드·적 수는 못 찾음. 특성은 개발 ⅔ 지점, 보스 특전은 막판, 도적은 출시 직전 주에 넣어 버그가 많았음 | — | 첫 주 50만 장. 출시 전후 크런치 | [Game Developer 포스트모템](https://www.gamedeveloper.com/design/postmortem-loop-hero), [GameSpot](https://gamespot.com/articles/loop-hero-sells-half-a-million-copies-in-first-week-more-content-coming/1100-6488798/) |
| **Dungeon Tycoon** (던전 경영 + 디펜스) | 2인 | 못 찾음 | 꾸밈 물건 위주 [평가글] | 「데모 같다」, 「꾸밈이 게임에 영향 없다」, 「할 일이 없다」 [평가글] | Steam 1,497개 78% | [ModDB](https://www.moddb.com/company/lunheim), [Steam 평가](https://steamcommunity.com/app/2400770/negativereviews/?browsefilter=toprated&filterLanguage=english) |
| **던전메이커** (모바일, 마왕 쪽 던전 짓기) | 4인 신생사 | 못 찾음 | 마왕 10명(상점 화면 문구) | 「3일 재밌고 나머지는 노가다」 [평가글] | 2018 기준 25만 다운로드·약 20억 원 | [엑스포츠뉴스](https://www.xportsnews.com/article/985562) [요약만], [App Store](https://apps.apple.com/kr/app/id1359652100) |
| **Dungeon Warfare 2** (함정 디펜스) | 팀 크기 못 찾음(iOS 개발자 이름은 개인) | 1편(2015) 뒤 약 3년 | 손 판 60개+ + 끝없는 생성 던전, 함정 33종(함정마다 특성 8) | 「1편 레벨 팩 같다」, 「노가다」 [평가글] | Steam 1,136개 89% | [Steam](https://store.steampowered.com/app/698540/), [앞 조사 `DUNGEON_MECHANICS` 4.2] |
| **Legend of Keepers** | 못 찾음 | 못 찾음(Goblinz의 「2년」 포스트모템은 다른 작품 Robothorium 것 — 혼동 주의) | DLC 한 꾸러미 = 몬스터 10·함정 3·미션 5. 무료 업데이트 한 번 = 몬스터 5·함정 3 | 「최적 전략 하나」 [평가글] | 앞서 해보기 첫 달 3.3만 장+ | [Game Developer 보도자료](https://www.gamedeveloper.com/press-release/legend-of-keepers-feed-the-troll-dlc-delivers-new-monsters-missions-to-pc-today), [SteamDB 패치](https://steamdb.info/patchnotes/6621111) [요약만] |
| **마왕성 스토리** (Kairosoft) | 스튜디오(인원 못 찾음) | 못 찾음 | 함정 18종, 랭크 ★1~★5 [앞 조사] | 1회차 약 10시간 [앞 조사], App Store 평가 「1회차 14시간」 | Steam 294개 79% | [앞 조사 `DUNGEON_MECHANICS` 1.2·1.5], [App Store](https://apps.apple.com/kr/app/id6749560544) |
| (큰 팀 기준점) **Kingdom Rush** 1편 / 5편 / 6편 | Ironhide 스튜디오 | 5편 「2.5년」은 플레이어 평가글 주장 [약함] | 1편 캠페인 12판 / 5편 22~25판·영웅 15~16·탑 17~18 / 6편 18판 | 5편 「짧다」 [평가글] | 시리즈 6,300만 다운로드 | [Game Developer](https://www.gamedeveloper.com/design/kingdom-rush---the-wonderful-campaign-level-design), [Apptopia](https://apptopia.com/ios/app/1622869542/about) [요약만], [Ironhide](https://www.ironhidegames.com/News/Details/487) [요약만] |

### 1.1 AI를 쓴 사례

| 사례 | 팀·AI 쓰임 | 기간 | 결과·교훈 | 출처 |
|---|---|---|---|---|
| **HEXSTORM: Tears of Arcadia** (하늘 요새 지키기 전략) | 1인. 코드 전부를 AI 도움으로 | 약 1,000시간 | 2026-08-03 Steam 출시(심사로 5주 연기). 첫날 250장, 주말까지 1,200장, 첫 주 총매출 $11.1천. 출시 몇 시간 만에 AI 반대 평가로 긍정 55% → 패치·값 인하 뒤 「대체로 긍정적」. 난이도·값 지적 | [WN Hub](https://wnhub.io/news/Generative_AI/item-51792)(2차 보도) |
| **Curve Clash** (실시간 대전 뱀 게임, 디펜스 아님) | 1인(직장인). ChatGPT → Cursor → Claude 순으로 코드. 디자인·수치·결정은 본인 | 7개월 미만 | 「가장 좋았던 결정은 만들지 않기로 한 것들」, 「멀티부터 하지 말고 싱글 한 모드로 재미부터」, 「AI 도구를 자주 바꾸지 말 것」 | [PocketGamer.biz](https://www.pocketgamer.biz/ai-was-my-engineering-team-not-my-creative-director/) |
| **CODEX MORTIS** | 「코드·그림·음악 100% AI」 표방 | 못 찾음 | 2026-03 앞서 해보기. 판매 못 찾음 | [Cinevva](https://app.cinevva.com/news/2026-03-22-solo-devs-shipping-games-with-ai) [요약만] |
| 업계 맥락 | Steam 2025 신작의 약 20%가 생성형 AI 사용 공개(공개는 자율이라 바닥값) | — | — | [Tom's Hardware](https://www.tomshardware.com/video-games/pc-gaming/1-in-5-steam-games-released-in-2025-use-generative-ai-up-nearly-700-percent-year-on-year-7-818-titles-disclose-genai-asset-usage-7-percent-of-entire-steam-library) |

AI로 **디펜스·던전 게임을 크게 판** 1~3인 사례는 찾지 못했다.

---

## 2. 우리 계획의 양 (문서에서 옮김)

| 축 | 계획 | 근거 |
|---|---|---|
| 장 | 9장(3막). 1장 10일 안팎, 2~9장은 장마다 7~9일 | ROADMAP 2.95, Y-366 ③ |
| 함정 | 1장 9종 → 9장 23종 | 척추 2.1 |
| 몬스터 | 5종 → 15종 | 척추 2.1 |
| 적(직업) | 1장 4 → 9장 18. 새 M1에서 1장에 새 동사 직업 3~4를 당김 | 척추 2.1, 재검토 N5 |
| 보스 | 장마다 승급전(이름 있는 적·3인조 등), 9장 왕국 연합 | 척추 3절 |
| 기지 | 건물·자원 사슬·연구·자동화(장마다 늘어남) | 척추 2.1, ECON_BASE_V4 |
| 그 밖의 겹 | 3장부터 공격 판, 월드맵·다른 마왕성 2·옛 마왕성 되찾기·엔딩, 사천왕 재회, 회차 | 척추 3절·5.2, 재검토 4.2 |
| 새 M1 겹 | 내일의 손님 · 엮임 · 갈래 · 명당 · 새 동사 적 | `M1_LOOP_PLAN` |
| 길이 | M3 관문 「엔딩까지 10시간」 | ROADMAP 3장 M3 |
| 출시 뒤 | M5 샌드박스(왕국 4·성역·공격 판 엔진), M6 비동기 온라인 | ROADMAP M5·M6 |
| 그림 | 장마다 새 함정·몬스터·직업·보스 그림 + 판 그림. 그림 마감은 M2로 미룸 | 재검토 5절 |

## 3. 견주기

| 축 | 우리 | 비교작 | 읽기 |
|---|---|---|---|
| 겹 수 | 디펜스·기지·손 조작·연구·이야기·공격 판·월드맵·회차 | Thronefall 2(짓기·막기), Dome Keeper 2(캐기·막기), Gnomes 2(배치·농사), Loop Hero 2(덱·자동 전투) | 비교작보다 많다. 겹이 많을수록 겹 사이 이음(재검토 R4 「기지가 방어에 돈만 준다」)이 비고 테스트할 조합이 는다 |
| 손 판 vs 규칙 판 | 장마다 넓어지는 한 판(바위 속 지도 함수, 척추 7절 7) | 소규모 첫 작은 생성(Gnomes·Rogue Tower) 또는 적은 손 판(Thronefall 10). 손 판 다수는 큰 팀·후속작(KR·DW2) | 우리는 이미 「규칙 판」 쪽이라 유리하다. 장마다 손으로 판을 그리지 않는 한 판 수가 비용이 아니다 |
| 함정·적 종류 | 함정 23·몬스터 15·직업 18 | 마왕성 스토리 함정 18, DW2 함정 33(후속작), Legend of Keepers DLC 한 꾸러미 = 몬스터 10·함정 3 | 종류 수 자체는 장르 안이다. 문제는 종류마다 그림·동작·판정·시험이 붙는 것이다. 종류가 「같은 일을 하는 물건」이면(재검토 R2) 수가 늘어도 깊이가 안 는다 |
| 길이 | 엔딩까지 10시간 | 마왕성 스토리 1회차 10~14시간. Thronefall·Gnomes·Dome Keeper는 「몇 시간 뒤 반복」 욕 | 10시간 자체는 장르 안. 다만 비교작의 욕은 「길이가 짧다」가 아니라 「몇 시간 뒤 같은 것」이다 |
| 출시 방식 | M4 한 번 출시 → M5·M6 업데이트 | Thronefall·Legend of Keepers·Dungeon of the Endless는 앞서 해보기로 작게 먼저. Gnomes는 지원 부담 때문에 앞서 해보기를 하지 않았다 | 둘 다 성공 사례가 있다. 결정은 사용자 몫 |
| AI | 코드·그림·글 모두 AI 레인 | AI로 디펜스를 크게 판 사례 못 찾음. HEXSTORM은 AI 반대 평가를 맞음 | 양을 늘릴 수 있는 쪽은 코드·글. 그림은 일관성 문제(`AI_GAMEDEV_PITFALLS` 2.5)와 첫인상 위험(시장 문서 W9)이 남는다 |

---

## 4. 줄일 곳 제안 (모두 「안」 — 결정은 사용자, 숫자 목표 없음)

| # | 안 | 근거 | 깎는 것 | 지키는 것 |
|---|---|---|---|---|
| P1 | **공격 판(3장~)·월드맵·다른 마왕성을 본편 출시 범위에서 빼고 M5로 미루는 안.** 본편은 「지키는 쪽」 9장으로 닫는다 | 비교작 어디에도 첫 출시에 「막기 + 치기」 두 판을 다 낸 1~3인 사례가 없다(3절 겹 수). M5-2 「공격 판 엔진」이 이미 따로 있다 | 이야기 3막 「마왕 대 마왕」의 일부(척추 3절 7~9장), 「세상」 막의 공격 판 | 막는 맛·지키는 맛(디펜스가 주인공, 기둥 1) |
| P2 | **장마다 「새 것 꾸러미」 틀을 하나로 고정한다** — 예: 「새 함정 또는 몬스터 · 새 직업 · 새 명당 · 시험 보스」 칸이 정해진 틀(칸마다 몇 개인지는 정하지 않음) | Thronefall 판마다 새 건물 2·새 적 2~4·가끔 보스, KR 판마다 새 적 1~2(레벨 문서 1.2). 척추 R2(「승급마다 새 장난감 ≥ 1」)와 같은 방향을 「상한 없는 목록」이 아니라 「틀」로 | 장마다 자유롭게 더 넣기 | 계속할 이유(승급마다 새 것). 꾸러미 크기는 PM·사용자가 정할 세부 |
| P3 | **판은 계속 규칙으로 만든다(손 판 없음)** | 척추 7절 7(바위 속 지도 함수), 레벨 문서 L13. 소규모 첫 작이 양을 대신한 방식 | 장마다 손으로 꾸민 특별한 판 | 「두 번 한 판이 다르다」(새 M1 관문) |
| P4 | **함정·몬스터 종류 수보다 갈래·엮임으로 깊이를 낸다** — 23·15를 그대로 다 그리기 전에 「같은 일을 하는 종류」를 갈래로 접을 수 있나 먼저 본다 | 재검토 R2·C3·X2(Lv 사다리 → 갈래), 시장 문서 W4(Rogue Tower 「+1 트리」, LoK 「최적 하나」). 종류마다 그림·동작이 붙는다 | 도감 수 | 키우는 맛(갈래 고르기), 어느 축에 몰아도 강해짐(Y-333) |
| P5 | **1막(1~3장)을 먼저 내는 출시 경로를 사용자 결정 후보로 올린다** | Thronefall 앞서 해보기 4판 → 1.0 10판, Legend of Keepers·Dungeon of the Endless도 앞서 해보기. 반대로 Gnomes는 지원 부담 때문에 안 함 | 「완성된 게임」 첫인상(Gnomes 긍정 평가 1순위가 「완성된 게임 같다」) | 사람 피드백을 일찍 받음 |
| P6 | **M5·M6는 본편 판정 뒤에만 설계·구현** | 이미 로드맵 순서. 다시 적는 까닭: 1인 + AI 사례들의 교훈이 「만들지 않기로 한 것들」(Curve Clash) | 없음 | 본편 집중 |
| P7 | **그림 양을 먼저 잰다** | 그림이 종류 수에 곱으로 붙는다. 이번 조사 범위 밖 — 우리 기록(원화·동작 한 장에 든 시간)으로 따로 재야 한다 | — | 판단 근거 |

**P1~P5는 서로 독립이다.** 하나만 골라도 된다. 가장 효과가 클 것은 P1(겹 하나를 통째로 뺌)이고, 가장 위험이 작은 것은 P3(이미 그 길)이다.

---

## 5. 찾지 못한 것

- 비교작 대부분의 **출시 때 적·함정·판 수**(Gnomes·Dome Keeper·Thronefall 건물 수 등). 포스트모템이 숫자를 거의 적지 않았다.
- Thronefall·Dungeon Tycoon·Legend of Keepers·마왕성 스토리의 개발 기간과 인원.
- AI로 디펜스·던전 게임을 만들어 크게 판 1~3인 사례.
- 우리 쪽 실측(함정 한 종류를 그림·동작·판정·시험까지 넣는 데 든 시간). 이것이 있어야 9장 양을 기간으로 바꿀 수 있다.

## ROADMAP 반영 칸
- P1·P5 → M2·M4 범위 결정(사용자 질문 후보). P2 → 척추 R2와 장 표(척추 7절 1)의 칸 틀. P3 → 이미 척추 7절 7. P4 → 재검토 C3·X2와 같은 줄, M2 장 표를 짤 때. P7 → PM 실측 일감.
