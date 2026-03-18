import '../styles/project.css'

const models = [
  { name: 'Logistic Regression', auc: 0.7528, acc: 75.41, f1: 73.97 },
  { name: 'Random Forest',       auc: 0.7549, acc: 75.67, f1: 74.14 },
  { name: 'Gradient Boosting',   auc: 0.7537, acc: 75.66, f1: 74.13 },
  { name: 'XGBoost',             auc: 0.7547, acc: 75.68, f1: 74.14 },
  { name: 'AdaBoost',            auc: 0.7552, acc: 75.69, f1: 74.15, best: true },
]

const profitModels = [
  { name: 'Logistic', auc: 0.8565, acc: 81.63 },
  { name: 'RF',        auc: 0.8567, acc: 81.73 },
  { name: 'GB',        auc: 0.8569, acc: 81.64 },
  { name: 'XGBoost',   auc: 0.8568, acc: 81.64 },
  { name: 'AdaBoost',  auc: 0.8571, acc: 81.71, best: true },
]

const successModels = [
  { name: 'Logistic', auc: 0.9739, acc: 93.84 },
  { name: 'RF',       auc: 0.9882, acc: 97.96 },
  { name: 'GB',       auc: 0.9888, acc: 97.97, best: true },
  { name: 'XGBoost',  auc: 0.9886, acc: 97.98 },
  { name: 'AdaBoost', auc: 0.9885, acc: 97.98 },
]

function MLModel() {
  return (
    <div className="section-wrap">
      <h2 className="section-title">Machine Learning (Pipelines 6‑7)</h2>
      <p className="section-desc">
        Three targets: High ROI, High Profit, Campaign Success. Best AUCs: 0.7552, 0.8571, 0.9888.
      </p>

      <h3 className="sub-title">High ROI (binary classification)</h3>
      <table className="data-table">
        <thead><tr><th>Model</th><th>AUC</th><th>Accuracy</th><th>F1</th></tr></thead>
        <tbody>
          {models.map(m => (
            <tr key={m.name} className={m.best ? 'best-row' : ''}>
              <td>{m.name} {m.best && '⭐ Best'}</td>
              <td>{m.auc.toFixed(4)}</td>
              <td>{m.acc}%</td>
              <td>{m.f1}%</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3 className="sub-title">High Profit (binary classification)</h3>
      <table className="data-table">
        <thead><tr><th>Model</th><th>AUC</th><th>Accuracy</th></tr></thead>
        <tbody>
          {profitModels.map(m => (
            <tr key={m.name} className={m.best ? 'best-row' : ''}>
              <td>{m.name} {m.best && '⭐ Best'}</td>
              <td>{m.auc.toFixed(4)}</td>
              <td>{m.acc}%</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3 className="sub-title">Campaign Success (binary classification)</h3>
      <table className="data-table">
        <thead><tr><th>Model</th><th>AUC</th><th>Accuracy</th></tr></thead>
        <tbody>
          {successModels.map(m => (
            <tr key={m.name} className={m.best ? 'best-row' : ''}>
              <td>{m.name} {m.best && '⭐ Best'}</td>
              <td>{m.auc.toFixed(4)}</td>
              <td>{m.acc}%</td>
            </tr>
          ))}
        </tbody>
      </table>

      <a href="https://github.com/Ashutosh-AIBOT/social-media-ads" target="_blank" className="github-link-btn">
        View ML Notebook on GitHub
      </a>
    </div>
  )
}

export default MLModel
