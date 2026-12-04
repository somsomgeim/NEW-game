# 캐릭터 등록부 색인 — 그림 진행판

- 캐릭터마다 파일 하나: `docs/characters/<분류>_<id>.md`. 형식·원칙은 [RULES.md](RULES.md), 프로젝트 지도는 [../HUB.md](../HUB.md).
- **그림 진행 표시:** ○ = 이번 규격(f4 A 화풍 SD·조각 구조)으로 그린 정본이 파일의 `그림 …:` 칸에 등록됨 / △ = 예전 그림(후보·시트·시험본)만 있음, 경로는 파일의 `기존 그림:` 칸 / – = 없음.
- **고치는 법:** 그림이 정본으로 정해지면 ① 캐릭터 파일의 `그림 시트/필드/조각/초상:` 칸에 경로 ② 이 표의 해당 칸을 ○ ③ `assets/manifest.json` 한 줄 — 셋을 같은 턴에 고친다(HUB.md 4장 체크리스트).
- 상태: confirmed = 외형 근거가 사용자 확정·추천대로 그림에 있음 / candidate = PM 설정(11-15) 또는 사용자 판정 전.
- 마지막 정비: 2026-11-16 (11-16 밤 그림 정본 등록: 필드·조각 ○ — 후보, 사용자 확정 전. E1 몬스터·E2 모험가/보스/이름 있는 적/사천왕/NPC. 메인(벨·라카즈엘 등)은 E3 대기). 같은 날 E3 주인공 포즈 등록: 라카즈엘·벨 조각 ○(채집 팔·곡괭이·업힌 벨), 대기 필드는 E3 대상 아님이라 △ 유지.

**합계:** 파일 71개 · confirmed 17 · candidate 54 · 필드 그림이 필요한 캐릭터 68 · 필드 그림 장수 추정 전체 401장 / 오늘 밤 1차(대표 대기·쓰러짐·무기 조각) 178장

## 주인공·메인 (5)

| id | 이름 | 역할 | 상태 | 시트 | 필드 | 조각 | 초상 | 그림 장수(전체/1차) |
|---|---|---|---|:-:|:-:|:-:|:-:|:-:|
| [`bel`](main_bel.md) | 녹스벨리온(애칭 벨) | 지켜야 할 대상. 모험가에게 업혀 나가면(납치) 게임오버 | confirmed | △ | △ | ○ | △ | 14/2 |
| [`rakazuel`](main_rakazuel.md) | 라카즈엘 | 주인공·플레이어·집사. WASD로 걷고 자동 사격·충격파·손으로 싸우며 밤에 짓고… | confirmed | △ | △ | ○ | △ | 11/2 |
| [`grammon`](main_grammon.md) | 말하는 마검 그람몬(가칭) | 벨의 무기이자 말하는 동료. 전투 중 짧은 대사·힌트·위험 경고 | confirmed | △ | – | – | △ | 5/2 |
| [`demonlord_orig`](main_demonlord_orig.md) | 녹스벨리온(저주 전, 남자) | 저주 전의 귀족풍 미남 마왕. 회상·초상·원화에만 쓴다 | confirmed | – | – | – | – | — |
| [`goddess`](main_goddess.md) | 여신(이름 없음) | 100년에 한 번 강림해 소원 하나를 들어준다. 「귀여워지는 축복」을 내린 장본인 | candidate | – | – | – | – | — |

## 사천왕 (3)

| id | 이름 | 역할 | 상태 | 시트 | 필드 | 조각 | 초상 | 그림 장수(전체/1차) |
|---|---|---|---|:-:|:-:|:-:|:-:|:-:|
| [`shizuka`](shitennou_shizuka.md) | 검귀 시즈카 | 결투 방 경비. 강한 모험가 한 명을 1:1로 막는다 | confirmed | △ | ○ | ○ | – | 3/3 |
| [`brongar`](shitennou_brongar.md) | 철갑의 브론가르 | 돌격대장. 굴착 값 절반, 벽을 부숴 방을 넓힌다 | confirmed | △ | ○ | ○ | – | 5/3 |
| [`mirage`](shitennou_mirage.md) | 환영의 미라주 | 소문 조작·세뇌. 의뢰 후보 +1, 경계도 한 칸 내림 | confirmed | △ | ○ | ○ | – | 3/3 |

## 장 보스(승급전 대장) (9)

