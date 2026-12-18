import { Grid, MOORE, VON_NEUMANN } from './grid.js';
import { parseRule, sanitizeDigits } from './rules.js';
import { draw, eventToCell } from './render.js';
import { encodeSettings, decodeSettings } from './hash.js';

const $ = id => document.getElementById(id);
const canvas = $('board');
const ctx = canvas.getContext('2d');

const defaults = {
  birth: '3',
  survive: '23',
  neighborhood: 'moore',
  wrap: true,
  gridW: 80,
  gridH: 60,
  cellSize: 10,
  speed: 10,
};

// Load settings from the URL hash, falling back to defaults.
const fromHash = decodeSettings() || {};
const settings = { ...defaults, ...fromHash };

let grid = new Grid(settings.gridW, settings.gridH);
let rule = parseRule(settings.birth, settings.survive);
let offsets = settings.neighborhood === 'von' ? VON_NEUMANN : MOORE;
let running = false;
let timer = null;
let painting = null;

// Apply settings to the controls.
$('birth').value = settings.birth;
$('survive').value = settings.survive;
$('neighborhood').value = settings.neighborhood;
$('wrap').checked = settings.wrap;
$('gridW').value = settings.gridW;
$('gridH').value = settings.gridH;
$('speed').value = settings.speed;
$('speedLabel').textContent = settings.speed;
$('cellSize').value = settings.cellSize;

grid.randomize(0.25);

function setStatus(msg) {
  $('status').textContent = msg;
}

function render() {
  draw(ctx, grid, settings.cellSize);
}

function tick() {
  grid.step(rule, offsets, settings.wrap);
  render();
}

function startLoop() {
  stopLoop();
  timer = setInterval(tick, 1000 / settings.speed);
}

function stopLoop() {
  if (timer) clearInterval(timer);
  timer = null;
}

function setRunning(on) {
  running = on;
  $('play').textContent = on ? 'Pause' : 'Play';
  if (on) startLoop(); else stopLoop();
}

function currentSettingsForHash() {
  return {
    birth: settings.birth,
    survive: settings.survive,
    neighborhood: settings.neighborhood,
    wrap: settings.wrap,
    gridW: grid.width,
    gridH: grid.height,
  };
}

// Controls
$('play').addEventListener('click', () => setRunning(!running));
$('step').addEventListener('click', () => { if (!running) tick(); });
$('clear').addEventListener('click', () => { grid.clear(); render(); });
$('random').addEventListener('click', () => { grid.randomize(0.25); render(); });

$('birth').addEventListener('change', e => {
  const v = sanitizeDigits(e.target.value);
  e.target.value = v;
  settings.birth = v;
  rule = parseRule(settings.birth, settings.survive);
});

$('survive').addEventListener('change', e => {
  const v = sanitizeDigits(e.target.value);
  e.target.value = v;
  settings.survive = v;
  rule = parseRule(settings.birth, settings.survive);
});

$('neighborhood').addEventListener('change', e => {
  settings.neighborhood = e.target.value;
  offsets = settings.neighborhood === 'von' ? VON_NEUMANN : MOORE;
});

$('wrap').addEventListener('change', e => {
  settings.wrap = e.target.checked;
});

$('speed').addEventListener('input', e => {
  settings.speed = Number(e.target.value);
  $('speedLabel').textContent = settings.speed;
  if (running) startLoop();
});

$('cellSize').addEventListener('input', e => {
  settings.cellSize = Number(e.target.value);
  render();
});

$('resize').addEventListener('click', () => {
  const w = Math.min(300, Math.max(10, Number($('gridW').value) || 80));
  const h = Math.min(300, Math.max(10, Number($('gridH').value) || 60));
  grid = grid.resize(w, h);
  render();
});

$('share').addEventListener('click', async () => {
  const hash = encodeSettings(currentSettingsForHash());
  history.replaceState(null, '', hash);
  try {
    await navigator.clipboard.writeText(location.href);
    setStatus('Link copied.');
  } catch {
    setStatus('Link is in the address bar.');
  }
});

// Painting with the mouse.
function paintAt(e) {
  const c = eventToCell(e, canvas, grid, settings.cellSize);
  if (!c) return;
  const value = painting === 'erase' ? 0 : 1;
  grid.set(c.x, c.y, value);
  render();
}

canvas.addEventListener('mousedown', e => {
  painting = e.shiftKey ? 'erase' : 'draw';
  paintAt(e);
});
canvas.addEventListener('mousemove', e => { if (painting) paintAt(e); });
window.addEventListener('mouseup', () => { painting = null; });

// Keyboard shortcuts
window.addEventListener('keydown', e => {
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
  if (e.key === ' ') { e.preventDefault(); setRunning(!running); }
  if (e.key === 's' || e.key === 'S') { if (!running) tick(); }
  if (e.key === 'c' || e.key === 'C') { grid.clear(); render(); }
});

// Keep the URL in sync when settings change (cheap, no history spam).
window.addEventListener('hashchange', () => {
  const next = decodeSettings();
  if (!next) return;
  if (next.birth) { settings.birth = next.birth; $('birth').value = next.birth; }
  if (next.survive) { settings.survive = next.survive; $('survive').value = next.survive; }
  if (next.neighborhood) {
    settings.neighborhood = next.neighborhood;
    $('neighborhood').value = next.neighborhood;
    offsets = next.neighborhood === 'von' ? VON_NEUMANN : MOORE;
  }
  if (typeof next.wrap === 'boolean') { settings.wrap = next.wrap; $('wrap').checked = next.wrap; }
  if (next.gridW && next.gridH) {
    grid = new Grid(next.gridW, next.gridH);
    grid.randomize(0.25);
  }
  rule = parseRule(settings.birth, settings.survive);
  render();
});

render();