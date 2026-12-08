/**
 * A QR-looking pattern for the ticket, made from the access code. DEMO ONLY: it has the shape of
 * a version 2 QR code (finders, timing lines, alignment square) but the data area is
 * pseudo-random, so a scanner will not read it. The real code comes from the backend later.
 */
export const QR_SIZE = 25

/** FNV-1a hash, then xorshift: the same code always draws the same pattern. */
function randomFrom(code: string) {
  let h = 2166136261
  for (const ch of code) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0
  let s = h || 1
  return () => {
    s ^= s << 13
    s ^= s >>> 17
    s ^= s << 5
    s >>>= 0
    return s / 0xffffffff
  }
}

export function qrPattern(code: string): boolean[][] {
  const n = QR_SIZE
  const grid: (boolean | null)[][] = Array.from({ length: n }, () =>
    Array<boolean | null>(n).fill(null),
  )

  const square = (top: number, left: number, size: number) => {
    const mid = (size - 1) / 2
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        const ring = Math.max(Math.abs(r - mid), Math.abs(c - mid))
        grid[top + r]![left + c] = ring !== mid - 1
      }
    }
  }
  const clear = (top: number, left: number, h: number, w: number) => {
    for (let r = top; r < top + h; r++) for (let c = left; c < left + w; c++) grid[r]![c] = false
  }

  // Finders with their light separators.
  clear(0, 0, 8, 8)
  clear(0, n - 8, 8, 8)
  clear(n - 8, 0, 8, 8)
  square(0, 0, 7)
  square(0, n - 7, 7)
  square(n - 7, 0, 7)
  // Timing lines.
  for (let i = 8; i < n - 8; i++) {
    grid[6]![i] = i % 2 === 0
    grid[i]![6] = i % 2 === 0
  }
  // Alignment square of a version 2 code.
  square(n - 9, n - 9, 5)

  const random = randomFrom(code)
  return grid.map((row) => row.map((cell) => cell ?? random() < 0.5))
}
