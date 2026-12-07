// Input validation rules. Each function returns an error message,
// or null when the value is fine. Empty fields are "not filled in yet",
// not an error, except wastage, which always needs a value.

const MAX_LENGTH_M = 1000
const MIN_THICKNESS_MM = 10
const MAX_THICKNESS_MM = 3000
const MAX_WASTAGE_PCT = 50

function checkDimension(n) {
  if (n <= 0) return 'Must be greater than 0.'
  if (n > MAX_LENGTH_M) return `Must be ${MAX_LENGTH_M.toLocaleString()} m or less.`
  return null
}

function checkThickness(n) {
  if (n <= 0) return 'Must be greater than 0.'
  // Catches the common mistake of typing metres (0.15) instead of millimetres (150).
  if (n < MIN_THICKNESS_MM) return 'Enter thickness in millimetres, e.g. 150.'
  if (n > MAX_THICKNESS_MM) return `Must be ${MAX_THICKNESS_MM.toLocaleString()} mm or less.`
  return null
}

function checkWastage(n) {
  if (n < 0) return 'Cannot be negative.'
  if (n > MAX_WASTAGE_PCT) return `Must be ${MAX_WASTAGE_PCT}% or less.`
  return null
}

const CHECKS = {
  length: checkDimension,
  width: checkDimension,
  thickness: checkThickness,
  wastage: checkWastage,
}

/** Validate one field. `raw` is the text from the input box. */
export function validateField(name, raw) {
  if (raw.trim() === '') {
    return name === 'wastage' ? 'Enter a percentage (0 if none).' : null
  }
  const n = Number(raw)
  if (!Number.isFinite(n)) return 'Enter a number.'
  return CHECKS[name](n)
}

/** Validate every field. Returns e.g. { length: null, width: 'Must be…', … } */
export function validateInputs(inputs) {
  const errors = {}
  for (const name of Object.keys(CHECKS)) {
    errors[name] = validateField(name, inputs[name])
  }
  return errors
}
