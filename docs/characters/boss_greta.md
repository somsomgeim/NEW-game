---
id: greta
이름: 현상금 사냥꾼 그레타(가칭)
분류: boss
진영: 모험가(인간)
등장 장: 2장 승급전
코드 id: CHAPTERS[1].boss flags 0 「그레타」(job thief)
역할 한 줄: 2장 보스. 연막·무력화 파동으로 함정을 멈추며 온다. 마왕 사냥꾼(납치범)의 첫 강적
체형/크기: 1.0 (f8) → 보스 표시 1.05
실루엣 특징: 짧은 청록 망토 + 허리 수배서 두루마리 + 석궁
색: #bc9285 잿갈 머리(f8 추출) / #4f6a62 짙은 청록 망토(근사) / #81675c 가죽 갑옷(f8 추출) / #f9dec9 피부(f8 추출)
무기/도구: 석궁 + 포획 그물(분리형)
성격: 냉소 · 침착 · 집요
말투 예: 본문 참조
싸움 방식(필드 동작): 스킬 「연막」·「무력화 파동」·「올가미 덫」
상태 그림 목록: 대기(무기 분리), 무기 조각, 기술 예고 자세(대표 기술 1장), 쓰러짐, 업기(납치범일 때), 걷기(코드), 공격(코드), 맞음(코드), 그물 던지는 자세
그림 장수 추정: 전체 6 / 오늘 밤 1차 3
디자인 근거: CA\s1\S2_bounty_greta_sheet.png · CA\f8_cast\greta.png
확정 범위: 없음(W-09 보류)
관련 결정: W-09, Q-02, Q-16
상태: candidate
기존 그림: 시트 CA\s1\S2_bounty_greta_sheet.png · 필드 CA\f8_cast\greta.png · 초상 C:\NewGameAssets\01_concept\portraits\P_toby_greta_portraits.png
그림 시트:
그림 필드: NGA\02_sprites\art1116\E2_adventurers\chars\greta_idle_SE.png
그림 조각: NGA\02_sprites\art1116\E2_adventurers\chars\greta_crossbow_idle_SE.png · NGA\02_sprites\art1116\E2_adventurers\chars\greta_net_idle_SE.png
그림 초상:
---

# 현상금 사냥꾼 그레타(가칭) (`greta`)

> 형식·규칙: [RULES.md](RULES.md) · 색인: [INDEX.md](INDEX.md) · 허브: [../HUB.md](../HUB.md)

## 배경 스토리

- 여성 현상금 사냥꾼(CH 제안)
- 「마왕이 살아 있다」 소문을 처음 믿고 온 사람
- 짧은 잿갈 머리, 눈썹 흉터
- 기존 대사 출처: data.js CHAPTERS[1]
- 유물 「그레타의 열쇠 꾸러미」

### 이야기

<!-- 글: gemini·astra 초안을 PM 기준으로 엮음 11-16 -->
현상금 사냥꾼이다. 「마왕이 살아 있다」는 소문을 처음으로 믿고 이 동굴에 왔다. 연막을 뿌려 시야를 가리고 함정을 멈춰 세운다. 보물에는 눈길도 주지 않는다. 노리는 건 작은 마왕 하나뿐이다. 수배서를 다시 펼쳐 보는 손길이 서두르지 않는다.

## 말투 예

- 등장: 「소문이 헛것은 아니었군.」
- 공격·일: 「움직이지 마. 그물이다.」
- 쓰러짐: 「칫… 얕봤군.」
- 자유: 「작다고 값이 싼 건 아니지.」
- 승급전 등장: 「함정은 치웠다. 이제 나와.」
- 패배: 「다음엔 그물을 키워 오지.」

## 그림 지시용 외형 묘사 (영어)

앞에 [RULES.md](RULES.md) 2.1 「필드 SD 공통 머리말」을 붙이고, 이 문단을 이어 붙인다. 무기는 따로 그린다(분리형).

```text
GRETA, composed cynical female bounty hunter, short tousled ash-brown hair, ROUNDED HUMAN EARS (not pointed), tiny cool-gray bar eyes, small eyebrow scar, dry wry line smile. Short faded dark teal cape, closed-neck brown leather armor over cream long sleeves, long taupe trousers, sturdy boots, short dark gloves, one rolled blank bounty paper at the belt. Crossbow and capture net are separate parts.
```

## 다른 캐릭터와 구별되는 점

- 청록 망토 + 두루마리.

## 메모 (결정과 부딪치는 것·열린 질문)

- Q-02: f8 그레타는 귀가 뾰족하게 나왔다 — 사람 귀로 고친다(추천 세부). 코드 직업은 도적이지만 디자인 무기는 석궁·그물이다 — 그림은 디자인을 따르고 코드는 Fable 판단.

## 그림 파일

> 11-16 밤 그림(후보, 사용자 확정 전). 머리 블록 칸에 못 넣는 상태 그림. 묶음 설명·슬롯 표는 `NGA\02_sprites\art1116\<묶음>\REPORT_KO.md`·`slots.json`.

- 대기(idle): NGA\02_sprites\art1116\E2_adventurers\chars\greta_idle_SE.png
- 무기·도구 조각: NGA\02_sprites\art1116\E2_adventurers\chars\greta_crossbow_idle_SE.png
- 무기·도구 조각: NGA\02_sprites\art1116\E2_adventurers\chars\greta_net_idle_SE.png
- 쓰러짐: NGA\02_sprites\art1116\E2_adventurers\chars\greta_down_SE.png
