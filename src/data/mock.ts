/**
 * Mock data for aquarium features - localhost only, no backend
 */

export const MOCK_TANK_FILTER = {
  isOn: true,
  scumLevel: 0,
};

export const MOCK_FISH = {
  orangefish: {
    position: [2, -0.8, 1.5] as [number, number, number],
    color: "#FF8A65",
    stripeColor: "#FFFFFF",
    speed: 0.3,
  },
  bluefish: {
    position: [0, 0, 0] as [number, number, number],
    bodyColor: "#1e3a5f",
    finColor: "#f4d03f",
    tailColor: "#f4d03f",
    excitedUntil: 0,
    speed: 0.2,
  },
};

export const MOCK_SHIPWRECK = {
  position: [-2, -1.2, 0] as [number, number, number],
  title: "seabench",
  rotation: [0, 0.3, 0] as [number, number, number],
};

export const MOCK_PLANT = {
  position: [2, -1.1, 1.2] as [number, number, number],
  swayAmount: 0.05,
  elasticSwing: 0,
};

export const MOCK_PEBBLES = {
  positions: [
    [-1.5, -1.3, -0.5],
    [-0.8, -1.3, 0.2],
    [0, -1.3, -0.3],
    [0.8, -1.3, 0.1],
    [1.5, -1.3, -0.2],
  ] as Array<[number, number, number]>,
  color: "#c4a574",
};

export const MOCK_WATER = {
  level: 1,
  shimmerSpeed: 2,
  bubbleCount: 20,
};
