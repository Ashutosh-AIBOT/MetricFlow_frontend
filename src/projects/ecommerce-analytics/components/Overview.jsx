import '../styles/project.css'

const kpis = [
  { label: 'Total Revenue',   value: '$7,386,440,311' },
  { label: 'Total Profit',    value: '$5,061,765,242' },
  { label: 'Total Spend',     value: '$2,324,675,070' },
  { label: 'Avg ROI',         value: '3.18' },
  { label: 'Profitable %',    value: '73.1%' },
  { label: 'High Engagement %', value: '29.9%' },
]

const channels = [
  { channel: 'Instagram', revenue: '$2.33B', profit: '$1.75B', roi: 4.01 },
  { channel: 'Facebook',  revenue: '$2.32B', profit: '$1.74B', roi: 3.99 },
  { channel: 'Twitter',   revenue: '$2.32B', profit: '$1.74B', roi: 4.01 },
  { channel: 'Pinterest', revenue: '$0.42B', profit: '-$0.17B', roi: 0.72 },
]

function Overview() {
  return (
    <div className="section-wrap">
      <h2 className="section-title">Overview</h2>
      <h3 className="sub-title">Key Performance Indicators</h3>
      <div className="kpi-grid">
        {kpis.map(k => (
          <div key={k.label} className="kpi-card">
            <div className="kpi-value">{k.value}</div>
            <div className="kpi-label">{k.label}</div>
          </div>
        ))}
      </div>

      <h3 className="sub-title">Channel Performance</h3>
      <table className="data-table">
        <thead>
          <tr><th>Channel</th><th>Revenue</th><th>Profit</th><th>ROI</th></tr>
        </thead>
        <tbody>
          {channels.map(c => (
            <tr key={c.channel}>
              <td>{c.channel}</td>
              <td>{c.revenue}</td>
              <td style={{ color: c.profit.includes('-') ? '#ef4444' : '#22c55e' }}>{c.profit}</td>
              <td>{c.roi}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Overview
