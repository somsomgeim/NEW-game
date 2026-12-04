// 세로 투기장(360×440) 고해상도 DPR 대응 Canvas 2D 렌더러 + 타격감 VFX 엔진

export const LOGICAL_W = 360;
export const LOGICAL_H = 440;

const CLASS_SYMBOL_FALLBACK = 'melee';

export class ArenaRenderer {
  constructor(canvas, opts = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.onChainKill = typeof opts.onChainKill === 'function' ? opts.onChainKill : null;

    this.dpr = 1;
    this.cssW = LOGICAL_W;
    this.cssH = LOGICAL_H;
    this.scale = 1;
    this.elapsed = 0;

    // VFX 풀
    this.sparks = [];       // { x, y, vx, vy, life, maxLife, size, color }
    this.burstRings = [];   // { x, y, radius, life, maxLife, color, lineWidth }
    this.afterimages = [];  // { x, y, radius, side, life, maxLife }
    this.popups = [];       // { x, y, vy, text, kind, targetUid, total, displayVal, life, maxLife, countDur, color, big, createdAt }
    this.dmgBuckets = new Map(); // targetUid -> popup ref (0.5초 평타 합산)
    this.orderWaves = [];   // { color, life, maxLife, name }
    this.windupLabels = []; // { x, y, name, life, maxLife }

    this.screenShake = 0;
    this.selectedUid = null;
    this.lastChainBannerKey = '';
  }

  reset() {
    this.sparks.length = 0;
    this.burstRings.length = 0;
    this.afterimages.length = 0;
    this.popups.length = 0;
    this.dmgBuckets.clear();
    this.orderWaves.length = 0;
    this.windupLabels.length = 0;
    this.screenShake = 0;
    this.selectedUid = null;
    this.lastChainBannerKey = '';
    this.elapsed = 0;
  }

  setSelectedUnit(uid) {
    this.selectedUid = uid || null;
  }

  resizeToStage(stageEl) {
    if (!this.canvas || !stageEl) return;
    const rect = stageEl.getBoundingClientRect();
    const availW = Math.max(160, rect.width - 8);
    const availH = Math.max(180, rect.height - 8);
    const ratio = LOGICAL_W / LOGICAL_H;

    let cssW = availW;
    let cssH = cssW / ratio;
    if (cssH > availH) {
      cssH = availH;
      cssW = cssH * ratio;
    }

    this.cssW = Math.floor(cssW);
    this.cssH = Math.floor(cssH);
    this.dpr = Math.min(window.devicePixelRatio || 1, 3);

    this.canvas.style.width = `${this.cssW}px`;
    this.canvas.style.height = `${this.cssH}px`;
    this.canvas.width = Math.max(1, Math.round(this.cssW * this.dpr));
    this.canvas.height = Math.max(1, Math.round(this.cssH * this.dpr));
    this.scale = (this.cssW * this.dpr) / LOGICAL_W;
  }

  consumeEvents(events, battleView) {
    if (!Array.isArray(events) || events.length === 0) return;

    const unitMap = new Map();
    if (battleView && Array.isArray(battleView.units)) {
      for (const u of battleView.units) unitMap.set(u.uid, u);
    }

    for (const ev of events) {
      if (!ev || !ev.type) continue;
      switch (ev.type) {
        case 'hit':
          this._onHit(ev);
          break;
        case 'dodge':
          this._onDodge(ev, unitMap.get(ev.uid));
          break;
        case 'heal':
          this._onHeal(ev);
          break;
        case 'shield':
          this._onShield(ev);
          break;
        case 'skillWindup':
          this._onSkillWindup(ev);
          break;
        case 'skillBurst':
          this._onSkillBurst(ev);
          break;
        case 'projectile':
          this._spawnSparks(ev.x, ev.y, 3, ev.side === 'away' ? '#ff944d' : '#7aa4ff', 42, 0.18);
          break;
        case 'wallHit':
          this._onWallHit(ev);
          break;
        case 'ko':
          this._onKo(ev);
          break;
        case 'orderTelegraph':
          this._onOrderTelegraph(ev);
          break;
        case 'order':
          this._onOrder(ev);
          break;
        case 'battleEnd':
          this._onBattleEnd(ev);
          break;
        default:
          break;
      }
    }
  }

  _onHit(ev) {
    const amount = Math.max(0, Math.round(ev.amount || 0));
    const isCritOrSkill = Boolean(ev.crit || ev.isSkill);
    const sparkColor = ev.crit ? '#ffd166' : ev.isSkill ? '#ff944d' : '#e6ecff';
    const sparkCount = isCritOrSkill ? 6 : 4;
    this._spawnSparks(ev.x, ev.y, sparkCount, sparkColor, isCritOrSkill ? 88 : 58, 0.24);

    if (ev.crit) {
      this.burstRings.push({
        x: ev.x,
        y: ev.y,
        radius: 18,
        life: 0,
        maxLife: 0.2,
        color: '#ffd166',
        lineWidth: 2.2,
      });
      this.screenShake = Math.min(2.4, this.screenShake + 1.1);
    }

    if (amount <= 0) return;

    // 일반 평타는 0.5초 대상별 합산으로 8v8 난전 가독성 유지
    if (!isCritOrSkill && ev.targetUid) {
      const prev = this.dmgBuckets.get(ev.targetUid);
      if (prev && this.elapsed - prev.createdAt <= 0.5 && prev.life < prev.maxLife - 0.1) {
        prev.total += amount;
        prev.life = Math.min(prev.life, 0.04);
        prev.x = ev.x;
        prev.y = ev.y - 12;
        return;
      }
    }

    const popup = {
      x: ev.x + (Math.random() - 0.5) * 10,
      y: ev.y - 14,
      vy: isCritOrSkill ? -28 : -20,
      kind: 'dmg',
      targetUid: ev.targetUid || null,
      total: amount,
      displayVal: 0,
      life: 0,
      maxLife: isCritOrSkill ? 0.78 : 0.62,
      countDur: 0.15,
      color: ev.crit ? '#ffd166' : ev.isSkill ? '#ff9248' : '#f2f5ff',
      suffix: ev.crit ? '!' : ev.isSkill ? '!' : '',
      big: isCritOrSkill,
      createdAt: this.elapsed,
    };
    this.popups.push(popup);
    if (!isCritOrSkill && ev.targetUid) {
      this.dmgBuckets.set(ev.targetUid, popup);
    }
  }

