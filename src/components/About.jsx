
import SectionLabel from './SectionLabel'

const identityTags = [
  '01 / CODE',
  '02 / DESIGN',
  '03 / RESEARCH',
  '04 / BUSINESS',
]

const profileDetails = [
  {
    label: 'EDUCATION',
    value: 'B.E. Information Science & Engineering',
    note: 'Nitte Meenakshi Institute of Technology, Bengaluru',
  },
  {
    label: 'GRADUATION',
    value: '2026',
  },
  {
    label: 'LOCATION',
    value: 'Bengaluru, Karnataka, India',
  },
  {
    label: 'LEADERSHIP',
    value: 'President, ASE Club',
    note: 'April 2025 – March 2026',
  },
  {
    label: 'INTERESTS',
    value:
      'Product Building · Design · Cinematography · Films · Backpacking · Badminton',
  },
]

function About() {
  return (
    <section id="about" className="about-section">
      <div className="about-topline">
        <SectionLabel>05 / THE PERSON BEHIND THE SCREENS</SectionLabel>
        <span className="about-index">A LITTLE ABOUT ME ↘</span>
      </div>

      <div className="about-layout">
        <div className="about-main">
          <h2 className="about-heading">
  <span className="about-line-one">ENGINEER BY EDUCATION.</span>
  <span className="about-line-two">DESIGNER BY PRACTICE.</span>
  <span className="about-line-three">CURIOUS ABOUT GROWTH.</span>
</h2>

          <div className="about-copy">
            <p className="about-intro">
              I build things, break them, redesign them, and figure out why
              people would care. Somewhere between code, design, and growth
              is where I do my best work.
            </p>

            <p>
              I build digital products, design experiences, and explore how
              products grow. My work sits between technology, design, and user
              understanding — from building software and ML projects to
              designing interfaces and studying how products reach and retain
              users.
            </p>
          </div>

          <div className="about-identity-tags">
            {identityTags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </div>

        <aside className="profile-spec-card">
          <div className="profile-spec-header">
            <span>PROFILE SPEC SHEET</span>
            <span>INFO.SYS</span>
          </div>

          <div className="profile-spec-content">
            {profileDetails.map((detail) => (
              <div className="profile-detail" key={detail.label}>
                <span className="profile-detail-label">
                  {detail.label}
                </span>

                <div className="profile-detail-value">
                  <strong>{detail.value}</strong>
                  {detail.note && <span>{detail.note}</span>}
                </div>
              </div>
            ))}
          </div>

          <div className="profile-spec-footer">
            PERSONAL PROFILE // HARSHIT.X
          </div>
        </aside>
      </div>
    </section>
  )
}

export default About
