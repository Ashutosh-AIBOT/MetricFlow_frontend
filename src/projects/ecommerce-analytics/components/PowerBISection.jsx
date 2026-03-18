import '../styles/project.css'

function PowerBISection() {
  return (
    <div className="section-wrap">
      <h2 className="section-title">Power BI Dashboard</h2>
      <p className="section-desc">
        Interactive dashboard built on the cleaned dataset (299k rows). Slicers for channel, audience, location, date.
      </p>
      <div className="info-grid">
        <div className="info-card">
          <h3>KPI Cards</h3>
          <p>Revenue, profit, ROI, profitable % live</p>
        </div>
        <div className="info-card">
          <h3>Slicers</h3>
          <p>Filter by channel, gender, age, location, month</p>
        </div>
        <div className="info-card">
          <h3>Charts</h3>
          <p>Bar, line, pie, map visuals</p>
        </div>
        <div className="info-card">
          <h3>Pinterest Deep‑Dive</h3>
          <p>Separate page analysing Pinterest loss</p>
        </div>
      </div>
      <a href="https://github.com/Ashutosh-AIBOT/social-media-ads" target="_blank" className="github-link-btn">
        View Power BI Dashboard on GitHub
      </a>
    </div>
  )
}

export default PowerBISection
