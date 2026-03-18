import React from 'react'
import ProjectBanner from '../projects/ecommerce-analytics/components/ProjectBanner'
import ProjectNavbar from '../projects/ecommerce-analytics/components/ProjectNavbar'
import Overview from '../projects/ecommerce-analytics/components/Overview'
import DataCleaning from '../projects/ecommerce-analytics/components/DataCleaning'
import ChartsSection from '../projects/ecommerce-analytics/components/ChartsSection'
import SQLSection from '../projects/ecommerce-analytics/components/SQLSection'
import ExcelSection from '../projects/ecommerce-analytics/components/ExcelSection'
import PowerBISection from '../projects/ecommerce-analytics/components/PowerBISection'
import MLModel from '../projects/ecommerce-analytics/components/MLModel'
import Insights from '../projects/ecommerce-analytics/components/Insights'
import '../projects/ecommerce-analytics/styles/project.css'

function EcommersAnalyticsProject() {
  return (
    <div className="project-page">
      <ProjectBanner />
      <ProjectNavbar />
      <Overview />
      <DataCleaning />
      <ChartsSection />
      <SQLSection />
      <ExcelSection />
      <PowerBISection />
      <MLModel />
      <Insights />
    </div>
  )
}

export default EcommersAnalyticsProject
