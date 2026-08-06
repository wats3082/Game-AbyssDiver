import { CONFIG } from "../config.js";

const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

export class Shark {
  constructor(x, y, range = 260) {
    this.x = x;
    this.y = y;
    this.baseX = x;
    this.range = range;
    this.dir = -1;
    this.w = 118;
    this.h = 42;
    this.health = 3;
    this.dead = false;
  }

  update(dt, diver) {
    const dx = diver.centerX - this.x;
    const dy = diver.centerY - (this.y + this.h / 2);
    const near = Math.abs(dx) < 340 && Math.abs(dy) < 180;
    const speed = near ? CONFIG.shark.chase : CONFIG.shark.speed;
    this.dir = dx < 0 ? -1 : 1;
    this.x += this.dir * speed * dt;
    this.y += clamp(dy * 0.55, -60, 60) * dt;
    if (!near) {
      if (this.x < this.baseX - this.range) this.dir = 1;
      if (this.x > this.baseX + this.range) this.dir = -1;
      this.x = clamp(this.x, this.baseX - this.range, this.baseX + this.range);
    }
  }

  hit() {
    this.health -= 1;
    if (this.health <= 0) this.dead = true;
  }

  collides(diver) {
    return !this.dead &&
      diver.x < this.x + this.w &&
      diver.x + diver.w > this.x &&
      diver.y < this.y + this.h &&
      diver.y + diver.h > this.y;
  }

  draw(ctx, camX, camY) {
    if (this.dead) return;
    const x = this.x - camX;
    const y = this.y - camY;
    ctx.save();
    ctx.translate(x + this.w / 2, y + this.h / 2);
    if (this.dir > 0) ctx.scale(-1, 1);
    ctx.fillStyle = "#7e96a8";
    ctx.beginPath();
    ctx.moveTo(-56, 0);
    ctx.lineTo(-8, -18);
    ctx.lineTo(38, -10);
    ctx.lineTo(56, 0);
    ctx.lineTo(38, 14);
    ctx.lineTo(-8, 20);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#d7ebf8";
    ctx.beginPath();
    ctx.moveTo(-14, 0);
    ctx.lineTo(14, 8);
    ctx.lineTo(0, 18);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#d14c47";
    ctx.fillRect(-42, -2, 12, 3);
    ctx.restore();
  }
}