| id | 이름 | 역할 | 상태 | 시트 | 필드 | 조각 | 초상 | 그림 장수(전체/1차) |
|---|---|---|---|:-:|:-:|:-:|:-:|:-:|
| [`toby`](boss_toby.md) | 토비(가칭) | 1장 보스 대장. 줄을 따라 돌격, 체력 절반에 붕대 | candidate | △ | ○ | ○ | △ | 6/3 |
| [`greta`](boss_greta.md) | 현상금 사냥꾼 그레타(가칭) | 2장 보스. 연막·무력화 파동으로 함정을 멈추며 온다. 마왕 사냥꾼(납치범)의 첫… | candidate | △ | ○ | ○ | △ | 6/3 |
| [`nina`](boss_nina.md) | 도적 니나 | 3장 보스. 칸막이를 뛰어넘고 분신을 낸다. 마검을 가지고 있다 | confirmed | △ | ○ | ○ | – | 6/3 |
| [`garet`](boss_garet.md) | 전사 가렛 | 4장 보스. 칸막이를 부수며 방패 돌진, 회전 베기. 밀리지 않는다 | confirmed | △ | ○ | ○ | – | 6/3 |
| [`ortia`](boss_ortia.md) | 마법사 오르티아 | 4장 보스. 운석으로 장치와 무리를 친다. 최종전 「대봉쇄」 | confirmed | △ | ○ | ○ | – | 6/3 |
| [`hester`](boss_hester.md) | 길드 총마스터 헤스터(가칭) | 5장 보스. 표적 지시·지도 공개로 우리 함정을 알고 온다. 절반에 암살자 증원 | candidate | – | ○ | ○ | – | 6/3 |
| [`dorgan`](boss_dorgan.md) | 용병왕 도르간(가칭) | 6장 보스. 밀리지 않고 파성 돌격·대도끼 휩쓸기. 절반에 「웃돈」으로 쓰러진 용… | candidate | – | ○ | ○ | – | 6/3 |
| [`arto`](boss_arto.md) | 용사 아르토 브레이브하트 | 7장 보스. 둘레를 베고 줄을 가른다. 깃발·결투, 최종전 「최후의 일섬」 | confirmed | △ | ○ | ○ | – | 7/3 |
| [`seraphina`](boss_seraphina.md) | 성녀 세라피나 | 8장 보스. 직접 때리지 않는다. 성역·정화·빛의 심판·대축복, 최종전 「기적」 | confirmed | △ | ○ | ○ | – | 5/3 |

## 이름 있는 적 (4)

| id | 이름 | 역할 | 상태 | 시트 | 필드 | 조각 | 초상 | 그림 장수(전체/1차) |
|---|---|---|---|:-:|:-:|:-:|:-:|:-:|
| [`momo`](named_momo.md) | 모모(가칭) | 3인조의 견습 마법사. 주문을 자주 틀린다 | candidate | △ | ○ | ○ | – | 5/3 |
| [`dunk`](named_dunk.md) | 덩크(가칭) | 3인조의 짐꾼. 보물만 보면 눈이 반짝 | candidate | △ | ○ | ○ | – | 5/3 |
| [`otto`](named_otto.md) | 대심문관 오토(가칭) | 정예 심문관. 간파 6칸, 이단 심판을 둘에게 | candidate | – | ○ | – | – | 1/1 |
| [`ilma`](named_ilma.md) | 심문관 일마(가칭) | 정예 심문관. 봉인 시간 절반(냉혹한) | candidate | – | ○ | – | – | 1/1 |

## 모험가 직업(엑스트라) (27)

