// Twin Lanterns: game state, input (mouse + keyboard), HUD, markers,
// particles, timer, scoring, hints and level flow.
import { LEVELS, DIFFICULTIES, PICTURE_W, PICTURE_H } from "./levels.js";
import { drawScene } from "./scene-art.js";
import { playFound, playWrong, playHint, playWin, playLose, playClick, setMuted, isMuted } from "./audio.js";

const $ = (id) => document.getElementById(id);
const panels = [
  { canvas: $("panel-a"), side: "A" },
  { canvas: $("panel-b"), side: "B" },
];
const params = new URLSearchParams(location.search);
const shotMode = params.has("shot");

const state = {
  levelIndex: 0,
  difficulty: "classic",
  found: new Set(),
  score: 0,
  mistakes: 0,
  combo: 0,
  hintsLeft: 3,
  timeLeft: 150,
  playing: false,
  finished: false,
  completed: new Set(),
  hintTarget: null,
  hintUntil: 0,
  wrongMarks: [],
  particles: [],
  crosshair: { panel: 0, x: PICTURE_W / 2, y: PICTURE_H / 2, visible: false },
  lastTick: performance.now(),
};

function level() { return LEVELS[state.levelIndex]; }
function difficulty() { return DIFFICULTIES[state.difficulty]; }
function remaining() { return level().differences.length - state.found.size; }

function formatTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

function setMessage(text) { $("message").textContent = text; }

function updateHud() {
  $("remaining").textContent = remaining();
  $("found").textContent = `${state.found.size} / ${level().differences.length}`;
  $("time").textContent = formatTime(state.timeLeft);
  $("score").textContent = state.score;
  $("mistakes").textContent = state.mistakes;
  $("hints-left").textContent = `(${state.hintsLeft})`;
  $("hint").disabled = state.hintsLeft <= 0 || !state.playing;
  document.querySelector(".hud-card:nth-child(3)").classList.toggle("danger", state.timeLeft <= 20 && state.playing);
  document.querySelectorAll(".level-btn").forEach((btn, i) => {
    btn.classList.toggle("active", i === state.levelIndex);
    btn.classList.toggle("done", state.completed.has(i));
  });
}

function buildLevelButtons() {
  const nav = $("levels");
  nav.innerHTML = "";
  LEVELS.forEach((lv, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "level-btn";
    btn.textContent = lv.name;
    btn.addEventListener("click", () => { playClick(); startLevel(i); });
    nav.appendChild(btn);
  });
}

function startLevel(index, keepScore = true) {
  state.levelIndex = index;
  state.found = new Set();
  state.mistakes = 0;
  state.combo = 0;
  state.hintsLeft = difficulty().hints;
  state.timeLeft = Math.round(level().seconds * difficulty().timeScale);
  state.playing = true;
  state.finished = false;
  state.hintTarget = null;
  state.wrongMarks = [];
  state.particles = [];
  if (!keepScore) state.score = 0;
  $("overlay").hidden = true;
  setMessage(`${level().name.split("· ")[1]} — ${level().intro} ${level().differences.length} differences to find.`);
  updateHud();
}

function burst(x, y) {
  const colors = ["#ffb84d", "#ff6b8a", "#3fd8c7", "#ffe27a", "#ffffff"];
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * Math.PI * 2 + Math.random() * 0.3;
    const speed = 40 + Math.random() * 110;
    state.particles.push({
      x, y,
      vx: Math.cos(a) * speed,
      vy: Math.sin(a) * speed - 40,
      life: 0.85,
      color: colors[i % colors.length],
      r: 2 + Math.random() * 3,
    });
  }
}

