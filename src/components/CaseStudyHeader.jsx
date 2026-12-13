
function CaseStudyHeader({ number, projectName }) {
  return (
    <header className="case-study-header">

      <a href="/" className="case-study-brand">
        HARSHIT.X
      </a>

      <div className="case-study-meta">
        CASE STUDY // {number} — {projectName}
      </div>

      <a href="/#work" className="case-study-back">
        <span className="desktop-back">
          ← BACK TO SELECTED WORK
        </span>

        <span className="mobile-back">
          ← BACK
        </span>
      </a>

    </header>
  )
}

export default CaseStudyHeader
