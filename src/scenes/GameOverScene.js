export class GameOverScene {
  constructor(game) {
    this.game = game;
  }

  enter(data) {
    const title = data.win ? "The Surface Remembers You" : "The Abyss Claims Another";
    const text = data.win
      ? `You recovered ${data.treasure} relic caches and escaped the reef alive.`
      : `You recovered ${data.treasure} relic caches before the trench took you.`;
    this.game.showOverlay(`
      <h2>${title}</h2>
      <p>${text}</p>
      <p>Refresh to dive again, or keep building the next descent.</p>
      <button id="restart-game">Restart</button>
    `);
    document.getElementById("restart-game").onclick = () => this.game.setScene("boot");
  }

  update() {}
  render() {}
}
