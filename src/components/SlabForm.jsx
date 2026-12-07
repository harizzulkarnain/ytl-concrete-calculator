// The input form: length, width, thickness, wastage and a reset button.
// It doesn't calculate or validate; it shows the values and errors App gives it.

const FIELDS = [
  { name: 'length', label: 'Length', unit: 'm', step: '0.01', placeholder: '0.00' },
  { name: 'width', label: 'Width', unit: 'm', step: '0.01', placeholder: '0.00' },
  { name: 'thickness', label: 'Thickness', unit: 'mm', step: '1', placeholder: '150' },
  { name: 'wastage', label: 'Wastage', unit: '%', step: '0.5', placeholder: '5' },
]

export default function SlabForm({ inputs, errors, onChange, onReset }) {
  return (
    <form className="form" noValidate onSubmit={(e) => e.preventDefault()}>
      {FIELDS.map((field) => {
        const id = `input-${field.name}`
        const error = errors[field.name]
        return (
          <div key={field.name} className={`field${error ? ' has-error' : ''}`}>
            <label className="field-label" htmlFor={id}>
              {field.label}
            </label>
            <div className="input-wrap">
              <input
                id={id}
                type="number"
                inputMode="decimal"
                min="0"
                step={field.step}
                placeholder={field.placeholder}
                value={inputs[field.name]}
                onChange={(e) => onChange(field.name, e.target.value)}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? `${id}-error` : undefined}
              />
              <span className="unit">{field.unit}</span>
            </div>
            {error && (
              <p id={`${id}-error`} className="field-error">
                {error}
              </p>
            )}
          </div>
        )
      })}

      <button type="button" className="reset-button" onClick={onReset}>
        Reset
      </button>
    </form>
  )
}