| id | 이름 | 역할 | 상태 | 시트 | 필드 | 조각 | 초상 | 그림 장수(전체/1차) |
|---|---|---|---|:-:|:-:|:-:|:-:|:-:|
| [`thief`](adv_thief.md) | 도적 | 해제 | confirmed | – | ○ | ○ | – | 9/3 |
| [`warrior`](adv_warrior.md) | 전사 | 버팀 | confirmed | – | ○ | ○ | – | 8/3 |
| [`cleric`](adv_cleric.md) | 성직자 | 치료 | confirmed | – | ○ | ○ | – | 9/3 |
| [`archer`](adv_archer.md) | 궁수 | 원거리 견제 | candidate | – | ○ | ○ | – | 8/3 |
| [`sapper`](adv_sapper.md) | 공병 | 파괴·굴착 | candidate | – | ○ | ○ | – | 9/3 |
| [`mage`](adv_mage.md) | 마법사 | 장치 저격·광역 | candidate | – | ○ | ○ | – | 9/3 |
| [`hero`](adv_hero.md) | 용사(지망생) | 휩쓸기 | candidate | – | ○ | ○ | – | 9/3 |
| [`assassin`](adv_assassin.md) | 암살자 | 은신 침투 | candidate | – | ○ | ○ | – | 7/3 |
| [`alchemist`](adv_alchemist.md) | 연금술사 | 해독·부식 | candidate | – | ○ | ○ | – | 7/3 |
| [`ram`](adv_ram.md) | 파성추조 | 구조물 파괴 | candidate | – | ○ | ○ | – | 6/3 |
| [`bard`](adv_bard.md) | 음유시인 | 응원·재우기 | candidate | – | ○ | ○ | – | 7/3 |
| [`paladin`](adv_paladin.md) | 성기사 | 빛·버팀 | candidate | – | ○ | ○ | – | 7/3 |
| [`inquisitor`](adv_inquisitor.md) | 심문관 | 간파·봉인 | candidate | – | ○ | ○ | – | 7/3 |
| [`houndmaster`](adv_houndmaster.md) | 사냥개 조련사 | 추적 | candidate | – | ○ | ○ | – | 11/3 |
| [`porter`](adv_porter.md) | 짐꾼 | 반출 | candidate | – | ○ | ○ | – | 8/3 |
| [`pickpocket`](adv_pickpocket.md) | 소매치기 | 훔치기 | candidate | – | ○ | ○ | – | 9/3 |
| [`forager`](adv_forager.md) | 채집꾼 | 약탈 | candidate | – | ○ | ○ | – | 9/3 |
| [`lancer`](adv_lancer.md) | 창병 | 역밀기 | candidate | – | ○ | ○ | – | 9/3 |
| [`torchbearer`](adv_torchbearer.md) | 횃불잡이 | 조명 | candidate | – | ○ | ○ | – | 8/3 |
| [`summoner`](adv_summoner.md) | 정령술사 | 함정 소모 | candidate | – | ○ | ○ | – | 9/3 |
| [`cartographer`](adv_cartographer.md) | 지도꾼 | 정보 유출 | candidate | – | ○ | ○ | – | 7/3 |
| [`berserker`](adv_berserker.md) | 광전사 | 돌파 | candidate | – | ○ | ○ | – | 7/3 |
| [`exorcist`](adv_exorcist.md) | 퇴마사 | 정화 | candidate | – | ○ | ○ | – | 7/3 |
| [`shieldman`](adv_shieldman.md) | 방패병(왕국군) | 전사 변형 | candidate | – | ○ | ○ | – | 3/3 |
| [`crossbowman`](adv_crossbowman.md) | 석궁병(왕국군) | 궁수 변형 | candidate | – | ○ | ○ | – | 3/3 |
| [`medic`](adv_medic.md) | 군의관(왕국군) | 성직자 변형 | candidate | – | ○ | ○ | – | 4/3 |
| [`bannerman`](adv_bannerman.md) | 기수(왕국군) | 싸우지 않는다. 군기가 선 동안 둘레 공격 속도 +15%, 그 문 웨이브마다 증원… | candidate | – | ○ | ○ | – | 5/3 |

## 몬스터(우리 편) (22)

