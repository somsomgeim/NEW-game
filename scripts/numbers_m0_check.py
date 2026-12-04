# -*- coding: utf-8 -*-
"""
M0 숫자·밸런스 세부 설정서(docs/design/NUMBERS_M0_2026-11-21.md)의 표 계산 검증.

- 이 스크립트는 「표 계산」이다. 실제 시뮬(틱 단위)이 아니라, 문서의 숫자표로
  하루 단위 수입·지출·처치·연구·경험치를 근사해 「첫 승급까지 며칠·몇 분」을 본다.
- 사용자가 정한 숫자 목표는 하나뿐이다: 보통 사람이 1배속으로 하면 첫 승급까지
  1시간 반 이상(Y-237·Y-260). 그 밖의 비율·잔액은 「확인용으로 보여 주기만」 한다.
- 무작위 없음(같은 입력이면 같은 결과). 표의 숫자는 전부 시안이다.

실행: python scripts/numbers_m0_check.py            (문서용 마크다운 표 출력)
      python scripts/numbers_m0_check.py --detail   (전략별 날짜 표 전부)
"""
import sys
import math

# ---------------------------------------------------------------- 기본 단위
TPS = 4                      # 1배속 1초 = 4틱 (B판 web/app.mjs TICKS_PER_SEC)
DAY_SEC = 600                # 하루 10분 (Y-276)
DAY_TICKS = DAY_SEC * TPS    # 2400틱
NIGHT_SHARE = 0.40           # 밤 약 40%
NIGHT_MULT = 1.2             # 우리 쪽 공격·속도·일 ×1.2 (Y-45)
NIGHT_AVG = 1 + (NIGHT_MULT - 1) * NIGHT_SHARE   # 하루 평균 1.08

# 계산 스위치. m0a=True면 M0-a 판(낮밤·연구·소환·미믹·미끼·승급전 꺼짐, 기획서 15절).
# 아래 「가정」 값은 게임 규칙이 아니라 표 계산의 가정이다. 결과를 흔드는 정도는 main()의 가정 비교표에서 본다.
CFG = dict(
    m0a=False,
    regen=1.5,          # 가정: 몬스터가 하루에 버티는 체력 = 체력 × 이 값. 싸우지 않는 동안 천천히 참(Y-286, 시안 초당 최대 체력 0.8%)을 하루 단위 ×1.5로 근사
    reward=False,       # 하루 끝 보상 고르기는 꺼 둠(Y-286)
    collect=1.0,        # 가정: 사람이 줍기·곳간 넣기에 쓰는 시간 배수(Y-280: 줍기는 플레이어가 움직임)
    shock_uses=20,      # 가정: 보통 사람이 하루에 충격파를 함정 쪽으로 쓰는 횟수
    path=1.0,           # 가정: 적이 지나는 함정 몫 배수(옥좌 길 50%·보물 길 40%에 곱함)
)


def night_avg():
    return 1.0 if CFG["m0a"] else NIGHT_AVG


def night_taken():
    return 1.0 if CFG["m0a"] else 1 - 0.2 * NIGHT_SHARE

# ---------------------------------------------------------------- 함정 (Lv1 값, Lv당 오름)
# kind: floor(바닥) / wall(벽) / block(방벽) / lure(미믹)
TRAPS = {
    "spike":     dict(name="가시",     kind="floor", dmg=14, lv=6,  cd=8,  cost=10),
    "pit":       dict(name="구덩이",   kind="floor", dmg=8,  lv=4,  cd=20, cost=14, hold=8, hold_lv=2),
    "push":      dict(name="미는 판",  kind="floor", dmg=6,  lv=3,  cd=12, cost=12),
    "glue":      dict(name="끈끈이",   kind="floor", dmg=0,  lv=0,  cd=0,  cost=8, slow=400, slow_lv=80),
    "arrow":     dict(name="화살",     kind="wall",  dmg=6,  lv=3,  cd=12, cost=16, rng=4),
    "fire":      dict(name="불꽃",     kind="wall",  dmg=12, lv=4,  cd=40, cost=20),
    "barricade": dict(name="방벽",     kind="block", dmg=0,  lv=0,  cd=60, cost=12, hp=120, hp_lv=60),
    "mimic":     dict(name="미믹",     kind="lure",  dmg=30, lv=12, cd=60, cost=30),
}
UPGRADE_MULT = {2: 2.0, 3: 3.5, 4: 5.5, 5: 8.0}   # 놓인 함정 하나씩 강화(Y-288): 강화 값 = 사기 값 × 배수. 일괄 강화 = 개별 합
# 함정은 재고로 관리한다(6절): 기본 재고를 넉넉히 주고, 재고에서 놓기는 무료, 재고가 떨어지면 사기 값(cost)으로 산다.
START_STOCK = dict(spike=4, glue=2, arrow=2, pit=1, push=1, fire=1, barricade=1)   # 시안, 합 12(설치 상한 20보다 적게 — M0-a에서 사기가 일어나게)

# 무리 모양별 「바닥 함정이 재장전 중이라 놓치는」 몫, 화살이 나눠 맞는 몫
FLOOR_HIT = {"extra": 0.85, "main": 0.80, "crowd": 0.70, "boss": 0.80}   # 가정: 재장전으로 놓치는 몫(그 칸 위 적 모두 맞음, Y-291)
ARROW_SHARE = {"extra": 0.70, "main": 0.45, "crowd": 0.30, "boss": 0.45}
FIRE_HIT = 0.75

# ---------------------------------------------------------------- 몬스터 (Lv1)
MONSTERS = {
    "slime":    dict(name="슬라임",   hp=90, atk=4,  rng=1, cd=6, move=6),
    "goblin":   dict(name="고블린",   hp=50, atk=6,  rng=1, cd=5, move=4),
    "imp":      dict(name="임프",     hp=34, atk=7,  rng=4, cd=8, move=5),
    "bat":      dict(name="박쥐",     hp=36, atk=5,  rng=1, cd=4, move=2),
    "skeleton": dict(name="해골 병사", hp=60, atk=10, rng=1, cd=6, move=5),
}
LV_MULT = [None, 1000, 1150, 1300, 1450, 1600, 1750, 1900, 2050]   # 천분율, Lv1~8
EXP_NEED = [None, 0, 50, 130, 250, 420, 650, 950, 1350]            # 누적 경험치
SUMMON = {   # 마력이 가장 큰 몫 (Y-216)
    "slime":    dict(mana=15, gold=10, food=10),
    "goblin":   dict(mana=15, gold=20, food=8),
    "imp":      dict(mana=25, gold=15, food=6),
    "bat":      dict(mana=20, gold=15, food=6),
    "skeleton": dict(mana=30, gold=25, food=5),
}

# ---------------------------------------------------------------- 집사·마왕님 (Lv0~5)
BUTLER = dict(dmg=[5, 8, 12, 17, 24, 34], cd=[4, 4, 4, 4, 3, 3], rng=[3, 3.5, 4, 4.5, 5, 6],
              hp=[120, 160, 210, 270, 340, 420], pick=[1.0, 1.3, 1.6, 2.0, 2.5, 3.0],
              cost=[0, 10, 20, 35, 55, 80])
LORD = dict(dmg=[10, 16, 24, 34, 48, 66], cd=[6, 6, 5, 5, 4, 4], rng=[2, 2, 3, 3, 4, 5],
            targets=[1, 1, 2, 2, 3, 8], hp=[300, 400, 520, 660, 820, 1000],
            cost=[0, 15, 30, 45, 70, 100])
BUTLER_FIGHT_SEC = 150       # 집사가 하루에 싸우는 시간(나머지는 줍기·거두기·파기)
BUTLER_COVER = 0.35          # 남은 적 가운데 집사 곁을 지나는 몫(Lv당 +0.03)

