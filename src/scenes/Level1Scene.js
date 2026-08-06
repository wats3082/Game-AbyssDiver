import { CONFIG } from "../config.js";
import { Diver } from "../entities/Diver.js";
import { Shark } from "../entities/Shark.js";
import { GrimReaper } from "../entities/GrimReaper.js";

const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
const dist2 = (a, b, c, d) => (a - c) ** 2 + (b - d) ** 2;

export class Level1Scene {
  constructor(game) {
    this.game = game;
  }

  enter() {
    this.game.hideOverlay();
    this.diver = new Diver();
    this.sharks = [
      new Shark(1280, 860, 320),
      new Shark(2800, 960, 380),
      new Shark(4540, 820, 300)
    ];
    this.reaper = new GrimReaper();
    this.harpoons = [];
    this.bubbles = [];
    this.treasures = CONFIG.treasures.map(t => ({ ...t, found: false }));
    this.msg = "Recover the relic caches and return alive.";
    this.msgTimer = 3.6;
    this.camera = { x: 0, y: 0 };
  }

  inAirPocket() {
    return this.diver.y <= CONFIG.seaTop + 30 || CONFIG.airPockets.some(p =>
      this.diver.x + this.diver.w > p.x &&
      this.diver.x < p.x + p.w &&
      this.diver.y + this.diver.h > p.y &&
      this.diver.y < p.y + p.h
    );
  }

  fire() {
    if (!this.diver.canFire()) return;
    const shot = this.diver.fire(this.game.pointer.worldY);
    this.harpoons.push(shot);
  }

  update(dt) {
    const input = this.game.input;
    this.diver.update(dt, input, { w: CONFIG.worldWidth, h: CONFIG.worldHeight, top: 0 }, this.inAirPocket());
    if (input.firePressed) this.fire();
    input.firePressed = false;

    this.camera.x = clamp(this.diver.centerX - CONFIG.width * 0.36, 0, CONFIG.worldWidth - CONFIG.width);
    this.camera.y = clamp(this.diver.centerY - CONFIG.height * 0.5, 0, CONFIG.worldHeight - CONFIG.height);

    for (const s of this.sharks) {
      s.update(dt, this.diver);
      if (s.collides(this.diver)) this.diver.hit(CONFIG.shark.damage * dt);
    }

    this.reaper.update(dt, this.diver);
    if (this.reaper.collides(this.diver)) this.diver.hit(CONFIG.reaper.damage * dt);

    for (const h of this.harpoons) {
      h.x += h.vx * dt;
      h.y += h.vy * dt;
      h.vy *= 0.985;
      for (const s of this.sharks) {
        if (s.dead) continue;
        if (h.x > s.x && h.x < s.x + s.w && h.y > s.y && h.y < s.y + s.h) {
          s.hit();
          h.dead = true;
        }
      }
    }
    this.harpoons = this.harpoons.filter(h => !h.dead && h.x >= 0 && h.x <= CONFIG.worldWidth);
    this.sharks = this.sharks.filter(s => !s.dead);

    for (const t of this.treasures) {
      if (t.found) continue;
      if (dist2(this.diver.centerX, this.diver.centerY, t.x, t.y) < 44 ** 2) {
        t.found = true;
        this.diver.treasure += t.value;
        this.msg = "Relic cache secured.";
        this.msgTimer = 1.5;
      }
    }

    this.bubbles.push({
      x: this.diver.x + 12,
      y: this.diver.y + this.diver.h / 2,
      r: 3 + Math.random() * 3,
      vy: -28 - Math.random() * 50,
      life: 1
    });
    if (this.bubbles.length > 80) this.bubbles.shift();
    for (const b of this.bubbles) {
      b.y += b.vy * dt;
      b.x += Math.sin(b.life * 10) * 14 * dt;
      b.life -= dt;
    }
    this.bubbles = this.bubbles.filter(b => b.life > 0);

    this.msgTimer = Math.max(0, this.msgTimer - dt);
    if (this.diver.dead) this.game.setScene("gameover", { win: false, treasure: this.diver.treasure });
    if (this.diver.treasure === this.treasures.length && this.diver.y < 120) {
      this.game.setScene("gameover", { win: true, treasure: this.diver.treasure });
    }
  }

