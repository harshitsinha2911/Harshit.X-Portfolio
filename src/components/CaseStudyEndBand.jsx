
function CaseStudyEndBand({ number, projectName, category }) {
  return (
    <section
      className="case-study-end-band"
      aria-label={`End of ${projectName} case study`}
    >
      <p className="end-band-label">
        // END OF CASE STUDY {number}
      </p>

      <h2 className="end-band-title">
        {projectName}
        <span> // {category}</span>
      </h2>
    </section>
  )
}

export default CaseStudyEndBand