# ---------------------------------------------------------------- 모험가 (1일째 값)
ADV = {
    "warrior": dict(name="전사",   hp=40, atk=6, cd=6,  walk=5),
    "rogue":   dict(name="도적",   hp=26, atk=5, cd=4,  walk=2),
    "cleric":  dict(name="성직자", hp=30, atk=3, cd=8,  walk=5),
    "mage":    dict(name="마법사", hp=24, atk=8, cd=10, walk=5),
}
HP_DAY = 0.15     # 날마다 체력 +15% (1일째 기준, 더하기)
ATK_DAY = 0.06    # 날마다 공격 +6%
MAIN_HP = 3.0     # 메인 파티원 체력 배수(1일째), 날마다 +0.15
MAIN_HP_DAY = 0.15
CROWD_HP = 1.2    # 큰 무리 체력 배수
MAIN_ATK = 1.5
STEAL_GOLD = lambda d: 10 + 2 * d     # 곳간에서 한 명이 들고 가는 양
STEAL_MANA = 3
RECOVER = 0.30                         # 돌아가는 길에 잡아 되찾는 몫

# ---------------------------------------------------------------- 떨굼
def coin_value(d):
    return 2 + (d - 1) // 3            # 동전 덩어리 하나의 골드

DROP = {   # (동전 덩어리 수, 마력 구슬 수, 구슬 하나 값)
    "extra": (2, 1, 1),
    "crowd": (2, 1, 1),
    "main":  (5, 1, 6),
}
EXP_VALUE = {"extra": 10, "crowd": 10, "main": 40, "boss": 200}
# 받아 낸 피해 경험치(Y-290): 하루 끝에 한꺼번에. 받아 낸 피해 10당 1, 몬스터마다 하루 상한 30(시안 — 오래 맞기만 하는 꼼수 막기)
TANK_EXP_RATE = 0.1
TANK_EXP_CAP = 30
RP_VALUE = {"extra": 1, "crowd": 1, "main": 5}

# ---------------------------------------------------------------- 시작 장면·값
START = dict(gold=30, mana=10, food=20, stores=1, beds=6, fields=3)   # 밭 3칸 = 작물 3종 한 칸씩(기획 5절)
STORE_CAP = dict(gold=600, mana=500, food=150)
COST = dict(store=40, bed=10, field=15, lure=25, lure_refill=10, lab=80)
CAPS0 = dict(stores=2, backpack=12, beds=6, traps=20, trap_lv=3, monsters=8, mon_lv=5, hero_lv=3)
RANK_THRESHOLD = 350          # 승급전 문턱(마력)
FIELD_YIELD_PER_DAY = 13      # 밭 한 칸이 하루에 실제로 거둬지는 양(익는 데 2분, 4개씩, 거두기 늦음 포함)
FOOD_PER_MON = 2

# 연구: (이름, 단계 수, 단계마다 바뀌는 값 설명)
RESEARCH = {
    "stores":   ("곳간 수", 2),
    "backpack": ("집사 등짐", 4),
    "beds":     ("침대 수", 2),
    "hand":     ("집게손 쿨타임", 2),
    "digspeed": ("일꾼 파기 속도", 2),
    "digcost":  ("골드 파기 값 오름", 2),
    "base_spike": ("가시 기본 Lv", 2),
    "base_arrow": ("화살 기본 Lv", 2),
    "base_pit": ("구덩이 기본 Lv", 2),
    "base_fire": ("불꽃 기본 Lv", 2),
    "base_push": ("미는 판 기본 Lv", 2),
    "base_glue": ("끈끈이 기본 Lv", 2),
    "base_barricade": ("방벽 기본 Lv", 2),
    "traps":    ("함정 설치 수", 4),
    "monsters": ("몬스터 수", 4),
    "mon_lv":   ("몬스터 Lv", 3),
    "hero_lv":  ("집사·마왕님 강화 Lv", 2),
}
RESEARCH_STEP = {  # 몇 번째 단계 → (연구 점수, 골드, 마력, 걸리는 날)
    1: (30, 30, 0, 0.5),
    2: (60, 60, 10, 0.5),
    3: (100, 100, 20, 1.0),
    4: (150, 150, 30, 1.0),
}
RESEARCH_EFFECT = {
    "stores": 1, "backpack": 2, "beds": 2, "traps": 5,
    "monsters": 1, "mon_lv": 1, "hero_lv": 1, "hand": 0, "digspeed": 0, "digcost": 0,
}

# ---------------------------------------------------------------- 날별 침입 표
def extras_count(d):
    return 20 + 3 * (d - 1)      # 하루 10분에 맞춰 1일째 20명(Y-276)

def main_size(d):
    return 3 if d <= 2 else (4 if d <= 6 else 5)

def crowd_size(d):
    return 8 + 2 * d if d % 3 == 0 else 0

def class_mix(d):
    if d == 1:
        return dict(warrior=1.00, rogue=0.00, cleric=0.00, mage=0.00)   # 첫 모험가는 전사(Y-68)
    if d == 2:
        return dict(warrior=0.60, rogue=0.20, cleric=0.20, mage=0.00)   # 도적은 조금 뒤(Y-68, 2일째는 시안)
    if d <= 5:
        return dict(warrior=0.40, rogue=0.25, cleric=0.20, mage=0.15)
    return dict(warrior=0.35, rogue=0.25, cleric=0.20, mage=0.20)

MAIN_PARTY = {  # 날 → 직업 목록, 목적
    1: (["warrior", "warrior", "warrior"], "throne"),
    2: (["warrior", "warrior", "cleric"], "treasure"),
    3: (["warrior", "warrior", "cleric", "mage"], "throne"),
    4: (["warrior", "rogue", "rogue", "cleric"], "treasure"),
    5: (["warrior", "cleric", "mage", "mage"], "throne"),
    6: (["warrior", "warrior", "rogue", "cleric"], "throne"),
    7: (["warrior", "rogue", "cleric", "mage", "mage"], "treasure"),
    8: (["warrior", "warrior", "rogue", "cleric", "mage"], "throne"),
    9: (["warrior", "rogue", "rogue", "cleric", "mage"], "treasure"),
    10: (["warrior", "warrior", "cleric", "mage", "mage"], "throne"),
    11: (["warrior", "rogue", "cleric", "cleric", "mage"], "throne"),
    12: (["warrior", "warrior", "rogue", "cleric", "mage"], "treasure"),
}
EXTRA_TREASURE = 0.55   # 엑스트라 목적: 보물 55% / 마왕님 45%
CROWD_THRONE = 0.70     # 큰 무리 목적: 마왕님 70%

# 1장 보스: 단골 신참 3인조 (고정 세기 — 일찍 걸수록 상대적으로 어렵다)
TOBY_ATK = 12
DUNK_HP = 600
MOMO_HP = 320
TOBY_HP = 450
BOSS = [
    dict(name="토비",  cls="warrior", hp=TOBY_HP, atk=TOBY_ATK, cd=6, goal="throne", bandage=1.0),
    dict(name="덩크",  cls="cleric",  hp=DUNK_HP, atk=6,  cd=8, goal="throne", bandage=1.0),
    dict(name="모모",  cls="mage",    hp=MOMO_HP, atk=12, cd=10, goal="throne", bandage=1.0),
]
# Y-278: 1장 보스 3인조는 특수 기술 없이 체력·공격만 큰 이름 있는 모험가다.
# 직업 규칙(전사·성직자·마법사 기본 특기)만 따르고, 함정·몬스터에 다른 모험가처럼 맞는다.
# 「합동 돌격」「응급 붕대」는 1장에선 대사·연출만이다.

