import '../styles/project.css'

function ExcelSection() {
  return (
    <div className="section-wrap">
      <h2 className="section-title">Excel Analysis</h2>
      <p className="section-desc">
        Pivot tables and charts built on the cleaned dataset (299,815 rows). Key metrics: revenue $7.4B, profit $5.1B, average ROI 3.18.
      </p>
      <div className="info-grid">
        <div className="info-card">
          <h3>Pivot Tables</h3>
          <p>Channel, audience, location, monthly breakdowns</p>
        </div>
        <div className="info-card">
          <h3>Charts</h3>
          <p>Bar, line, pie charts for business insights</p>
        </div>
        <div className="info-card">
          <h3>KPI Sheet</h3>
          <p>Total revenue, profit, ROI, profitable %</p>
        </div>
        <div className="info-card">
          <h3>Conditional Formatting</h3>
          <p>Highlight Pinterest loss and top channels</p>
        </div>
      </div>
      <a href="https://github.com/Ashutosh-AIBOT/social-media-ads" target="_blank" className="github-link-btn">
        View Excel Dashboard on GitHub
      </a>
    </div>
  )
}

export default ExcelSection
