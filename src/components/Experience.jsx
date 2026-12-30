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
        {/* CAMVIAA PRODUCT MARKETING INTERNSHIP */}
        <article className="experience-card">
          <div className="experience-card-top">
            <span>OCT 12, 2026 TO PRESENT</span>
            <span className="experience-status status-purple">
              CURRENT ROLE
            </span>
          </div>

          <div className="experience-role-label">
            PRODUCT MARKETING INTERNSHIP
          </div>

          <h3>PRODUCT MARKETING INTERN</h3>

          <p className="experience-organisation">
            HUMPPL / CAMVIAA
          </p>

          <p className="experience-description">
            Contributing to Camviaa's product experience and marketing
            execution, with a focus on clearer communication and institutional
            outreach.
          </p>

          <ul className="experience-points">
            <li>Identified non-functional CTAs and congested UI patterns, then documented observations that contributed to product improvements.</li>
            <li>Independently developed product brochures and marketing collateral.</li>
            <li>Created the LinkedIn content calendar and developed the LinkedIn strategy.</li>
            <li>Segmented institutional audiences, defined target personas and personally planned and carried out outreach through email, calls and other channels.</li>
            <li>Collaborated with the founder on Google Ads planning, creating ad creatives and supporting copy.</li>
          </ul>

          <div className="experience-card-footer">
            PRODUCT MARKETING / INSTITUTIONAL OUTREACH
          </div>
        </article>

        {/* ASE CLUB LEADERSHIP */}
        <article className="experience-card">
          <div className="experience-card-top">
            <span>APR 2025 TO MAR 2026 // COLLEGE CLUB LEADERSHIP</span>
            <span className="experience-status status-purple">
              LEADERSHIP
            </span>
          </div>

          <div className="experience-role-label">
            PRESIDENTIAL TENURE
          </div>

          <h3>ASE CLUB / PRESIDENT</h3>

          <p className="experience-organisation">
            NITTE MEENAKSHI INSTITUTE OF TECHNOLOGY, BANGALORE
          </p>

          <p className="experience-description">
            Led the club's student initiatives across technical, design,
            documentation, marketing and public relations teams. Coordinated
            events, external stakeholders and student participation.
          </p>

          <ul className="experience-points">
            <li>Coordinated five functional domains, with teams of approximately three to four members in each area.</li>
            <li>Planned and delivered I-Solve, a national-level hackathon initiative in collaboration with Bangalore Traffic Police.</li>
            <li>Worked across event strategy, technical development, partner communication and on-ground execution for I-Solve.</li>
            <li>Organised CodeCon coding contests and technical talks featuring industry professionals.</li>
            <li>Coordinated speaker communication, schedules, campus logistics and event-day support.</li>
            <li>Organised AI, problem-solving and soft-skills workshops for club members.</li>
          </ul>

          <div className="experience-card-footer">
            COLLEGE LEADERSHIP / ASE CLUB
          </div>
        </article>

        {/* CYBERSECURITY CENTRE INTERNSHIP */}
        <article className="experience-card">
          <div className="experience-card-top">
            <span>JAN TO MAR 2026 // INTERNSHIP</span>
            <span className="experience-status status-green">
              INTERNSHIP
            </span>
          </div>

          <div className="experience-role-label">
            APPLIED MACHINE LEARNING
          </div>

          <h3>CENTRE OF CYBERSECURITY</h3>

          <p className="experience-organisation">
            NITTE MEENAKSHI INSTITUTE OF TECHNOLOGY, BANGALORE
          </p>

          <p className="experience-description">
            Completed an applied machine learning and computer vision
            internship, working through image-data preparation, model
            experimentation and comparative evaluation.
          </p>

          <ul className="experience-points">
            <li>Worked with a labelled image dataset and prepared data for a binary image-classification workflow.</li>
            <li>Applied image preprocessing steps including resizing, normalisation and augmentation.</li>
            <li>Trained and compared a baseline CNN with transfer-learning and hybrid feature-fusion approaches.</li>
            <li>Reviewed model performance using accuracy, precision, recall, AUC and loss.</li>
            <li>Compared model outputs and documented observations from the experimentation and evaluation process.</li>
          </ul>

          <div className="experience-card-footer">
            INTERNSHIP / APPLIED MACHINE LEARNING
          </div>
        </article>
      </div>
    </section>
  )
}

export default Experience
