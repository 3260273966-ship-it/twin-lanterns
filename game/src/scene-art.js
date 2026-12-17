// All scene art is drawn with canvas shapes in this file: original,
// procedural, and identical between panels except for the eight
// deliberate differences (side "B" applies each level's changes).

function sky(ctx, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, 420);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 560, 420);
}
function circle(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
}
function ellipse(ctx, x, y, rx, ry, color, rot = 0) {
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); ctx.fill();
}
function rect(ctx, x, y, w, h, color) { ctx.fillStyle = color; ctx.fillRect(x, y, w, h); }
function tri(ctx, x1, y1, x2, y2, x3, y3, color) {
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineTo(x3, y3); ctx.closePath(); ctx.fill();
}
function line(ctx, x1, y1, x2, y2, color, width = 3) {
  ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
}
function cloud(ctx, x, y, s, color) {
  ellipse(ctx, x, y, 34 * s, 15 * s, color);
  ellipse(ctx, x - 24 * s, y + 5 * s, 24 * s, 12 * s, color);
  ellipse(ctx, x + 26 * s, y + 5 * s, 26 * s, 13 * s, color);
  ellipse(ctx, x + 2 * s, y - 9 * s, 24 * s, 14 * s, color);
}
function stars(ctx, count, seed, maxY = 240) {
  for (let i = 0; i < count; i++) {
    const x = ((i * 173 + seed * 61) % 545) + 8;
    const y = ((i * 97 + seed * 37) % maxY) + 10;
    const r = 1 + ((i * 29 + seed) % 3) * 0.7;
    circle(ctx, x, y, r, i % 5 === 0 ? "#ffe9b0" : "#ffffff");
  }
}
function pine(ctx, x, baseY, h, color, trunk = "#4a3226") {
  rect(ctx, x - 4, baseY - h * 0.16, 8, h * 0.16, trunk);
  for (let i = 0; i < 3; i++) {
    const w = h * (0.34 - i * 0.07);
    const y = baseY - h * (0.12 + i * 0.27);
    tri(ctx, x - w / 2, y, x + w / 2, y, x, y - h * 0.42, color);
  }
}
function bird(ctx, x, y, s, color) {
  ctx.strokeStyle = color; ctx.lineWidth = 2.6; ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x - 13 * s, y);
  ctx.quadraticCurveTo(x - 5 * s, y - 8 * s, x, y);
  ctx.quadraticCurveTo(x + 5 * s, y - 8 * s, x + 13 * s, y);
  ctx.stroke();
}
function grassTufts(ctx, y, color, seed) {
  ctx.strokeStyle = color; ctx.lineWidth = 2.4; ctx.lineCap = "round";
  for (let i = 0; i < 26; i++) {
    const x = ((i * 83 + seed * 41) % 540) + 10;
    const yy = y + ((i * 31) % 34);
    ctx.beginPath();
    ctx.moveTo(x, yy); ctx.lineTo(x - 4, yy - 11);
    ctx.moveTo(x + 4, yy); ctx.lineTo(x + 5, yy - 13);
    ctx.moveTo(x + 8, yy); ctx.lineTo(x + 13, yy - 10);
    ctx.stroke();
  }
}