# ---------------------------------------------------------------- 상태
class State:
    def __init__(self, policy):
        self.policy = policy
        self.gold = START["gold"]
        self.mana = START["mana"]
        self.food = START["food"]
        self.rp = 0
        self.stores = START["stores"]
        self.beds = START["beds"]
        self.fields = START["fields"]
        self.lures = 0
        self.traps = []          # [type, lv] — 놓인 함정
        self.stock = dict(START_STOCK)   # 재고(놓기 무료)
        self.type_lv = {t: 1 for t in TRAPS}   # 함정 종류별 기본 Lv(연구, Y-288) — 새로 놓는 것까지 모두
        self.monsters = [[k, 0] for k in MONSTERS]   # [종류, 누적 경험치]
        self.butler = 0
        self.lord = 0
        self.caps = dict(CAPS0)
        self.res_done = {k: 0 for k in RESEARCH}
        self.res_busy = None     # (key, 남은 날)
        self.lab = False
        self.seen = set()
        self.fed = True
        self.hungry_days = 0      # 연속으로 못 먹은 날
        self.mon_down = 0        # 오늘 침대에서 쉬는 몬스터 수
        self.floor_units = 0     # 바닥에 남은 덩어리(다음 날 주움)
        self.floor_gold = 0
        self.floor_mana = 0
        self.spent = dict(trap=0, upgrade=0, base=0, research=0, summon=0, hero=0)
        self.spent_mana = dict(hero=0, summon=0, research=0)

    def mon_level(self, exp):
        lv = 1
        for L in range(1, 9):
            if exp >= EXP_NEED[L]:
                lv = L
        return min(lv, self.caps["mon_lv"])


def trap_dmg(t, lv):
    T = TRAPS[t]
    return T["dmg"] + T["lv"] * (lv - 1)


def defense(s, cls, group, goal):
    """적 한 명이 한 번 지나갈 때 받는 함정 피해, 몬스터 피해, 끈끈이·방벽 배율."""
    walk = ADV[cls]["walk"]
    slow = 1.0
    hold = 0.0
    floor_avg = []
    for t, lv in s.traps:
        if t == "glue":
            slow += (TRAPS[t]["slow"] + TRAPS[t]["slow_lv"] * (lv - 1)) / 1000 * 0.5
        if t == "barricade":
            hold += 0.15 + 0.05 * (lv - 1)
        if TRAPS[t]["kind"] == "floor" and t != "glue":
            floor_avg.append(trap_dmg(t, lv))
    slow = min(slow, 2.0)
    hold = min(hold, 0.6)
    floor_mean = sum(floor_avg) / len(floor_avg) if floor_avg else 0
    # 길이 갈리므로 모든 함정을 다 지나지는 않는다
    path = (0.50 if goal == "throne" else 0.40) * CFG["path"]
    if goal == "treasure" and (s.lures or any(t == "mimic" for t, _ in s.traps)):
        path = 0.60 * CFG["path"]
    armored = cls == "warrior"
    td = 0.0
    fh = FLOOR_HIT[group]
    for t, lv in s.traps:
        d = trap_dmg(t, lv)
        k = TRAPS[t]["kind"]
        if t == "spike":
            v = d * fh                    # 전사도 가시는 그대로 맞는다(Y-279 ②)
        elif t == "pit":
            v = (d + 6 + 2 * (lv - 1)) * fh
        elif t == "push":
            # 부딪힘 피해 + 밀려 지나는 칸의 바닥 함정(평균 1칸 몫). 전사는 밀리는 거리 절반 → 지나는 칸 몫 절반(Y-279)
            v = (d + floor_mean * (0.5 if armored else 1.0)) * fh
        elif t == "arrow":
            shots = TRAPS[t]["rng"] * walk * slow * (1 + hold) / TRAPS[t]["cd"]
            v = d * shots * ARROW_SHARE[group]
        elif t == "fire":
            v = d * FIRE_HIT * min(1.5, slow * (1 + hold))
        elif t == "mimic":
            v = d * 0.8 if goal == "treasure" else 0
        else:
            v = 0
        td += v * path
    return td, slow, hold


# Y-279 ⑤: 몬스터가 길을 막고 있으면 적은 지나가지 못하고 그 몬스터와 싸운다.
# 계산 가정(게임 규칙 아님): 몬스터의 60%는 옥좌 길, 40%는 보물 길에 선다. 길은 한 칸 너비라 한 마리만 서도 막힌다.
POST_SHARE = {"throne": 0.6, "treasure": 0.4}
# 한 길목에 무리가 한꺼번에 닿으면 몬스터가 한 명씩 쓰러뜨리는 동안 여럿에게 맞는다(계산 가정)
GANG = {"extra": 1.3, "main": 2.0, "crowd": 2.5, "boss": 2.0}


def monster_post(s, goal, avail):
    """길목 하나의 (초당 피해, 버틸 체력, 박쥐 몫 초당 피해, 해골 몫 초당 피해). 쉬는 몬스터는 avail로 뺀다."""
    share = POST_SHARE[goal]
    dps = hp = bat = skel = 0.0
    fed = {0: 1.10, 1: 1.00, 2: 0.85}.get(s.hungry_days, 0.70)   # 먹이 상태(4.3)
    for kind, exp in s.monsters:
        M = MONSTERS[kind]
        lv = s.mon_level(exp)
        x = M["atk"] * LV_MULT[lv] / 1000 * fed * night_avg() / (M["cd"] / TPS) * share * avail
        dps += x
        hp += M["hp"] * LV_MULT[lv] / 1000 * share * avail / night_taken() * CFG["regen"]
        if kind == "bat":
            bat += x
        if kind == "skeleton":
            skel += x
    return dps, hp, bat, skel


# 집사 충격파(9절): 모험가를 함정 쪽으로 밀어 넣는다. 처음엔 약하고 나중에 세다.
SHOCK = dict(cd=[40, 40, 36, 32, 28, 24], push=[2, 2, 3, 3, 4, 4], targets=[1, 1, 2, 2, 3, 3],
             dmg=[8, 10, 14, 18, 24, 30])   # 시안(틱·칸·명·피해)


def shock_bonus(s, n_enemies):
    """충격파로 바닥 함정을 한 번 더 밟게 되는 피해를 적 한 명 몫으로 나눈 값(계산 가정: 하루 사용 횟수)."""
    if n_enemies == 0:
        return 0.0
    floor = [trap_dmg(t, lv) for t, lv in s.traps if TRAPS[t]["kind"] == "floor" and t != "glue"]
    mean = sum(floor) / len(floor) if floor else 0.0
    per_push = mean * 0.8 + SHOCK["dmg"][s.butler]      # 밀어 넣은 바닥 함정 + 충격파 자체 피해
    return CFG["shock_uses"] * SHOCK["targets"][s.butler] * per_push / n_enemies


def butler_capacity(s):
    L = s.butler
    return BUTLER["dmg"][L] / (BUTLER["cd"][L] / TPS) * BUTLER_FIGHT_SEC * night_avg()


def lord_dps(s, k):
    L = s.lord
    return LORD["dmg"][L] / (LORD["cd"][L] / TPS) * min(k, LORD["targets"][L]) * night_avg()