  drawBackground(ctx) {
    const g = ctx.createLinearGradient(0, 0, 0, CONFIG.height);
    g.addColorStop(0, "#103556");
    g.addColorStop(0.25, "#0a2237");
    g.addColorStop(0.7, "#05111d");
    g.addColorStop(1, "#01050b");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, CONFIG.width, CONFIG.height);
    for (let i = 0; i < 3; i += 1) {
      const speed = 0.15 + i * 0.12;
      const off = (this.camera.x * speed) % CONFIG.width;
      ctx.fillStyle = ["#0b2741", "#0d3150", "#143c5e"][i];
      for (let x = -off; x < CONFIG.width + 220; x += 240) {
        ctx.beginPath();
        ctx.moveTo(x, CONFIG.height);
        ctx.lineTo(x + 100, 240 + i * 70);
        ctx.lineTo(x + 220, CONFIG.height);
        ctx.closePath();
        ctx.fill();
      }
    }
  }

  drawWorld(ctx) {
    ctx.save();
    ctx.translate(-this.camera.x, -this.camera.y);
    ctx.fillStyle = "#09131d";
    ctx.fillRect(0, CONFIG.floorY, CONFIG.worldWidth, CONFIG.worldHeight - CONFIG.floorY);
    ctx.fillStyle = "#17374d";
    for (const p of CONFIG.airPockets) ctx.fillRect(p.x, p.y, p.w, p.h);
    for (const r of CONFIG.ruins) {
      ctx.fillStyle = "#102437";
      ctx.fillRect(r.x, r.y, r.w, r.h);
      ctx.strokeStyle = "rgba(85, 228, 255, 0.15)";
      ctx.strokeRect(r.x, r.y, r.w, r.h);
    }
    for (const t of this.treasures) {
      if (t.found) continue;
      ctx.fillStyle = "#f2d17c";
      ctx.beginPath();
      ctx.arc(t.x, t.y, 14, 0, Math.PI * 2);
      ctx.fill();
    }
    for (const b of this.bubbles) {
      ctx.globalAlpha = b.life;
      ctx.fillStyle = "#94eeff";
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    for (const h of this.harpoons) {
      ctx.strokeStyle = "#f0f7ff";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(h.x, h.y);
      ctx.lineTo(h.x - Math.sign(h.vx || 1) * 20, h.y);
      ctx.stroke();
    }
    for (const s of this.sharks) s.draw(ctx, this.camera.x, this.camera.y);
    this.reaper.draw(ctx, this.camera.x, this.camera.y);
    this.diver.draw(ctx, this.camera.x, this.camera.y);
    ctx.restore();
  }

  drawLighting(ctx) {
    ctx.fillStyle = CONFIG.ambient;
    ctx.fillRect(0, 0, CONFIG.width, CONFIG.height);
    const x = this.diver.centerX - this.camera.x;
    const y = this.diver.centerY - this.camera.y;
    ctx.save();
    ctx.globalCompositeOperation = "destination-out";
    const beam = ctx.createRadialGradient(x, y, 10, x, y, this.diver.flashlightFocus ? 220 : 160);
    beam.addColorStop(0, "rgba(0,0,0,0.95)");
    beam.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.arc(x, y, this.diver.flashlightFocus ? 220 : 160, 0, Math.PI * 2);
    ctx.fill();
    ctx.translate(x, y);
    ctx.rotate(this.diver.aim < 0 ? Math.PI : 0);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(CONFIG.flashlightRange, -CONFIG.flashlightRange * CONFIG.flashlightSpread);
    ctx.lineTo(CONFIG.flashlightRange, CONFIG.flashlightRange * CONFIG.flashlightSpread);
    ctx.closePath();
    const g = ctx.createLinearGradient(0, 0, CONFIG.flashlightRange, 0);
    g.addColorStop(0, "rgba(0,0,0,0.9)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.fill();
    ctx.restore();
  }

  render(ctx) {
    this.drawBackground(ctx);
    this.drawWorld(ctx);
    this.drawLighting(ctx);
    this.game.setHud({
      oxygen: this.diver.oxygen,
      health: this.diver.health,
      treasure: `${this.diver.treasure}/${this.treasures.length}`,
      depth: `${Math.max(0, Math.round((this.diver.y - CONFIG.seaTop) * 0.12))}m`,
      harpoons: this.diver.harpoons,
      battery: `${Math.round(this.diver.battery)}%`
    });
    if (this.msgTimer > 0) {
      ctx.fillStyle = "rgba(242, 209, 124, 0.9)";
      ctx.font = "22px Arial";
      ctx.textAlign = "center";
      ctx.fillText(this.msg, CONFIG.width / 2, 60);
    }
  }
}
