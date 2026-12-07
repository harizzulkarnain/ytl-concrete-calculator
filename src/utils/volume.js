// Pure calculation logic for a rectangular slab. No React here,
// so the maths can be read, checked and tested on its own.

/**
 * Turn an input value into a usable number.
 * Returns 0 for empty, non-numeric or negative values.
 */
export function toNumber(value) {
  const n = parseFloat(value)
  return Number.isFinite(n) && n > 0 ? n : 0
}

/**
 * Calculate slab concrete volumes.
 * @param {number} lengthM      Length in metres
 * @param {number} widthM       Width in metres
 * @param {number} thicknessMm  Thickness in millimetres
 * @param {number} wastagePct   Wastage allowance in percent
 * @returns {{ base: number, wastage: number, total: number }} volumes in m³
 */
export function calculateSlabVolume(lengthM, widthM, thicknessMm, wastagePct) {
  const thicknessM = thicknessMm / 1000 // mm -> m
  const base = lengthM * widthM * thicknessM
  const wastage = base * (wastagePct / 100)
  const total = base + wastage
  return { base, wastage, total }
}

/** Format a volume for display, e.g. 1.234 -> "1.23" */
export function formatVolume(m3) {
  return m3.toLocaleString('en-MY', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}
