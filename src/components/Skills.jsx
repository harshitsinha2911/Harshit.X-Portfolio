
import SectionLabel from './SectionLabel'

const skillGroups = [
  {
    number: '01',
    title: 'TECHNOLOGY',
    visual: 'technology',
    description: 'Building and developing digital products.',
    skills: [
      'Python',
      'C',
      'Java',
      'SQL',
      'React',
      'Node.js',
      'Git',
      'Jupyter Notebook',
      'Excel',
    ],
  },
  {
    number: '02',
    title: 'AI / DATA',
    visual: 'data',
    description: 'Working with data, machine learning and computer vision.',
    skills: [
      'TensorFlow',
      'OpenCV',
      'Scikit-learn',
      'Pandas',
      'NumPy',
      'Computer Vision',
      'Machine Learning',
    ],
  },
  {
    number: '03',
    title: 'DESIGN',
    visual: 'design',
    description: 'Designing interfaces and visual experiences.',
    skills: [
      'Figma',
      'Photoshop',
      'Illustrator',
      'Canva',
      'UI/UX',
      'Prototyping',
      'Visual Design',
    ],
  },
  {
    number: '04',
    title: 'GROWTH',
    visual: 'growth',
    description: 'Understanding customers, markets and product positioning.',
    skills: [
      'Market Research',
      'Customer Segmentation',
      'STP',
      'Positioning',
      'Competitor Analysis',
      'GTM Fundamentals',
      'Digital Marketing',
    ],
  },
]

function SkillVisual({ type }) {
  if (type === 'technology') {
    return (
      <div className="skill-visual skill-visual-tech" aria-hidden="true">
        <div className="tech-terminal">
          <div className="terminal-top">
            <i />
            <i />
            <i />
            <span>CODE / BUILD</span>
          </div>

          <div className="terminal-lines">
            <span className="code-line line-purple" />
            <span className="code-line line-long" />
            <span className="code-line line-yellow" />
            <span className="code-line line-medium" />
            <span className="code-line line-green" />
          </div>
        </div>

        <div className="tech-bracket">{'{ }'}</div>
      </div>
    )
  }

  if (type === 'data') {
    return (
      <div className="skill-visual skill-visual-data" aria-hidden="true">
        <div className="data-connections">
          <i className="connection connection-one" />
          <i className="connection connection-two" />
          <i className="connection connection-three" />
          <i className="connection connection-four" />
          <i className="connection connection-five" />
        </div>

        <i className="data-node node-one" />
        <i className="data-node node-two" />
        <i className="data-node node-three" />
        <i className="data-node node-four" />
        <i className="data-node node-five" />
        <i className="data-node node-six" />
        <i className="data-node node-center" />
      </div>
    )
  }

  if (type === 'design') {
    return (
      <div className="skill-visual skill-visual-design" aria-hidden="true">
        <div className="type-specimen">
          <span>Aa</span>
          <small>TYPE / FORM</small>
        </div>

        <div className="design-swatches">
          <i />
          <i />
          <i />
          <i />
        </div>

        <div className="design-vector">
          <span />
          <span />
          <span />
        </div>
      </div>
    )
  }

  return (
    <div className="skill-visual skill-visual-growth" aria-hidden="true">
      <div className="growth-funnel">
        <span>RESEARCH</span>
        <span>SEGMENTATION</span>
        <span>POSITIONING</span>
        <span>GTM</span>
      </div>
      <div className="growth-arrow">↓</div>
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
          A mix of technical skills, visual thinking and product understanding.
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

            <SkillVisual type={group.visual} />

            <h3>{group.title}</h3>
            <p className="skill-card-description">{group.description}</p>

            <div className="skill-chip-list">
              {group.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>

            <div className="skill-card-footer">
              HARSHIT.X / {group.title}
            </div>
          </article>
        ))}
      </div>

      <div className="skills-bottom-line">
        I BUILD ACROSS TECHNOLOGY, AI, DESIGN &amp; GROWTH.
      </div>

      <p className="skills-conclusion">
        Combining technical skills with visual thinking and an understanding
        of how products are built and chosen.
      </p>
    </section>
  )
}

export default Skills
