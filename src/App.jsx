import { useState } from 'react'
import SlabForm from './components/SlabForm.jsx'
import ResultCard from './components/ResultCard.jsx'
import { calculateSlabVolume } from './utils/volume.js'
import { validateInputs } from './utils/validation.js'

// Starting values. Wastage defaults to 5%.
const DEFAULT_INPUTS = {
  length: '',
  width: '',
  thickness: '',
  wastage: '5',
}

export default function App() {
  // The form values live here, so both the form and the results can use them.
  const [inputs, setInputs] = useState(DEFAULT_INPUTS)

  // Everything below re-runs automatically whenever an input changes.
  const errors = validateInputs(inputs)
  const hasErrors = Object.values(errors).some(Boolean)
  const isFilledIn = inputs.length !== '' && inputs.width !== '' && inputs.thickness !== ''

  // Only calculate when every field is filled in and valid; otherwise show placeholders.
  const result =
    isFilledIn && !hasErrors
      ? calculateSlabVolume(
          Number(inputs.length),
          Number(inputs.width),
          Number(inputs.thickness),
          Number(inputs.wastage),
        )
      : null

  function handleChange(name, value) {
    setInputs((prev) => ({ ...prev, [name]: value }))
  }

  function handleReset() {
    setInputs(DEFAULT_INPUTS)
  }

  return (
    <div className="page">
      <header className="header">
        <span className="brand-mark" aria-hidden="true" />
        <div>
          <p className="eyebrow">YTL Concrete</p>
          <h1>Volume Calculator</h1>
        </div>
      </header>

      <main className="layout">
        <section className="card">
          <h2 className="card-title">Rectangular slab</h2>
          <SlabForm
            inputs={inputs}
            errors={errors}
            onChange={handleChange}
            onReset={handleReset}
          />
        </section>

        <ResultCard result={result} wastagePct={inputs.wastage} hasErrors={hasErrors} />
      </main>

      <footer className="footer">
        Estimates only. Confirm final quantities with your site engineer.
      </footer>
    </div>
  )
}
