// AP Physics 1 — 4-Lab Interactive Mechanics Simulator (Direct Canvas Drag + Sliders)
(() => {
  const canvas = document.getElementById('sim-canvas');
  const ctx = canvas.getContext('2d');
  const teleGrid = document.getElementById('telemetry-grid');
  const timeEl = document.getElementById('readout-time');

  let activeLab = 'projectile';
  let running = false;
  let simTime = 0;
  let lastFrameMs = 0;
  let showVectors = true;
  let slowMo = false;

  // High-DPI canvas sizing
  let W = 800, H = 460;
  function resizeCanvas() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = Math.max(300, rect.width);
    H = Math.max(260, rect.height);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  // Helper to sync a slider + readout when user drags on canvas
  function syncSlider(id, valId, val, fmt) {
    const el = document.getElementById(id);
    const out = document.getElementById(valId);
    if (el) el.value = val;
    if (out) out.textContent = fmt(val);
  }

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  // Drawing helpers
  function drawArrow(x1, y1, x2, y2, color, label = '', width = 2.5) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    if (len < 3) return;
    const ang = Math.atan2(dy, dx);
    const head = Math.min(10, len * 0.35);

    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - head * Math.cos(ang - 0.42), y2 - head * Math.sin(ang - 0.42));
    ctx.lineTo(x2 - head * Math.cos(ang + 0.42), y2 - head * Math.sin(ang + 0.42));
    ctx.closePath();
    ctx.fill();

    if (label) {
      ctx.font = '600 12px system-ui, sans-serif';
      ctx.fillText(label, x2 + 6, y2 - 4);
    }
    ctx.restore();
  }

  function drawDragHandle(x, y, color = '#38bdf8', active = false, r = 7) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, active ? r + 4 : r + 2, 0, Math.PI * 2);
    ctx.fillStyle = active ? 'rgba(56, 189, 248, 0.35)' : 'rgba(56, 189, 248, 0.16)';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
  }

  function drawHintBanner(text) {
    ctx.save();
    ctx.font = '500 11.5px system-ui, sans-serif';
    const tw = ctx.measureText(text).width;
    const bx = 14, by = 12;
    ctx.fillStyle = 'rgba(15, 23, 42, 0.78)';
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(bx, by, tw + 20, 24, 999);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#cbd5e1';
    ctx.textAlign = 'left';
    ctx.fillText(text, bx + 10, by + 16);
    ctx.restore();
  }

  function drawGrid(stepPx = 40) {
    ctx.save();
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.08)';
    ctx.lineWidth = 1;
    for (let x = stepPx; x < W; x += stepPx) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
    }
    for (let y = stepPx; y < H; y += stepPx) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    }
    ctx.restore();
  }

  function setTelemetry(items) {
    teleGrid.innerHTML = items
      .map((it) => `
      <div class="tele-card">
        <span class="tele-label">${it.label}</span>
        <span class="tele-val ${it.tone || ''}">${it.value}</span>
      </div>
    `)
      .join('');
  }

  // ==================== LAB 1: PROJECTILE MOTION ====================
  const proj = {
    v0: 24, angle: 45, h0: 0, g: 9.81, target: 50, drag: false,
    x: 0, y: 0, vx: 0, vy: 0,
    trail: [], landed: false, hitTarget: false, maxY: 0,
    // cached screen geometry for dragging
    geom: { padL: 54, padB: 46, scale: 5, bx: 54, by: 400, aimX: 120, aimY: 320, tx: 300, ty: 414 },
    reset() {
      const rad = (this.angle * Math.PI) / 180;
      this.x = 0;
      this.y = this.h0;
      this.vx = this.v0 * Math.cos(rad);
      this.vy = this.v0 * Math.sin(rad);
      this.trail = [{ x: 0, y: this.h0, t: 0 }];
      this.landed = false;
      this.hitTarget = false;
      this.maxY = this.h0;
      simTime = 0;
      running = false;
    },
    step(dt) {
      if (this.landed) return;
      const sub = 4;
      const h = dt / sub;
      for (let i = 0; i < sub; i++) {
        if (this.landed) break;
        const speed = Math.hypot(this.vx, this.vy);
        const k = this.drag ? 0.014 : 0;
        const ax = -k * speed * this.vx;
        const ay = -this.g - k * speed * this.vy;
        this.vx += ax * h;
        this.vy += ay * h;
        this.x += this.vx * h;
        this.y += this.vy * h;
        simTime += h;
        if (this.y > this.maxY) this.maxY = this.y;
        if (this.y <= 0) {
          this.y = 0;
          this.landed = true;
          this.hitTarget = Math.abs(this.x - this.target) <= 2.2;
          running = false;
        }
      }
      const last = this.trail[this.trail.length - 1];
      if (!last || simTime - last.t >= 0.08 || this.landed) {
        this.trail.push({ x: this.x, y: this.y, t: simTime });
      }
    },
    getHandles() {
      const g = this.geom;
      const handles = [
        { id: 'target', x: g.tx, y: g.ty, r: 22 }
      ];
      if (!running && simTime === 0) {
        handles.unshift(
          { id: 'aim', x: g.aimX, y: g.aimY, r: 18 },
          { id: 'height', x: g.bx, y: g.by, r: 16 }
        );
      }
      return handles;
    },
    onDrag(handleId, mx, my) {
      const g = this.geom;
      if (handleId === 'aim') {
        const dx = Math.max(8, mx - g.bx);
        const dy = Math.max(0, g.by - my);
        const ang = Math.round(clamp((Math.atan2(dy, dx) * 180) / Math.PI, 0, 88));
        const spd = Math.round(clamp(Math.hypot(dx, dy) / 3.4, 5, 45) * 2) / 2;
        this.angle = ang;
        this.v0 = spd;
        syncSlider('p-angle', 'val-p-angle', ang, (v) => `${v}°`);
        syncSlider('p-v0', 'val-p-v0', spd, (v) => `${v} m/s`);
        this.reset();
      } else if (handleId === 'height') {
        const worldY = (H - g.padB - my) / g.scale;
        const h0 = Math.round(clamp(worldY, 0, 25) * 2) / 2;
        this.h0 = h0;
        syncSlider('p-h0', 'val-p-h0', h0, (v) => `${v.toFixed(1)} m`);
        this.reset();
      } else if (handleId === 'target') {
        const worldX = (mx - g.padL) / g.scale;
        const t = Math.round(clamp(worldX, 10, 120));
        this.target = t;
        syncSlider('p-target', 'val-p-target', t, (v) => `${v} m`);
      }
    },
    draw() {
      drawGrid(40);
      const padL = 54, padB = 46, padT = 36, padR = 26;
      const rad = (this.angle * Math.PI) / 180;
      const vx0 = this.v0 * Math.cos(rad);
      const vy0 = this.v0 * Math.sin(rad);
      const tFlightIdeal = (vy0 + Math.sqrt(vy0 * vy0 + 2 * this.g * this.h0)) / this.g;
      const rangeIdeal = vx0 * tFlightIdeal;
      const peakIdeal = this.h0 + (vy0 * vy0) / (2 * this.g);

      const maxWorldX = Math.max(70, rangeIdeal * 1.15, this.target + 14, this.x + 10);
      const maxWorldY = Math.max(28, peakIdeal * 1.25, this.h0 + 12);
      const scale = Math.min((W - padL - padR) / maxWorldX, (H - padT - padB) / maxWorldY);

      const toX = (mx) => padL + mx * scale;
      const toY = (my) => H - padB - my * scale;

      const bx = toX(0), by = toY(this.h0);
      const aimLen = this.v0 * 3.4;
      const aimX = bx + aimLen * Math.cos(rad);
      const aimY = by - aimLen * Math.sin(rad);
      const tx = toX(this.target), ty = toY(0);
      this.geom = { padL, padB, scale, bx, by, aimX, aimY, tx, ty };

      // Ground
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(0, H - padB, W, padB);
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, H - padB);
      ctx.lineTo(W, H - padB);
      ctx.stroke();

      // Distance ticks
      ctx.fillStyle = '#94a3b8';
      ctx.font = '11px ui-monospace, monospace';
      ctx.textAlign = 'center';
      const tickStep = maxWorldX > 120 ? 20 : 10;
      for (let m = 0; m <= maxWorldX; m += tickStep) {
        ctx.fillText(`${m}m`, toX(m), H - padB + 18);
      }

      // Platform
      if (this.h0 > 0) {
        ctx.fillStyle = '#334155';
        ctx.fillRect(padL - 22, by, 26, H - padB - by);
      }

      // Target bullseye (draggable)
      ctx.fillStyle = this.hitTarget ? '#34d399' : '#fb7185';
      ctx.fillRect(tx - 15, ty - 6, 30, 8);
      ctx.fillStyle = '#fff';
      ctx.fillRect(tx - 4, ty - 6, 8, 8);
      drawDragHandle(tx, ty - 2, this.hitTarget ? '#34d399' : '#fb7185', dragState.handle === 'target', 5);
      ctx.fillStyle = this.hitTarget ? '#34d399' : '#fb7185';
      ctx.font = '600 11px system-ui';
      ctx.textAlign = 'center';
      ctx.fillText(this.hitTarget ? 'BULLSEYE!' : `Target (${this.target}m)`, tx, ty + 32);

      // Ideal dashed arc
      ctx.save();
      ctx.setLineDash([5, 5]);
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 0; i <= 50; i++) {
        const t = (tFlightIdeal * i) / 50;
        const px = toX(vx0 * t);
        const py = toY(Math.max(0, this.h0 + vy0 * t - 0.5 * this.g * t * t));
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.restore();

      // Actual trail
      if (this.trail.length > 1) {
        ctx.strokeStyle = this.drag ? '#f59e0b' : '#38bdf8';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        this.trail.forEach((pt, idx) => {
          const px = toX(pt.x), py = toY(pt.y);
          if (idx === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.stroke();

        ctx.fillStyle = '#e2e8f0';
        this.trail.forEach((pt, idx) => {
          if (idx % 2 === 0) {
            ctx.beginPath();
            ctx.arc(toX(pt.x), toY(pt.y), 2.5, 0, Math.PI * 2);
            ctx.fill();
          }
        });
      }

      // Launcher barrel
      ctx.save();
      ctx.translate(bx, by);
      ctx.rotate(-rad);
      ctx.fillStyle = '#64748b';
      ctx.fillRect(-4, -5, 26, 10);
      ctx.restore();

      // Interactive aim arrow & handle when ready to launch
      if (!running && simTime === 0) {
        drawArrow(bx, by, aimX, aimY, '#f59e0b', `${this.v0} m/s @ ${this.angle}°`, 2.5);
        drawDragHandle(aimX, aimY, '#f59e0b', dragState.handle === 'aim', 7);
        drawDragHandle(bx, by, '#38bdf8', dragState.handle === 'height', 6);
      } else {
        // Projectile ball in flight
        const px = toX(this.x), py = toY(this.y);
        ctx.beginPath();
        ctx.arc(px, py, 7, 0, Math.PI * 2);
        ctx.fillStyle = '#38bdf8';
        ctx.fill();
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 2;
        ctx.stroke();

        if (showVectors && !this.landed) {
          const vScale = 2.4;
          drawArrow(px, py, px + this.vx * vScale, py, '#34d399', `vx=${this.vx.toFixed(1)}`);
          drawArrow(px, py, px, py - this.vy * vScale, '#fb7185', `vy=${this.vy.toFixed(1)}`);
          drawArrow(px, py, px + this.vx * vScale, py - this.vy * vScale, '#f59e0b', 'v');
        }
      }

      drawHintBanner('Drag orange arrow to aim (v₀ & θ) · Drag launcher up/down for height · Drag target');

      const speed = Math.hypot(this.vx, this.vy);
      setTelemetry([
        { label: 'Position (x, y)', value: `(${this.x.toFixed(1)}, ${this.y.toFixed(1)}) m`, tone: 'accent' },
        { label: 'Speed |v|', value: `${speed.toFixed(1)} m/s`, tone: 'amber' },
        { label: 'vx / vy', value: `${this.vx.toFixed(1)} / ${this.vy.toFixed(1)}`, tone: 'green' },
        { label: 'Ideal Range', value: `${rangeIdeal.toFixed(1)} m` },
        { label: 'Max Height', value: `${Math.max(this.maxY, peakIdeal).toFixed(1)} m` },
        { label: 'Ideal Flight Time', value: `${tFlightIdeal.toFixed(2)} s` }
      ]);
    }
  };

  // ==================== LAB 2: INCLINED PLANE & FBD ====================
  const inc = {
    angle: 25, mass: 5, mus: 0.4, muk: 0.25, fapp: 0, g: 9.81,
    s: 0, v: 0, a: 0, ff: 0, fn: 0, fnet: 0, status: 'At Rest',
    geom: { cx: 400, cy: 280, xR: 600, yR: 180, cmx: 400, cmy: 260, fappX: 460, fappY: 230, pxPerM: 26, rad: 0.43 },
    reset() {
      this.s = 0;
      this.v = 0;
      simTime = 0;
      running = false;
      this.computeForces();
    },
    computeForces() {
      const rad = (this.angle * Math.PI) / 180;
      const fg = this.mass * this.g;
      const fgPar = fg * Math.sin(rad);
      const fgPerp = fg * Math.cos(rad);
      this.fn = fgPerp;
      const fDrive = this.fapp - fgPar;
      const fsMax = this.mus * this.fn;
      const fk = this.muk * this.fn;

      if (Math.abs(this.v) < 0.01) {
        if (Math.abs(fDrive) <= fsMax) {
          this.ff = -fDrive;
          this.fnet = 0;
          this.a = 0;
          this.status = 'Static Equilibrium (Not Slipping)';
        } else {
          this.ff = fDrive > 0 ? -fk : fk;
          this.fnet = fDrive + this.ff;
          this.a = this.fnet / this.mass;
          this.status = this.a > 0 ? 'Accelerating Up Ramp' : 'Sliding Down Ramp';
        }
      } else {
        this.ff = this.v > 0 ? -fk : fk;
        this.fnet = fDrive + this.ff;
        this.a = this.fnet / this.mass;
        this.status = this.v > 0 ? 'Moving Up Ramp (Kinetic)' : 'Sliding Down Ramp (Kinetic)';
      }
    },
    step(dt) {
      this.computeForces();
      const prevV = this.v;
      this.v += this.a * dt;
      if (prevV !== 0 && Math.sign(prevV) !== Math.sign(this.v) && Math.abs(this.v) < 0.25) {
        this.v = 0;
      }
      this.s += this.v * dt;
      if (this.s > 6) { this.s = 6; this.v = 0; running = false; }
      if (this.s < -6) { this.s = -6; this.v = 0; running = false; }
      simTime += dt;
    },
    getHandles() {
      const g = this.geom;
      return [
        { id: 'rampAngle', x: g.xR, y: g.yR, r: 20 },
        { id: 'fapp', x: g.fappX, y: g.fappY, r: 18 },
        { id: 'block', x: g.cmx, y: g.cmy, r: 26 }
      ];
    },
    onDrag(handleId, mx, my) {
      const g = this.geom;
      if (handleId === 'rampAngle') {
        const dx = Math.max(40, mx - g.cx);
        const dy = Math.max(0, g.cy - my);
        const ang = Math.round(clamp((Math.atan2(dy, dx) * 180) / Math.PI, 0, 60));
        this.angle = ang;
        syncSlider('i-angle', 'val-i-angle', ang, (v) => `${v}°`);
        this.computeForces();
      } else if (handleId === 'fapp') {
        // Project mouse vector from cm onto ramp unit vector (+ up ramp)
        const ux = Math.cos(g.rad), uy = -Math.sin(g.rad);
        const projPx = (mx - g.cmx) * ux + (my - g.cmy) * uy;
        const f = Math.round(clamp(projPx / 1.45, -80, 120));
        this.fapp = f;
        syncSlider('i-fapp', 'val-i-fapp', f, (v) => `${v} N`);
        this.computeForces();
      } else if (handleId === 'block') {
        const ux = Math.cos(g.rad), uy = -Math.sin(g.rad);
        const projPx = (mx - g.cx) * ux + (my - g.cy) * uy;
        this.s = clamp(projPx / g.pxPerM, -6, 6);
        this.v = 0;
      }
    },
    draw() {
      drawGrid(40);
      this.computeForces();
      const rad = (this.angle * Math.PI) / 180;
      const cx = W * 0.5, cy = H * 0.62;
      const rampHalf = Math.min(220, W * 0.34);

      const xL = cx - rampHalf * Math.cos(rad);
      const yL = cy + rampHalf * Math.sin(rad);
      const xR = cx + rampHalf * Math.cos(rad);
      const yR = cy - rampHalf * Math.sin(rad);

      // Ground reference
      ctx.strokeStyle = 'rgba(148,163,184,0.25)';
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(xL - 30, yL);
      ctx.lineTo(xR + 30, yL);
      ctx.stroke();
      ctx.setLineDash([]);

      // Ramp triangle
      ctx.fillStyle = 'rgba(30, 41, 59, 0.85)';
      ctx.beginPath();
      ctx.moveTo(xL, yL);
      ctx.lineTo(xR, yR);
      ctx.lineTo(xR, yL);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // Draggable ramp tilt corner handle
      drawDragHandle(xR, yR, '#38bdf8', dragState.handle === 'rampAngle', 7);

      ctx.fillStyle = '#38bdf8';
      ctx.font = '600 13px ui-monospace, monospace';
      ctx.textAlign = 'left';
      ctx.fillText(`θ = ${this.angle}°`, xL + 26, yL - 10);

      const pxPerM = 26;
      const bx = cx + this.s * pxPerM * Math.cos(rad);
      const by = cy - this.s * pxPerM * Math.sin(rad);
      const blockW = 54, blockH = 38;

      ctx.save();
      ctx.translate(bx, by);
      ctx.rotate(-rad);
      ctx.fillStyle = dragState.handle === 'block' ? '#254e7a' : '#1e3a5f';
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      ctx.fillRect(-blockW / 2, -blockH, blockW, blockH);
      ctx.strokeRect(-blockW / 2, -blockH, blockW, blockH);
      ctx.fillStyle = '#f8fafc';
      ctx.font = '700 13px system-ui';
      ctx.textAlign = 'center';
      ctx.fillText(`${this.mass} kg`, 0, -blockH / 2 + 5);
      ctx.restore();

      const cmx = bx - (blockH / 2) * Math.sin(rad);
      const cmy = by - (blockH / 2) * Math.cos(rad);
      const fScale = 1.45;
      const fappDist = Math.abs(this.fapp) < 12 ? 42 : this.fapp * fScale;
      const fappX = cmx + fappDist * Math.cos(rad);
      const fappY = cmy - fappDist * Math.sin(rad);
      this.geom = { cx, cy, xR, yR, cmx, cmy, fappX, fappY, pxPerM, rad };

      if (showVectors) {
        const fg = this.mass * this.g;
        drawArrow(cmx, cmy, cmx, cmy + fg * fScale, '#fb7185', `Fg=${fg.toFixed(1)}N`);
        drawArrow(cmx, cmy, cmx - this.fn * fScale * Math.sin(rad), cmy - this.fn * fScale * Math.cos(rad), '#34d399', `FN=${this.fn.toFixed(1)}N`);
        if (Math.abs(this.ff) > 0.3) {
          drawArrow(cmx, cmy, cmx + this.ff * fScale * Math.cos(rad), cmy - this.ff * fScale * Math.sin(rad), '#f59e0b', `Ff=${Math.abs(this.ff).toFixed(1)}N`);
        }
        if (Math.abs(this.fapp) > 0.5) {
          drawArrow(cmx, cmy, cmx + this.fapp * fScale * Math.cos(rad), cmy - this.fapp * fScale * Math.sin(rad), '#a78bfa', `Fapp=${this.fapp}N`);
        }
      }

      // Draggable applied-force handle
      drawDragHandle(fappX, fappY, '#a78bfa', dragState.handle === 'fapp', 6);
      drawHintBanner('Drag blue ramp tip for angle θ · Drag purple dot to push/pull (Fapp) · Drag block to slide');

      const fgPar = this.mass * this.g * Math.sin(rad);
      setTelemetry([
        { label: 'State', value: this.status, tone: this.a === 0 ? 'green' : 'amber' },
        { label: 'Acceleration (a)', value: `${this.a.toFixed(2)} m/s²`, tone: 'accent' },
        { label: 'Velocity (v)', value: `${this.v.toFixed(2)} m/s` },
        { label: 'Net Force (ΣF)', value: `${this.fnet.toFixed(1)} N`, tone: 'coral' },
        { label: 'Normal (FN)', value: `${this.fn.toFixed(1)} N`, tone: 'green' },
        { label: 'mg sin θ / Friction', value: `${fgPar.toFixed(1)} / ${Math.abs(this.ff).toFixed(1)} N` }
      ]);
    }
  };

  // ==================== LAB 3: 1D COLLISIONS & MOMENTUM ====================
  const col = {
    m1: 3, v1i: 6, m2: 2, v2i: -2, e: 1.0,
    x1: -4.2, x2: 4.2, v1: 6, v2: -2,
    collided: false, impulse: 0, kInit: 0,
    geom: { trackY: 220, pxPerM: 32, c1x: 250, c2x: 550, v1x: 320, v2x: 520 },
    reset() {
      this.x1 = -4.2;
      this.x2 = 4.2;
      this.v1 = this.v1i;
      this.v2 = this.v2i;
      this.collided = false;
      this.impulse = 0;
      this.kInit = 0.5 * this.m1 * this.v1i ** 2 + 0.5 * this.m2 * this.v2i ** 2;
      simTime = 0;
      running = false;
    },
    step(dt) {
      this.x1 += this.v1 * dt;
      this.x2 += this.v2 * dt;
      simTime += dt;

      const halfW = 0.9;
      if (this.x1 + halfW >= this.x2 - halfW && this.v1 > this.v2) {
        const u1 = this.v1, u2 = this.v2;
        const m1 = this.m1, m2 = this.m2, e = this.e;
        this.v1 = (m1 * u1 + m2 * u2 - m2 * e * (u1 - u2)) / (m1 + m2);
        this.v2 = (m1 * u1 + m2 * u2 + m1 * e * (u1 - u2)) / (m1 + m2);
        this.impulse = m1 * (this.v1 - u1);
        this.collided = true;
        const mid = (this.x1 + this.x2) / 2;
        this.x1 = mid - halfW;
        this.x2 = mid + halfW;
      }

      if (this.x1 < -9.5) { this.x1 = -9.5; this.v1 = Math.abs(this.v1); }
      if (this.x2 > 9.5) { this.x2 = 9.5; this.v2 = -Math.abs(this.v2); }
    },
    getHandles() {
      const g = this.geom;
      return [
        { id: 'v1', x: g.v1x, y: g.trackY - 34, r: 16 },
        { id: 'v2', x: g.v2x, y: g.trackY - 34, r: 16 },
        { id: 'cart1', x: g.c1x, y: g.trackY, r: 28 },
        { id: 'cart2', x: g.c2x, y: g.trackY, r: 28 }
      ];
    },
    onDrag(handleId, mx) {
      const g = this.geom;
      if (handleId === 'cart1') {
        const worldX = (mx - W / 2) / g.pxPerM;
        this.x1 = clamp(worldX, -9.2, this.x2 - 1.9);
      } else if (handleId === 'cart2') {
        const worldX = (mx - W / 2) / g.pxPerM;
        this.x2 = clamp(worldX, this.x1 + 1.9, 9.2);
      } else if (handleId === 'v1') {
        const v = Math.round(clamp((mx - g.c1x) / 12, -10, 10) * 2) / 2;
        this.v1i = v;
        this.v1 = v;
        this.kInit = 0.5 * this.m1 * this.v1 ** 2 + 0.5 * this.m2 * this.v2 ** 2;
        syncSlider('c-v1', 'val-c-v1', v, (x) => `${x >= 0 ? '+' : ''}${x.toFixed(1)} m/s`);
      } else if (handleId === 'v2') {
        const v = Math.round(clamp((mx - g.c2x) / 12, -10, 10) * 2) / 2;
        this.v2i = v;
        this.v2 = v;
        this.kInit = 0.5 * this.m1 * this.v1 ** 2 + 0.5 * this.m2 * this.v2 ** 2;
        syncSlider('c-v2', 'val-c-v2', v, (x) => `${x >= 0 ? '+' : ''}${x.toFixed(1)} m/s`);
      }
    },
    draw() {
      drawGrid(40);
      const trackY = H * 0.48;
      const pxPerM = (W - 90) / 21;
      const toX = (m) => W / 2 + m * pxPerM;

      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(30, trackY + 26);
      ctx.lineTo(W - 30, trackY + 26);
      ctx.stroke();

      const c1x = toX(this.x1), c2x = toX(this.x2);
      const v1x = c1x + (Math.abs(this.v1) < 0.5 ? 24 : this.v1 * 12);
      const v2x = c2x + (Math.abs(this.v2) < 0.5 ? -24 : this.v2 * 12);
      this.geom = { trackY, pxPerM, c1x, c2x, v1x, v2x };

      const drawCart = (cx, m, v, vxTip, color, label, hCart, hVel) => {
        const w = 1.8 * pxPerM;
        const h = 44;
        ctx.fillStyle = color;
        ctx.strokeStyle = '#f8fafc';
        ctx.lineWidth = dragState.handle === hCart ? 3 : 2;
        ctx.beginPath();
        ctx.roundRect(cx - w / 2, trackY - h + 22, w, h, 8);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#0b1120';
        ctx.font = '700 12px system-ui';
        ctx.textAlign = 'center';
        ctx.fillText(`${label}: ${m}kg`, cx, trackY - 2);
        ctx.fillText(`${v.toFixed(1)} m/s`, cx, trackY + 13);

        if (showVectors && Math.abs(v) > 0.1) {
          drawArrow(cx, trackY - 34, cx + v * 12, trackY - 34, color, `v=${v.toFixed(1)}`);
        }
        if (!running) {
          drawDragHandle(vxTip, trackY - 34, color, dragState.handle === hVel, 6);
        }
      };

      drawCart(c1x, this.m1, this.v1, v1x, '#38bdf8', 'm₁', 'cart1', 'v1');
      drawCart(c2x, this.m2, this.v2, v2x, '#fb7185', 'm₂', 'cart2', 'v2');

      const p1 = this.m1 * this.v1, p2 = this.m2 * this.v2, pTot = p1 + p2;
      const k1 = 0.5 * this.m1 * this.v1 ** 2, k2 = 0.5 * this.m2 * this.v2 ** 2, kTot = k1 + k2;

      const drawBarPanel = (ox, oy, title, bars, maxVal) => {
        ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
        ctx.strokeStyle = '#24344f';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(ox, oy, 230, 126, 10);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#94a3b8';
        ctx.font = '600 11px system-ui';
        ctx.textAlign = 'left';
        ctx.fillText(title, ox + 12, oy + 18);

        bars.forEach((b, i) => {
          const y = oy + 30 + i * 28;
          ctx.fillStyle = '#cbd5e1';
          ctx.fillText(b.label, ox + 12, y + 12);
          const barW = Math.min(112, (Math.abs(b.val) / Math.max(1, maxVal)) * 112);
          ctx.fillStyle = b.color;
          ctx.fillRect(ox + 60, y + 2, barW, 13);
          ctx.fillStyle = '#f8fafc';
          ctx.font = '11px ui-monospace, monospace';
          ctx.fillText(b.val.toFixed(1), ox + 180, y + 12);
        });
      };

      const maxP = Math.max(15, Math.abs(this.m1 * this.v1i) + Math.abs(this.m2 * this.v2i));
      const maxK = Math.max(20, this.kInit);
      drawBarPanel(24, H - 140, 'MOMENTUM (kg·m/s)', [
        { label: 'p₁', val: p1, color: '#38bdf8' },
        { label: 'p₂', val: p2, color: '#fb7185' },
        { label: 'Σp', val: pTot, color: '#34d399' }
      ], maxP);

      drawBarPanel(W - 254, H - 140, 'KINETIC ENERGY (J)', [
        { label: 'K₁', val: k1, color: '#38bdf8' },
        { label: 'K₂', val: k2, color: '#fb7185' },
        { label: 'ΣK', val: kTot, color: '#f59e0b' }
      ], maxK);

      drawHintBanner('Drag carts to reposition · Drag velocity dots left/right to set v₁ & v₂');

      setTelemetry([
        { label: 'Total Momentum (Σp)', value: `${pTot.toFixed(2)} kg·m/s`, tone: 'green' },
        { label: 'Total Kinetic E (ΣK)', value: `${kTot.toFixed(1)} J`, tone: 'amber' },
        { label: 'Energy Lost (ΔK)', value: `${(kTot - this.kInit).toFixed(1)} J`, tone: 'coral' },
        { label: 'v₁ / v₂', value: `${this.v1.toFixed(2)} / ${this.v2.toFixed(2)} m/s`, tone: 'accent' },
        { label: 'Impulse on m₁ (J)', value: `${this.impulse.toFixed(2)} N·s` }
      ]);
    }
  };

  // ==================== LAB 4: SIMPLE HARMONIC MOTION ====================
  const shm = {
    mode: 'spring',
    k: 40, m: 2, amp: 1.2, L: 2.0, theta0: 20, g: 9.81, damp: 0,
    x: 1.2, v: 0, a: 0, theta: 0.35, omega: 0, alpha: 0,
    wave: [],
    geom: { eqX: 350, midY: 150, massX: 460, pxPerM: 95, pivX: 280, pivY: 42, bobX: 330, bobY: 180 },
    reset() {
      this.x = this.amp;
      this.v = 0;
      this.a = (-this.k / this.m) * this.x;
      this.theta = (this.theta0 * Math.PI) / 180;
      this.omega = 0;
      this.alpha = -(this.g / this.L) * Math.sin(this.theta);
      this.wave = [];
      simTime = 0;
      running = false;
    },
    step(dt) {
      const sub = 6;
      const h = dt / sub;
      for (let i = 0; i < sub; i++) {
        if (this.mode === 'spring') {
          this.a = (-this.k * this.x - this.damp * 4 * this.v) / this.m;
          this.v += this.a * h;
          this.x += this.v * h;
        } else {
          this.alpha = -(this.g / this.L) * Math.sin(this.theta) - this.damp * this.omega;
          this.omega += this.alpha * h;
          this.theta += this.omega * h;
        }
        simTime += h;
      }
      const posNorm = this.mode === 'spring'
        ? this.x / Math.max(0.1, this.amp)
        : this.theta / Math.max(0.05, (this.theta0 * Math.PI) / 180);
      const velNorm = this.mode === 'spring'
        ? this.v / Math.max(0.1, this.amp * Math.sqrt(this.k / this.m))
        : this.omega / Math.max(0.05, ((this.theta0 * Math.PI) / 180) * Math.sqrt(this.g / this.L));
      this.wave.push({ pos: posNorm, vel: velNorm });
      if (this.wave.length > 220) this.wave.shift();
    },
    getHandles() {
      const g = this.geom;
      if (this.mode === 'spring') {
        return [{ id: 'mass', x: g.massX, y: g.midY, r: 32 }];
      }
      return [{ id: 'bob', x: g.bobX, y: g.bobY, r: 24 }];
    },
    onDrag(handleId, mx, my) {
      const g = this.geom;
      running = false;
      if (handleId === 'mass') {
        const xVal = clamp((mx - g.eqX) / g.pxPerM, -2.0, 2.0);
        this.x = xVal;
        this.v = 0;
        this.a = (-this.k / this.m) * this.x;
        const amp = Math.max(0.2, Math.round(Math.abs(xVal) * 20) / 20);
        this.amp = amp;
        syncSlider('s-a', 'val-s-a', amp, (v) => `${v.toFixed(2)} m`);
      } else if (handleId === 'bob') {
        const dx = mx - g.pivX;
        const dy = Math.max(20, my - g.pivY);
        const rad = clamp(Math.atan2(dx, dy), -Math.PI / 3, Math.PI / 3);
        const deg = Math.max(5, Math.round(Math.abs((rad * 180) / Math.PI)));
        this.theta = rad;
        this.omega = 0;
        this.theta0 = deg;
        syncSlider('s-theta', 'val-s-theta', deg, (v) => `${v}°`);
        const dist = Math.hypot(dx, dy);
        const L = Math.round(clamp((dist - 55) / 28, 0.5, 5.0) * 10) / 10;
        this.L = L;
        syncSlider('s-l', 'val-s-l', L, (v) => `${v.toFixed(1)} m`);
      }
    },
    onRelease(handleId) {
      if (handleId === 'mass' || handleId === 'bob') {
        this.wave = [];
        running = true; // Release to oscillate!
      }
    },
    draw() {
      drawGrid(40);
      let K = 0, U = 0, T = 0;

      if (this.mode === 'spring') {
        K = 0.5 * this.m * this.v ** 2;
        U = 0.5 * this.k * this.x ** 2;
        T = 2 * Math.PI * Math.sqrt(this.m / this.k);

        const eqX = W * 0.44;
        const wallX = 65;
        const midY = H * 0.36;
        const pxPerM = 95;
        const massX = eqX + this.x * pxPerM;
        this.geom = { ...this.geom, eqX, midY, massX, pxPerM };

        ctx.fillStyle = '#334155';
        ctx.fillRect(wallX - 12, midY - 52, 12, 87);
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(wallX, midY + 35);
        ctx.lineTo(W - 40, midY + 35);
        ctx.stroke();

        ctx.setLineDash([4, 4]);
        ctx.strokeStyle = 'rgba(148,163,184,0.4)';
        ctx.beginPath();
        ctx.moveTo(eqX, midY - 52);
        ctx.lineTo(eqX, midY + 48);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#94a3b8';
        ctx.font = '11px ui-monospace, monospace';
        ctx.textAlign = 'center';
        ctx.fillText('x = 0', eqX, midY + 60);

        const coils = 12;
        const endX = massX - 28;
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(wallX, midY);
        for (let i = 1; i <= coils; i++) {
          const cx = wallX + ((endX - wallX) * i) / (coils + 1);
          const cy = midY + (i % 2 === 0 ? 14 : -14);
          ctx.lineTo(cx, cy);
        }
        ctx.lineTo(endX, midY);
        ctx.stroke();

        ctx.fillStyle = dragState.handle === 'mass' ? '#254e7a' : '#1e3a5f';
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.roundRect(massX - 28, midY - 28, 56, 56, 8);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#f8fafc';
        ctx.font = '700 13px system-ui';
        ctx.fillText(`${this.m}kg`, massX, midY + 5);

        if (showVectors) {
          drawArrow(massX, midY - 36, massX + this.v * 14, midY - 36, '#34d399', 'v');
          drawArrow(massX, midY + 42, massX + this.a * 4, midY + 42, '#fb7185', 'a');
        }
        drawHintBanner('Drag the mass block left/right and release to launch oscillation!');
      } else {
        const mass = 2;
        const hDrop = this.L * (1 - Math.cos(this.theta));
        U = mass * this.g * hDrop;
        K = 0.5 * mass * (this.L * this.omega) ** 2;
        T = 2 * Math.PI * Math.sqrt(this.L / this.g);

        const pivX = W * 0.36;
        const pivY = 44;
        const lenPx = Math.min(185, 55 + this.L * 28);
        const bobX = pivX + lenPx * Math.sin(this.theta);
        const bobY = pivY + lenPx * Math.cos(this.theta);
        this.geom = { ...this.geom, pivX, pivY, bobX, bobY };

        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(pivX - 35, pivY);
        ctx.lineTo(pivX + 35, pivY);
        ctx.stroke();

        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(pivX, pivY);
        ctx.lineTo(bobX, bobY);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(bobX, bobY, 16, 0, Math.PI * 2);
        ctx.fillStyle = '#38bdf8';
        ctx.fill();
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = dragState.handle === 'bob' ? 3 : 2;
        ctx.stroke();

        if (showVectors) {
          const vt = this.L * this.omega;
          drawArrow(bobX, bobY, bobX + vt * 16 * Math.cos(this.theta), bobY - vt * 16 * Math.sin(this.theta), '#34d399', 'v');
        }
        drawHintBanner('Drag the pendulum bob to set angle θ₀ & length L, then release to swing!');
      }

      // Live Energy Bar Chart
      const E = Math.max(0.01, K + U);
      const bx = W - 185, by = 18;
      ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
      ctx.strokeStyle = '#24344f';
      ctx.beginPath();
      ctx.roundRect(bx, by, 165, 130, 10);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#94a3b8';
      ctx.font = '600 11px system-ui';
      ctx.textAlign = 'left';
      ctx.fillText('ENERGY (Joules)', bx + 12, by + 18);

      [
        { label: 'K', val: K, color: '#34d399' },
        { label: 'U', val: U, color: '#38bdf8' },
        { label: 'E', val: K + U, color: '#f59e0b' }
      ].forEach((b, i) => {
        const colX = bx + 24 + i * 48;
        const maxH = 74;
        const bh = Math.min(maxH, (b.val / E) * maxH);
        ctx.fillStyle = b.color;
        ctx.fillRect(colX, by + 104 - bh, 24, bh);
        ctx.fillStyle = '#e2e8f0';
        ctx.textAlign = 'center';
        ctx.fillText(b.label, colX + 12, by + 120);
      });

      // Live Oscilloscope
      const gx = 24, gy = H - 135, gw = W - 48, gh = 115;
      ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
      ctx.strokeStyle = '#24344f';
      ctx.beginPath();
      ctx.roundRect(gx, gy, gw, gh, 10);
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = 'rgba(148,163,184,0.22)';
      ctx.beginPath();
      ctx.moveTo(gx + 10, gy + gh / 2);
      ctx.lineTo(gx + gw - 10, gy + gh / 2);
      ctx.stroke();

      ctx.font = '600 11px system-ui';
      ctx.textAlign = 'left';
      ctx.fillStyle = '#38bdf8';
      ctx.fillText('— Position x(t)', gx + 14, gy + 16);
      ctx.fillStyle = '#34d399';
      ctx.fillText('— Velocity v(t)', gx + 118, gy + 16);

      if (this.wave.length > 1) {
        const drawTrace = (key, color) => {
          ctx.strokeStyle = color;
          ctx.lineWidth = 2;
          ctx.beginPath();
          this.wave.forEach((pt, i) => {
            const x = gx + 12 + ((gw - 24) * i) / 220;
            const y = gy + gh / 2 - Math.max(-1.1, Math.min(1.1, pt[key])) * (gh * 0.36);
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          });
          ctx.stroke();
        };
        drawTrace('pos', '#38bdf8');
        drawTrace('vel', '#34d399');
      }

      setTelemetry([
        { label: 'Period (T)', value: `${T.toFixed(2)} s`, tone: 'accent' },
        { label: 'Frequency (f)', value: `${(1 / T).toFixed(2)} Hz` },
        { label: 'Kinetic Energy (K)', value: `${K.toFixed(2)} J`, tone: 'green' },
        { label: 'Potential Energy (U)', value: `${U.toFixed(2)} J`, tone: 'accent' },
        { label: 'Total Energy (E)', value: `${(K + U).toFixed(2)} J`, tone: 'amber' }
      ]);
    }
  };

  const LABS = { projectile: proj, incline: inc, collisions: col, shm };

  // ==================== POINTER DRAG ENGINE (MOUSE + TOUCH) ====================
  const dragState = { handle: null, pointerId: null };

  function getCanvasCoords(e) {
    const rect = canvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }

  function findHitHandle(mx, my) {
    const lab = LABS[activeLab];
    if (!lab.getHandles) return null;
    for (const h of lab.getHandles()) {
      if (Math.hypot(mx - h.x, my - h.y) <= h.r) return h.id;
    }
    return null;
  }

  canvas.addEventListener('pointerdown', (e) => {
    const { x, y } = getCanvasCoords(e);
    const hit = findHitHandle(x, y);
    if (!hit) return;
    dragState.handle = hit;
    dragState.pointerId = e.pointerId;
    canvas.setPointerCapture(e.pointerId);
    canvas.style.cursor = 'grabbing';
    LABS[activeLab].onDrag(hit, x, y);
  });

  canvas.addEventListener('pointermove', (e) => {
    const { x, y } = getCanvasCoords(e);
    if (dragState.handle) {
      LABS[activeLab].onDrag(dragState.handle, x, y);
      return;
    }
    canvas.style.cursor = findHitHandle(x, y) ? 'grab' : 'default';
  });

  function endDrag() {
    if (!dragState.handle) return;
    const prev = dragState.handle;
    dragState.handle = null;
    dragState.pointerId = null;
    canvas.style.cursor = 'default';
    if (LABS[activeLab].onRelease) LABS[activeLab].onRelease(prev);
  }

  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);

  // ==================== ANIMATION LOOP ====================
  function loop(now) {
    if (!lastFrameMs) lastFrameMs = now;
    const rawDt = Math.min(0.04, (now - lastFrameMs) / 1000);
    lastFrameMs = now;

    if (running) {
      const dt = rawDt * (slowMo ? 0.35 : 1);
      LABS[activeLab].step(dt);
    }

    ctx.clearRect(0, 0, W, H);
    LABS[activeLab].draw();
    timeEl.textContent = simTime.toFixed(2);
    requestAnimationFrame(loop);
  }

  // ==================== CONTROLS WIRING ====================
  document.querySelectorAll('.lab-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeLab = btn.dataset.lab;
      dragState.handle = null;
      document.querySelectorAll('.lab-tab').forEach((b) => b.classList.toggle('active', b === btn));
      document.querySelectorAll('.control-panel').forEach((p) => p.classList.remove('active'));
      document.getElementById(`ctrl-${activeLab}`).classList.add('active');
      LABS[activeLab].reset();
    });
  });

  document.getElementById('btn-play').addEventListener('click', () => {
    if (activeLab === 'projectile' && proj.landed) proj.reset();
    running = true;
  });
  document.getElementById('btn-pause').addEventListener('click', () => { running = false; });
  document.getElementById('btn-reset').addEventListener('click', () => { LABS[activeLab].reset(); });
  document.getElementById('chk-vectors').addEventListener('change', (e) => { showVectors = e.target.checked; });
  document.getElementById('chk-slowmo').addEventListener('change', (e) => { slowMo = e.target.checked; });

  function bindSlider(id, valId, fmt, onChange) {
    const el = document.getElementById(id);
    const out = document.getElementById(valId);
    el.addEventListener('input', () => {
      const v = parseFloat(el.value);
      out.textContent = fmt(v);
      onChange(v);
    });
  }

  bindSlider('p-v0', 'val-p-v0', (v) => `${v} m/s`, (v) => { proj.v0 = v; proj.reset(); });
  bindSlider('p-angle', 'val-p-angle', (v) => `${v}°`, (v) => { proj.angle = v; proj.reset(); });
  bindSlider('p-h0', 'val-p-h0', (v) => `${v.toFixed(1)} m`, (v) => { proj.h0 = v; proj.reset(); });
  bindSlider('p-g', 'val-p-g', (v) => `${v.toFixed(2)} m/s²`, (v) => { proj.g = v; proj.reset(); });
  bindSlider('p-target', 'val-p-target', (v) => `${v} m`, (v) => { proj.target = v; });
  document.getElementById('p-drag').addEventListener('change', (e) => { proj.drag = e.target.checked; proj.reset(); });
  document.querySelectorAll('[data-g]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const g = parseFloat(btn.dataset.g);
      syncSlider('p-g', 'val-p-g', g, (v) => `${v.toFixed(2)} m/s²`);
      proj.g = g;
      proj.reset();
    });
  });

  bindSlider('i-angle', 'val-i-angle', (v) => `${v}°`, (v) => { inc.angle = v; inc.reset(); });
  bindSlider('i-mass', 'val-i-mass', (v) => `${v.toFixed(1)} kg`, (v) => { inc.mass = v; inc.reset(); });
  bindSlider('i-mus', 'val-i-mus', (v) => v.toFixed(2), (v) => { inc.mus = v; inc.reset(); });
  bindSlider('i-muk', 'val-i-muk', (v) => v.toFixed(2), (v) => { inc.muk = v; inc.reset(); });
  bindSlider('i-fapp', 'val-i-fapp', (v) => `${v} N`, (v) => { inc.fapp = v; });

  const fmtE = (v) => v === 1 ? '1.00 (Elastic)' : v === 0 ? '0.00 (Stick)' : `${v.toFixed(2)} (Inelastic)`;
  bindSlider('c-m1', 'val-c-m1', (v) => `${v.toFixed(1)} kg`, (v) => { col.m1 = v; col.reset(); });
  bindSlider('c-v1', 'val-c-v1', (v) => `${v >= 0 ? '+' : ''}${v.toFixed(1)} m/s`, (v) => { col.v1i = v; col.reset(); });
  bindSlider('c-m2', 'val-c-m2', (v) => `${v.toFixed(1)} kg`, (v) => { col.m2 = v; col.reset(); });
  bindSlider('c-v2', 'val-c-v2', (v) => `${v >= 0 ? '+' : ''}${v.toFixed(1)} m/s`, (v) => { col.v2i = v; col.reset(); });
  bindSlider('c-e', 'val-c-e', fmtE, (v) => { col.e = v; col.reset(); });
  document.querySelectorAll('[data-e]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const eVal = parseFloat(btn.dataset.e);
      syncSlider('c-e', 'val-c-e', eVal, fmtE);
      col.e = eVal;
      col.reset();
    });
  });

  const setShmMode = (m) => {
    shm.mode = m;
    document.getElementById('shm-mode-spring').classList.toggle('active', m === 'spring');
    document.getElementById('shm-mode-pendulum').classList.toggle('active', m === 'pendulum');
    document.getElementById('shm-spring-controls').classList.toggle('hidden', m !== 'spring');
    document.getElementById('shm-pendulum-controls').classList.toggle('hidden', m !== 'pendulum');
    shm.reset();
  };
  document.getElementById('shm-mode-spring').addEventListener('click', () => setShmMode('spring'));
  document.getElementById('shm-mode-pendulum').addEventListener('click', () => setShmMode('pendulum'));
  bindSlider('s-k', 'val-s-k', (v) => `${v} N/m`, (v) => { shm.k = v; shm.reset(); });
  bindSlider('s-m', 'val-s-m', (v) => `${v.toFixed(2)} kg`, (v) => { shm.m = v; shm.reset(); });
  bindSlider('s-a', 'val-s-a', (v) => `${v.toFixed(2)} m`, (v) => { shm.amp = v; shm.reset(); });
  bindSlider('s-l', 'val-s-l', (v) => `${v.toFixed(1)} m`, (v) => { shm.L = v; shm.reset(); });
  bindSlider('s-theta', 'val-s-theta', (v) => `${v}°`, (v) => { shm.theta0 = v; shm.reset(); });
  bindSlider('s-g', 'val-s-g', (v) => `${v.toFixed(2)} m/s²`, (v) => { shm.g = v; shm.reset(); });
  bindSlider('s-damp', 'val-s-damp', (v) => v.toFixed(2), (v) => { shm.damp = v; });

  const modal = document.getElementById('formula-modal');
  document.getElementById('formula-btn').addEventListener('click', () => modal.classList.remove('hidden'));
  document.getElementById('formula-close').addEventListener('click', () => modal.classList.add('hidden'));
  modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.add('hidden'); });

  proj.reset();
  requestAnimationFrame(loop);
})();
