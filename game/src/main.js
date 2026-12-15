import { SCENES, drawScene } from './scenes.js';

const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);
const seedBase = Number(params.get('seed')) || 7;
const DIFFS = { easy: 5, normal: 7, hard: 9 };
const ALT = ['#d64541', '#33506b', '#f2d16b', '#7fb069', '#7a5fa8', '#f2792f', '#e86a92', '#ffffff'];

let level = 0, diffs = [], found = new Set(), lives = 3, hints = 3;
let score = 0, seconds = 0, timer = null, playing = false, hintAt = null, particles = [];
const completed = new Set(JSON.parse(localStorage.getItem('twinframe-done') || '[]'));

function rng(seed) { let a = seed >>> 0; return () => { a = (a * 1664525 + 1013904223) >>> 0; return a / 4294967296; }; }

let audio = null;
function beep(freq, dur = 0.12, type = 'sine') {
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    const o = audio.createOscillator(), g = audio.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(0.12, audio.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + dur);
    o.connect(g).connect(audio.destination); o.start(); o.stop(audio.currentTime + dur);
  } catch { /* sound is optional */ }
}

function buildDiffs(scene, count) {
  const rand = rng(seedBase * 1000 + level * 131 + count * 17);
  const idx = scene.objects.map((_, i) => i).filter((i) => scene.objects[i].s >= 12);
  for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  const kinds = ['color', 'hide', 'scale', 'move', 'color', 'hide', 'scale', 'color', 'move'];
  return idx.slice(0, count).map((oi, n) => {
    const o = scene.objects[oi], kind = kinds[n % kinds.length];
    const d = { oi, kind, x: o.x, y: o.y, r: Math.max(30, o.s * 1.15) };
    if (kind === 'color') d.color = ALT.find((c) => c !== o.c && c !== o.c2) || '#d64541';
    if (kind === 'scale') d.factor = rand() > 0.5 ? 1.45 : 0.62;
    if (kind === 'move') { d.dx = (rand() > 0.5 ? 1 : -1) * (34 + rand() * 22); d.dy = (rand() > 0.5 ? 1 : -1) * 18; d.x += d.dx / 2; d.y += d.dy / 2; d.r += 26; }
    return d;
  });
}

function rightObjects(scene) {
  const objs = scene.objects.map((o) => ({ ...o }));
  for (const d of diffs) {
    if (d.kind === 'hide') objs[d.oi] = null;
    else if (d.kind === 'color') objs[d.oi].c = d.color;
    else if (d.kind === 'scale') objs[d.oi].s = Math.round(objs[d.oi].s * d.factor);
    else if (d.kind === 'move') { objs[d.oi].x += d.dx; objs[d.oi].y += d.dy; }
  }
  return objs;
}

function ring(ctx, x, y, r, color) {
  ctx.strokeStyle = color; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(x, y, r + 4, 0, 7); ctx.stroke();
}

function render() {
  const scene = SCENES[level];
  for (const [id, objs] of [['left', scene.objects], ['right', rightObjects(scene)]]) {
    const ctx = $(id).getContext('2d');
    drawScene(ctx, scene, objs);
    for (const i of found) ring(ctx, diffs[i].x, diffs[i].y, diffs[i].r * 0.72, '#2e9e4f');
    if (hintAt && id === 'right') ring(ctx, hintAt.x, hintAt.y, hintAt.r, '#ffcf3f');
    for (const p of particles) { ctx.fillStyle = p.c; ctx.fillRect(p.x, p.y, 5, 5); }
  }
}

function fmt(s) { return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }
function hud() {
  $('found').textContent = `${found.size}/${diffs.length}`;
  $('time').textContent = fmt(seconds);
  $('score').textContent = score;
  $('lives').textContent = '♥'.repeat(Math.max(0, lives)) + '♡'.repeat(Math.max(0, 3 - lives));
  $('hintsLeft').textContent = `(${hints})`;
  $('dots').innerHTML = diffs.map((_, i) => `<span class="${found.has(i) ? 'on' : ''}"></span>`).join('');
  const best = localStorage.getItem(`twinframe-best-${SCENES[level].id}`);
  $('best').textContent = best ? `Best on this scene: ${best} pts` : '';
}