/* ---------------- Level 1: Lantern Harbor ---------------- */
function drawHarbor(ctx, B) {
  sky(ctx, [[0, "#8ec9e8"], [0.45, "#f7c98b"], [0.72, "#ffb37e"], [1, "#ff9e7d"]]);
  // Sun (difference: smaller and paler in B)
  circle(ctx, 92, 78, B ? 34 : 48, "rgba(255,214,120,0.35)");
  circle(ctx, 92, 78, B ? 23 : 34, B ? "#fff3c4" : "#ffab3d");
  if (!B) circle(ctx, 92, 78, 27, "#ffc25e");
  cloud(ctx, 210, 62, 0.9, "rgba(255,244,224,0.9)");
  cloud(ctx, 420, 48, 0.75, "rgba(255,238,214,0.85)");
  cloud(ctx, 512, 96, 0.6, "rgba(255,244,224,0.8)");
  bird(ctx, 248, 58, 1, "#5a4a63");
  if (!B) bird(ctx, 298, 66, 1.15, "#5a4a63"); // difference: gull gone in B
  bird(ctx, 344, 86, 0.85, "#5a4a63");
  bird(ctx, 176, 108, 0.8, "#6b5878");
  // Distant headland + cottages
  ellipse(ctx, 60, 308, 190, 62, "#7d9b76");
  ellipse(ctx, 520, 316, 170, 54, "#74916e");
  const cottage = (x, y, wall, roof) => {
    rect(ctx, x, y, 62, 48, wall);
    tri(ctx, x - 7, y, x + 69, y, x + 31, y - 30, roof);
    rect(ctx, x + 24, y + 22, 15, 26, "#6b4632");
  };
  cottage(42, 226, "#f6e3c2", "#c65b4e");
  cottage(122, 244, "#f2d5b8", "#a34a56");
  cottage(196, 258, "#eed9c0", "#c65b4e");
  // Cottage window (difference: lit in B)
  rect(ctx, 62, 228, 24, 22, B ? "#ffd94d" : "#4c5a6b");
  rect(ctx, 72, 228, 3, 22, "#8a6a4a"); rect(ctx, 62, 237, 24, 3, "#8a6a4a");
  rect(ctx, 136, 256, 18, 17, "#ffe9a8");
  rect(ctx, 210, 268, 16, 15, "#4c5a6b");
  // Sea
  const sea = ctx.createLinearGradient(0, 300, 0, 420);
  sea.addColorStop(0, "#3d9db8"); sea.addColorStop(1, "#1f6f8f");
  ctx.fillStyle = sea; ctx.fillRect(0, 300, 560, 120);
  ctx.strokeStyle = "rgba(255,255,255,0.5)"; ctx.lineWidth = 2.4; ctx.lineCap = "round";
  for (let i = 0; i < 22; i++) {
    const x = ((i * 113) % 520) + 14, y = 314 + ((i * 47) % 92);
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 12, y - 4, x + 26, y); ctx.stroke();
  }
  ellipse(ctx, 92, 318, 44, 6, "rgba(255,190,90,0.55)");
  ellipse(ctx, 92, 338, 30, 5, "rgba(255,190,90,0.4)");
  // Lighthouse
  tri(ctx, 446, 312, 498, 312, 488, 138, "#f4ead8");
  ctx.save();
  ctx.beginPath(); ctx.moveTo(446, 312); ctx.lineTo(498, 312); ctx.lineTo(488, 138); ctx.lineTo(456, 138); ctx.closePath(); ctx.clip();
  rect(ctx, 440, 176, 66, 30, "#d9534f");
  rect(ctx, 440, 238, 66, 30, "#d9534f");
  ctx.restore();
  rect(ctx, 452, 126, 40, 14, "#5a4a63");
  rect(ctx, 458, 96, 28, 32, "#3c3350");
  // Lamp (difference: dark in B)
  if (!B) { circle(ctx, 472, 112, 26, "rgba(255,220,120,0.45)"); circle(ctx, 472, 112, 10, "#ffe27a"); }
  else circle(ctx, 472, 112, 10, "#5c6470");
  tri(ctx, 452, 98, 492, 98, 472, 74, "#d9534f");
  rect(ctx, 464, 278, 16, 34, "#6b4632");
  // Dock + flag (difference: flag colour)
  rect(ctx, 330, 304, 196, 10, "#8a6248");
  for (let x = 342; x < 522; x += 30) rect(ctx, x, 312, 8, 26, "#6f4c36");
  line(ctx, 392, 306, 392, 232, "#5d4030", 5);
  tri(ctx, 392, 234, 392, 262, 430, 248, B ? "#ff6b8a" : "#2bb3a3");
  circle(ctx, 392, 230, 5, "#ffd94d");
  // Big sailboat (difference: sail colour)
  line(ctx, 168, 366, 168, 268, "#5d4030", 5);
  tri(ctx, 174, 272, 174, 356, 232, 356, B ? "#ff7a66" : "#fff3da");
  tri(ctx, 162, 284, 162, 356, 118, 356, B ? "#ffd9c9" : "#ffe3ae");
  if (B) { line(ctx, 182, 306, 206, 306, "#fff3da", 6); line(ctx, 182, 330, 220, 330, "#fff3da", 6); }
  tri(ctx, 112, 362, 238, 362, 218, 390, "#a34a3a");
  rect(ctx, 112, 356, 126, 9, "#c65b4e");
  circle(ctx, 150, 376, 6, "#ffd94d"); circle(ctx, 182, 376, 6, "#ffd94d");
  // Buoy bobbing by the lighthouse rocks
  ellipse(ctx, 528, 372, 26, 7, "rgba(255,255,255,0.3)");
  tri(ctx, 514, 368, 542, 368, 528, 332, "#e2543e");
  rect(ctx, 520, 348, 16, 7, "#fff3da");
  circle(ctx, 528, 330, 5, "#ffd94d");
  // Foreground pier with barrels (difference: extra barrel in B)
  rect(ctx, 0, 398, 330, 22, "#7a563e");
  rect(ctx, 0, 398, 330, 6, "#97714f");
  const barrel = (x) => {
    ellipse(ctx, x, 384, 17, 20, "#a9713f");
    rect(ctx, x - 17, 372, 34, 5, "#6f4c36"); rect(ctx, x - 17, 388, 34, 5, "#6f4c36");
    ellipse(ctx, x, 365, 15, 5, "#c98d52");
  };
  barrel(222);
  if (B) barrel(260);
  barrel(300);
  // Leaping fish (difference: only in B)
  if (B) {
    ctx.save(); ctx.translate(332, 368); ctx.rotate(-0.5);
    ellipse(ctx, 0, 0, 22, 10, "#ffb84d");
    tri(ctx, -18, 0, -34, -12, -34, 12, "#ff8a5c");
    circle(ctx, 12, -3, 3.4, "#33303e");
    ctx.restore();
    ctx.strokeStyle = "rgba(255,255,255,0.85)"; ctx.lineWidth = 2.6;
    for (const dx of [-16, 0, 16]) { ctx.beginPath(); ctx.moveTo(332 + dx, 392); ctx.quadraticCurveTo(332 + dx * 1.4, 378, 332 + dx * 1.8, 390); ctx.stroke(); }
  } else {
    ellipse(ctx, 332, 386, 26, 5, "rgba(255,255,255,0.35)");
    ellipse(ctx, 332, 386, 15, 3.4, "rgba(255,255,255,0.45)");
  }
}

