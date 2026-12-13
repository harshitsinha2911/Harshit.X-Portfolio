
function CaseStudyNavigation({ nextProjectName, nextProjectHref }) {
  return (
    <nav
      className="case-study-navigation"
      aria-label="Case study navigation"
    >
      <a
        href="/#work"
        className="case-study-nav-button case-study-nav-back"
      >
        ← BACK TO SELECTED WORK
      </a>

      {nextProjectName && nextProjectHref && (
        <a
          href={nextProjectHref}
          className="case-study-nav-button case-study-nav-next"
        >
          NEXT CASE STUDY → {nextProjectName}
        </a>
      )}
    </nav>
  )
}

export default CaseStudyNavigation
