import { CONFIG } from "../config.js";

export class GrimReaper {
  constructor() {
    this.x = -300;
    this.y = 0;
    this.w = 90;
    this.h = 126;
    this.active = false;
  }

  update(dt, diver) {
    this.active = diver.oxygen < 32 || diver.health < 35;
    if (!this.active) return;
    this.x += (diver.x - 160 - this.x) * dt * 1.5;
    this.y += (diver.y - 40 - this.y) * dt * 1.5;
  }

  collides(diver) {
    if (!this.active) return false;
    return diver.x < this.x + this.w &&
      diver.x + diver.w > this.x &&
      diver.y < this.y + this.h &&
      diver.y + diver.h > this.y;
  }

  draw(ctx, camX, camY) {
    if (!this.active) return;
    const x = this.x - camX;
    const y = this.y - camY;
    ctx.save();
    ctx.globalAlpha = 0.55;
    ctx.fillStyle = "#d7f3f6";
    ctx.beginPath();
    ctx.moveTo(x + 45, y);
    ctx.lineTo(x + 74, y + 34);
    ctx.lineTo(x + 72, y + 96);
    ctx.lineTo(x + 18, y + 96);
    ctx.lineTo(x + 16, y + 36);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "rgba(84, 223, 255, 0.9)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x + 45, y + 36, 16, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
}
