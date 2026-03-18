import '../styles/project.css'

const queries = [
  {
    title: 'Top Channels by ROI',
    question: 'Which channels have the highest ROI?',
    sql: `SELECT Channel_Used,
  AVG(ROI) AS avg_roi,
  SUM(Revenue) AS total_revenue,
  SUM(Profit) AS total_profit
FROM campaigns
GROUP BY Channel_Used
ORDER BY avg_roi DESC;`
  },
  {
    title: 'Revenue by Gender',
    question: 'How does revenue split by gender?',
    sql: `SELECT Gender,
  SUM(Revenue) AS revenue,
  AVG(ROI) AS avg_roi
FROM campaigns
GROUP BY Gender;`
  },
  {
    title: 'Monthly Revenue Trend',
    question: 'Monthly aggregated revenue and profit',
    sql: `SELECT Year, Month,
  SUM(Revenue) AS monthly_revenue,
  SUM(Profit)  AS monthly_profit
FROM campaigns
GROUP BY Year, Month
ORDER BY Year, Month;`
  },
]

function SQLSection() {
  return (
    <div className="section-wrap">
      <h2 className="section-title">SQL Analysis</h2>
      <p className="section-desc">Queries used during exploration and aggregation.</p>
      {queries.map(q => (
        <div key={q.title} className="sql-card">
          <h3 className="sub-title">{q.title}</h3>
          <p className="section-desc">{q.question}</p>
          <pre className="sql-block">{q.sql}</pre>
        </div>
      ))}
    </div>
  )
}

export default SQLSection
