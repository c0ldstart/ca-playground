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
  density: 25,
};

const fromHash = decodeSettings() || {};
const settings = { ...defaults, ...fromHash };

let grid = new Grid(settings.gridW, settings.gridH);
let rule = parseRule(settings.birth, settings.survive);
let offsets = settings.neighborhood === 'von' ? VON_NEUMANN : MOORE;
let running = false;
let timer = null;
let painting = null;
let generation = 0;
let hover = null;

// Reflect settings in the controls.
$('birth').value = settings.birth;
$('survive').value = settings.survive;
setNeighborhoodRadio(settings.neighborhood);
$('wrap').checked = settings.wrap;
$('gridW').value = settings.gridW;
$('gridH').value = settings.gridH;
$('speed').value = settings.speed;
$('speedLabel').textContent = settings.speed;
$('cellSize').value = settings.cellSize;
$('cellSizeLabel').textContent = settings.cellSize;
$('density').value = settings.density;
$('densityLabel').textContent = settings.density;
syncPresetAndLabel();

grid.randomize(settings.density / 100);

function setStatus(msg) {
  $('status').textContent = msg;
}

function setNeighborhoodRadio(value) {
  const radio = document.querySelector(`input[name="nb"][value="${value}"]`);
  if (radio) radio.checked = true;
}

function getNeighborhood() {
  const checked = document.querySelector('input[name="nb"]:checked');
  return checked ? checked.value : 'moore';
}

function syncPresetAndLabel() {
  const b = settings.birth;
  const s = settings.survive;
  $('ruleLabel').textContent = `B${b || '-'}/S${s || '-'}`;
  const match = [...$('preset').options].find(o => o.value === `${b}|${s}`);
  $('preset').value = match ? match.value : '';
}

function updateStats() {
  $('gen').textContent = generation;
  let pop = 0;
  const cells = grid.cells;
  for (let i = 0; i < cells.length; i++) pop += cells[i];
  $('pop').textContent = pop;
}

function render() {
  draw(ctx, grid, settings.cellSize);
  if (hover) drawHover();
  updateStats();
}

function drawHover() {
  const s = settings.cellSize;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
  ctx.lineWidth = 1;
  ctx.strokeRect(hover.x * s + 0.5, hover.y * s + 0.5, s - 1, s - 1);
}

function tick() {
  grid.step(rule, offsets, settings.wrap);
  generation++;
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
  $('play').textContent = on ? '❚❚ Pause' : '▶ Play';
  $('stateLabel').textContent = on ? 'Running' : 'Paused';
  if (on) startLoop(); else stopLoop();
}

function resetGeneration() {
  generation = 0;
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

function applyRule(birth, survive) {
  settings.birth = birth;
  settings.survive = survive;
  $('birth').value = birth;
  $('survive').value = survive;
  rule = parseRule(birth, survive);
  syncPresetAndLabel();
}

// Controls
$('play').addEventListener('click', () => setRunning(!running));
$('step').addEventListener('click', () => { if (!running) tick(); });
$('clear').addEventListener('click', () => { grid.clear(); resetGeneration(); render(); });
$('random').addEventListener('click', () => {
  grid.randomize(settings.density / 100);
  resetGeneration();
  render();
});

$('preset').addEventListener('change', e => {
  if (!e.target.value) return;
  const [b, s] = e.target.value.split('|');
  applyRule(b, s);
});

$('birth').addEventListener('change', e => {
  const v = sanitizeDigits(e.target.value);
  e.target.value = v;
  applyRule(v, settings.survive);
});

$('survive').addEventListener('change', e => {
  const v = sanitizeDigits(e.target.value);
  e.target.value = v;
  applyRule(settings.birth, v);
});

document.querySelectorAll('input[name="nb"]').forEach(radio => {
  radio.addEventListener('change', () => {
    settings.neighborhood = getNeighborhood();
    offsets = settings.neighborhood === 'von' ? VON_NEUMANN : MOORE;
  });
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
  $('cellSizeLabel').textContent = settings.cellSize;
  render();
});

$('density').addEventListener('input', e => {
  settings.density = Number(e.target.value);
  $('densityLabel').textContent = settings.density;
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
    setStatus('Link copied to clipboard.');
  } catch {
    setStatus('Link is in the address bar.');
  }
});

// Painting
function paintAt(e) {
  const c = eventToCell(e, canvas, grid, settings.cellSize);
  if (!c) return;
  grid.set(c.x, c.y, painting === 'erase' ? 0 : 1);
  render();
}

canvas.addEventListener('mousedown', e => {
  painting = e.shiftKey ? 'erase' : 'draw';
  paintAt(e);
});
canvas.addEventListener('mousemove', e => {
  hover = eventToCell(e, canvas, grid, settings.cellSize);
  if (painting) paintAt(e);
  else render();
});
canvas.addEventListener('mouseleave', () => { hover = null; render(); });
window.addEventListener('mouseup', () => { painting = null; });

// Keyboard shortcuts
window.addEventListener('keydown', e => {
  const tag = e.target.tagName;
  if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;
  if (e.key === ' ') { e.preventDefault(); setRunning(!running); }
  if (e.key === 's' || e.key === 'S') { if (!running) tick(); }
  if (e.key === 'c' || e.key === 'C') { grid.clear(); resetGeneration(); render(); }
});

// Respond to manual edits of the URL hash.
window.addEventListener('hashchange', () => {
  const next = decodeSettings();
  if (!next) return;
  if (next.birth !== undefined || next.survive !== undefined) {
    applyRule(next.birth ?? settings.birth, next.survive ?? settings.survive);
  }
  if (next.neighborhood) {
    settings.neighborhood = next.neighborhood;
    setNeighborhoodRadio(next.neighborhood);
    offsets = next.neighborhood === 'von' ? VON_NEUMANN : MOORE;
  }
  if (typeof next.wrap === 'boolean') {
    settings.wrap = next.wrap;
    $('wrap').checked = next.wrap;
  }
  if (next.gridW && next.gridH) {
    grid = new Grid(next.gridW, next.gridH);
    grid.randomize(settings.density / 100);
    resetGeneration();
  }
  render();
});

render();