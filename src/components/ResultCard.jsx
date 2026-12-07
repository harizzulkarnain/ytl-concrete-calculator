import { formatVolume } from '../utils/volume.js'

// Shows the three results. Total is the headline number.
// When `result` is null (fields empty or invalid), shows dashes and a hint.
export default function ResultCard({ result, wastagePct, hasErrors }) {
  const show = (m3) => (result ? formatVolume(m3) : '–')

  let hint = null
  if (!result) {
    hint = hasErrors
      ? 'Correct the highlighted fields to see the result.'
      : 'Enter length, width and thickness to calculate.'
  }

  return (
    <section className="card result-card" aria-live="polite">
      <p className="result-label">Total concrete required</p>
      <p className={`result-total${result ? '' : ' is-empty'}`}>
        {show(result?.total)}
        <span className="result-unit">m³</span>
      </p>

      {hint && <p className="result-hint">{hint}</p>}

      <dl className="breakdown">
        <div className="breakdown-row">
          <dt>Base volume</dt>
          <dd>{show(result?.base)} m³</dd>
        </div>
        <div className="breakdown-row">
          <dt>Wastage{result ? ` (${Number(wastagePct)}%)` : ''}</dt>
          <dd>{show(result?.wastage)} m³</dd>
        </div>
        <div className="breakdown-row breakdown-total">
          <dt>Total</dt>
          <dd>{show(result?.total)} m³</dd>
        </div>
      </dl>
    </section>
  )
}