/* ---------------- Level 2: Firefly Camp ---------------- */
function drawForest(ctx, B) {
  sky(ctx, [[0, "#131c3f"], [0.55, "#1d2b52"], [1, "#274036"]]);
  stars(ctx, 70, 3, 230);
  // Moon (difference: crescent in B)
  circle(ctx, 478, 66, 40, "rgba(255,240,190,0.18)");
  circle(ctx, 478, 66, 29, "#f7ead0");
  circle(ctx, 468, 58, 6, "#e3d3ae"); circle(ctx, 488, 76, 4.6, "#e3d3ae");
  if (B) circle(ctx, 496, 54, 25, "#18264c");
  // Far pines
  for (const [x, h] of [[30, 190], [86, 230], [150, 180], [230, 215], [320, 185], [398, 225], [470, 175], [535, 210]])
    pine(ctx, x, 330, h, "#1c3a34");
  ellipse(ctx, 280, 452, 380, 92, "#234434");
  ellipse(ctx, 90, 430, 220, 62, "#2a5240");
  // Near pines framing the camp
  pine(ctx, 44, 420, 300, "#17352c");
  pine(ctx, 524, 420, 285, "#17352c");
  pine(ctx, 478, 408, 190, "#1e4234");
  // Owl on a branch (difference: eyes open in B)
  line(ctx, 66, 150, 168, 138, "#4a3226", 8);
  ellipse(ctx, 118, 122, 21, 27, "#8a6248");
  ellipse(ctx, 118, 132, 14, 18, "#c9a678");
  tri(ctx, 100, 104, 108, 88, 114, 102, "#8a6248");
  tri(ctx, 122, 102, 130, 88, 137, 104, "#8a6248");
  if (B) {
    circle(ctx, 110, 116, 7, "#fff3da"); circle(ctx, 127, 116, 7, "#fff3da");
    circle(ctx, 110, 116, 3.6, "#2b2135"); circle(ctx, 127, 116, 3.6, "#2b2135");
  } else {
    line(ctx, 104, 116, 116, 116, "#3c2a1e", 3); line(ctx, 121, 116, 133, 116, "#3c2a1e", 3);
  }
  tri(ctx, 114, 124, 123, 124, 118, 131, "#ffb84d");
  // Tent (difference: door open in B)
  tri(ctx, 118, 356, 274, 356, 196, 238, "#e07a4a");
  tri(ctx, 196, 238, 274, 356, 196, 356, "#c9643a");
  line(ctx, 196, 238, 196, 356, "#9c4c2a", 3);
  if (B) {
    tri(ctx, 196, 282, 228, 356, 196, 356, "#40260f");
    ellipse(ctx, 205, 338, 13, 9, "rgba(255,200,90,0.8)");
  } else {
    tri(ctx, 196, 282, 226, 356, 166, 356, "#f09a5f");
    line(ctx, 196, 282, 196, 356, "#9c4c2a", 3);
  }
  circle(ctx, 196, 232, 6, "#ffd94d");
  line(ctx, 118, 356, 92, 376, "#cdbfa8", 2.4); line(ctx, 274, 356, 300, 376, "#cdbfa8", 2.4);
  // Backpack (difference: colour)
  ellipse(ctx, 268, 374, 20, 24, B ? "#ff8a3d" : "#2bb3a3");
  rect(ctx, 254, 366, 28, 20, B ? "#e06a26" : "#1f8a7d");
  ctx.strokeStyle = "#3c2a1e"; ctx.lineWidth = 3.4;
  ctx.beginPath(); ctx.arc(268, 354, 11, Math.PI, 0); ctx.stroke();
  // Campfire (difference: taller flames in B)
  circle(ctx, 330, 336, B ? 58 : 46, "rgba(255,170,70,0.20)");
  const flame = (x, base, h, w, color) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x - w, base);
    ctx.quadraticCurveTo(x - w * 0.7, base - h * 0.55, x, base - h);
    ctx.quadraticCurveTo(x + w * 0.7, base - h * 0.55, x + w, base);
    ctx.closePath(); ctx.fill();
  };
  flame(330, 356, B ? 78 : 50, 24, "#ff7a3d");
  flame(330, 356, B ? 56 : 36, 16, "#ffb84d");
  flame(330, 356, B ? 34 : 22, 9, "#ffe27a");
  line(ctx, 300, 362, 360, 350, "#6b4632", 9);
  line(ctx, 302, 350, 358, 364, "#7a563e", 9);
  for (const x of [292, 312, 348, 368]) ellipse(ctx, x, 368, 11, 8, "#7d8590");
  // Log seat + mug
  rect(ctx, 382, 356, 74, 18, "#7a563e");
  ellipse(ctx, 382, 365, 8, 9, "#c9a678"); ellipse(ctx, 456, 365, 8, 9, "#c9a678");
  rect(ctx, 404, 340, 15, 16, "#ff6b8a");
  // Trail sign (difference: arrow flips)
  rect(ctx, 80, 318, 9, 62, "#6b4632");
  if (!B) { rect(ctx, 58, 312, 44, 20, "#a9713f"); tri(ctx, 102, 312, 102, 332, 122, 322, "#a9713f"); }
  else { rect(ctx, 68, 312, 44, 20, "#a9713f"); tri(ctx, 68, 312, 68, 332, 48, 322, "#a9713f"); }
  circle(ctx, 84, 322, 3.4, "#5d4030");
  // Mushrooms (difference: third one in B)
  const mushroom = (x, y, s) => {
    rect(ctx, x - 4 * s, y, 8 * s, 14 * s, "#f2e3c8");
    ctx.fillStyle = "#d9534f";
    ctx.beginPath(); ctx.arc(x, y + 2 * s, 14 * s, Math.PI, 0); ctx.fill();
    circle(ctx, x - 6 * s, y - 6 * s, 2.6 * s, "#fff3da");
    circle(ctx, x + 5 * s, y - 9 * s, 2.2 * s, "#fff3da");
  };
  mushroom(420, 384, 1.05);
  mushroom(484, 390, 0.85);
  if (B) mushroom(452, 378, 1.2);
  // Fireflies (difference: cluster moves)
  const flies = B
    ? [[368, 182], [392, 196], [414, 178], [384, 216], [408, 214], [356, 204]]
    : [[330, 150], [354, 136], [376, 154], [344, 172], [368, 176], [318, 166]];
  for (const [x, y] of flies) {
    circle(ctx, x, y, 8, "rgba(255,230,130,0.25)");
    circle(ctx, x, y, 3, "#ffe97a");
  }
  grassTufts(ctx, 392, "#3d7a58", 5);
}

