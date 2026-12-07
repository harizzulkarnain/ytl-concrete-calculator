import { formatVolume } from '../utils/volume.js'

// Shows the three results. Total is the headline number.
export default function ResultCard({ base, wastage, total, wastagePct }) {
  return (
    <section className="card result-card" aria-live="polite">
      <p className="result-label">Total concrete required</p>
      <p className="result-total">
        {formatVolume(total)}
        <span className="result-unit">m³</span>
      </p>

      <dl className="breakdown">
        <div className="breakdown-row">
          <dt>Base volume</dt>
          <dd>{formatVolume(base)} m³</dd>
        </div>
        <div className="breakdown-row">
          <dt>Wastage ({wastagePct}%)</dt>
          <dd>{formatVolume(wastage)} m³</dd>
        </div>
        <div className="breakdown-row breakdown-total">
          <dt>Total</dt>
          <dd>{formatVolume(total)} m³</dd>
        </div>
      </dl>
    </section>
  )
}