function markAt(x, y) {
  if (!state.playing || state.finished) return;
  const scale = difficulty().radiusScale;
  const hit = level().differences.find(
    (d) => !state.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r * scale,
  );
  if (hit) {
    state.found.add(hit.id);
    state.combo += 1;
    const gained = Math.round((100 + (state.combo - 1) * 20) * difficulty().scoreScale);
    state.score += gained;
    if (state.hintTarget?.id === hit.id) state.hintTarget = null;
    burst(hit.x, hit.y);
    playFound(state.combo - 1);
    setMessage(
      remaining() > 0
        ? `Found it — ${hit.label}. +${gained} points. ${remaining()} to go.`
        : `Found it — ${hit.label}. That was the last one!`,
    );
    if (remaining() === 0) finishLevel(true);
  } else {
    state.mistakes += 1;
    state.combo = 0;
    state.score = Math.max(0, state.score - 25);
    state.timeLeft = Math.max(0, state.timeLeft - difficulty().wrongPenaltySeconds);
    state.wrongMarks.push({ x, y, until: performance.now() + 650 });
    playWrong();
    setMessage(
      difficulty().wrongPenaltySeconds > 0
        ? `Not there. −25 points, −${difficulty().wrongPenaltySeconds}s. Keep looking…`
        : "Not there. No penalty — keep looking…",
    );
    if (state.timeLeft <= 0) finishLevel(false);
  }
  updateHud();
}

function useHint() {
  if (!state.playing || state.finished || state.hintsLeft <= 0) return;
  const left = level().differences.filter((d) => !state.found.has(d.id));
  if (!left.length) return;
  state.hintTarget = left[Math.floor(Math.random() * left.length)];
  state.hintUntil = performance.now() + 2600;
  state.hintsLeft -= 1;
  state.score = Math.max(0, state.score - 50);
  playHint();
  setMessage("A lantern glows near one difference… (−50 points)");
  updateHud();
}

function starsFor() {
  let stars = 1;
  if (state.mistakes <= 3) stars += 1;
  if (state.timeLeft >= level().seconds * difficulty().timeScale * 0.3 && state.mistakes <= 1) stars += 1;
  return stars;
}

function finishLevel(won) {
  state.playing = false;
  state.finished = true;
  const overlay = $("overlay");
  const button = $("overlay-button");
  if (won) {
    const timeBonus = Math.round(state.timeLeft * 2 * difficulty().scoreScale);
    state.score += timeBonus;
    state.completed.add(state.levelIndex);
    playWin();
    $("overlay-emoji").textContent = state.levelIndex === LEVELS.length - 1 ? "🏆" : "🎉";
    $("overlay-title").textContent =
      state.levelIndex === LEVELS.length - 1 ? "Every lantern lit!" : "Scene complete!";
    $("overlay-text").textContent =
      `All ${level().differences.length} differences found with ${formatTime(state.timeLeft)} to spare. ` +
      `Time bonus +${timeBonus}. Score ${state.score}.`;
    const stars = starsFor();
    $("overlay-stars").textContent = "★★★".slice(0, stars) + "☆☆☆".slice(0, 3 - stars);
    button.textContent = state.levelIndex === LEVELS.length - 1 ? "Play again from scene 1" : "Next scene →";
    button.onclick = () => {
      playClick();
      startLevel((state.levelIndex + 1) % LEVELS.length, state.levelIndex !== LEVELS.length - 1);
    };
  } else {
    playLose();
    $("overlay-emoji").textContent = "🌙";
    $("overlay-title").textContent = "The lanterns dimmed…";
    $("overlay-text").textContent =
      `Time ran out with ${remaining()} difference${remaining() === 1 ? "" : "s"} still hiding. ` +
      `You found ${state.found.size} of ${level().differences.length}.`;
    $("overlay-stars").textContent = "";
    button.textContent = "Try this scene again";
    button.onclick = () => { playClick(); startLevel(state.levelIndex); };
  }
  overlay.hidden = false;
  updateHud();
}

