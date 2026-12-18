// Each live cell gets a hue from its position, so the grid shifts through the rainbow.
export function draw(ctx, grid, cellSize) {
  const { width, height, cells } = grid;
  const canvas = ctx.canvas;
  canvas.width = width * cellSize;
  canvas.height = height * cellSize;

  ctx.fillStyle = '#0f1322';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const pad = cellSize > 6 ? 1 : 0;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (!cells[y * width + x]) continue;
      const hue = ((x / width) * 300 + (y / height) * 60) % 360;
      ctx.fillStyle = `hsl(${hue}, 85%, 62%)`;
      ctx.fillRect(x * cellSize, y * cellSize, cellSize - pad, cellSize - pad);
    }
  }
}

// Convert a mouse event to grid coordinates.
export function eventToCell(e, canvas, grid, cellSize) {
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;
  const x = Math.floor(((e.clientX - rect.left) * scaleX) / cellSize);
  const y = Math.floor(((e.clientY - rect.top) * scaleY) / cellSize);
  if (x < 0 || y < 0 || x >= grid.width || y >= grid.height) return null;
  return { x, y };
}