/* ---------------- Level 3: Night Market ---------------- */
function drawMarket(ctx, B) {
  sky(ctx, [[0, "#2b1d4e"], [0.6, "#4a2a5e"], [1, "#6e3a5a"]]);
  stars(ctx, 36, 7, 150);
  // Crescent moon (difference: only in B)
  if (B) {
    circle(ctx, 502, 52, 24, "rgba(255,240,190,0.16)");
    circle(ctx, 502, 52, 17, "#f7ead0");
    circle(ctx, 512, 45, 14, "#332257");
  }
  // Buildings
  rect(ctx, 0, 120, 120, 210, "#3a2a52");
  rect(ctx, 440, 104, 120, 226, "#352650");
  rect(ctx, 238, 128, 110, 202, "#40305c");
  for (const [x, y, lit] of [[26, 150, 1], [66, 150, 0], [26, 196, 0], [66, 196, 1], [466, 138, 1], [508, 138, 0], [508, 184, 1], [268, 156, 0], [306, 156, 1]])
    rect(ctx, x, y, 24, 30, lit ? "#ffd94d" : "#241a3d");
  // Lantern strings (difference: one lantern colour)
  const lantern = (x, y, color, s = 1) => {
    ellipse(ctx, x, y, 15 * s, 18 * s, color);
    ellipse(ctx, x, y, 8 * s, 17 * s, "rgba(255,255,255,0.22)");
    rect(ctx, x - 7 * s, y - 21 * s, 14 * s, 5 * s, "#8a6248");
    line(ctx, x, y + 18 * s, x, y + 30 * s, "#ffd94d", 2.4);
    circle(ctx, x, y, 24 * s, "rgba(255,190,90,0.13)");
  };
  ctx.strokeStyle = "rgba(20,12,34,0.8)"; ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.moveTo(0, 46); ctx.quadraticCurveTo(280, 112, 560, 40); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, 108); ctx.quadraticCurveTo(280, 164, 560, 100); ctx.stroke();
  lantern(64, 66, "#ff6b5e");
  lantern(140, 84, B ? "#2fd8c7" : "#ffb84d", 1.12);
  lantern(222, 94, "#ff8fb0");
  lantern(306, 96, "#ffd94d");
  lantern(390, 86, "#ff6b5e");
  lantern(468, 64, "#ffb84d");
  lantern(104, 132, "#ffd94d", 0.85);
  lantern(352, 140, "#ff8fb0", 0.85);
  // Ground
  rect(ctx, 0, 330, 560, 90, "#4a3350");
  ctx.strokeStyle = "rgba(255,220,180,0.16)"; ctx.lineWidth = 2;
  for (let i = 0; i < 30; i++) {
    const x = ((i * 97) % 530) + 12, y = 344 + ((i * 41) % 66);
    ctx.beginPath(); ctx.ellipse(x, y, 20, 6, 0, 0, Math.PI * 2); ctx.stroke();
  }
  // Left stall: awning (difference: stripe colour) + fruit (difference)
  rect(ctx, 52, 216, 10, 128, "#6b4632"); rect(ctx, 196, 216, 10, 128, "#6b4632");
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = i % 2 === 0 ? (B ? "#2bb3a3" : "#e2543e") : "#fff3da";
    ctx.beginPath();
    ctx.moveTo(40 + i * 30, 196); ctx.lineTo(70 + i * 30, 196);
    ctx.lineTo(64 + i * 30, 228); ctx.lineTo(46 + i * 30, 228);
    ctx.closePath(); ctx.fill();
  }
  rect(ctx, 40, 188, 182, 10, "#8a6248");
  rect(ctx, 56, 300, 150, 16, "#8a6248");
  rect(ctx, 64, 316, 134, 30, "#6f4c36");
  const fruitBox = (x, y, color, leaf) => {
    rect(ctx, x - 34, y + 8, 68, 22, "#a9713f");
    for (const [dx, dy] of [[-20, 2], [0, -4], [20, 2], [-10, -14], [11, -14]]) {
      circle(ctx, x + dx, y + dy, 11, color);
      if (leaf) ellipse(ctx, x + dx + 5, y + dy - 11, 6, 3.4, "#3d9b58", -0.5);
    }
  };
  fruitBox(104, 282, B ? "#e23b3b" : "#ff8a2a", B);
  fruitBox(182, 282, "#ffd94d", false);
  // Middle stall: curtain (difference: open in B) + jars (difference)
  rect(ctx, 240, 200, 9, 144, "#6b4632"); rect(ctx, 356, 200, 9, 144, "#6b4632");
  tri(ctx, 228, 204, 378, 204, 303, 158, "#7a4a8f");
  rect(ctx, 228, 200, 150, 9, "#5d376e");
  if (B) {
    rect(ctx, 252, 210, 102, 92, "#241430");
    rect(ctx, 252, 210, 20, 92, "#c65b7e"); rect(ctx, 334, 210, 20, 92, "#c65b7e");
    circle(ctx, 303, 248, 17, "rgba(255,200,90,0.5)");
    lantern(303, 248, "#ffb84d", 0.8);
  } else {
    for (let i = 0; i < 5; i++) rect(ctx, 252 + i * 21, 210, 20, 92, i % 2 ? "#b04a6e" : "#c65b7e");
  }
  rect(ctx, 246, 306, 116, 12, "#8a6248");
  const jar = (x, color) => {
    ellipse(ctx, x, 292, 13, 16, color);
    rect(ctx, x - 8, 272, 16, 8, "#8a6248");
    ellipse(ctx, x - 4, 286, 4, 8, "rgba(255,255,255,0.35)");
  };
  jar(272, "#3fd8c7"); jar(302, "#ff8fb0");
  if (!B) jar(332, "#ffd94d");
  jar(356, "#9a7be0");
  // Right shop: sign (difference: symbol) + cat (difference: tail)
  rect(ctx, 404, 196, 128, 148, "#4a3566");
  tri(ctx, 394, 198, 542, 198, 468, 162, "#352650");
  rect(ctx, 424, 118, 56, 56, "#8a4a3a");
  rect(ctx, 430, 124, 44, 44, "#f6e3c2");
  if (!B) {
    ctx.fillStyle = "#e8a13d";
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const r = i % 2 ? 8 : 18;
      const x = 452 + Math.cos(a) * r, y = 146 + Math.sin(a) * r;
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.closePath(); ctx.fill();
  } else {
    circle(ctx, 452, 146, 16, "#7a5fb0");
    circle(ctx, 461, 139, 13, "#f6e3c2");
  }
  rect(ctx, 492, 226, 30, 40, "#ffd94d");
  rect(ctx, 420, 282, 44, 62, "#5d4030");
  circle(ctx, 456, 314, 4, "#ffd94d");
  // Cat sitting by the door
  ellipse(ctx, 430, 348, 24, 20, "#6a5a8f");
  circle(ctx, 430, 320, 17, "#6a5a8f");
  tri(ctx, 417, 310, 420, 294, 429, 306, "#6a5a8f");
  tri(ctx, 433, 306, 442, 294, 445, 310, "#6a5a8f");
  circle(ctx, 424, 320, 3, "#ffd94d"); circle(ctx, 437, 320, 3, "#ffd94d");
  ctx.strokeStyle = "#6a5a8f"; ctx.lineWidth = 8; ctx.lineCap = "round";
  ctx.beginPath();
  if (B) { ctx.moveTo(452, 356); ctx.quadraticCurveTo(478, 344, 472, 308); }
  else { ctx.moveTo(452, 356); ctx.quadraticCurveTo(482, 362, 486, 344); }
  ctx.stroke();
  ellipse(ctx, 416, 366, 10, 5, "#6a5a8f"); ellipse(ctx, 444, 366, 10, 5, "#6a5a8f");
  ellipse(ctx, 430, 352, 12, 13, "#8a7ab0");
  // Crates and barrel
  rect(ctx, 212, 356, 44, 40, "#a9713f");
  line(ctx, 212, 356, 256, 396, "#7a563e", 4); line(ctx, 256, 356, 212, 396, "#7a563e", 4);
  ellipse(ctx, 520, 374, 18, 22, "#8a6248");
  rect(ctx, 502, 362, 36, 5, "#5d4030"); rect(ctx, 502, 382, 36, 5, "#5d4030");
}

