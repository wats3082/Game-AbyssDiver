import { CONFIG } from "../config.js";

const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

export class Diver {
  constructor() {
    this.x = 180;
    this.y = 320;
    this.w = 74;
    this.h = 34;
    this.vx = 0;
    this.vy = 0;
    this.aim = 1;
    this.health = CONFIG.diver.maxHealth;
    this.oxygen = CONFIG.diver.maxOxygen;
    this.battery = CONFIG.diver.maxBattery;
    this.harpoons = CONFIG.diver.maxHarpoons;
    this.treasure = 0;
    this.dead = false;
    this.flashlightFocus = false;
    this.cooldown = 0;
    this.invuln = 0;
  }

  get centerX() { return this.x + this.w / 2; }
  get centerY() { return this.y + this.h / 2; }

  update(dt, input, bounds, inAirPocket) {
    const a = CONFIG.diver.accel * dt;
    if (input.left) this.vx -= a;
    if (input.right) this.vx += a;
    if (input.up) this.vy -= a;
    if (input.down) this.vy += a;
    if (input.left || input.right) this.aim = input.left ? -1 : 1;
    if (input.burst) {
      this.vx += this.aim * CONFIG.diver.burst * dt * 1.8;
      this.vy -= CONFIG.diver.burst * dt * 0.35;
    }
    this.vx *= CONFIG.diver.drag;
    this.vy *= CONFIG.diver.drag;
    this.vx = clamp(this.vx, -CONFIG.diver.maxSpeedX, CONFIG.diver.maxSpeedX);
    this.vy = clamp(this.vy, -CONFIG.diver.maxSpeedY, CONFIG.diver.maxSpeedY);
    this.x = clamp(this.x + this.vx * dt, 0, bounds.w - this.w);
    this.y = clamp(this.y + this.vy * dt, bounds.top, bounds.h - this.h);
    this.flashlightFocus = input.focus;
    this.cooldown = Math.max(0, this.cooldown - dt);
    this.invuln = Math.max(0, this.invuln - dt);
    this.oxygen = clamp(this.oxygen + (inAirPocket ? 22 : -4.5) * dt, 0, CONFIG.diver.maxOxygen);
    this.battery = clamp(this.battery - (this.flashlightFocus ? 4.8 : 1.6) * dt, 0, CONFIG.diver.maxBattery);
    if (this.oxygen <= 0) this.hit(14 * dt);
    if (this.health <= 0) this.dead = true;
  }

  canFire() {
    return this.harpoons > 0 && this.cooldown <= 0;
  }

  fire(targetY) {
    this.harpoons -= 1;
    this.cooldown = 0.35;
    return {
      x: this.centerX + this.aim * 26,
      y: this.centerY,
      vx: this.aim * 620,
      vy: (targetY - this.centerY) * 1.05
    };
  }

  hit(dmg) {
    if (this.invuln > 0) return;
    this.health = clamp(this.health - dmg, 0, CONFIG.diver.maxHealth);
    this.invuln = 0.7;
    if (this.health <= 0) this.dead = true;
  }

  draw(ctx, camX, camY) {
    const x = this.x - camX;
    const y = this.y - camY;
    ctx.save();
    ctx.translate(x + this.w / 2, y + this.h / 2);
    if (this.aim < 0) ctx.scale(-1, 1);
    ctx.fillStyle = "#10161d";
    ctx.fillRect(-18, -10, 34, 18);
    ctx.fillStyle = "#f4cf58";
    ctx.fillRect(4, -12, 18, 22);
    ctx.fillStyle = "#375f86";
    ctx.fillRect(-30, -7, 16, 7);
    ctx.fillRect(-30, 1, 16, 7);
    ctx.fillStyle = "#d5efff";
    ctx.beginPath();
    ctx.arc(-18, -4, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#54dfff";
    ctx.fillRect(18, -2, 20, 4);
    ctx.restore();
  }
}
