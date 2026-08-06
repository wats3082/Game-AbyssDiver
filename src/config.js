export const CONFIG = {
  width: 1280,
  height: 720,
  tile: 64,
  worldWidth: 6400,
  worldHeight: 1440,
  floorY: 1180,
  seaTop: 110,
  fps: 60,
  ambient: "rgba(4, 14, 28, 0.68)",
  flashlightRange: 320,
  flashlightSpread: 0.65,
  diver: {
    maxHealth: 100,
    maxOxygen: 100,
    maxBattery: 100,
    maxHarpoons: 6,
    accel: 840,
    drag: 0.95,
    maxSpeedX: 280,
    maxSpeedY: 220,
    burst: 420
  },
  shark: {
    speed: 92,
    chase: 168,
    damage: 24
  },
  reaper: {
    speed: 110,
    damage: 16
  },
  treasures: [
    { x: 860, y: 930, value: 1 },
    { x: 1720, y: 840, value: 1 },
    { x: 2660, y: 1040, value: 1 },
    { x: 3480, y: 880, value: 1 },
    { x: 4300, y: 980, value: 1 },
    { x: 5200, y: 760, value: 1 }
  ],
  airPockets: [
    { x: 1440, y: 500, w: 150, h: 80 },
    { x: 3880, y: 430, w: 170, h: 90 }
  ],
  ruins: [
    { x: 540, y: 860, w: 220, h: 260 },
    { x: 1210, y: 730, w: 340, h: 390 },
    { x: 2140, y: 800, w: 420, h: 320 },
    { x: 3090, y: 700, w: 260, h: 420 },
    { x: 3980, y: 820, w: 520, h: 300 },
    { x: 4800, y: 680, w: 300, h: 440 },
    { x: 5600, y: 760, w: 420, h: 360 }
  ]
};
