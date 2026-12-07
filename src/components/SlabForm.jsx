// The input form: length, width, thickness, wastage and a reset button.
// It doesn't calculate anything; it only reports changes up to App.

const FIELDS = [
  { name: 'length', label: 'Length', unit: 'm', step: '0.01', placeholder: '0.00' },
  { name: 'width', label: 'Width', unit: 'm', step: '0.01', placeholder: '0.00' },
  { name: 'thickness', label: 'Thickness', unit: 'mm', step: '1', placeholder: '0' },
  { name: 'wastage', label: 'Wastage', unit: '%', step: '0.5', placeholder: '5' },
]

export default function SlabForm({ inputs, onChange, onReset }) {
  return (
    <form className="form" onSubmit={(e) => e.preventDefault()}>
      {FIELDS.map((field) => (
        <label key={field.name} className="field">
          <span className="field-label">{field.label}</span>
          <span className="input-wrap">
            <input
              type="number"
              inputMode="decimal"
              min="0"
              step={field.step}
              placeholder={field.placeholder}
              value={inputs[field.name]}
              onChange={(e) => onChange(field.name, e.target.value)}
            />
            <span className="unit">{field.unit}</span>
          </span>
        </label>
      ))}

      <button type="button" className="reset-button" onClick={onReset}>
        Reset
      </button>
    </form>
  )
}
