import { useState } from 'react'
import SlabForm from './components/SlabForm.jsx'
import ResultCard from './components/ResultCard.jsx'
import { calculateSlabVolume, toNumber } from './utils/volume.js'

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

  // Recalculated automatically on every render, i.e. whenever an input changes.
  const result = calculateSlabVolume(
    toNumber(inputs.length),
    toNumber(inputs.width),
    toNumber(inputs.thickness),
    toNumber(inputs.wastage),
  )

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
          <SlabForm inputs={inputs} onChange={handleChange} onReset={handleReset} />
        </section>

        <ResultCard
          base={result.base}
          wastage={result.wastage}
          total={result.total}
          wastagePct={toNumber(inputs.wastage)}
        />
      </main>

      <footer className="footer">
        Estimates only. Confirm final quantities with your site engineer.
      </footer>
    </div>
  )
}