/* ---------------- Level 4: Star Observatory ---------------- */
function drawObservatory(ctx, B) {
  sky(ctx, [[0, "#0d1430"], [0.6, "#1a2450"], [1, "#24365e"]]);
  stars(ctx, 110, 11, 300);
  // Ringed planet (difference: ring gone in B)
  circle(ctx, 104, 92, 52, "rgba(180,160,255,0.14)");
  circle(ctx, 104, 92, 30, "#c9a0e0");
  ellipse(ctx, 104, 82, 30, 9, "#b184cc");
  ellipse(ctx, 104, 102, 30, 9, "#d9b8ec");
  circle(ctx, 94, 86, 6, "#a878c4");
  if (!B) {
    ctx.strokeStyle = "#ffd9a0"; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.ellipse(104, 96, 52, 14, -0.28, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = "rgba(255,217,160,0.55)"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(104, 96, 62, 17, -0.28, 0, Math.PI * 2); ctx.stroke();
  }
  circle(ctx, 168, 52, 10, "#9ad8e8");
  // Satellite (difference: only in B)
  if (B) {
    ctx.save(); ctx.translate(196, 150); ctx.rotate(0.4);
    rect(ctx, -11, -9, 22, 18, "#c9cfd8");
    rect(ctx, -42, -7, 28, 14, "#3a6ea8"); rect(ctx, 14, -7, 28, 14, "#3a6ea8");
    line(ctx, -42, 0, -14, 0, "#9ad8e8", 2); line(ctx, 14, 0, 42, 0, "#9ad8e8", 2);
    circle(ctx, 0, 0, 4, "#ff6b5e");
    ctx.restore();
  }
  // Comet (difference: only in A)
  if (!B) {
    const g = ctx.createLinearGradient(268, 38, 336, 76);
    g.addColorStop(0, "rgba(150,220,255,0)");
    g.addColorStop(1, "rgba(190,240,255,0.9)");
    ctx.strokeStyle = g; ctx.lineCap = "round";
    ctx.lineWidth = 13; ctx.beginPath(); ctx.moveTo(272, 40); ctx.lineTo(330, 72); ctx.stroke();
    ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(286, 30); ctx.lineTo(332, 68); ctx.stroke();
    circle(ctx, 334, 74, 11, "#eaf9ff");
    circle(ctx, 334, 74, 19, "rgba(170,230,255,0.3)");
  }
  // Constellation (difference: one star out in B)
  const con = [[386, 96], [414, 76], [430, 130], [462, 104], [486, 142]];
  ctx.strokeStyle = "rgba(190,220,255,0.55)"; ctx.lineWidth = 2;
  ctx.beginPath();
  con.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
  ctx.stroke();
  con.forEach(([x, y], i) => {
    if (B && i === 2) { circle(ctx, x, y, 2, "rgba(255,255,255,0.35)"); return; }
    circle(ctx, x, y, 9, "rgba(255,240,190,0.25)");
    circle(ctx, x, y, 4.4, "#fff3c4");
  });
  // Hill + ground
  ellipse(ctx, 280, 470, 420, 110, "#1e3a34");
  ellipse(ctx, 70, 440, 200, 60, "#26503f");
  grassTufts(ctx, 396, "#3d7a58", 9);
  pine(ctx, 52, 404, 190, "#17352c");
  pine(ctx, 96, 412, 140, "#1e4234");
  pine(ctx, 532, 410, 170, "#17352c");
  // Observatory building + dome
  rect(ctx, 150, 292, 190, 104, "#e8ddc8");
  rect(ctx, 150, 292, 190, 12, "#c9b896");
  for (let x = 162; x < 330; x += 24) rect(ctx, x, 306, 3, 90, "rgba(160,140,110,0.35)");
  ctx.fillStyle = "#8fa8c8";
  ctx.beginPath(); ctx.arc(245, 294, 82, Math.PI, 0); ctx.fill();
  ctx.fillStyle = "#7a96ba";
  ctx.beginPath(); ctx.arc(245, 294, 82, Math.PI, Math.PI * 1.5); ctx.fill();
  rect(ctx, 163, 288, 164, 10, "#5d7ba3");
  // Telescope poking from the dome slit (difference: tilt)
  rect(ctx, 232, 214, 26, 82, "#2b3350");
  ctx.save();
  ctx.translate(300, 252);
  ctx.rotate(B ? -0.18 : -0.62);
  rect(ctx, -78, -13, 150, 26, "#d9534f");
  rect(ctx, 52, -16, 26, 32, "#f4ead8");
  rect(ctx, -92, -9, 18, 18, "#8a4a3a");
  circle(ctx, 78, 0, 10, "#9ad8e8");
  ctx.restore();
  // Windows (difference: one goes dark in B)
  rect(ctx, 182, 308, 28, 30, B ? "#33405e" : "#ffd94d");
  rect(ctx, 194, 308, 3, 30, "#8a7a5c"); rect(ctx, 182, 321, 28, 3, "#8a7a5c");
  rect(ctx, 292, 308, 28, 30, "#ffd94d");
  rect(ctx, 304, 308, 3, 30, "#8a7a5c");
  // Door (difference: colour)
  ctx.fillStyle = B ? "#c63b3b" : "#1f8a7d";
  ctx.beginPath();
  ctx.moveTo(252, 396); ctx.lineTo(252, 356);
  ctx.arc(268, 356, 16, Math.PI, 0);
  ctx.lineTo(284, 396); ctx.closePath(); ctx.fill();
  circle(ctx, 278, 374, 3.6, "#ffd94d");
  // Path + lantern posts
  tri(ctx, 252, 396, 284, 396, 306, 420, "#8a7a5c");
  tri(ctx, 252, 396, 230, 420, 306, 420, "#7a6a4e");
  for (const x of [214, 326]) {
    line(ctx, x, 398, x, 362, "#3c3350", 4);
    circle(ctx, x, 356, 13, "rgba(255,200,90,0.3)");
    circle(ctx, x, 356, 6.4, "#ffd94d");
  }
  // Rocket on its pad (difference: stripe colour)
  rect(ctx, 428, 384, 100, 12, "#5c6470");
  line(ctx, 444, 384, 462, 330, "#7d8590", 6);
  line(ctx, 512, 384, 494, 330, "#7d8590", 6);
  ellipse(ctx, 478, 292, 27, 66, "#f4ead8");
  tri(ctx, 452, 246, 504, 246, 478, 196, "#d9534f");
  rect(ctx, 451, 296, 54, 17, B ? "#2bb3a3" : "#d9534f");
  circle(ctx, 478, 272, 13, "#3a6ea8");
  circle(ctx, 478, 272, 13, "rgba(154,216,232,0.0)");
  ctx.strokeStyle = "#c9b896"; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(478, 272, 13, 0, Math.PI * 2); ctx.stroke();
  circle(ctx, 473, 267, 4.4, "#cfeeff");
  tri(ctx, 454, 330, 430, 372, 456, 362, "#d9534f");
  tri(ctx, 502, 330, 526, 372, 500, 362, "#d9534f");
  ellipse(ctx, 478, 366, 15, 9, "#5c6470");
}

const SCENES = {
  harbor: drawHarbor,
  forest: drawForest,
  market: drawMarket,
  observatory: drawObservatory,
};

export function drawScene(ctx, levelId, side) {
  ctx.clearRect(0, 0, 560, 420);
  SCENES[levelId](ctx, side === "B");
}
