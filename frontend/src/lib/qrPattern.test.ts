import { describe, expect, it } from 'vitest'
import { QR_SIZE, qrPattern } from './qrPattern'

const finderAt = (m: boolean[][], row: number, col: number) => {
  // 7×7: dark ring, light ring, dark 3×3 centre.
  for (let r = 0; r < 7; r++) {
    for (let c = 0; c < 7; c++) {
      const ring = Math.max(Math.abs(r - 3), Math.abs(c - 3))
      if (m[row + r]![col + c] !== (ring !== 2)) return false
    }
  }
  return true
}

describe('qrPattern (demo QR)', () => {
  const m = qrPattern('N4ERUK')

  it('is a 25 × 25 grid, the size of a version 2 QR code', () => {
    expect(QR_SIZE).toBe(25)
    expect(m).toHaveLength(25)
    for (const row of m) expect(row).toHaveLength(25)
  })

  it('has the three corner finder squares a QR code is recognised by', () => {
    expect(finderAt(m, 0, 0)).toBe(true)
    expect(finderAt(m, 0, 18)).toBe(true)
    expect(finderAt(m, 18, 0)).toBe(true)
  })

  it('keeps a light separator around the finders and alternating timing lines', () => {
    for (let i = 0; i < 8; i++) {
      expect(m[7]![i]).toBe(false)
      expect(m[i]![7]).toBe(false)
    }
    for (let i = 8; i < 17; i++) {
      expect(m[6]![i]).toBe(i % 2 === 0)
      expect(m[i]![6]).toBe(i % 2 === 0)
    }
  })

  it('is the same for the same code and different for another', () => {
    expect(qrPattern('N4ERUK')).toEqual(m)
    expect(qrPattern('RK3NC3')).not.toEqual(m)
  })
})
