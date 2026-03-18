import '../styles/project.css'

const insights = [
  {
    title: '💰 Instagram / Twitter / Facebook',
    detail: 'Each generates ~R$2.3B revenue with ROI ~4.0 – core channels to maintain and scale.'
  },
  {
    title: '⚠️ Pinterest Problem',
    detail: 'Pinterest loses R$165M (ROI 0.72). Strongly consider reducing spend or re‑evaluating strategy.'
  },
  {
    title: '👩 Women Drive 56% of Revenue',
    detail: 'Women account for R$4.1B of total R$7.4B. Tailor creatives and messaging accordingly.'
  },
  {
    title: '🌎 Best Location: New York',
    detail: 'Highest ROI (3.19). Invest more in NY campaigns.'
  },
  {
    title: '⏱ Optimal Duration: 15 Days',
    detail: '15‑day campaigns yield highest ROI (3.19).'
  },
  {
    title: '🎯 Health & Technology Segments',
    detail: 'Most profitable segments with ROI 3.19.'
  },
]

function Insights() {
  return (
    <div className="section-wrap">
      <h2 className="section-title">Business Insights</h2>
      <p className="section-desc">
        Key findings from exploratory data analysis and statistical tests (Pipeline 3‑4).
      </p>
      <div className="info-grid">
        {insights.map(i => (
          <div key={i.title} className="info-card">
            <h3>{i.title}</h3>
            <p>{i.detail}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Insights
