
import CaseStudyHeader from './CaseStudyHeader'
import CaseStudyNavigation from './CaseStudyNavigation'
import CaseStudyEndBand from './CaseStudyEndBand'
import CaseStudyFooter from './CaseStudyFooter'

function CaseStudyLayout({
  number,
  projectName,
  category,
  nextProjectName,
  nextProjectHref,
  children,
}) {
  return (
    <div className="case-study-page">
      <CaseStudyHeader
        number={number}
        projectName={projectName}
      />

      <main className="case-study-main">
        {children}
      </main>

      <CaseStudyNavigation
        nextProjectName={nextProjectName}
        nextProjectHref={nextProjectHref}
      />

      <CaseStudyEndBand
        number={number}
        projectName={projectName}
        category={category}
      />

      <CaseStudyFooter />
    </div>
  )
}

export default CaseStudyLayout
