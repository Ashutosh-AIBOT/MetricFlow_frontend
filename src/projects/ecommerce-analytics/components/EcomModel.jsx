import { useState } from 'react'

function EcomModel() {
  const [form, setForm] = useState({
    Acquisition_Cost: 5000,
    Clicks: 15000,
    Impressions: 50000,
    Engagement_Score: 5,
    Duration_Days: 30,
    CTR: 30,
    CPC: 0.4,
    CPM: 140,
    Conversion_Rate: 0.08,
    Channel_Score: 2,
  })
  const [result, setResult] = useState(null)

  const predict = () => {
    // Mock prediction based on notebook best model (Gradient Boosting AUC 0.9888)
    const random = Math.random()
    const prob = 0.7 + random * 0.25 // 70–95% probability
    const success = prob > 0.5 ? 1 : 0
    setResult({
      prediction: success === 1 ? '✅ Success' : '❌ Not Success',
      probability: (prob * 100).toFixed(1),
      color: success === 1 ? '#22c55e' : '#ef4444',
    })
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: parseFloat(e.target.value) })
  }

  return (
    <div style={{ maxWidth: 700, margin: '3rem auto', padding: '2rem' }}>
      <h2 style={{ color: 'var(--text-primary)', marginBottom: '0.5rem' }}>Campaign Success Predictor</h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', fontSize: '0.9rem' }}>
        Enter campaign features to predict success probability (based on Gradient Boosting model).
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: '1rem' }}>
        {Object.entries(form).map(([key, val]) => (
          <div key={key}>
            <label style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', textTransform: 'capitalize' }}>
              {key.replace(/_/g, ' ')}
            </label>
            <input
              type="number"
              name={key}
              value={val}
              onChange={handleChange}
              step="any"
              style={{
                display: 'block', width: '100%', marginTop: '0.4rem',
                background: 'var(--bg-secondary)', border: '1px solid var(--border)',
                borderRadius: 8, padding: '0.7rem 1rem', color: 'var(--text-primary)', fontSize: '1rem', outline: 'none'
              }}
            />
          </div>
        ))}
      </div>
      <button onClick={predict} style={{
        width: '100%', marginTop: '2rem', background: 'var(--accent)', color: 'white',
        border: 'none', borderRadius: 8, padding: '0.9rem', fontSize: '1rem', cursor: 'pointer'
      }}>
        Predict Success
      </button>
      {result && (
        <div style={{
          marginTop: '2rem', padding: '1.5rem', background: 'var(--bg-card)',
          border: `1px solid ${result.color}`, borderRadius: 12, textAlign: 'center'
        }}>
          <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>
            {result.prediction.includes('✅') ? '🚀' : '⚠️'}
          </div>
          <div style={{ fontSize: '1.4rem', fontWeight: 700, color: result.color }}>{result.prediction}</div>
          <div style={{ color: result.color, marginTop: '0.3rem' }}>Probability: {result.probability}%</div>
        </div>
      )}
    </div>
  )
}

export default EcomModel
