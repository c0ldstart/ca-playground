// Parse "B3/S23" style notation into two lookup tables indexed by neighbor count.
export function parseRule(birthStr, surviveStr, maxNeighbors = 8) {
  const birth = new Uint8Array(maxNeighbors + 1);
  const survive = new Uint8Array(maxNeighbors + 1);

  for (const ch of String(birthStr)) {
    const n = Number(ch);
    if (Number.isInteger(n) && n >= 0 && n <= maxNeighbors) birth[n] = 1;
  }
  for (const ch of String(surviveStr)) {
    const n = Number(ch);
    if (Number.isInteger(n) && n >= 0 && n <= maxNeighbors) survive[n] = 1;
  }
  return { birth, survive };
}

// Keep only valid digits so the input field stays clean.
export function sanitizeDigits(str, maxNeighbors = 8) {
  return [...String(str)]
    .filter(ch => /[0-9]/.test(ch) && Number(ch) <= maxNeighbors)
    .join('');
}