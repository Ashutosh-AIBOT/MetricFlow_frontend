import '../styles/project.css'

function ProjectBanner() {
  return (
    <div className="project-banner">
      <span className="banner-tag">Data Analytics + ML</span>
      <h1 className="banner-title">Social Media Ads Analytics</h1>
      <p className="banner-sub">
        End‑to‑end analysis of 300,000 ad campaigns – from cleaning to ML‑powered success prediction.
      </p>
      <div className="banner-stats">
        <div className="bstat">
          <span>$7.4B</span>
          <p>Total Revenue</p>
        </div>
        <div className="bstat">
          <span>$5.1B</span>
          <p>Total Profit</p>
        </div>
        <div className="bstat">
          <span>299,815</span>
          <p>Campaigns</p>
        </div>
        <div className="bstat">
          <span>73.1%</span>
          <p>Profitable</p>
        </div>
      </div>
      <a href="https://github.com/Ashutosh-AIBOT/social-media-ads" target="_blank" className="banner-btn">
        View on GitHub
      </a>
    </div>
  )
}

export default ProjectBanner