def build_enemies(d, boss_day):
    """(직업, 무리 모양, 목적, 체력, 초당 공격, 떨굼 종류, 이름) 목록."""
    hm = 1 + HP_DAY * (d - 1)
    am = 1 + ATK_DAY * (d - 1)
    out = []
    mix = class_mix(d)
    n = extras_count(d)
    counts = {cls: int(n * share) for cls, share in mix.items()}
    counts["warrior"] += n - sum(counts.values())      # 나머지는 전사
    # 직업을 고르게 섞은 하루 명단(총원 유지) → 명단 순서로 목적을 고르게 배정(보물 55%, 반올림 누적)
    roster = []
    left = dict(counts)
    while sum(left.values()) > 0:
        for cls in mix:
            if left[cls] > 0:
                roster.append(cls)
                left[cls] -= 1
    for j, cls in enumerate(roster):
        goal = "treasure" if int((j + 1) * EXTRA_TREASURE + 0.5) > int(j * EXTRA_TREASURE + 0.5) else "throne"
        A = ADV[cls]
        out.append((cls, "extra", goal, A["hp"] * hm, A["atk"] * am / (A["cd"] / TPS), "extra", None))
    cn = crowd_size(d)
    for i in range(cn):
        cls = list(mix)[i % 4] if mix[list(mix)[i % 4]] > 0 else "warrior"   # 그날 비율에 있는 직업만
        goal = "throne" if (i % 10) < round(10 * CROWD_THRONE) else "treasure"
        A = ADV[cls]
        out.append((cls, "crowd", goal, A["hp"] * hm * CROWD_HP, A["atk"] * am / (A["cd"] / TPS), "crowd", None))
    # 메인 파티는 승급전 날에도 평소대로 온다(Y-279 ⑨ 정정)
    party, goal = MAIN_PARTY.get(d, MAIN_PARTY[12])
    for cls in party:
        A = ADV[cls]
        out.append((cls, "main", goal, A["hp"] * hm * (MAIN_HP + MAIN_HP_DAY * (d - 1)), A["atk"] * am * MAIN_ATK / (A["cd"] / TPS), "main", None))
    # 승급전 날: 신참 3인조가 그날 침입에 더해 따로 온다. 셋 다 마왕님을 노림, 호위 없음(Y-279 ⑨)
    if boss_day:
        for b in BOSS:
            out.append((b["cls"], "boss", b["goal"], b["hp"], b["atk"] / (b["cd"] / TPS), "boss", b["name"]))
    return out


QUANT = [0.8, 0.9, 1.0, 1.1, 1.2]   # 체력 흩어짐(±20%)


def resolve_day(s, d, boss_day):
    """하루 전투 결과. 무작위 없음."""
    enemies = build_enemies(d, boss_day)
    mage_share = sum(1 for e in enemies if e[0] == "mage") / len(enemies)
    rogue_share = sum(1 for e in enemies if e[0] == "rogue") / len(enemies)
    trap_mod = (1 - 0.30 * mage_share) * (1 - 0.25 * rogue_share)
    kills = dict(trap=0.0, monster=0.0, butler=0.0, lord=0.0)
    dmg = dict(trap=0.0, monster=0.0, butler=0.0, lord=0.0)
    by_drop = dict(extra=0.0, crowd=0.0, main=0.0, boss=0.0)
    after_trap = []  # [잔여 체력, 목적, 초당 공격, 떨굼, 이름, 몫, 직업, 무리]
    sb = shock_bonus(s, len(enemies))
    for cls, group, goal, hp, edps, drop, name in enemies:
        td, slow, hold = defense(s, cls, group, goal)
        td = (td + sb) * trap_mod
        for q in QUANT:
            w = 1 / len(QUANT)
            h = hp * q
            a = min(h, td)
            dmg["trap"] += a * w
            r = h - a
            if r <= 0:
                kills["trap"] += w
                by_drop[drop] += w
                continue
            after_trap.append([r, goal, edps, drop, name, w, cls, group])
    # 몬스터 길막기: 길마다 그 길로 온 적과 끝까지 싸운다. 몬스터 체력이 다하면 쓰러져 쉬고(다음 날 빠짐), 나머지는 지나간다
    n = len(s.monsters)
    avail = max(0.0, (n - s.mon_down) / n) if n else 0.0
    leftovers = []
    mon_taken = 0.0
    down_next = 0.0
    for goal in ("throne", "treasure"):
        group_list = [x for x in after_trap if x[1] == goal]
        dps, hp_pool, bat, skel = monster_post(s, goal, avail)
        if dps <= 0 or not group_list:
            leftovers += group_list
            continue
        need_hp = 0.0
        for x in group_list:
            d_eff = dps + (bat if x[6] == "rogue" else 0) + (skel if x[6] == "mage" else 0)
            t = x[0] / d_eff
            need_hp += t * x[2] * GANG[x[7]] * x[5]
        f = min(1.0, hp_pool / need_hp) if need_hp > 0 else 1.0
        mon_taken += min(hp_pool, need_hp)
        down_next += n * POST_SHARE[goal] * avail * (1 - f)   # 뚫린 길목의 몬스터는 쓰러져 다음 날 쉼
        for x in group_list:
            dmg["monster"] += x[0] * x[5] * f
            kills["monster"] += x[5] * f
            by_drop[x[3]] += x[5] * f
            if f < 1.0:
                leftovers.append([x[0], x[1], x[2], x[3], x[4], x[5] * (1 - f)])
    # 쓰러진 몬스터 수(다음 날 침대에서 쉼, Y-219): 받은 피해 ÷ 평균 체력의 절반을 넘는 몫
    down_next = min(n, int(round(down_next)))
    # 집사: 남은 체력을 고르게 깎는다(가까운 적부터라 근사)
    R = sum(x[0] * x[5] for x in leftovers)
    cb = butler_capacity(s)
    # 집사는 판의 한 곳에만 있다: 남은 적 가운데 곁을 지나는 몫만 맡는다(사거리가 길수록 넓다)
    cover = BUTLER_COVER + 0.03 * s.butler
    f = min(cover, cb / R) if R > 0 else 0
    dmg["butler"] += min(cb, R)
    survivors = []
    for x in leftovers:
        if False:
            pass
        else:
            # 집사가 f만큼 잡고, 나머지는 체력이 깎인 채로 목적지에 간다
            kills["butler"] += x[5] * f
            by_drop[x[3]] += x[5] * f
            survivors.append([x[0], x[1], x[2], x[3], x[4], x[5] * (1 - f)])
    # 옥좌: 마왕님이 싸운다. 곳간: 훔쳐 달아난다
    lord_hp = LORD["hp"][s.lord]
    lord_hp_eff = lord_hp * CFG["regen"]    # 싸우지 않는 동안 천천히 회복(Y-289) — 몬스터와 같은 가정 A1
    lord_taken = 0.0
    stolen_g = stolen_m = 0.0
    toby_dead = True
    if s.gold < STEAL_GOLD(d) and s.mana < STEAL_MANA:
        survivors = [[x[0], "throne"] + x[2:] for x in survivors]   # 곳간이 비면 다음 목표 = 마왕님(Y-291)
    throne = [x for x in survivors if x[1] == "throne"]
    treasure = [x for x in survivors if x[1] == "treasure"]
    # 옥좌에 닿는 적은 무리별로 몰려온다고 보고, 두 명씩 묶어 싸운다
    for x in throne:
        k = 2 if x[3] in ("crowd", "boss", "main") else 1
        ld = lord_dps(s, k) / k
        t = x[0] / ld
        lord_taken += t * x[2] * x[5]
        dmg["lord"] += x[0] * x[5]
        kills["lord"] += x[5]
        by_drop[x[3]] += x[5]
    for x in treasure:
        if True:     # 덩크도 다른 모험가처럼 한 명 몫만 훔친다(Y-278: 특수 규칙 없음)
            stolen_g += STEAL_GOLD(d) * x[5] * (1 - RECOVER)
            stolen_m += STEAL_MANA * x[5] * (1 - RECOVER)
    if boss_day:
        # 토비가 살아남아 옥좌에 닿았으면 마왕님과 끝까지 싸운다 → 마왕님 체력으로 판정
        toby_dead = lord_taken < lord_hp_eff
    lost = lord_taken >= lord_hp_eff
    total = len(enemies)
    escaped = sum(x[5] for x in treasure)
    return dict(kills=kills, dmg=dmg, by_drop=by_drop, total=total, escaped=escaped, mon_taken=mon_taken,
                stolen_g=stolen_g, stolen_m=stolen_m, lord_taken=lord_taken, lord_hp=lord_hp, down_next=down_next,
                lost=lost, toby_dead=toby_dead, enemies=enemies)


