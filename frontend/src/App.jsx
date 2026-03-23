import React, { useState, useEffect } from 'react'
import './App.css'

const App = () => {
  const [height, setHeight] = useState('') // cm
  const [weight, setWeight] = useState('') // kg
  const [bmi, setBmi] = useState(null)
  const [category, setCategory] = useState('')
  const [recommendation, setRecommendation] = useState('')
  const [message, setMessage] = useState('')
  const [showResult, setShowResult] = useState(false)
  const [isWarmMode, setIsWarmMode] = useState(false)

  const calculateBmi = () => {
    const h = parseFloat(height)
    const w = parseFloat(weight)

    if (!h || !w || h <= 0 || w <= 0) {
      setShowResult(false)
      setBmi(null)
      setCategory('')
      setRecommendation('')
      setMessage('Please enter valid positive height and weight values.')
      return
    }

    const heightInMeters = h / 100
    const result = w / (heightInMeters * heightInMeters)
    const rounded = Number(result.toFixed(1))
    setBmi(rounded)

    let label = ''
    if (rounded < 18.5) label = 'Underweight'
    else if (rounded < 25) label = 'Normal weight'
    else if (rounded < 30) label = 'Overweight'
    else label = 'Obesity'

    setCategory(label)

    const healthyMin = Number((18.5 * heightInMeters * heightInMeters).toFixed(1))
    const healthyMax = Number((24.9 * heightInMeters * heightInMeters).toFixed(1))

    const lowerTarget = Number((healthyMin * 0.95).toFixed(1))
    const upperTarget = Number((healthyMax * 1.05).toFixed(1))
    const weeklyPace = 0.5

    if (rounded < 18.5) {
      const gain = Number((healthyMin - w).toFixed(1))
      setRecommendation(`Reach at least ${healthyMin} kg (target range ${lowerTarget}-${upperTarget} kg). Gain ${gain} kg (+~${weeklyPace} kg/week).`)
    } else if (rounded > 24.9) {
      const lose = Number((w - healthyMax).toFixed(1))
      setRecommendation(`Reach at most ${healthyMax} kg (target range ${lowerTarget}-${upperTarget} kg). Lose ${lose} kg (-~${weeklyPace} kg/week).`)
    } else {
      setRecommendation(`Maintain weight in ${healthyMin}-${healthyMax} kg (expanded goal ${lowerTarget}-${upperTarget} kg). Keep progress with ~${weeklyPace} kg/week balance.`)
    }

    setMessage('')
    setShowResult(true)
  }

  const reset = () => {
    setHeight('')
    setWeight('')
    setBmi(null)
    setCategory('')
    setMessage('')
    setShowResult(false)
  }

  const toggleTheme = () => setIsWarmMode((prev) => !prev)

  const getCategoryClass = () => {
    switch (category) {
      case 'Underweight':
        return 'underweight'
      case 'Normal weight':
        return 'normal'
      case 'Overweight':
        return 'overweight'
      case 'Obesity':
        return 'obesity'
      default:
        return ''
    }
  }

  useEffect(() => {
    const root = document.body
    root.classList.toggle('warm-mode', isWarmMode)
    root.classList.toggle('cool-mode', !isWarmMode)
  }, [isWarmMode])

  return (
    <div className="app-container">
      <div className="toolbar">
        <h1>BMI Calculator</h1>
        <button className="mini" onClick={toggleTheme} aria-label="Toggle color mode">
          {isWarmMode ? 'Cool Mode' : 'Warm Mode'}
        </button>
      </div>

      <div className="form-group">
        <label htmlFor="height">Height (cm)</label>
        <input
          id="height"
          type="number"
          min="0"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
          placeholder="e.g. 170"
          autoFocus
        />
      </div>

      <div className="form-group">
        <label htmlFor="weight">Weight (kg)</label>
        <input
          id="weight"
          type="number"
          min="0"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          placeholder="e.g. 65"
        />
      </div>

      <div className="button-row">
        <button onClick={calculateBmi}>Calculate BMI</button>
        <button className="secondary" onClick={reset}>Reset</button>
      </div>

      {message && !showResult && <div className="result error shake">{message}</div>}

      {showResult && (
        <div className={`result pop-in ${getCategoryClass()}`}>
          <p>Your BMI: <strong>{bmi}</strong></p>
          <p>Category: <strong>{category}</strong></p>
          <p className="recommendation">{recommendation}</p>
        </div>
      )}

      <p className="hint">Try values: 170 cm, 65 kg</p>
    </div>
  )
}

export default App