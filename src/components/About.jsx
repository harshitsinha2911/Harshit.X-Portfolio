
import SectionLabel from './SectionLabel'

const identityTags = [
  '01 / TECH',
  '02 / DESIGN',
  '03 / PRODUCT',
  '04 / MKTG',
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
    note: 'Engineering background',
  },
  {
    label: 'LOCATION',
    value: 'Bengaluru, Karnataka, India',
  },
  {
    label: 'CURRENT ROLE',
    value: 'Product Marketing Intern',
    note: 'Humppl / Camviaa',
  },
  {
    label: 'JOINED',
    value: '12 October 2026',
    note: 'Current professional experience',
  },
  {
    label: 'LEADERSHIP',
    value: 'President, ASE Club',
    note: 'April 2025 – March 2026',
  },
  {
    label: 'WORKING ACROSS',
    value: 'Technology · Design · Product Marketing',
    note: 'A multidisciplinary approach to digital products and communication',
  },
  {
    label: 'INTERESTS',
    value: 'Product building · Design · Cinematography · Films · Backpacking · Badminton',
    note: 'Outside work and projects',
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
            <span className="about-line-one">BUILT ON TECHNOLOGY.</span>
            <span className="about-line-two">SHAPED BY CREATIVITY.</span>
            <span className="about-line-three">PRODUCT-MINDED.</span>
          </h2>

          <div className="about-copy">
            <p className="about-intro">
              My background is in Information Science, but my interests have
              grown well beyond writing code. I am drawn to how digital
              products are built, how people experience them and how ideas
              are communicated.
            </p>

            <p>
              That curiosity has taken me through software and data projects,
              interface and visual design, creative communication and product
              marketing. I have worked on product observations, marketing
              collateral, content planning and institutional outreach while
              continuing to explore how products can become clearer, more
              useful and easier to discover.
            </p>

            <p>
              I enjoy connecting these perspectives rather than staying within
              one lane. Technology helps me understand what can be built,
              design helps me shape how it feels and product marketing helps
              me think about who it serves and why it matters.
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
