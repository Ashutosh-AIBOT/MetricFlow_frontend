import '../styles/project.css'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const monthlyData = [
  { month: 'Jan', revenue: 627, profit: 429 },
  { month: 'Feb', revenue: 569, profit: 388 },
  { month: 'Mar', revenue: 637, profit: 438 },
  { month: 'Apr', revenue: 612, profit: 421 },
  { month: 'May', revenue: 620, profit: 424 },
  { month: 'Jun', revenue: 613, profit: 420 },
  { month: 'Jul', revenue: 629, profit: 431 },
  { month: 'Aug', revenue: 619, profit: 422 },
  { month: 'Sep', revenue: 608, profit: 417 },
  { month: 'Oct', revenue: 625, profit: 428 },
  { month: 'Nov', revenue: 601, profit: 412 },
  { month: 'Dec', revenue: 627, profit: 430 },
].map(d => ({ ...d, revenue: d.revenue * 1e6, profit: d.profit * 1e6 }))

const channelData = [
  { channel: 'Instagram', revenue: 2327, profit: 1747, roi: 4.01 },
  { channel: 'Facebook',  revenue: 2322, profit: 1741, roi: 3.99 },
  { channel: 'Twitter',   revenue: 2319, profit: 1739, roi: 4.01 },
  { channel: 'Pinterest', revenue: 418,  profit: -165, roi: 0.72 },
].map(d => ({ ...d, revenue: d.revenue * 1e6, profit: d.profit * 1e6 }))

function ChartsSection() {
  return (
    <div className="section-wrap">
      <h2 className="section-title">Charts & Analysis</h2>

      <h3 className="sub-title">Monthly Revenue & Profit Trend (2022)</h3>
      <p className="section-desc">
        Revenue stayed between R$600M and R$640M each month, with profit consistently around R$420M.
      </p>
      <div className="chart-box">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
            <XAxis dataKey="month" stroke="#a0a0a0" fontSize={11} />
            <YAxis stroke="#a0a0a0" fontSize={11} tickFormatter={(v) => `R$${(v/1e6).toFixed(0)}M`} />
            <Tooltip formatter={(v) => `R$${(v/1e6).toFixed(2)}M`} contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #2a2a2a' }} />
            <Line type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={2} dot={false} name="Revenue" />
            <Line type="monotone" dataKey="profit"  stroke="#22c55e" strokeWidth={2} dot={false} name="Profit" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <h3 className="sub-title">Channel Performance (Revenue & Profit)</h3>
      <p className="section-desc">
        Instagram, Facebook, Twitter each generate ~R$2.3B; Pinterest loses R$165M.
      </p>
      <div className="chart-box">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={channelData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
            <XAxis dataKey="channel" stroke="#a0a0a0" fontSize={11} />
            <YAxis stroke="#a0a0a0" fontSize={11} tickFormatter={(v) => `R$${(v/1e6).toFixed(0)}M`} />
            <Tooltip formatter={(v) => `R$${(v/1e6).toFixed(2)}M`} contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #2a2a2a' }} />
            <Bar dataKey="revenue" fill="#6366f1" radius={[4,4,0,0]} />
            <Bar dataKey="profit"  fill="#22c55e" radius={[4,4,0,0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default ChartsSection