/* ---------- rendering ---------- */
function drawMarkers(ctx, now) {
  for (const d of level().differences) {
    if (!state.found.has(d.id)) continue;
    const pulse = 1 + Math.sin(now / 320 + d.x) * 0.05;
    ctx.strokeStyle = "#ffcf4d";
    ctx.lineWidth = 4.5;
    ctx.beginPath(); ctx.arc(d.x, d.y, d.r * 0.82 * pulse, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = "rgba(255,107,138,0.9)";
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(d.x, d.y, d.r * 0.82 * pulse + 5, 0, Math.PI * 2); ctx.stroke();
    // check badge
    ctx.fillStyle = "#2bb673";
    ctx.beginPath(); ctx.arc(d.x + d.r * 0.62, d.y - d.r * 0.62, 11, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#fff"; ctx.lineWidth = 3; ctx.lineCap = "round";
    ctx.beginPath();
    const bx = d.x + d.r * 0.62, by = d.y - d.r * 0.62;
    ctx.moveTo(bx - 5, by); ctx.lineTo(bx - 1.5, by + 4); ctx.lineTo(bx + 5.5, by - 4.5);
    ctx.stroke();
  }
  if (state.hintTarget && now < state.hintUntil) {
    const d = state.hintTarget;
    const t = 1 - (state.hintUntil - now) / 2600;
    ctx.strokeStyle = `rgba(63,216,199,${0.95 - t * 0.4})`;
    ctx.lineWidth = 4;
    ctx.setLineDash([10, 8]);
    ctx.beginPath(); ctx.arc(d.x, d.y, d.r + 16 + Math.sin(now / 140) * 6, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
  }
  for (const mark of state.wrongMarks) {
    if (now > mark.until) continue;
    ctx.strokeStyle = "#ff5252"; ctx.lineWidth = 5; ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(mark.x - 13, mark.y - 13); ctx.lineTo(mark.x + 13, mark.y + 13);
    ctx.moveTo(mark.x + 13, mark.y - 13); ctx.lineTo(mark.x - 13, mark.y + 13);
    ctx.stroke();
  }
}

function drawParticles(ctx, dt) {
  for (const p of state.particles) {
    p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 190 * dt; p.life -= dt;
    ctx.globalAlpha = Math.max(0, Math.min(1, p.life / 0.85));
    ctx.fillStyle = p.color;
    ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  state.particles = state.particles.filter((p) => p.life > 0);
}

function drawCrosshair(ctx, panelIndex) {
  const c = state.crosshair;
  if (!c.visible || c.panel !== panelIndex || !state.playing) return;
  ctx.strokeStyle = "#3fd8c7"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(c.x, c.y, 22, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(c.x - 32, c.y); ctx.lineTo(c.x - 12, c.y);
  ctx.moveTo(c.x + 12, c.y); ctx.lineTo(c.x + 32, c.y);
  ctx.moveTo(c.x, c.y - 32); ctx.lineTo(c.x, c.y - 12);
  ctx.moveTo(c.x, c.y + 12); ctx.lineTo(c.x, c.y + 32);
  ctx.stroke();
  ctx.fillStyle = "#3fd8c7";
  ctx.beginPath(); ctx.arc(c.x, c.y, 3.4, 0, Math.PI * 2); ctx.fill();
}

function frame(now) {
  const dt = Math.min(0.05, (now - state.lastTick) / 1000);
  state.lastTick = now;
  if (state.playing && !shotMode) {
    state.timeLeft -= dt;
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      finishLevel(false);
    } else if (Math.ceil(state.timeLeft) !== Number($("time").dataset.sec || -1)) {
      $("time").dataset.sec = Math.ceil(state.timeLeft);
      updateHud();
    }
  }
  panels.forEach((panel, i) => {
    const ctx = panel.canvas.getContext("2d");
    drawScene(ctx, level().id, panel.side);
    drawMarkers(ctx, now);
    if (i === 0) drawParticles(ctx, dt);
    else {
      // mirror the same particles on panel B without advancing them twice
      for (const p of state.particles) {
        ctx.globalAlpha = Math.max(0, Math.min(1, p.life / 0.85));
        ctx.fillStyle = p.color;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
    drawCrosshair(ctx, i);
  });
  requestAnimationFrame(frame);
}

/* ---------- input ---------- */
panels.forEach((panel, i) => {
  panel.canvas.addEventListener("pointerdown", (event) => {
    const rect = panel.canvas.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * PICTURE_W;
    const y = ((event.clientY - rect.top) / rect.height) * PICTURE_H;
    state.crosshair = { panel: i, x, y, visible: false };
    markAt(x, y);
  });
  panel.canvas.addEventListener("focus", () => {
    state.crosshair.panel = i;
    state.crosshair.visible = true;
  });
});

document.addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();
  const step = event.shiftKey ? 4 : 16;
  const c = state.crosshair;
  if (["arrowup", "arrowdown", "arrowleft", "arrowright", " "].includes(key) && document.activeElement?.tagName !== "SELECT") {
    event.preventDefault();
  }
  if (key === "arrowleft") { c.x = Math.max(0, c.x - step); c.visible = true; }
  else if (key === "arrowright") { c.x = Math.min(PICTURE_W, c.x + step); c.visible = true; }
  else if (key === "arrowup") { c.y = Math.max(0, c.y - step); c.visible = true; }
  else if (key === "arrowdown") { c.y = Math.min(PICTURE_H, c.y + step); c.visible = true; }
  else if (key === "enter" || key === " ") {
    if (document.activeElement?.tagName === "BUTTON") return;
    c.visible = true;
    markAt(c.x, c.y);
  } else if (key === "tab") {
    c.panel = 1 - c.panel;
    c.visible = true;
    panels[c.panel].canvas.focus();
    event.preventDefault();
  } else if (key === "h") useHint();
  else if (key === "r") startLevel(state.levelIndex);
  else if (key === "m") toggleSound();
  else if (["1", "2", "3", "4"].includes(key)) startLevel(Number(key) - 1);
});

function toggleSound() {
  setMuted(!isMuted());
  $("sound").textContent = isMuted() ? "🔇 Muted" : "🔊 Sound";
  $("sound").setAttribute("aria-pressed", String(!isMuted()));
  if (!isMuted()) playClick();
}

$("hint").addEventListener("click", useHint);
$("restart").addEventListener("click", () => { playClick(); startLevel(state.levelIndex); });
$("sound").addEventListener("click", toggleSound);
$("difficulty").addEventListener("change", (event) => {
  state.difficulty = event.target.value;
  startLevel(state.levelIndex);
});

/* ---------- boot (shot mode pre-plays a scene for screenshots) ---------- */
buildLevelButtons();
const startIndex = Math.min(LEVELS.length - 1, Math.max(0, Number(params.get("level") || 1) - 1));
if (params.get("difficulty") && DIFFICULTIES[params.get("difficulty")]) {
  state.difficulty = params.get("difficulty");
  $("difficulty").value = state.difficulty;
}
startLevel(startIndex, false);
if (shotMode) {
  const preFound = Math.min(level().differences.length, Math.max(0, Number(params.get("found") || 0)));
  level().differences.slice(0, preFound).forEach((d) => state.found.add(d.id));
  state.score = Number(params.get("score") || preFound * 120);
  state.mistakes = Number(params.get("mistakes") || 0);
  state.timeLeft = Number(params.get("time") || state.timeLeft);
  state.combo = preFound;
  if (params.get("hint") === "1") {
    state.hintTarget = level().differences[preFound] || null;
    state.hintUntil = performance.now() + 60000;
    state.hintsLeft = Math.max(0, state.hintsLeft - 1);
  }
  if (params.get("crosshair") === "1") {
    const target = level().differences[preFound] || level().differences[0];
    state.crosshair = { panel: 1, x: target.x + 70, y: target.y + 40, visible: true };
  }
  if (preFound > 0 && remaining() > 0) {
    setMessage(`Found it — ${level().differences[preFound - 1].label}. ${remaining()} still hiding…`);
  }
  if (params.get("win") === "1" && remaining() === 0) finishLevel(true);
  updateHud();
}
requestAnimationFrame(frame);
