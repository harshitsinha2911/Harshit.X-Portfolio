import SectionLabel from './SectionLabel'

const skillGroups = [
  {
    number: '01',
    title: 'TECHNOLOGY',
    visual: 'technology',
    description: 'Understanding software foundations and how digital products are built.',
    image: '/Images/skills/01-technology.webp',
    imageAlt: 'Editorial workspace photograph representing software development and technology',
    imageLabel: 'TECHNOLOGY / DEVELOPMENT WORKSPACE',
    skills: [
      'Python', 'C', 'SQL', 'JavaScript', 'TypeScript', 'React',
      'HTML / CSS', 'Git', 'GitHub', 'SQL Server', 'Jupyter Notebook',
    ],
    applications: ['Montra / React + TypeScript', 'Portfolio / React + Vite', 'Social Media DB / SQL Server'],
  },
  {
    number: '02',
    title: 'AI / DATA',
    visual: 'data',
    description: 'Exploring data, machine learning and applied AI concepts.',
    image: '/Images/skills/02-ai-data.webp',
    imageAlt: 'Editorial workspace photograph representing AI, data analysis and machine learning',
    imageLabel: 'AI / DATA / MODEL EXPLORATION',
    skills: [
      'TensorFlow', 'Keras', 'OpenCV', 'Scikit-learn', 'Pandas', 'NumPy',
      'Power BI', 'Excel', 'Computer Vision', 'Machine Learning', 'CNN',
      'Data Preprocessing', 'Feature Engineering', 'Model Evaluation',
    ],
    applications: ['MasalaMind / AI-assisted recipe discovery', 'Applied ML / image classification experiments', 'Montra / financial insights'],
  },
  {
    number: '03',
    title: 'DESIGN & CREATIVE',
    visual: 'design',
    description: 'Creating interfaces, visual assets and digital experiences.',
    image: '/Images/skills/03-design-creative.webp',
    imageAlt: 'Editorial workspace photograph representing interface design and creative exploration',
    imageLabel: 'DESIGN / INTERFACE EXPLORATION',
    skills: [
      'Figma', 'Photoshop', 'Illustrator', 'Canva', 'UI/UX', 'Prototyping',
      'Wireframing', 'Design Systems', 'Graphic Design', 'Blender', '3D Design',
      'Video Editing', 'Motion Graphics', 'VFX',
    ],
    applications: ['Montra / product interface', 'MasalaMind / mobile app flows', 'Hydra Club / campaign creatives'],
  },
  {
    number: '04',
    title: 'PRODUCT & MARKETING',
    visual: 'growth',
    description: 'Connecting product value with audience understanding, messaging and reach.',
    image: '/Images/skills/04-product-marketing.webp',
    imageAlt: 'Editorial workspace photograph representing product marketing and go-to-market planning',
    imageLabel: 'PRODUCT MARKETING / GO-TO-MARKET',
    skills: [
      'Market Research', 'Audience Segmentation', 'Product Positioning',
      'Competitor Analysis', 'Go-to-Market Planning', 'Content Strategy',
      'LinkedIn Strategy', 'Institutional Outreach', 'Email Marketing',
      'SEO / AEO / GEO', 'Performance Marketing', 'Campaign Creative',
      'Product Messaging', 'Copywriting', 'Customer Journey Analysis',
    ],
    applications: ['Camviaa / product marketing and outreach', 'Campus Bite / STP and positioning', 'Humppl / campaign planning'],
  },
]

function SkillVisual({ group }) {
  return (
    <div className={`skill-visual skill-visual-real skill-visual-${group.visual}`}>
      <img src={group.image} alt={group.imageAlt} loading="lazy" />
      <span className="skill-visual-caption">{group.imageLabel}</span>
    </div>
  )
}

function Skills() {
  return (
    <section id="skills" className="skills-section">
      <div className="skills-topline">
        <SectionLabel>06 / ARSENAL &amp; PROFICIENCIES</SectionLabel>
        <span className="skills-note">
          [ NO PERCENTAGE BARS. NO FAKE STAR RATINGS. JUST THE TOOLS I USE. ]
        </span>
      </div>

      <div className="skills-heading">
        <h2>SKILLS<span>.</span></h2>
        <p>
          A multidisciplinary toolkit shaped through projects, creative work and professional experience.
        </p>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group) => (
          <article
            className={`skill-card skill-card-${group.visual}`}
            key={group.number}
          >
            <div className="skill-card-top">
              <span>{group.number} / CATEGORY</span>
              <span className="skill-card-symbol">↗</span>
            </div>

            <SkillVisual group={group} />

            <h3>{group.title}</h3>
            <p className="skill-card-description">{group.description}</p>

            <div className="skill-chip-list">
              {group.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>

            <div className="skill-applications">
              <span className="skill-applications-label">APPLIED IN</span>
              {group.applications.map((application) => (
                <span className="skill-application-item" key={application}>
                  {application}
                </span>
              ))}
            </div>

            <div className="skill-card-footer">
              HARSHIT.X / {group.title}
            </div>
          </article>
        ))}
      </div>

      <div className="skills-bottom-line">
        TECHNOLOGY IS MY FOUNDATION. CREATIVITY IS MY APPROACH. PRODUCT THINKING CONNECTS THE TWO.
      </div>

      <p className="skills-conclusion">
        A growing toolkit across software, visual communication, product thinking
        and audience-focused marketing.
      </p>
    </section>
  )
}

export default Skills
