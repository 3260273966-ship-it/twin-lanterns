// Level definitions: scene id, display name, time budget, and the eight
// differences hidden in each pair of pictures. Coordinates are in the
// 560x420 picture space shared by both panels; r is the click radius.
export const PICTURE_W = 560;
export const PICTURE_H = 420;

export const LEVELS = [
  {
    id: "harbor",
    name: "1 · Lantern Harbor",
    seconds: 150,
    intro: "Dawn over the harbor. Eight things changed overnight.",
    differences: [
      { id: "sun", x: 92, y: 78, r: 40, label: "the sun shrank and turned pale" },
      { id: "lamp", x: 472, y: 112, r: 30, label: "the lighthouse lamp went dark" },
      { id: "bird", x: 298, y: 66, r: 28, label: "a gull flew away" },
      { id: "window", x: 74, y: 238, r: 26, label: "a cottage window lit up" },
      { id: "sail", x: 168, y: 322, r: 38, label: "the big sail changed colour" },
      { id: "flag", x: 392, y: 262, r: 28, label: "the dock flag changed colour" },
      { id: "barrel", x: 258, y: 384, r: 30, label: "an extra barrel appeared" },
      { id: "fish", x: 332, y: 368, r: 30, label: "a fish leapt out of the water" },
    ],
  },
  {
    id: "forest",
    name: "2 · Firefly Camp",
    seconds: 150,
    intro: "A quiet camp in the pines. Something is off in the dark.",
    differences: [
      { id: "moon", x: 478, y: 66, r: 36, label: "the moon lost a bite" },
      { id: "owl", x: 118, y: 128, r: 30, label: "the owl opened its eyes" },
      { id: "tent", x: 196, y: 300, r: 40, label: "the tent door opened" },
      { id: "fire", x: 330, y: 338, r: 36, label: "the campfire grew taller" },
      { id: "mushroom", x: 452, y: 378, r: 30, label: "a third mushroom sprouted" },
      { id: "sign", x: 84, y: 330, r: 32, label: "the trail sign flipped direction" },
      { id: "pack", x: 268, y: 372, r: 28, label: "the backpack changed colour" },
      { id: "fireflies", x: 392, y: 196, r: 36, label: "the fireflies gathered elsewhere" },
    ],
  },
  {
    id: "market",
    name: "3 · Night Market",
    seconds: 135,
    intro: "Lanterns, fruit stalls and one very smug cat.",
    differences: [
      { id: "lantern", x: 140, y: 84, r: 30, label: "a lantern changed colour" },
      { id: "awning", x: 128, y: 196, r: 42, label: "the awning stripes changed" },
      { id: "cat", x: 430, y: 330, r: 34, label: "the cat raised its tail" },
      { id: "jars", x: 318, y: 292, r: 34, label: "a jar vanished from the shelf" },
      { id: "sign", x: 452, y: 150, r: 32, label: "the shop sign changed its symbol" },
      { id: "fruit", x: 150, y: 322, r: 38, label: "the oranges became apples" },
      { id: "curtain", x: 286, y: 214, r: 32, label: "the stall curtain opened" },
      { id: "moon", x: 502, y: 52, r: 28, label: "a crescent moon appeared" },
    ],
  },
  {
    id: "observatory",
    name: "4 · Star Observatory",
    seconds: 135,
    intro: "The last watch of the night. Mind the comet.",
    differences: [
      { id: "planet", x: 104, y: 92, r: 40, label: "the ringed planet lost its ring" },
      { id: "comet", x: 330, y: 70, r: 36, label: "the comet streaked away" },
      { id: "telescope", x: 300, y: 252, r: 42, label: "the telescope tilted" },
      { id: "window", x: 196, y: 322, r: 28, label: "an observatory window went dark" },
      { id: "rocket", x: 478, y: 300, r: 40, label: "the rocket stripe changed colour" },
      { id: "star", x: 430, y: 130, r: 30, label: "a constellation star went out" },
      { id: "door", x: 268, y: 366, r: 28, label: "the door changed colour" },
      { id: "satellite", x: 196, y: 150, r: 32, label: "a satellite drifted into view" },
    ],
  },
];

export const DIFFICULTIES = {
  relaxed: { label: "Relaxed", radiusScale: 1.35, timeScale: 1.6, scoreScale: 1, wrongPenaltySeconds: 0, hints: 5 },
  classic: { label: "Classic", radiusScale: 1, timeScale: 1, scoreScale: 1, wrongPenaltySeconds: 3, hints: 3 },
  expert: { label: "Expert", radiusScale: 0.78, timeScale: 0.7, scoreScale: 2, wrongPenaltySeconds: 5, hints: 2 },
};