  _onDodge(ev, unit) {
    const sideOffset = (Math.random() < 0.5 ? -1 : 1) * 12;
    this.afterimages.push({
      x: ev.x + sideOffset,
      y: ev.y,
      radius: unit ? unit.radius : 13,
      side: unit ? unit.side : 'home',
      life: 0,
      maxLife: 0.28,
    });
    this.popups.push({
      x: ev.x + sideOffset * 1.1,
      y: ev.y - 16,
      vy: -22,
      kind: 'text',
      text: '회피',
      life: 0,
      maxLife: 0.5,
      countDur: 0.01,
      color: '#9be7ff',
      big: false,
      createdAt: this.elapsed,
    });
  }

  _onHeal(ev) {
    const amount = Math.max(1, Math.round(ev.amount || 0));
    this._spawnSparks(ev.x, ev.y, 4, '#5ef2a5', 38, 0.34);
    this.popups.push({
      x: ev.x,
      y: ev.y - 16,
      vy: -24,
      kind: 'heal',
      total: amount,
      displayVal: 0,
      life: 0,
      maxLife: 0.66,
      countDur: 0.15,
      color: '#5ef2a5',
      prefix: '+',
      suffix: '',
      big: false,
      createdAt: this.elapsed,
    });
  }

  _onShield(ev) {
    const amount = Math.max(1, Math.round(ev.amount || 0));
    this.burstRings.push({
      x: ev.x,
      y: ev.y,
      radius: 20,
      life: 0,
      maxLife: 0.28,
      color: '#6ce0ff',
      lineWidth: 2,
    });
    this.popups.push({
      x: ev.x,
      y: ev.y - 18,
      vy: -18,
      kind: 'text',
      text: `+${amount} 막`,
      life: 0,
      maxLife: 0.55,
      countDur: 0.01,
      color: '#7ee6ff',
      big: false,
      createdAt: this.elapsed,
    });
  }

  _onSkillWindup(ev) {
    if (ev.name) {
      this.windupLabels.push({
        x: ev.x,
        y: ev.y - 22,
        name: ev.name,
        life: 0,
        maxLife: 0.5,
      });
    }
  }

  _onSkillBurst(ev) {
    const r = Math.max(18, ev.radius || 46);
    const col = ev.color || '#ffb347';
    // 판정 반경과 1:1 크기의 굵은 폭발 고리
    this.burstRings.push({
      x: ev.x,
      y: ev.y,
      radius: r,
      life: 0,
      maxLife: 0.34,
      color: col,
      lineWidth: 4.5,
      fillAlpha: 0.18,
    });
    this._spawnSparks(ev.x, ev.y, 10, col, Math.max(70, r * 1.6), 0.32);
    this.screenShake = Math.min(2.6, this.screenShake + (r >= 50 ? 1.7 : 1.0));
  }

  _onWallHit(ev) {
    const x = Number(ev.x) || 0;
    const y = Number(ev.y) || 0;
    this._spawnSparks(x, y, 6, '#ffcf70', 78, 0.24);
    this._spawnSparks(x, y, 4, '#c2cee8', 54, 0.2);
    this.burstRings.push({
      x,
      y,
      radius: 10,
      life: 0,
      maxLife: 0.16,
      color: '#ffd166',
      lineWidth: 1.6,
    });
  }

  _onKo(ev) {
    const col = ev.side === 'away' ? '#ff6b7a' : '#85a6ff';
    this.burstRings.push({
      x: ev.x,
      y: ev.y,
      radius: 30,
      life: 0,
      maxLife: 0.38,
      color: col,
      lineWidth: 3.5,
      fillAlpha: 0.2,
    });
    this._spawnSparks(ev.x, ev.y, 10, '#ffd166', 96, 0.42);
    this.popups.push({
      x: ev.x,
      y: ev.y - 14,
      vy: -24,
      kind: 'text',
      text: 'KO!',
      life: 0,
      maxLife: 0.72,
      countDur: 0.01,
      color: '#ffdf73',
      big: true,
      createdAt: this.elapsed,
    });
    this.screenShake = Math.min(2.8, this.screenShake + 1.5);

    if (ev.chainCount >= 3 && this.onChainKill) {
      this.onChainKill(ev.side, ev.chainCount);
    }
  }

  _onOrderTelegraph(ev) {
    const dur = Math.max(0.4, Number(ev.duration) || 1.0);
    this.orderWaves.push({
      kind: 'telegraph',
      side: ev.side || 'away',
      color: '#ff6b4a',
      name: `⚠ ${ev.name || '상대 작전 예고!'}`,
      life: 0,
      maxLife: dur,
    });
    this.screenShake = Math.min(1.6, this.screenShake + 0.6);
  }

  _onOrder(ev) {
    const isAway = ev.side === 'away';
    if (isAway) {
      this.orderWaves = this.orderWaves.filter((w) => !(w.kind === 'telegraph' && w.side === 'away'));
    }
    const colorMap = {
      charge: '#ff6e54',
      protect: '#58d0ff',
      belRoar: '#f5c242',
    };
    const col = isAway ? '#ff586b' : (colorMap[ev.orderId] || '#f5c242');
    this.orderWaves.push({
      kind: 'order',
      side: isAway ? 'away' : 'home',
      color: col,
      name: isAway ? `적: ${ev.name || '감독 작전!'}` : (ev.name || '감독 작전!'),
      life: 0,
      maxLife: 0.72,
    });
    this.screenShake = Math.min(2.4, this.screenShake + 1.2);
  }

