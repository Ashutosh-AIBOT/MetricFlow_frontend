import { useNavigate, useLocation } from 'react-router-dom'
import '../styles/projectnavbar.css'

const sections = [
  { label: 'Overview',         id: 'overview'  },
  { label: 'Data Cleaning',    id: 'cleaning'  },
  { label: 'Charts',           id: 'charts'    },
  { label: 'SQL',              id: 'sql'       },
  { label: 'Excel',            id: 'excel'     },
  { label: 'Power BI',         id: 'powerbi'   },
  { label: 'ML Model',         id: 'model'     },
  { label: 'Insights',         id: 'insights'  },
]

function ProjectNavbar() {
  const navigate = useNavigate()
  const location = useLocation()
  const isOnModelPage = location.pathname.includes('/model')

  const handleSectionClick = (id) => {
    if (isOnModelPage) {
      navigate('/ecommerce-analytics')
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      }, 200)
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <nav className="project-navbar">
      <div className="project-navbar-container">
        {sections.map(s => (
          <button key={s.id} onClick={() => handleSectionClick(s.id)} className="pnav-btn">
            {s.label}
          </button>
        ))}
        <button className="pnav-btn model-btn" onClick={() => navigate('/ecommerce-analytics/model')}>
          🧠 Try Model
        </button>
      </div>
    </nav>
  )
}

export default ProjectNavbar
