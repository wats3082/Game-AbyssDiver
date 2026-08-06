# Abyss Diver

Abyss Diver is now a web-first JavaScript game for GitHub Pages. It keeps the underwater survival-horror tone from the design docs while replacing the incomplete pygame-ce scaffold with a default browser entrypoint.

## Structure

```text
index.html
package.json
src/
  main.js
  config.js
  scenes/
    BootScene.js
    Level1Scene.js
    GameOverScene.js
  entities/
    Diver.js
    Shark.js
    GrimReaper.js
assets/
  diver/
  enemies/
  backgrounds/
  sounds/
```

## Play

Open the published GitHub Pages site or run locally:

```bash
npm start
```

Then visit `http://localhost:4173`.

## Controls

- `WASD` or arrow keys: swim
- `Shift` or `Space`: burst swim
- Left click: fire harpoon
- Right click: focus flashlight

## Demo goal

Collect all six relic caches in the reef, survive sharks and the stalking reaper, then return to the surface.

## Notes

- `art_style.md` and `Abyss_Diver_Game_Design.md` remain the atmosphere and gameplay references.
- Placeholder gameplay assets live under `assets/`.
- Reference artwork should stay separate from gameplay assets.