  _onBattleEnd(ev) {
    const col = ev.winner === 'home' ? '#f5c242' : '#ff586b';
    this.orderWaves.push({
      color: col,
      name: ev.winner === 'home' ? '승리!' : ev.winner === 'away' ? '패배' : '무승부',
      life: 0,
      maxLife: 0.9,
    });
  }

  _spawnSparks(x, y, count, color, speed, maxLife) {
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.6;
      const spd = speed * (0.55 + Math.random() * 0.65);
      this.sparks.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        life: 0,
        maxLife: maxLife * (0.8 + Math.random() * 0.4),
        size: 1.8 + Math.random() * 2.1,
        color,
      });
    }
  }

  render(battleView, dtSec = 1 / 60) {
    const ctx = this.ctx;
    if (!ctx) return;

    const dt = Math.min(0.05, Math.max(0, dtSec));
    const simDt = battleView && battleView.paused ? 0 : dt;
    this.elapsed += simDt;

    this._updateVfx(simDt);

    // 상대 감독 예고 링은 배속(×1/×2/×3)·저장 복원과 무관하게 전투 뷰 remaining과 정확히 동기화
    const tel = battleView && battleView.awayOrderTelegraph;
    if (!tel) {
      this.orderWaves = this.orderWaves.filter((w) => w.kind !== 'telegraph');
    } else {
      let hasTel = false;
      for (const w of this.orderWaves) {
        if (w.kind === 'telegraph') {
          hasTel = true;
          w.life = Math.max(0, Math.min(w.maxLife, w.maxLife - tel.remaining));
        }
      }
      if (!hasTel) {
        const maxLife = Math.max(1.0, tel.remaining);
        this.orderWaves.push({
          kind: 'telegraph',
          side: 'away',
          color: '#ff6b4a',
          name: `⚠ ${tel.name || '상대 작전 예고!'}`,
          life: Math.max(0, maxLife - tel.remaining),
          maxLife,
        });
      }
    }

    // 연쇄 처치 동기화 확인
    if (battleView && battleView.chainKills && battleView.chainKills.count >= 3 && battleView.chainKills.timer > 0) {
      const ckKey = `${battleView.chainKills.side}:${battleView.chainKills.count}`;
      if (ckKey !== this.lastChainBannerKey && this.onChainKill) {
        this.lastChainBannerKey = ckKey;
        this.onChainKill(battleView.chainKills.side, battleView.chainKills.count);
      }
    }

    ctx.save();
    ctx.scale(this.scale, this.scale);

    // 미세 화면 잔떨림
    if (this.screenShake > 0.05) {
      const sx = (Math.random() - 0.5) * 2 * this.screenShake;
      const sy = (Math.random() - 0.5) * 2 * this.screenShake;
      ctx.translate(sx, sy);
    }

    this._drawArenaFloor(ctx, battleView);

    if (battleView) {
      const obstacles = battleView.obstacles || [];
      this._drawObstacles(ctx, obstacles, 'ground');
      this._drawZones(ctx, battleView.zones || []);
      this._drawObstacles(ctx, obstacles, 'solid');
      this._drawAfterimages(ctx);
      this._drawUnits(ctx, battleView.units || [], battleView);
      this._drawProjectiles(ctx, battleView.projectiles || []);
    }

    this._drawBurstRings(ctx);
    this._drawSparks(ctx);
    this._drawWindupLabels(ctx);
    this._drawPopups(ctx);
    this._drawOrderWaves(ctx);

    ctx.restore();
  }

  _updateVfx(dt) {
    if (dt <= 0) return;

    this.screenShake = Math.max(0, this.screenShake - dt * 11);

    for (let i = this.sparks.length - 1; i >= 0; i--) {
      const s = this.sparks[i];
      s.life += dt;
      if (s.life >= s.maxLife) {
        this.sparks.splice(i, 1);
        continue;
      }
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.vx *= 0.92;
      s.vy *= 0.92;
    }

    for (let i = this.burstRings.length - 1; i >= 0; i--) {
      const r = this.burstRings[i];
      r.life += dt;
      if (r.life >= r.maxLife) this.burstRings.splice(i, 1);
    }

    for (let i = this.afterimages.length - 1; i >= 0; i--) {
      const a = this.afterimages[i];
      a.life += dt;
      if (a.life >= a.maxLife) this.afterimages.splice(i, 1);
    }

    for (let i = this.windupLabels.length - 1; i >= 0; i--) {
      const w = this.windupLabels[i];
      w.life += dt;
      w.y -= 10 * dt;
      if (w.life >= w.maxLife) this.windupLabels.splice(i, 1);
    }

    for (let i = this.popups.length - 1; i >= 0; i--) {
      const p = this.popups[i];
      p.life += dt;
      if (p.life >= p.maxLife) {
        this.popups.splice(i, 1);
        continue;
      }
      p.y += p.vy * dt;
      p.vy *= 0.94;
      if (p.kind === 'dmg' || p.kind === 'heal') {
        const ratio = Math.min(1, p.life / (p.countDur || 0.15));
        p.displayVal = Math.max(1, Math.round(p.total * ratio));
      }
    }

    for (let i = this.orderWaves.length - 1; i >= 0; i--) {
      const w = this.orderWaves[i];
      w.life += dt;
      if (w.life >= w.maxLife) this.orderWaves.splice(i, 1);
    }
  }

  _drawArenaFloor(ctx, battleView) {
    // 어두운 마계 투기장 바닥
    const grad = ctx.createRadialGradient(LOGICAL_W / 2, LOGICAL_H / 2, 20, LOGICAL_W / 2, LOGICAL_H / 2, 270);
    grad.addColorStop(0, '#1a1f31');
    grad.addColorStop(0.65, '#121522');
    grad.addColorStop(1, '#0b0d15');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

    // 적진(상단) vs 아군진(하단) 은은한 진영 틴트
    const hasTelegraph = Boolean(battleView && battleView.awayOrderTelegraph);
    const topAlpha = hasTelegraph ? (0.2 + 0.12 * Math.sin(this.elapsed * 18)) : 0.11;
    const topGlow = ctx.createLinearGradient(0, 0, 0, 140);
    topGlow.addColorStop(0, `rgba(255, 88, 107, ${topAlpha.toFixed(3)})`);
    topGlow.addColorStop(1, 'rgba(255, 88, 107, 0)');
    ctx.fillStyle = topGlow;
    ctx.fillRect(0, 0, LOGICAL_W, 140);

    const botGlow = ctx.createLinearGradient(0, LOGICAL_H - 140, 0, LOGICAL_H);
    botGlow.addColorStop(0, 'rgba(110, 92, 255, 0)');
    botGlow.addColorStop(1, 'rgba(110, 92, 255, 0.13)');
    ctx.fillStyle = botGlow;
    ctx.fillRect(0, LOGICAL_H - 140, LOGICAL_W, 140);

    // 타일 격자선
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.035)';
    ctx.lineWidth = 1;
    for (let x = 36; x < LOGICAL_W; x += 36) {
      ctx.beginPath();
      ctx.moveTo(x, 12);
      ctx.lineTo(x, LOGICAL_H - 12);
      ctx.stroke();
    }
    for (let y = 44; y < LOGICAL_H; y += 44) {
      ctx.beginPath();
      ctx.moveTo(12, y);
      ctx.lineTo(LOGICAL_W - 12, y);
      ctx.stroke();
    }

    // 외곽 투기장 보더
    ctx.strokeStyle = battleView && battleView.suddenDeath ? 'rgba(255, 88, 107, 0.65)' : 'rgba(128, 142, 198, 0.25)';
    ctx.lineWidth = 2;
    ctx.strokeRect(10, 10, LOGICAL_W - 20, LOGICAL_H - 20);

    // 중앙선 & 마계 투기장 원형 링
    ctx.strokeStyle = 'rgba(164, 178, 232, 0.16)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(18, LOGICAL_H / 2);
    ctx.lineTo(LOGICAL_W - 18, LOGICAL_H / 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(LOGICAL_W / 2, LOGICAL_H / 2, 74, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(140, 94, 255, 0.15)';
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.arc(LOGICAL_W / 2, LOGICAL_H / 2, 54, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  _drawObstacles(ctx, obstacles, layer = 'all') {
    if (!Array.isArray(obstacles) || obstacles.length === 0) return;
    for (const o of obstacles) {
      if (!o) continue;
      const isLava = o.kind === 'lava';
      if (layer === 'ground' && !isLava) continue;
      if (layer === 'solid' && isLava) continue;

      if (isLava) {
        this._drawLavaObstacle(ctx, o);
      } else if (o.kind === 'pillar') {
        this._drawPillarObstacle(ctx, o);
      } else {
        this._drawWallObstacle(ctx, o);
      }
    }
  }

  _drawLavaObstacle(ctx, o) {
    ctx.save();
    ctx.beginPath();
    if (o.shape === 'circle') {
      const r = Math.max(8, o.r || 20);
      ctx.arc(o.x, o.y, r, 0, Math.PI * 2);
    } else {
      ctx.rect(o.x, o.y, o.w || 40, o.h || 40);
    }

    // 어두운 붉은 용암 바닥
    ctx.fillStyle = '#380b10';
    ctx.fill();

    // 일렁이는 주황 용암 금 (클리핑 내부)
    ctx.save();
    ctx.clip();
    const minX = o.shape === 'circle' ? o.x - (o.r || 20) : o.x;
    const minY = o.shape === 'circle' ? o.y - (o.r || 20) : o.y;
    const spanW = o.shape === 'circle' ? (o.r || 20) * 2 : (o.w || 40);
    const spanH = o.shape === 'circle' ? (o.r || 20) * 2 : (o.h || 40);

    const pulse = 0.42 + 0.24 * Math.sin(this.elapsed * 3.1 + minX * 0.05);
    const lavaGlow = ctx.createLinearGradient(minX, minY, minX + spanW, minY + spanH);
    lavaGlow.addColorStop(0, `rgba(255, 90, 36, ${pulse.toFixed(3)})`);
    lavaGlow.addColorStop(0.5, `rgba(255, 162, 54, ${(pulse * 0.72).toFixed(3)})`);
    lavaGlow.addColorStop(1, `rgba(214, 42, 58, ${pulse.toFixed(3)})`);
    ctx.fillStyle = lavaGlow;
    ctx.fillRect(minX, minY, spanW, spanH);

    // 용암 맥동 물결선
    ctx.strokeStyle = `rgba(255, 206, 102, ${(0.36 + 0.2 * Math.sin(this.elapsed * 4.2)).toFixed(3)})`;
    ctx.lineWidth = 1.6;
    for (let y = minY + 14; y < minY + spanH - 6; y += 26) {
      const wave = Math.sin(this.elapsed * 2.4 + y * 0.09) * 5;
      ctx.beginPath();
      ctx.moveTo(minX + 4, y + wave);
      ctx.quadraticCurveTo(minX + spanW * 0.5, y - wave, minX + spanW - 4, y + wave * 0.6);
      ctx.stroke();
    }
    ctx.restore();

    // 경계 난간선
    ctx.strokeStyle = '#ff7b47';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.strokeStyle = 'rgba(255, 224, 150, 0.45)';
    ctx.lineWidth = 1;
    ctx.setLineDash([6, 4]);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  }

  _drawPillarObstacle(ctx, o) {
    ctx.save();
    if (o.shape === 'rect') {
      this._drawWallObstacle(ctx, o);
      ctx.restore();
      return;
    }
    const x = o.x;
    const y = o.y;
    const r = Math.max(8, o.r || 20);

    // 바닥 그림자
    ctx.fillStyle = 'rgba(0, 0, 0, 0.52)';
    ctx.beginPath();
    ctx.ellipse(x + 2.5, y + 4.5, r * 1.04, r * 0.96, 0, 0, Math.PI * 2);
    ctx.fill();

    // 기단 테두리
    ctx.fillStyle = '#20263a';
    ctx.beginPath();
    ctx.arc(x, y, r + 1.5, 0, Math.PI * 2);
    ctx.fill();

    // 입체 원형 석주 본체
    const grad = ctx.createRadialGradient(x - r * 0.32, y - r * 0.32, r * 0.12, x, y, r);
    grad.addColorStop(0, '#7c87ab');
    grad.addColorStop(0.55, '#464f6e');
    grad.addColorStop(1, '#23283b');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();

    // 돌 테두리
    ctx.strokeStyle = '#9aa6cf';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    // 상단 하이라이트 호 & 내곽 링
    ctx.strokeStyle = 'rgba(232, 240, 255, 0.42)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(x, y, r * 0.72, -Math.PI * 0.85, -Math.PI * 0.15);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(20, 24, 38, 0.55)';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.arc(x, y, r * 0.52, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  _drawWallObstacle(ctx, o) {
    ctx.save();
    if (o.shape === 'circle') {
      this._drawPillarObstacle(ctx, o);
      ctx.restore();
      return;
    }
    const x = o.x;
    const y = o.y;
    const w = Math.max(8, o.w || 40);
    const h = Math.max(8, o.h || 16);
    const rad = Math.min(5, w * 0.25, h * 0.25);

    // 그림자
    ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
    this._roundRectPath(ctx, x + 2, y + 4, w, h, rad);
    ctx.fill();

    // 두꺼운 석조 장벽 본체
    const grad = ctx.createLinearGradient(x, y, x, y + h);
    grad.addColorStop(0, '#626c8f');
    grad.addColorStop(0.45, '#3b425d');
    grad.addColorStop(1, '#24293d');
    ctx.fillStyle = grad;
    this._roundRectPath(ctx, x, y, w, h, rad);
    ctx.fill();

    // 석재 이음매 줄
    ctx.save();
    ctx.clip();
    ctx.strokeStyle = 'rgba(15, 18, 30, 0.45)';
    ctx.lineWidth = 1;
    if (w >= h) {
      for (let bx = x + 18; bx < x + w - 4; bx += 22) {
        ctx.beginPath();
        ctx.moveTo(bx, y);
        ctx.lineTo(bx, y + h);
        ctx.stroke();
      }
    } else {
      for (let by = y + 18; by < y + h - 4; by += 22) {
        ctx.beginPath();
        ctx.moveTo(x, by);
        ctx.lineTo(x + w, by);
        ctx.stroke();
      }
    }
    // 상단 베벨 하이라이트
    ctx.fillStyle = 'rgba(225, 234, 255, 0.22)';
    ctx.fillRect(x, y, w, Math.min(3, h * 0.3));
    ctx.restore();

    // 외곽 테두리
    ctx.strokeStyle = '#8b97bf';
    ctx.lineWidth = 1.6;
    this._roundRectPath(ctx, x, y, w, h, rad);
    ctx.stroke();
    ctx.restore();
  }

  _roundRectPath(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  _drawZones(ctx, zones) {
    for (const z of zones) {
      const r = Math.max(8, z.radius || 32);
      const prog = Math.max(0, Math.min(1, z.progress || 0));
      const baseColor = z.color || (z.side === 'away' ? '#ff5a6e' : '#63a4ff');

      if (z.kind === 'windup') {
        // 2단계 범위 예고: 바깥 → 안으로 수렴하는 동심원
        ctx.save();
        ctx.fillStyle = z.urgent ? 'rgba(255, 82, 99, 0.16)' : 'rgba(255, 166, 77, 0.10)';
        ctx.beginPath();
        ctx.arc(z.x, z.y, r, 0, Math.PI * 2);
        ctx.fill();

        // 외곽 고정 판정 원 (가장 임박한 위협 urgent는 굵고 밝은 점선 강조)
        ctx.strokeStyle = z.urgent ? '#ff4d6d' : baseColor;
        ctx.lineWidth = z.urgent ? 2.6 : 1.5;
        if (z.urgent) ctx.setLineDash([6, 4]);
        ctx.beginPath();
        ctx.arc(z.x, z.y, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        // 바깥에서 안으로 수렴하는 동심원
        const innerR = Math.max(3, r * (1 - prog));
        ctx.strokeStyle = z.urgent ? '#ffd166' : '#ffffff';
        ctx.globalAlpha = 0.72;
        ctx.lineWidth = z.urgent ? 2.2 : 1.5;
        ctx.beginPath();
        ctx.arc(z.x, z.y, innerR, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      } else if (z.kind === 'burst') {
        // 폭발 단계: 판정 반경과 1:1 크기 굵은 고리
        const alpha = Math.max(0, 1 - prog);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = baseColor;
        ctx.globalAlpha = alpha * 0.22;
        ctx.beginPath();
        ctx.arc(z.x, z.y, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.globalAlpha = alpha;
        ctx.strokeStyle = baseColor;
        ctx.lineWidth = 4.2;
        ctx.beginPath();
        ctx.arc(z.x, z.y, r, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(z.x, z.y, r * 0.92, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      } else {
        // hazard
        ctx.save();
        ctx.fillStyle = baseColor;
        ctx.globalAlpha = 0.14;
        ctx.beginPath();
        ctx.arc(z.x, z.y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 0.5;
        ctx.strokeStyle = baseColor;
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.arc(z.x, z.y, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
    }
  }

  _drawAfterimages(ctx) {
    for (const a of this.afterimages) {
      const alpha = (1 - a.life / a.maxLife) * 0.45;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = a.side === 'away' ? '#ff8fa3' : '#9be7ff';
      ctx.beginPath();
      ctx.arc(a.x, a.y, a.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  _drawUnits(ctx, units, battleView = null) {
    const homeOrderActive = Boolean(battleView && battleView.activeOrderBuff);
    const awayOrderActive = Boolean(battleView && battleView.activeAwayOrderBuff);
    const sorted = [...units].sort((a, b) => a.y - b.y);
    for (const u of sorted) {
      if (!u.alive) continue;

      const shakeX = u.shake > 0 ? Math.sin(this.elapsed * 95 + u.x) * 1.5 : 0;
      const shakeY = u.shake > 0 ? Math.cos(this.elapsed * 88 + u.y) * 1.2 : 0;
      const ux = u.x + shakeX;
      const uy = u.y + shakeY;
      const r = u.isSummon ? Math.max(8, (u.radius || 13) * 0.72) : (u.radius || 14);

      const isHome = u.side === 'home';
      const fillPrimary = isHome ? '#3d63dd' : '#d6455a';
      const rimColor = u.isBel ? '#f5c242' : isHome ? '#9b7bff' : '#ff944d';

      ctx.save();

      // 그림자
      ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
      ctx.beginPath();
      ctx.ellipse(ux, uy + r * 0.88, r * 0.9, r * 0.35, 0, 0, Math.PI * 2);
      ctx.fill();

      // 선택된 유닛 강조 링
      if (this.selectedUid && this.selectedUid === u.uid) {
        ctx.strokeStyle = '#ffd166';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(ux, uy, r + 5, 0, Math.PI * 2);
        ctx.stroke();
      }

      // 소환수 점선 오라
      if (u.isSummon) {
        ctx.strokeStyle = rimColor;
        ctx.lineWidth = 1.2;
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.arc(ux, uy, r + 3, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // 감독 작전 활성 버프 오라 링
      if ((isHome && homeOrderActive) || (!isHome && awayOrderActive)) {
        const pulse = 0.5 + 0.3 * Math.sin(this.elapsed * 10);
        ctx.save();
        ctx.globalAlpha = pulse;
        ctx.strokeStyle = isHome ? '#f5c242' : '#ff7b54';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(ux, uy, r + 4.5, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // 본체 원형 토큰
      ctx.fillStyle = fillPrimary;
      ctx.beginPath();
      ctx.arc(ux, uy, r, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = u.hitstop > 0 ? '#ffffff' : rimColor;
      ctx.lineWidth = u.isBel ? 2.6 : 2;
      ctx.stroke();

      // 보호막 링
      if (u.shield > 0) {
        ctx.strokeStyle = '#6ce0ff';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(ux, uy, r + 3, 0, Math.PI * 2);
        ctx.stroke();
      }

      // 직업별 벡터 심볼
      this._drawClassSymbol(ctx, ux, uy, r * 0.62, u.finalClassId || u.classId || u.role || CLASS_SYMBOL_FALLBACK, '#f7f9ff');

      // 흰 번쩍(flash)
      if (u.flash > 0) {
        ctx.fillStyle = '#ffffff';
        ctx.globalAlpha = Math.min(0.85, u.flash);
        ctx.beginPath();
        ctx.arc(ux, uy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      // 마왕 벨 왕관 표식
      if (u.isBel) {
        this._drawBelCrown(ctx, ux, uy - r - 5);
      }

      // 머리 위 미니 HP + 보호막 바
      const barW = u.isSummon ? 22 : 28;
      const barH = 3.6;
      const bx = ux - barW / 2;
      const by = uy - r - (u.isBel ? 13 : 8);
      const hpRatio = Math.max(0, Math.min(1, (u.hp || 0) / Math.max(1, u.maxHp || 1)));

      ctx.fillStyle = 'rgba(7, 9, 15, 0.85)';
      ctx.fillRect(bx - 0.5, by - 0.5, barW + 1, barH + 1);
      ctx.fillStyle = isHome ? '#41de95' : '#ff586b';
      ctx.fillRect(bx, by, barW * hpRatio, barH);

      if (u.shield > 0) {
        const shRatio = Math.min(1, u.shield / Math.max(1, u.maxHp || 1));
        ctx.fillStyle = '#6ce0ff';
        ctx.fillRect(bx, by, barW * shRatio, 1.8);
      }

      // 시전 중 미니 게이지
      if (u.casting) {
        const castProg = Math.max(0, Math.min(1, u.casting.progress || 0));
        ctx.fillStyle = '#1b2033';
        ctx.fillRect(bx, uy + r + 3, barW, 2.5);
        ctx.fillStyle = '#ffd166';
        ctx.fillRect(bx, uy + r + 3, barW * castProg, 2.5);
      }

      // 이름 라벨 (간결하게)
      if (!u.isSummon) {
        ctx.font = 'bold 8.5px Pretendard, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = 'rgba(240, 244, 255, 0.88)';
        const label = (u.name || '').slice(0, 6);
        ctx.fillText(label, ux, by - 2);
      }

      ctx.restore();
    }
  }

  _drawBelCrown(ctx, x, y) {
    ctx.save();
    ctx.fillStyle = '#f5c242';
    ctx.strokeStyle = '#332200';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x - 6, y + 3);
    ctx.lineTo(x - 7, y - 3);
    ctx.lineTo(x - 2.5, y);
    ctx.lineTo(x, y - 5);
    ctx.lineTo(x + 2.5, y);
    ctx.lineTo(x + 7, y - 3);
    ctx.lineTo(x + 6, y + 3);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  _drawClassSymbol(ctx, x, y, s, clsId, color) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = 1.6;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    switch (clsId) {
      case 'guardian':
      case 'tank': {
        // 방패
        ctx.beginPath();
        ctx.moveTo(x - s * 0.7, y - s * 0.65);
        ctx.lineTo(x + s * 0.7, y - s * 0.65);
        ctx.lineTo(x + s * 0.65, y + s * 0.15);
        ctx.lineTo(x, y + s * 0.85);
        ctx.lineTo(x - s * 0.65, y + s * 0.15);
        ctx.closePath();
        ctx.stroke();
        break;
      }
      case 'breaker': {
        // 대형 망치
        ctx.beginPath();
        ctx.moveTo(x - s * 0.6, y + s * 0.7);
        ctx.lineTo(x + s * 0.35, y - s * 0.25);
        ctx.stroke();
        ctx.fillRect(x - s * 0.1, y - s * 0.85, s * 0.85, s * 0.45);
        break;
      }
      case 'berserker': {
        // 쌍도끼 교차
        ctx.beginPath();
        ctx.moveTo(x - s * 0.7, y + s * 0.7);
        ctx.lineTo(x + s * 0.7, y - s * 0.7);
        ctx.moveTo(x + s * 0.7, y + s * 0.7);
        ctx.lineTo(x - s * 0.7, y - s * 0.7);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(x, y - s * 0.45, s * 0.25, 0, Math.PI, true);
        ctx.stroke();
        break;
      }
      case 'assassin': {
        // 쌍단검
        ctx.beginPath();
        ctx.moveTo(x - s * 0.5, y + s * 0.6);
        ctx.lineTo(x - s * 0.1, y - s * 0.7);
        ctx.moveTo(x + s * 0.5, y + s * 0.6);
        ctx.lineTo(x + s * 0.1, y - s * 0.7);
        ctx.stroke();
        break;
      }
      case 'lancer': {
        // 창
        ctx.beginPath();
        ctx.moveTo(x - s * 0.7, y + s * 0.7);
        ctx.lineTo(x + s * 0.75, y - s * 0.75);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(x + s * 0.8, y - s * 0.8);
        ctx.lineTo(x + s * 0.25, y - s * 0.65);
        ctx.lineTo(x + s * 0.65, y - s * 0.25);
        ctx.closePath();
        ctx.fill();
        break;
      }
      case 'spellblade':
      case 'swordmaster': {
        // 마검 / 검성
        ctx.beginPath();
        ctx.moveTo(x, y - s * 0.85);
        ctx.lineTo(x, y + s * 0.75);
        ctx.moveTo(x - s * 0.45, y + s * 0.35);
        ctx.lineTo(x + s * 0.45, y + s * 0.35);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(x, y - s * 0.15, s * 0.35, 0, Math.PI * 2);
        ctx.stroke();
        break;
      }
      case 'butcher': {
        // 도살자 갈고리 칼
        ctx.beginPath();
        ctx.moveTo(x - s * 0.5, y + s * 0.7);
        ctx.lineTo(x - s * 0.2, y - s * 0.6);
        ctx.lineTo(x + s * 0.6, y - s * 0.6);
        ctx.lineTo(x + s * 0.5, y + s * 0.15);
        ctx.closePath();
        ctx.stroke();
        break;
      }
      case 'archer':
      case 'ranged': {
        // 활과 화살
        ctx.beginPath();
        ctx.arc(x - s * 0.15, y, s * 0.75, -Math.PI * 0.42, Math.PI * 0.42);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(x - s * 0.65, y);
        ctx.lineTo(x + s * 0.8, y);
        ctx.stroke();
        break;
      }
      case 'pyromancer': {
        // 불꽃
        ctx.beginPath();
        ctx.moveTo(x, y - s * 0.85);
        ctx.quadraticCurveTo(x + s * 0.75, y, x + s * 0.4, y + s * 0.7);
        ctx.lineTo(x - s * 0.4, y + s * 0.7);
        ctx.quadraticCurveTo(x - s * 0.75, y, x, y - s * 0.85);
        ctx.stroke();
        break;
      }
      case 'cryomancer': {
        // 빙결 결정
        for (let a = 0; a < 3; a++) {
          const ang = (Math.PI / 3) * a;
          ctx.beginPath();
          ctx.moveTo(x - Math.cos(ang) * s * 0.75, y - Math.sin(ang) * s * 0.75);
          ctx.lineTo(x + Math.cos(ang) * s * 0.75, y + Math.sin(ang) * s * 0.75);
          ctx.stroke();
        }
        break;
      }
      case 'electromancer': {
        // 번개
        ctx.beginPath();
        ctx.moveTo(x + s * 0.25, y - s * 0.85);
        ctx.lineTo(x - s * 0.4, y + s * 0.05);
        ctx.lineTo(x + s * 0.1, y + s * 0.05);
        ctx.lineTo(x - s * 0.25, y + s * 0.85);
        ctx.stroke();
        break;
      }
      case 'cleric':
      case 'saint':
      case 'support': {
        // 십자 + 성광
        ctx.beginPath();
        ctx.moveTo(x, y - s * 0.75);
        ctx.lineTo(x, y + s * 0.75);
        ctx.moveTo(x - s * 0.65, y);
        ctx.lineTo(x + s * 0.65, y);
        ctx.stroke();
        break;
      }
      case 'shaman': {
        // 주술 나선
        ctx.beginPath();
        ctx.arc(x, y, s * 0.6, 0, Math.PI * 1.5);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(x, y, s * 0.22, 0, Math.PI * 2);
        ctx.fill();
        break;
      }
      case 'summoner':
      case 'archmage': {
        // 육망성 / 오라 오브
        ctx.beginPath();
        ctx.moveTo(x, y - s * 0.8);
        ctx.lineTo(x + s * 0.7, y + s * 0.45);
        ctx.lineTo(x - s * 0.7, y + s * 0.45);
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(x, y + s * 0.05, s * 0.25, 0, Math.PI * 2);
        ctx.fill();
        break;
      }
      case 'demonLord': {
        // 마왕 심볼 (뿔 + 코어)
        ctx.beginPath();
        ctx.moveTo(x - s * 0.7, y - s * 0.65);
        ctx.lineTo(x - s * 0.25, y);
        ctx.lineTo(x, y - s * 0.8);
        ctx.lineTo(x + s * 0.25, y);
        ctx.lineTo(x + s * 0.7, y - s * 0.65);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(x, y + s * 0.35, s * 0.3, 0, Math.PI * 2);
        ctx.fill();
        break;
      }
      case 'hero': {
        // 용사 별검
        ctx.beginPath();
        ctx.moveTo(x, y - s * 0.85);
        ctx.lineTo(x + s * 0.22, y - s * 0.22);
        ctx.lineTo(x + s * 0.85, y);
        ctx.lineTo(x + s * 0.22, y + s * 0.22);
        ctx.lineTo(x, y + s * 0.85);
        ctx.lineTo(x - s * 0.22, y + s * 0.22);
        ctx.lineTo(x - s * 0.85, y);
        ctx.lineTo(x - s * 0.22, y - s * 0.22);
        ctx.closePath();
        ctx.stroke();
        break;
      }
      default: {
        // 기본 검
        ctx.beginPath();
        ctx.moveTo(x - s * 0.6, y + s * 0.6);
        ctx.lineTo(x + s * 0.6, y - s * 0.6);
        ctx.moveTo(x - s * 0.35, y + s * 0.1);
        ctx.lineTo(x + s * 0.1, y + s * 0.55);
        ctx.stroke();
        break;
      }
    }
    ctx.restore();
  }

  _drawProjectiles(ctx, projectiles) {
    for (const p of projectiles) {
      const col = p.color || (p.side === 'away' ? '#ff8e47' : '#6ce0ff');
      const r = Math.max(2.5, p.radius || 3.5);

      ctx.save();
      // 꼬리 궤적
      if (Array.isArray(p.trail) && p.trail.length > 1) {
        for (let i = 1; i < p.trail.length; i++) {
          const prev = p.trail[i - 1];
          const cur = p.trail[i];
          const t = i / p.trail.length;
          ctx.strokeStyle = col;
          ctx.globalAlpha = t * 0.75;
          ctx.lineWidth = r * 1.4 * t;
          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(cur.x, cur.y);
          ctx.stroke();
        }
      }

      // 탄두
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = col;
      ctx.lineWidth = 2;
      ctx.beginPath();
      if (p.kind === 'homing') {
        // 유도탄 마름모 글로우
        ctx.moveTo(p.x, p.y - r * 1.7);
        ctx.lineTo(p.x + r * 1.7, p.y);
        ctx.lineTo(p.x, p.y + r * 1.7);
        ctx.lineTo(p.x - r * 1.7, p.y);
        ctx.closePath();
      } else {
        ctx.arc(p.x, p.y, r + 1.5, 0, Math.PI * 2);
      }
      ctx.stroke();
      ctx.restore();
    }
  }

  _drawBurstRings(ctx) {
    for (const r of this.burstRings) {
      const t = r.life / r.maxLife;
      const curR = r.radius * (0.82 + 0.18 * t);
      ctx.save();
      if (r.fillAlpha) {
        ctx.fillStyle = r.color;
        ctx.globalAlpha = (1 - t) * r.fillAlpha;
        ctx.beginPath();
        ctx.arc(r.x, r.y, curR, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = Math.max(0, 1 - t);
      ctx.strokeStyle = r.color;
      ctx.lineWidth = Math.max(1, r.lineWidth * (1 - t * 0.5));
      ctx.beginPath();
      ctx.arc(r.x, r.y, curR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
  }

  _drawSparks(ctx) {
    for (const s of this.sparks) {
      const alpha = Math.max(0, 1 - s.life / s.maxLife);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.size * (0.5 + 0.5 * alpha), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  _drawWindupLabels(ctx) {
    for (const w of this.windupLabels) {
      const alpha = Math.max(0, 1 - w.life / w.maxLife);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.font = '800 9.5px Pretendard, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#0e111d';
      ctx.fillText(w.name, w.x + 1, w.y + 1);
      ctx.fillStyle = '#ffe58f';
      ctx.fillText(w.name, w.x, w.y);
      ctx.restore();
    }
  }

  _drawPopups(ctx) {
    for (const p of this.popups) {
      const t = p.life / p.maxLife;
      const alpha = t < 0.72 ? 1 : Math.max(0, (1 - t) / 0.28);
      const popScale = p.life < 0.1 ? 0.85 + 0.35 * (p.life / 0.1) : 1;

      let str = p.text || '';
      if (p.kind === 'dmg') {
        str = `${p.displayVal}${p.suffix || ''}`;
      } else if (p.kind === 'heal') {
        str = `${p.prefix || '+'}${p.displayVal}`;
      }

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(p.x, p.y);
      ctx.scale(popScale, popScale);
      ctx.font = p.big ? '900 14px Pretendard, sans-serif' : '800 11px Pretendard, sans-serif';
      ctx.textAlign = 'center';
      ctx.lineWidth = 3;
      ctx.strokeStyle = 'rgba(7, 8, 14, 0.9)';
      ctx.strokeText(str, 0, 0);
      ctx.fillStyle = p.color;
      ctx.fillText(str, 0, 0);
      ctx.restore();
    }
  }

  _drawOrderWaves(ctx) {
    for (const w of this.orderWaves) {
      const t = w.life / w.maxLife;
      const alpha = Math.max(0, 1 - t);
      const isAway = w.side === 'away';

      ctx.save();
      if (w.kind === 'telegraph') {
        const oy = LOGICAL_H * 0.24;
        const rad = 26 + (1 - t) * 124;
        ctx.globalAlpha = 0.35 + 0.45 * Math.sin(this.elapsed * 20);
        ctx.strokeStyle = w.color;
        ctx.lineWidth = 3;
        ctx.setLineDash([7, 5]);
        ctx.beginPath();
        ctx.arc(LOGICAL_W / 2, oy, rad, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
        continue;
      }

      const oy = isAway ? LOGICAL_H * 0.28 : LOGICAL_H * 0.62;
      const textY = isAway ? (LOGICAL_H * 0.25 + t * 12) : (LOGICAL_H * 0.36 - t * 14);
      ctx.globalAlpha = alpha * 0.75;
      ctx.strokeStyle = w.color;
      ctx.lineWidth = 4 * (1 - t * 0.6);
      ctx.beginPath();
      ctx.arc(LOGICAL_W / 2, oy, 30 + t * 240, 0, Math.PI * 2);
      ctx.stroke();

      ctx.globalAlpha = alpha;
      ctx.font = '900 16px Pretendard, sans-serif';
      ctx.textAlign = 'center';
      ctx.lineWidth = 4;
      ctx.strokeStyle = 'rgba(8, 10, 18, 0.92)';
      ctx.strokeText(w.name, LOGICAL_W / 2, textY);
      ctx.fillStyle = w.color;
      ctx.fillText(w.name, LOGICAL_W / 2, textY);
      ctx.restore();
    }
  }
}
