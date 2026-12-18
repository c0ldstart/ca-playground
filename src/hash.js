// Encode/decode settings in location.hash so a rule set can be shared as a link.
// Example: #b=36&s=23&n=moore&w=1&g=80x60&d=0.3

export function encodeSettings(s) {
  const params = new URLSearchParams({
    b: s.birth,
    s: s.survive,
    n: s.neighborhood,
    w: s.wrap ? '1' : '0',
    g: `${s.gridW}x${s.gridH}`,
  });
  return '#' + params.toString();
}

export function decodeSettings() {
  const raw = location.hash.replace(/^#/, '');
  if (!raw) return null;
  const p = new URLSearchParams(raw);
  const out = {};
  if (p.has('b')) out.birth = p.get('b');
  if (p.has('s')) out.survive = p.get('s');
  if (p.has('n')) out.neighborhood = p.get('n');
  if (p.has('w')) out.wrap = p.get('w') === '1';
  if (p.has('g')) {
    const [w, h] = p.get('g').split('x').map(Number);
    if (w > 0 && h > 0) { out.gridW = w; out.gridH = h; }
  }
  return out;
}