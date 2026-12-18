// A grid stores cells in a Uint8Array (1 = alive, 0 = dead).
// Two buffers are swapped each generation to avoid allocation.
export class Grid {
  constructor(width, height) {
    this.width = width;
    this.height = height;
    this.cells = new Uint8Array(width * height);
    this.next = new Uint8Array(width * height);
  }

  get(x, y) {
    return this.cells[y * this.width + x];
  }

  set(x, y, v) {
    this.cells[y * this.width + x] = v ? 1 : 0;
  }

  clear() {
    this.cells.fill(0);
  }

  randomize(density = 0.3) {
    for (let i = 0; i < this.cells.length; i++) {
      this.cells[i] = Math.random() < density ? 1 : 0;
    }
  }

  // Count live neighbors of (x, y).
  neighbors(x, y, offsets, wrap) {
    let count = 0;
    const w = this.width;
    const h = this.height;
    for (const [dx, dy] of offsets) {
      let nx = x + dx;
      let ny = y + dy;
      if (wrap) {
        nx = (nx + w) % w;
        ny = (ny + h) % h;
      } else if (nx < 0 || ny < 0 || nx >= w || ny >= h) {
        continue;
      }
      count += this.cells[ny * w + nx];
    }
    return count;
  }

  // Advance one generation using the given rule tables.
  step(rule, offsets, wrap) {
    const { birth, survive } = rule;
    const w = this.width;
    const h = this.height;
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const i = y * w + x;
        const n = this.neighbors(x, y, offsets, wrap);
        const alive = this.cells[i];
        this.next[i] = alive ? survive[n] : birth[n];
      }
    }
    [this.cells, this.next] = [this.next, this.cells];
  }

  resize(width, height) {
    const old = this;
    const fresh = new Grid(width, height);
    const cw = Math.min(width, old.width);
    const ch = Math.min(height, old.height);
    for (let y = 0; y < ch; y++) {
      for (let x = 0; x < cw; x++) {
        fresh.set(x, y, old.get(x, y));
      }
    }
    return fresh;
  }
}

export const MOORE = [[-1,-1],[0,-1],[1,-1],[-1,0],[1,0],[-1,1],[0,1],[1,1]];
export const VON_NEUMANN = [[0,-1],[-1,0],[1,0],[0,1]];