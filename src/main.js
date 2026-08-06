import { CONFIG } from "./config.js";
import { BootScene } from "./scenes/BootScene.js";
import { Level1Scene } from "./scenes/Level1Scene.js";
import { GameOverScene } from "./scenes/GameOverScene.js";

class Game {
  constructor() {
    this.canvas = document.getElementById("game");
    this.ctx = this.canvas.getContext("2d");
    this.overlay = document.getElementById("overlay");
    this.overlayCard = document.getElementById("overlay-card");
    this.pointer = { worldX: 0, worldY: 0 };
    this.input = {
      left: false,
      right: false,
      up: false,
      down: false,
      burst: false,
      focus: false,
      firePressed: false
    };
    this.hud = {
      oxygenFill: document.getElementById("oxygen-fill"),
      healthFill: document.getElementById("health-fill"),
      treasure: document.getElementById("treasure-count"),
      depth: document.getElementById("depth-count"),
      harpoons: document.getElementById("harpoon-count"),
      battery: document.getElementById("battery-count")
    };
    this.scenes = {
      boot: new BootScene(this),
      level1: new Level1Scene(this),
      gameover: new GameOverScene(this)
    };
    this.scene = null;
    this.last = 0;
    this.bindInput();
  }

  bindInput() {
    const on = (e, v) => {
      if (["ArrowLeft", "KeyA"].includes(e.code)) this.input.left = v;
      if (["ArrowRight", "KeyD"].includes(e.code)) this.input.right = v;
      if (["ArrowUp", "KeyW"].includes(e.code)) this.input.up = v;
      if (["ArrowDown", "KeyS"].includes(e.code)) this.input.down = v;
      if (["ShiftLeft", "ShiftRight", "Space"].includes(e.code)) this.input.burst = v;
    };
    window.addEventListener("keydown", e => on(e, true));
    window.addEventListener("keyup", e => on(e, false));
    this.canvas.addEventListener("contextmenu", e => e.preventDefault());
    this.canvas.addEventListener("mousedown", e => {
      if (e.button === 0) this.input.firePressed = true;
      if (e.button === 2) this.input.focus = true;
    });
    window.addEventListener("mouseup", e => {
      if (e.button === 2) this.input.focus = false;
    });
    this.canvas.addEventListener("mousemove", e => {
      const r = this.canvas.getBoundingClientRect();
      const sx = this.canvas.width / r.width;
      const sy = this.canvas.height / r.height;
      this.pointer.worldX = (e.clientX - r.left) * sx;
      this.pointer.worldY = (e.clientY - r.top) * sy;
    });
  }

  setScene(name, data = {}) {
    this.scene = this.scenes[name];
    this.scene.enter(data);
  }

  showOverlay(html) {
    this.overlayCard.innerHTML = html;
    this.overlay.classList.remove("hidden");
  }

  hideOverlay() {
    this.overlay.classList.add("hidden");
  }

  setHud(data) {
    this.hud.oxygenFill.style.width = `${data.oxygen}%`;
    this.hud.healthFill.style.width = `${data.health}%`;
    this.hud.treasure.textContent = data.treasure;
    this.hud.depth.textContent = data.depth;
    this.hud.harpoons.textContent = String(data.harpoons);
    this.hud.battery.textContent = data.battery;
  }

  frame = ts => {
    if (!this.last) this.last = ts;
    const dt = Math.min(0.033, (ts - this.last) / 1000);
    this.last = ts;
    this.ctx.clearRect(0, 0, CONFIG.width, CONFIG.height);
    if (this.scene?.update) this.scene.update(dt);
    if (this.scene?.render) this.scene.render(this.ctx);
    requestAnimationFrame(this.frame);
  };

  run() {
    this.setScene("boot");
    requestAnimationFrame(this.frame);
  }
}

new Game().run();
