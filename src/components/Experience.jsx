
import SectionLabel from './SectionLabel'

function Experience() {
  return (
    <section id="experience" className="experience-section">
      <div className="experience-topline">
        <SectionLabel>07 / TRACK RECORD</SectionLabel>

        <a
          href="/resume.pdf"
          className="experience-resume-link"
          download
        >
          DOWNLOAD FULL RESUME ↗
        </a>
      </div>

      <h2 className="experience-heading">
        EXPERIENCE / LEADERSHIP
      </h2>

      <div className="experience-grid">

        {/* ASE CLUB */}

        <article className="experience-card">
          <div className="experience-card-top">
            <span>2025 — 2026 // COLLEGE CLUB LEADERSHIP</span>
            <span className="experience-status status-purple">
              LEADERSHIP
            </span>
          </div>

          <div className="experience-role-label">
            PRESIDENTIAL TENURE
          </div>

          <h3>ASE CLUB — PRESIDENT</h3>

          <p className="experience-organisation">
            NITTE MEENAKSHI INSTITUTE OF TECHNOLOGY, BANGALORE
          </p>

          <p className="experience-description">
            Led a nationwide hackathon, organised workshops, code contests
            and collaborated with industry and public-sector partners
            through student-led initiatives.
          </p>

          <ul className="experience-points">
            <li>Led the I-Solve nationwide hackathon initiative.</li>
            <li>Organised technical workshops and Code-Con contests.</li>
            <li>Collaborated with Bangalore Traffic Police.</li>
          </ul>

          <div className="experience-card-footer">
            COLLEGE LEADERSHIP / ASE CLUB
          </div>
        </article>

        {/* CYBERSECURITY INTERNSHIP */}

        <article className="experience-card">
          <div className="experience-card-top">
            <span>2024 // INTERNSHIP PROJECT</span>
            <span className="experience-status status-green">
              INTERNSHIP
            </span>
          </div>

          <div className="experience-role-label">
            DOMAIN INTERNSHIP
          </div>

          <h3>CENTER OF CYBERSECURITY</h3>

          <p className="experience-organisation">
            NITTE MEENAKSHI INSTITUTE OF TECHNOLOGY, BANGALORE
          </p>

          <p className="experience-description">
            Developed a deep-learning-based pneumonia detection system
            using chest X-ray images as part of my internship project.
          </p>

          <ul className="experience-points">
            <li>Built and trained a CNN model for pneumonia classification.</li>
            <li>Applied image preprocessing and model evaluation.</li>
            <li>Evaluated performance using accuracy, precision, recall and AUC.</li>
          </ul>

          <div className="experience-metrics">
            <div>
              <strong>96.47%</strong>
              <span>ACCURACY</span>
            </div>
            <div>
              <strong>98.81%</strong>
              <span>PRECISION</span>
            </div>
            <div>
              <strong>96.40%</strong>
              <span>RECALL</span>
            </div>
            <div>
              <strong>99.56%</strong>
              <span>AUC</span>
            </div>
          </div>

          <div className="experience-card-footer">
            INTERNSHIP / MACHINE LEARNING
          </div>
        </article>

      </div>
    </section>
  )
}

export default Experience
