/**
 * Deterministic 21x21 QR-style matrix SVG generator for guest invitation tokens
 * and check-in codes. Renders crisp vector finder patterns, timing patterns,
 * and encoded payload cells without external runtime dependencies.
 */

export function buildQrMatrix(payload: string): boolean[][] {
  const size = 21;
  const grid: boolean[][] = Array.from({ length: size }, () => Array(size).fill(false));
  const reserved: boolean[][] = Array.from({ length: size }, () => Array(size).fill(false));

  const placeFinder = (r0: number, c0: number) => {
    for (let r = -1; r <= 7; r += 1) {
      for (let c = -1; c <= 7; c += 1) {
        const rr = r0 + r;
        const cc = c0 + c;
        if (rr < 0 || rr >= size || cc < 0 || cc >= size) continue;
        reserved[rr][cc] = true;
        if (r >= 0 && r <= 6 && c >= 0 && c <= 6) {
          const border = r === 0 || r === 6 || c === 0 || c === 6;
          const inner = r >= 2 && r <= 4 && c >= 2 && c <= 4;
          grid[rr][cc] = border || inner;
        }
      }
    }
  };

  placeFinder(0, 0);
  placeFinder(0, size - 7);
  placeFinder(size - 7, 0);

  // Timing patterns
  for (let i = 8; i < size - 8; i += 1) {
    reserved[6][i] = true;
    reserved[i][6] = true;
    grid[6][i] = i % 2 === 0;
    grid[i][6] = i % 2 === 0;
  }

  // Deterministic hash stream from payload bytes
  let hash = 2166136261;
  const bytes: number[] = [];
  for (let i = 0; i < payload.length; i += 1) {
    const code = payload.charCodeAt(i);
    bytes.push(code);
    hash ^= code;
    hash = Math.imul(hash, 16777619);
  }

  let bitIdx = 0;
  for (let r = 0; r < size; r += 1) {
    for (let c = 0; c < size; c += 1) {
      if (reserved[r][c]) continue;
      const b = bytes[bitIdx % Math.max(bytes.length, 1)] ?? 0;
      const shift = bitIdx % 8;
      const mixed = ((b >> shift) ^ ((hash >>> (bitIdx % 24)) & 1) ^ ((r * 7 + c * 13) & 1)) & 1;
      grid[r][c] = mixed === 1;
      bitIdx += 1;
    }
  }

  return grid;
}

export function renderQrSvgMarkup(payload: string, fg = "#080706", bg = "#F5F0E6"): string {
  const matrix = buildQrMatrix(payload);
  const size = matrix.length;
  const rects: string[] = [];
  for (let r = 0; r < size; r += 1) {
    for (let c = 0; c < size; c += 1) {
      if (matrix[r][c]) {
        rects.push(`<rect x="${c + 1}" y="${r + 1}" width="1" height="1" fill="${fg}"/>`);
      }
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size + 2} ${
    size + 2
  }" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="${bg}"/>${rects.join(
    ""
  )}</svg>`;
}