function levelButtons() {
  $('levels').innerHTML = SCENES.map((s, i) =>
    `<button data-i="${i}" class="${i === level ? 'active' : ''} ${completed.has(s.id) ? 'done' : ''}">${completed.has(s.id) ? '✓ ' : ''}${s.name}</button>`).join('');
  for (const b of $('levels').children) b.onclick = () => start(Number(b.dataset.i));
}

function start(i) {
  level = i; found = new Set(); lives = 3; hints = 3; seconds = 0; hintAt = null; particles = [];
  diffs = buildDiffs(SCENES[level], DIFFS[$('difficulty').value]);
  playing = true; $('banner').hidden = true; $('next').disabled = true;
  $('sceneName').textContent = SCENES[level].name;
  $('sceneBlurb').textContent = SCENES[level].blurb;
  clearInterval(timer);
  timer = setInterval(() => { if (playing) { seconds++; $('time').textContent = fmt(seconds); } }, 1000);
  levelButtons(); render(); hud();
}

function finish(win) {
  playing = false; clearInterval(timer);
  const banner = $('banner'); banner.hidden = false;
  if (win) {
    const bonus = Math.max(0, 300 - seconds * 2) + hints * 50 + lives * 40;
    score += bonus;
    completed.add(SCENES[level].id);
    localStorage.setItem('twinframe-done', JSON.stringify([...completed]));
    const key = `twinframe-best-${SCENES[level].id}`;
    if (score > Number(localStorage.getItem(key) || 0)) localStorage.setItem(key, score);
    banner.innerHTML = `🎉 Scene complete!<br><small>+${bonus} bonus · ${fmt(seconds)}</small>`;
    $('next').disabled = level >= SCENES.length - 1;
    beep(660, .16); setTimeout(() => beep(880, .22), 140);
  } else {
    banner.innerHTML = `Out of lives<br><small>${found.size} of ${diffs.length} found — try again</small>`;
    beep(196, .3, 'triangle');
  }
  levelButtons(); hud();
}

function burst(x, y) {
  const colors = ['#ffd98a', '#7fb069', '#e86a92', '#a8d8f0'];
  for (let i = 0; i < 26; i++) particles.push({ x, y, vx: (Math.random() - .5) * 7, vy: -Math.random() * 6, c: colors[i % 4] });
  const tick = () => {
    particles = particles.filter((p) => (p.x += p.vx, p.y += (p.vy += .35), p.y < 430));
    render(); if (particles.length) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

function click(canvas, ev) {
  if (!playing) return;
  const r = canvas.getBoundingClientRect();
  const x = (ev.clientX - r.left) * 560 / r.width, y = (ev.clientY - r.top) * 420 / r.height;
  const hit = diffs.findIndex((d, i) => !found.has(i) && Math.hypot(d.x - x, d.y - y) <= d.r);
  if (hit >= 0) {
    found.add(hit); score += 100; hintAt = null; beep(784, .14);
    burst(diffs[hit].x, diffs[hit].y); render(); hud();
    if (found.size === diffs.length) finish(true);
  } else {
    lives--; seconds += 5; score = Math.max(0, score - 25); beep(220, .18, 'square');
    canvas.classList.remove('shake'); void canvas.offsetWidth; canvas.classList.add('shake');
    hud(); if (lives <= 0) finish(false);
  }
}

$('left').onclick = (e) => click($('left'), e);
$('right').onclick = (e) => click($('right'), e);
$('restart').onclick = () => start(level);
$('next').onclick = () => start(Math.min(level + 1, SCENES.length - 1));
$('difficulty').onchange = () => start(level);
$('hint').onclick = () => {
  if (!playing || hints <= 0) return;
  const left = diffs.map((d, i) => i).filter((i) => !found.has(i));
  if (!left.length) return;
  hints--; score = Math.max(0, score - 30);
  hintAt = diffs[left[0]]; beep(1046, .12); render(); hud();
  setTimeout(() => { hintAt = null; render(); }, 1600);
};

// Staged screenshot scenes (?shot=harbor|garden|space|win): real game
// states with some differences already found, for the entry screenshots.
const shot = params.get('shot');
const shotLevel = { harbor: 0, garden: 1, kitchen: 2, space: 3, market: 4, winter: 5, win: 1 }[shot];
start(shotLevel ?? 0);
if (shot) {
  const pre = shot === 'win' ? diffs.length : 3;
  for (let i = 0; i < pre; i++) found.add(i);
  score = pre * 100; seconds = 47;
  if (shot === 'win') finish(true); else { render(); hud(); }
}
