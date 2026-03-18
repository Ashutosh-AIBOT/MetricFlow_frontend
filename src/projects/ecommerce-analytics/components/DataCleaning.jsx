import '../styles/project.css'

const steps = [
  { step: 'Acquisition_Cost cleaned',      value: '$ → float' },
  { step: 'Date parsed',                   value: 'datetime, year, month, quarter extracted' },
  { step: 'Duration converted',             value: 'string → integer days' },
  { step: 'Target_Audience split',          value: 'Gender + Age_Group' },
  { step: 'KPIs added',                     value: 'CTR, CPC, CPM, Revenue, Profit, Margin, Is_Profitable' },
  { step: 'Nulls dropped',                   value: '185 rows → final shape 299,815 × 33' },
]

function DataCleaning() {
  return (
    <div className="section-wrap">
      <h2 className="section-title">Data Cleaning (Pipeline 1)</h2>
      <p className="section-desc">
        Raw CSV cleaned: currency symbols removed, date parsed, audience split, 9 KPIs engineered.
      </p>
      <table className="data-table">
        <thead><tr><th>Step</th><th>Result</th></tr></thead>
        <tbody>
          {steps.map(s => (
            <tr key={s.step}><td>{s.step}</td><td>{s.value}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default DataCleaning
