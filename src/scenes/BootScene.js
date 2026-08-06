export class BootScene {
  constructor(game) {
    this.game = game;
  }

  enter() {
    this.game.showOverlay(`
      <h1>Abyss Diver</h1>
      <p>Descend into a haunted reef, recover six relic caches, and surface before your oxygen and battery fail.</p>
      <p><span class="kbd">WASD / Arrows</span> swim, <span class="kbd">Shift</span> burst, <span class="kbd">Right Click</span> flashlight focus, <span class="kbd">Left Click</span> fire harpoon.</p>
      <button id="start-game">Dive</button>
    `);
    document.getElementById("start-game").onclick = () => this.game.setScene("level1");
  }

  update() {}
  render() {}
}