| id | 이름 | 역할 | 상태 | 시트 | 필드 | 조각 | 초상 | 그림 장수(전체/1차) |
|---|---|---|---|:-:|:-:|:-:|:-:|:-:|
| [`slime`](monster_slime.md) | 슬라임 | 맷집. 때리면 적이 느려진다. 밤엔 농사·운반 일꾼 | confirmed | – | ○ | – | – | 4/2 |
| [`goblin`](monster_goblin.md) | 고블린 | 싸움꾼 겸 채굴 일꾼. 싸울 땐 칼, 일할 땐 곡괭이 | confirmed | – | ○ | ○ | – | 6/3 |
| [`scout`](monster_scout.md) | 고블린 척후 | 빠르다. 뒤로 돌아가 친다(뒤치기·표식) | candidate | – | ○ | ○ | – | 5/2 |
| [`pslime`](monster_pslime.md) | 독 슬라임 | 독(지속 피해). 독 웅덩이를 깐다 | candidate | – | ○ | – | – | 4/2 |
| [`bigslime`](monster_bigslime.md) | 큰 슬라임 | 큰 맷집. 적을 삼켰다 뱉는다 | candidate | – | ○ | – | – | 5/2 |
| [`kingslime`](monster_kingslime.md) | 킹 슬라임 | 아주 큰 맷집. 적 셋까지 삼켰다 뱉는다 | candidate | – | ○ | – | – | 4/2 |
| [`hob`](monster_hob.md) | 홉고블린 | 센 싸움꾼. 함성으로 무리 공격 속도를 올린다 | candidate | – | ○ | ○ | – | 5/2 |
| [`gobcap`](monster_gobcap.md) | 고블린 대장 | 지원 대장. 돌격 나팔로 무리를 몰아치고 쓰러진 고블린을 일으킨다 | candidate | – | ○ | ○ | – | 5/2 |
| [`ogre`](monster_ogre.md) | 동굴 오우거 | 큰 한 방(대지 강타)과 많이 나르는 일꾼(등짐 8) | candidate | – | ○ | ○ | – | 5/2 |
| [`wraith`](monster_wraith.md) | 그림자 | 뒤치기 2배. 가장 약한 적 뒤로 순간 이동 | candidate | – | ○ | ○ | – | 3/3 |
| [`turned`](monster_turned.md) | 세뇌된 모험가 | 세뇌실로 동료가 된 모험가. 원래 직업 기술 하나를 쓴다 | candidate | – | – | – | – | 2/2 |
| [`bat`](monster_bat.md) | 박쥐 | 날쌘 지원. 초음파로 은신·연막을 걷는다 | candidate | △ | ○ | – | – | 4/2 |
| [`imp`](monster_imp.md) | 임프 | 사수(사거리 3). 불장난으로 바닥에 불을 붙인다 | candidate | △ | ○ | ○ | – | 5/2 |
| [`spider`](monster_spider.md) | 거미 | 지원. 거미줄로 줄 3칸을 느리게. 벽을 타고 위·아랫길을 오간다 | candidate | – | ○ | – | – | 5/2 |
| [`skel`](monster_skel.md) | 해골 병사 | 먹지도 자지도 않는 방패. 뼈 방패로 정면 피해를 막는다 | candidate | △ | ○ | ○ | – | 3/3 |
| [`swolf`](monster_swolf.md) | 그림자 늑대 | 추격자. 표적을 물어 2칸 끌어온다. 짐 진 적·납치범을 쫓을 때 빨라진다 | candidate | – | ○ | – | – | 5/2 |
| [`gargoyle`](monster_gargoyle.md) | 가고일 | 석상인 척 서 있다 급강하해 원거리 적을 친다 | candidate | – | ○ | – | – | 3/2 |
| [`mino`](monster_mino.md) | 미노타우로스 | 돌진. 줄 4칸의 적을 한꺼번에 밀쳐 함정으로 보낸다 | candidate | – | ○ | – | – | 5/2 |
| [`fallen`](monster_fallen.md) | 타락 기사 | 동료의 피해를 대신 받고 일부를 되돌린다(검은 맹세) | candidate | – | ○ | ○ | – | 5/2 |
| [`lich`](monster_lich.md) | 리치 | 사수(사거리 3.4). 쓰러진 모험가 자리에 해골 졸개를 부른다 | candidate | – | ○ | ○ | – | 5/2 |
| [`mimic`](monster_mimic.md) | 미믹 | 보물인 척 보물 사냥꾼을 끌어들여 문다. 길을 꺾는 미끼 | candidate | △ | ○ | – | – | 3/3 |
| [`mushroom`](monster_mushroom.md) | 버섯 정령 | 버섯밭 일꾼 후보. 코드에 없다 | candidate | △ | – | – | – | — |

## NPC (1)

| id | 이름 | 역할 | 상태 | 시트 | 필드 | 조각 | 초상 | 그림 장수(전체/1차) |
|---|---|---|---|:-:|:-:|:-:|:-:|:-:|
| [`peddler`](npc_peddler.md) | 떠돌이 잡화상 롤로(가칭) | 밤에 찾아와 장비·봉제 인형·재료를 판다 | candidate | – | ○ | – | – | 2/1 |