# ---------------------------------------------------------------- 사기(정책)
TRAP_ORDER = {
    "normal":  ["spike", "glue", "arrow", "pit", "push", "spike", "arrow", "fire", "barricade", "glue",
                "spike", "pit", "push", "arrow", "fire", "spike", "glue", "arrow", "barricade", "fire"],
    "trap":    ["spike", "glue", "arrow", "pit", "push", "spike", "arrow", "fire", "barricade", "glue",
                "spike", "pit", "push", "arrow", "fire", "spike", "glue", "arrow", "barricade", "fire"],
    "monster": ["spike", "glue", "arrow", "barricade", "pit", "push", "glue", "arrow", "fire", "spike"],
    "hero":    ["spike", "glue", "arrow", "pit", "push", "fire", "arrow", "glue", "barricade", "spike"],
    "trap0":   ["spike", "glue", "arrow", "pit", "push", "spike", "arrow", "fire", "barricade", "glue",
                "spike", "pit", "push", "arrow", "fire", "spike", "glue", "arrow", "barricade", "fire"],
    "monster0": ["spike", "glue", "arrow", "barricade", "pit", "push", "glue", "arrow", "fire", "spike"],
    "hoard":   ["spike", "glue", "arrow", "pit", "push", "spike", "arrow", "fire", "barricade", "glue",
                "spike", "pit", "push", "arrow", "fire", "spike", "glue", "arrow", "barricade", "fire"],
}
# 하루 끝 보상: 새 함정·몬스터 셋 중 하나. 정책별로 무엇을 고르나(계산 가정).
REWARD = {"normal": "alt", "trap": "trap", "monster": "monster", "hero": "trap", "trap0": "trap",
          "monster0": "monster", "hoard": "trap"}
REWARD_MON_ORDER = ["skeleton", "bat", "goblin", "slime", "imp"]


def day_end_reward(s, d):
    pick = REWARD[s.policy]
    if pick == "alt":
        pick = "monster" if d % 2 == 1 else "trap"
    # 몬스터 수 상한(기본 8)을 넘으면 함정으로(충돌·빈 곳 목록 참고)
    if pick == "monster" and len(s.monsters) < s.caps["monsters"]:
        s.monsters.append([REWARD_MON_ORDER[len(s.monsters) % 5], 0])
        if len(s.monsters) > s.beds and s.gold >= COST["bed"]:
            s.gold -= COST["bed"]
            s.beds += 1
            s.spent["base"] += COST["bed"]
        return "몬스터"
    order = TRAP_ORDER[s.policy]
    t = order[(len(s.traps) + sum(s.stock.values())) % len(order)]
    s.stock[t] = s.stock.get(t, 0) + 1
    return "함정"


POLICY = {
    # trap_cap_share: 함정 상한의 몇 몫까지 놓나 / trap_lv: 몇 Lv까지 올리나(상한 안에서)
    # butler/lord: 목표 Lv / summon: 소환 목표 마리 / research: 순서
    "normal":  dict(trap_share=1.0, trap_lv=3, butler=2, lord=2, summon=7,
                    research=["backpack", "traps", "base_spike", "monsters", "stores", "hero_lv", "mon_lv", "backpack", "traps"],
                    mimic=1, lure=1, call_extra=0),
    "trap":    dict(trap_share=1.0, trap_lv=5, butler=1, lord=2, summon=5,
                    research=["base_spike", "traps", "backpack", "base_arrow", "traps", "base_pit", "traps", "stores", "traps"],
                    mimic=2, lure=1, call_extra=0),
    "monster": dict(trap_share=0.5, trap_lv=2, butler=1, lord=2, summon=12,
                    research=["monsters", "mon_lv", "monsters", "beds", "mon_lv", "monsters", "backpack", "monsters", "mon_lv"],
                    mimic=0, lure=1, call_extra=0),
    "hero":    dict(trap_share=0.5, trap_lv=2, butler=4, lord=4, summon=5,
                    research=["hero_lv", "backpack", "hero_lv", "stores", "backpack", "traps"],
                    mimic=0, lure=1, call_extra=0),
    "trap0":   dict(trap_share=1.0, trap_lv=5, butler=0, lord=0, summon=5,
                    research=["base_spike", "traps", "backpack", "base_arrow", "traps", "base_pit", "traps", "stores", "traps"],
                    mimic=2, lure=1, call_extra=0),
    "monster0": dict(trap_share=0.5, trap_lv=2, butler=0, lord=0, summon=12,
                    research=["monsters", "mon_lv", "monsters", "beds", "mon_lv", "monsters", "backpack", "monsters", "mon_lv"],
                    mimic=0, lure=1, call_extra=0),
    "hoard":   dict(trap_share=1.0, trap_lv=3, butler=0, lord=0, summon=5,
                    research=["traps", "base_spike", "backpack"], mimic=0, lure=0, call_extra=0),
}


def store_cap(s, res):
    return STORE_CAP[res] * s.stores


def spend(s, d):
    P = POLICY[s.policy]
    # 연구소: 2일째 아침 「버려진 연구 책상」
    if d >= 2 and not CFG["m0a"]:
        s.lab = True
    # 먹이: 하루 한 번 곳간에서 저절로
    need = FOOD_PER_MON * len(s.monsters)
    s.fed = s.food >= need
    s.hungry_days = 0 if s.fed else s.hungry_days + 1   # 쉬는 몬스터도 먹음(기획 5절)
    s.food = max(0, s.food - need)
    changed = True
    guard = 0
    while changed and guard < 500:
        guard += 1
        changed = False
        # 1) 연구는 research_pick()이 아침에 먼저 연다(한 번에 하나)
        # 2) 곳간: 골드나 마력이 곳간 80%를 넘으면 하나 더
        if s.stores < s.caps["stores"] and s.gold >= COST["store"] + 10 and (
                s.gold > 0.8 * store_cap(s, "gold") or s.mana > 0.8 * store_cap(s, "mana")):
            s.gold -= COST["store"]
            s.spent["base"] += COST["store"]
            s.stores += 1
            changed = True
        # 3) 소환(M0-b): 마력 우선
        target = min(P["summon"], s.caps["monsters"]) if not CFG["m0a"] else 0
        if len(s.monsters) < target:
            order = ["skeleton", "bat", "goblin", "slime", "imp"]
            kind = order[len(s.monsters) % 5]
            c = SUMMON[kind]
            if s.mana >= c["mana"] and s.gold >= c["gold"] and s.food >= c["food"] + 2 * len(s.monsters):
                s.mana -= c["mana"]
                s.gold -= c["gold"]
                s.food -= c["food"]
                s.spent["summon"] += c["gold"]
                s.spent_mana["summon"] += c["mana"]
                s.monsters.append([kind, 0])
                changed = True
                if len(s.monsters) > s.beds:
                    if s.gold >= COST["bed"]:
                        s.gold -= COST["bed"]
                        s.beds += 1
                        s.spent["base"] += COST["bed"]
        # 4) 집사·마왕님 강화(마력)
        for who, tgt in (("butler", P["butler"]), ("lord", P["lord"])):
            cur = getattr(s, who)
            tbl = BUTLER if who == "butler" else LORD
            if cur < min(tgt, s.caps["hero_lv"]):
                c = tbl["cost"][cur + 1]
                if s.mana >= c:
                    s.mana -= c
                    s.spent_mana["hero"] += c
                    setattr(s, who, cur + 1)
                    changed = True
        # 5) 밭: 몬스터 수에 맞춰(한 칸 하루 12개, 한 마리 하루 2개)
        if s.fields * FIELD_YIELD_PER_DAY < (FOOD_PER_MON * len(s.monsters) + 8) and s.gold >= COST["field"]:
            s.gold -= COST["field"]
            s.fields += 1
            s.spent["base"] += COST["field"]
            changed = True
        # 6) 함정 설치
        # 사람은 남는 골드를 쌓아 두지 않는다: 골드가 곳간의 60%를 넘으면 어느 전략이든 함정을 상한까지 놓는다
        surplus = s.gold > 0.6 * store_cap(s, "gold")
        cap = int(s.caps["traps"] * (1.0 if surplus else P["trap_share"]))
        order = TRAP_ORDER[s.policy]
        if len(s.traps) < cap:
            t = order[len(s.traps) % len(order)]
            # 미믹은 정책 수만큼만 중간에 끼운다
            mimics = sum(1 for x, _ in s.traps if x == "mimic")
            if mimics < P["mimic"] and len(s.traps) in (8, 14) and not CFG["m0a"]:
                t = "mimic"
            c = 0 if s.stock.get(t, 0) > 0 else TRAPS[t]["cost"]   # 재고가 있으면 무료, 없으면 산다
            dig = 0
            if len(s.traps) >= 10:
                dig = 3 * (3 + (len(s.traps) - 10) // 4)   # 미로를 늘릴 칸 3개를 골드로 바로 판다(점점 비쌈)
            if s.gold >= c + dig:
                s.gold -= c + dig
                s.spent["trap"] += c + dig
                if c == 0:
                    s.stock[t] -= 1
                s.traps.append([t, s.type_lv[t]])
                changed = True
                continue
        # 7) 미끼 상자
        if s.lures < P["lure"] and d >= 3 and s.gold >= COST["lure"] + 20 and not CFG["m0a"]:
            s.gold -= COST["lure"]
            s.lures += 1
            s.spent["base"] += COST["lure"]
            changed = True
        # 8) 함정 강화: 가장 낮은 Lv부터
        lvcap = min(max(P["trap_lv"], 3 if surplus else 0), s.caps["trap_lv"])
        # 길목 함정부터 하나씩(계산 가정 A8: 먼저 놓은 함정 = 길목). 가장 낮은 Lv부터
        cand = [x for x in s.traps if x[1] < lvcap]
        if cand:
            x = min(cand, key=lambda x: x[1])
            c = int(TRAPS[x[0]]["cost"] * UPGRADE_MULT[x[1] + 1])
            if s.gold >= c:
                s.gold -= c
                s.spent["upgrade"] += c
                x[1] += 1
                changed = True


def research_pick(s):
    """정책 순서에서 아직 안 끝난 첫 연구를 연다(값이 모자라면 기다린다)."""
    if not s.lab or s.res_busy is not None:
        return
    for key in POLICY[s.policy]["research"]:
        step = s.res_done[key] + 1
        if step > RESEARCH[key][1]:
            continue
        rp, g, m, days = RESEARCH_STEP[step]
        if s.rp >= rp and s.gold >= g and s.mana >= m:
            s.rp -= rp
            s.gold -= g
            s.mana -= m
            s.spent["research"] += g
            s.spent_mana["research"] += m
            s.res_busy = (key, days)
        return


def finish_research(s):
    """하루 = 연구 1.0일 진행. 반나절 연구는 하루에 두 개까지 끝난다."""
    left = 1.0
    while s.res_busy is not None and left > 0:
        key, days = s.res_busy
        use = min(left, days)
        left -= use
        days -= use
        if days <= 1e-9:
            s.res_done[key] += 1
            if key in s.caps:
                s.caps[key] += RESEARCH_EFFECT[key]
            if key.startswith("base_"):
                t = key[5:]
                s.type_lv[t] = min(s.caps["trap_lv"], s.type_lv[t] + 1)
                for x in s.traps:
                    if x[0] == t and x[1] < s.type_lv[t]:
                        x[1] = s.type_lv[t]
            s.res_busy = None
            if left > 0:
                research_pick(s)
        else:
            s.res_busy = (key, days)


def play(policy, max_days=24, verbose=False):
    s = State(policy)
    rows = []
    boss_day = None
    cum = dict(gold=0, mana=0, rp=0)
    result = None
    d = 1
    played = 0
    while d <= max_days and played < 40:
        research_pick(s)
        spend(s, d)
        research_pick(s)
        is_boss = (boss_day == d)
        morning = snapshot(s)
        r = resolve_day(s, d, is_boss)
        played += 1
        # 떨굼 → 줍기
        cv = coin_value(d)
        gold_drop = mana_drop = units = 0.0
        for k in ("extra", "crowd", "main"):
            n = r["by_drop"][k]
            c, m, mv = DROP[k]
            gold_drop += n * c * cv
            mana_drop += n * m * mv
            units += n * (c + m)
        if is_boss:
            gold_drop += 20 * cv
            mana_drop += 30
            units += 30
        # 연쇄·한꺼번 처치 보너스(바닥에 튐)
        pits = sum(1 for t, _ in s.traps if t in ("pit", "push"))
        fires = sum(1 for t, _ in s.traps if t == "fire")
        chain_rate = min(0.35, 0.06 * pits + 0.03 * fires)
        chain_kills = r["kills"]["trap"] * chain_rate
        floor_n = sum(1 for t, _ in s.traps if t in ("spike", "pit"))
        # 한꺼번 처치: 불꽃(범위 모두) + 그 칸 위 적 모두 맞는 바닥 함정(무리 날에 더) (계산 가정)
        mass = min(8.0, 0.5 * fires + 0.15 * floor_n * (1.0 if crowd_size(d) else 0.3) + (2 if crowd_size(d) else 0) + (1 if is_boss else 0))
        # 보너스는 묶음(시간창)마다 한 번(기획 6절): 연쇄 묶음 +2덩어리, 한꺼번 처치 +3덩어리. 연쇄 한 묶음 평균 1.5명(계산 가정)
        chain_events = chain_kills / 1.5
        gold_drop += chain_events * 2 * cv + mass * 3 * cv
        units += chain_events * 2 + mass * 3
        # 집사 줍기 능력: 하루 줍는 시간 ÷ 한 번 오가는 시간 × 등짐
        trip_sec = 22 - 2 * s.butler * 0.5 - 2 * (s.stores - 1)
        collect_sec = DAY_SEC - BUTLER_FIGHT_SEC - 100   # 밭 거두기·파기 100초
        trips = collect_sec * CFG["collect"] / trip_sec * night_avg()
        cap_units = trips * s.caps["backpack"]
        all_units = units + s.floor_units
        took = min(1.0, cap_units / all_units) if all_units > 0 else 1.0
        g_in = (gold_drop + s.floor_gold) * took
        m_in = (mana_drop + s.floor_mana) * took
        s.floor_units = all_units * (1 - took)
        s.floor_gold = (gold_drop + s.floor_gold) * (1 - took)
        s.floor_mana = (mana_drop + s.floor_mana) * (1 - took)
        # 연구 점수
        rp = r["by_drop"]["extra"] * RP_VALUE["extra"] + r["by_drop"]["crowd"] * RP_VALUE["crowd"] + \
            r["by_drop"]["main"] * RP_VALUE["main"] + chain_events * 2 + mass * 3
        new_cls = set(e[0] for e in r["enemies"]) - s.seen
        rp += 10 * len(new_cls)
        # 경험치는 진 날에도 그 순간까지의 몫을 정산해 이어진다(Y-291)
        # 경험치
        killed = sum(r["by_drop"].values())
        # 전투 기여도 = 준 피해 + 받아 낸 피해(Y-289). 준 피해 몫은 처치 때, 받아 낸 피해 몫은 하루 끝에 한꺼번에(Y-290)
        mon_share = r["dmg"]["monster"] / max(1, sum(r["dmg"].values()))
        tank_exp = min(TANK_EXP_CAP, r["mon_taken"] / len(s.monsters) * TANK_EXP_RATE)
        pool = (r["by_drop"]["extra"] * 10 + r["by_drop"]["crowd"] * 10 + r["by_drop"]["main"] * 40 +
                r["by_drop"]["boss"] * 200) * mon_share
        per = pool / len(s.monsters)
        for m in s.monsters:
            m[1] += per + tank_exp + 3 + (0 if r["lost"] else 15)     # 받아 낸 피해(하루 끝) + 작업 3(파기는 0, Y-289) + 하루 승리 15(이긴 날만)
        if r["lost"]:
            # 되돌리기(Y-255·Y-291): 그날 시작(전날 끝 재배치 뒤)으로. 그 시도에서 새로 벌어 넣은 것의 절반만 더함(쌓임)
            new_g = gold_drop * took
            new_m = mana_drop * took
            exp_keep = [m[1] for m in s.monsters]
            restore(s, morning)
            for m, e in zip(s.monsters, exp_keep):
                m[1] = e
            s.gold += 0.5 * new_g
            s.mana += 0.5 * new_m
            rows.append(row(d, s, r, g_in, m_in, rp, is_boss, lost=True, played=played))
            if is_boss:
                s.mana += RANK_THRESHOLD     # 건 마력 돌려받음
                boss_day = None
            continue   # 같은 날을 다시 한다(시간은 더 들었다)
        s.seen |= new_cls
        s.mon_down = r["down_next"]
        s.gold = min(store_cap(s, "gold"), s.gold + g_in - r["stolen_g"])
        s.mana = min(store_cap(s, "mana"), s.mana + m_in - r["stolen_m"])
        s.gold = max(0, s.gold)
        s.mana = max(0, s.mana)
        s.rp += rp
        cum["gold"] += g_in
        cum["mana"] += m_in
        cum["rp"] += rp
        # 밭
        s.food = min(store_cap(s, "food"), s.food + s.fields * FIELD_YIELD_PER_DAY)
        finish_research(s)
        if CFG["reward"]:
            day_end_reward(s, d)
        rows.append(row(d, s, r, g_in, m_in, rp, is_boss, lost=False, played=played))
        if is_boss:
            result = dict(day=d, played=played, minutes=(played - 1) * DAY_SEC / 60 + DAY_SEC / 60 * 0.55)
            break
        # 승급전 걸기: 문턱만큼 곳간에 차면 바로 건다
        if boss_day is None and s.mana >= RANK_THRESHOLD and not CFG["m0a"]:
            s.mana -= RANK_THRESHOLD
            boss_day = d + 1
        d += 1
    return s, rows, result


def snapshot(s):
    import copy
    return copy.deepcopy(s.__dict__)


def restore(s, snap):
    import copy
    keep_mon = [m[1] for m in s.monsters]
    s.__dict__.update(copy.deepcopy(snap))
    # 경험치는 다 이어진다
    for m, e in zip(s.monsters, keep_mon):
        m[1] = max(m[1], e)


def row(d, s, r, g_in, m_in, rp, boss, lost, played):
    k = r["kills"]
    tot = sum(k.values())
    dm = r["dmg"]
    dsum = sum(dm.values())
    lvs = [s.mon_level(e) for _, e in s.monsters]
    return dict(
        day=d, played=played, boss=boss, lost=lost,
        enemies=r["total"], killed=tot, escaped=r["escaped"],
        trap_dmg=dm["trap"] / dsum if dsum else 0,
        mon_dmg=dm["monster"] / dsum if dsum else 0,
        but_dmg=dm["butler"] / dsum if dsum else 0,
        lord_dmg=dm["lord"] / dsum if dsum else 0,
        gold_in=g_in, mana_in=m_in, rp_in=rp, stolen_g=r["stolen_g"],
        gold=s.gold, mana=s.mana, rp=s.rp, food=s.food,
        stock=sum(s.stock.values()),
        traps=len(s.traps), trap_lv=sum(l for _, l in s.traps) / max(1, len(s.traps)),
        mons=len(s.monsters), mon_lv=sum(lvs) / len(lvs),
        butler=s.butler, lord=s.lord, lord_taken=r["lord_taken"], lord_hp=r["lord_hp"],
        floor=s.floor_units, res="/".join(f"{RESEARCH[k][0]}{v}" for k, v in s.res_done.items() if v),
    )


NAMES = {"normal": "보통(섞어 씀)", "trap": "함정 위주", "monster": "몬스터 위주",
         "hero": "집사·마왕님 위주", "trap0": "마왕님 Lv0 + 함정 몰빵", "monster0": "마왕님 Lv0 + 몬스터 몰빵",
         "hoard": "마력만 모으기(꼼수 확인)"}


def table(rows, cols, heads):
    out = ["| " + " | ".join(heads) + " |", "|" + "---|" * len(heads)]
    for r in rows:
        out.append("| " + " | ".join(c(r) for c in cols) + " |")
    return "\n".join(out)


def fmt_day(r):
    tag = " 승급전" if r["boss"] else ""
    tag += " (짐→다시)" if r["lost"] else ""
    return f"{r['day']}{tag}"


POLICIES = ["normal", "trap", "monster", "hero", "trap0", "monster0", "hoard"]


def m0a_report():
    """M0-a 판(3~4일): 낮밤·연구·소환·미믹·미끼·승급전 꺼짐."""
    CFG["m0a"] = True
    try:
        print("### M0-a(4일) — 보통(섞어 씀) 날짜별\n")
        s, rows, _ = play("normal", max_days=4)
        print(table(rows,
                    [fmt_day, lambda r: str(r["enemies"]), lambda r: f"{r['killed']:.0f}",
                     lambda r: f"{r['trap_dmg']*100:.0f}/{r['mon_dmg']*100:.0f}/{r['but_dmg']*100:.0f}/{r['lord_dmg']*100:.0f}",
                     lambda r: f"{r['gold_in']:.0f}", lambda r: f"{r['mana_in']:.0f}", lambda r: f"{r['stolen_g']:.0f}",
                     lambda r: f"{r['gold']:.0f}", lambda r: f"{r['mana']:.0f}",
                     lambda r: f"{r['traps']}·{r['trap_lv']:.1f}", lambda r: str(r["stock"]),
                     lambda r: f"{r['mons']}·{r['mon_lv']:.1f}", lambda r: f"{r['butler']}/{r['lord']}",
                     lambda r: f"{r['lord_taken']:.0f}/{r['lord_hp']}"],
                    ["날", "적", "처치", "피해 몫 함정/몬/집/마왕 %", "골드 들어옴", "마력 들어옴", "털린 골드",
                     "골드 남음", "마력 남음", "놓인 함정·평균Lv", "재고", "몬스터 수·평균Lv", "집사/마왕 Lv",
                     "마왕님 받은 피해/체력"]))
        print()
        print("### M0-a(4일) — 전략별 「첫 3일 버팀」 확인\n")
        out = ["| 전략 | 1~4일 진 날 | 4일 끝 골드 | 4일 끝 마력 | 함정 수·Lv | 몬스터 수 | 집사/마왕 Lv | 1~4일 털린 골드 합 |",
               "|---|---|---|---|---|---|---|---|"]
        for pol in POLICIES:
            s, rows, _ = play(pol, max_days=4)
            lost = [r["day"] for r in rows if r["lost"]]
            last = [r for r in rows if not r["lost"]][-1]
            out.append(f"| {NAMES[pol]} | {','.join(map(str, lost)) or '없음'} | {last['gold']:.0f} | {last['mana']:.0f} | "
                       f"{last['traps']}·{last['trap_lv']:.1f} | {last['mons']} | {last['butler']}/{last['lord']} | "
                       f"{sum(r['stolen_g'] for r in rows if not r['lost']):.0f} |")
        print("\n".join(out))
        print()
    finally:
        CFG["m0a"] = False


def assumption_report():
    """흔들리는 계산 가정: 하나씩 바꿔 전략별 첫 승급이 얼마나 달라지나."""
    base = dict(CFG)
    variants = [
        ("기본값", {}),
        ("A1 몬스터 회복 없음(×1.0)", {"regen": 1.0}),
        ("A1 몬스터 회복 느림(×1.2)", {"regen": 1.2}),
        ("A1 몬스터 회복 빠름(×2.0)", {"regen": 2.0}),
        ("사람 줍기 시간 −30%", {"collect": 0.7}),
        ("사람 줍기 시간 +30%", {"collect": 1.3}),
        ("충격파 하루 0번", {"shock_uses": 0}),
        ("충격파 하루 40번", {"shock_uses": 40}),
        ("적이 지나는 함정 몫 ×0.8", {"path": 0.8}),
        ("적이 지나는 함정 몫 ×1.2", {"path": 1.2}),
    ]
    heads = ["바꾼 가정"] + [NAMES[q] for q in POLICIES]
    out = ["| " + " | ".join(heads) + " |", "|" + "---|" * len(heads)]
    for label, ch in variants:
        CFG.update(base)
        CFG.update(ch)
        cells = [label]
        for pol in POLICIES:
            s, rows, res = play(pol)
            lost = sum(1 for r in rows if r["lost"])
            cells.append(f"{res['day']}일째·{res['minutes']:.0f}분" + (f"(짐{lost})" if lost else "") if res else f"24일 안 못 함(짐{lost})")
        out.append("| " + " | ".join(cells) + " |")
    CFG.update(base)
    print("### 흔들리는 가정 — 하나씩 바꿨을 때 첫 승급(날·1배속 시간·진 날 수)\n")
    print("\n".join(out))
    print()


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    detail = "--detail" in sys.argv
    m0a_report()
    assumption_report()
    results = {}
    for p in POLICIES:
        s, rows, res = play(p)
        results[p] = (s, rows, res)
    # 1) 보통 전략 날짜 표
    s, rows, res = results["normal"]
    print("### 보통(섞어 씀) — 날짜별\n")
    print(table(rows,
                [fmt_day, lambda r: str(r["enemies"]), lambda r: f"{r['killed']:.0f}",
                 lambda r: f"{r['trap_dmg']*100:.0f}/{r['mon_dmg']*100:.0f}/{r['but_dmg']*100:.0f}/{r['lord_dmg']*100:.0f}",
                 lambda r: f"{r['gold_in']:.0f}", lambda r: f"{r['mana_in']:.0f}", lambda r: f"{r['rp_in']:.0f}",
                 lambda r: f"{r['stolen_g']:.0f}",
                 lambda r: f"{r['gold']:.0f}", lambda r: f"{r['mana']:.0f}", lambda r: f"{r['rp']:.0f}",
                 lambda r: f"{r['traps']}·{r['trap_lv']:.1f}", lambda r: f"{r['mons']}·{r['mon_lv']:.1f}",
                 lambda r: f"{r['butler']}/{r['lord']}", lambda r: f"{r['lord_taken']:.0f}/{r['lord_hp']}",
                 lambda r: f"{r['floor']:.0f}"],
                ["날", "적", "처치", "피해 몫 함정/몬/집/마왕 %", "골드 들어옴", "마력 들어옴", "연구점수 얻음",
                 "털린 골드", "골드 남음", "마력 남음", "연구점수 남음", "함정 수·평균Lv", "몬스터 수·평균Lv",
                 "집사/마왕 Lv", "마왕님 받은 피해/체력", "바닥에 남은 덩어리"]))
    print()
    print("### 전략별 첫 승급\n")
    out = ["| 전략 | 승급전 날 | 진 날(다시 한 날) | 1배속 플레이 시간 | 이긴 승급전 날 마왕님 받은 피해/체력 | 진 승급전 날 마왕님 받은 피해(첫 판) | 승급전 날 함정 수·Lv | 몬스터 수·Lv | 집사/마왕 Lv | 승급전 날 피해 몫 함정/몬/집/마왕 % |",
           "|---|---|---|---|---|---|---|---|---|---|"]
    for p, (s, rows, res) in results.items():
        lost = sum(1 for r in rows if r["lost"])
        if res:
            b = [r for r in rows if r["boss"] and not r["lost"]][-1]
            lb = [r for r in rows if r["boss"] and r["lost"]]
            lbs = f"{lb[0]['lord_taken']:.0f}/{lb[0]['lord_hp']} ({lb[0]['day']}일째)" if lb else "—"
            out.append(f"| {NAMES[p]} | {res['day']}일째 | {lost} | {res['minutes']:.0f}분 | {b['lord_taken']:.0f}/{b['lord_hp']} | {lbs} | {b['traps']}·{b['trap_lv']:.1f} | "
                       f"{b['mons']}·{b['mon_lv']:.1f} | {b['butler']}/{b['lord']} | "
                       f"{b['trap_dmg']*100:.0f}/{b['mon_dmg']*100:.0f}/{b['but_dmg']*100:.0f}/{b['lord_dmg']*100:.0f} |")
        else:
            out.append(f"| {NAMES[p]} | 24일 안에 못 함 | {lost} | — | | | | | | |")
    print("\n".join(out))
    print()
    # 누적표(전략별 마력)
    print("### 전략별 날짜별 마력(곳간) — 승급 문턱 %d\n" % RANK_THRESHOLD)
    maxd = max(len(v[1]) for v in results.values())
    heads = ["날"] + [NAMES[p] for p in results]
    out = ["| " + " | ".join(heads) + " |", "|" + "---|" * len(heads)]
    for i in range(maxd):
        cells = [str(i + 1)]
        for p, (s, rows, res) in results.items():
            if i < len(rows):
                r = rows[i]
                mark = " ★걸기" if (i + 1 < len(rows) and rows[i + 1]["boss"] and not r["boss"]) else ""
                if r["boss"]:
                    mark = " 승급전" + ("(짐)" if r["lost"] else "(이김)")
                cells.append(f"{r['mana']:.0f}{mark}")
            else:
                cells.append("")
        out.append("| " + " | ".join(cells) + " |")
    print("\n".join(out))
    print()
    # 누적 수입 표(보통)
    print("### 보통 — 누적(곳간에 넣은 양)\n")
    cg = cm = cr = 0
    out = ["| 날 | 누적 골드 | 누적 마력 | 누적 연구 점수 | 끝난 연구(단계) |", "|---|---|---|---|---|"]
    for r in rows_of("normal", results):
        cg += r["gold_in"]
        cm += r["mana_in"]
        cr += r["rp_in"]
        out.append(f"| {r['day']} | {cg:.0f} | {cm:.0f} | {cr:.0f} | {r['res']} |")
    s = results["normal"][0]
    print("\n".join(out))
    print()
    print("보통 전략 마지막까지 쓴 골드:", {k: round(v) for k, v in s.spent.items()},
          " 쓴 마력:", {k: round(v) for k, v in s.spent_mana.items()})
    if detail:
        for p in ["trap", "monster", "hero", "trap0", "monster0", "hoard"]:
            s, rows, res = results[p]
            print(f"\n### {NAMES[p]} — 날짜별\n")
            print(table(rows,
                        [fmt_day, lambda r: f"{r['killed']:.0f}/{r['enemies']}",
                         lambda r: f"{r['trap_dmg']*100:.0f}/{r['mon_dmg']*100:.0f}/{r['but_dmg']*100:.0f}/{r['lord_dmg']*100:.0f}",
                         lambda r: f"{r['gold_in']:.0f}", lambda r: f"{r['mana_in']:.0f}",
                         lambda r: f"{r['gold']:.0f}", lambda r: f"{r['mana']:.0f}",
                         lambda r: f"{r['traps']}·{r['trap_lv']:.1f}", lambda r: f"{r['mons']}·{r['mon_lv']:.1f}",
                         lambda r: f"{r['butler']}/{r['lord']}", lambda r: f"{r['lord_taken']:.0f}/{r['lord_hp']}",
                         lambda r: f"{r['stolen_g']:.0f}"],
                        ["날", "처치/적", "피해 몫 %", "골드+", "마력+", "골드", "마력", "함정", "몬스터", "집사/마왕",
                         "마왕님 피해", "털린 골드"]))
            print("쓴 골드:", {k: round(v) for k, v in s.spent.items()}, " 쓴 마력:", {k: round(v) for k, v in s.spent_mana.items()})


def rows_of(p, results):
    return results[p][1]


if __name__ == "__main__":
    main()
