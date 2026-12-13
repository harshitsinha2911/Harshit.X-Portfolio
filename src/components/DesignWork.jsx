
import SectionLabel from './SectionLabel'

const designProjects = [
  {
    number: '01',
    title: 'DESIGN SYSTEMS & MOBILE UX',
    description:
      'Reusable interface components, typography, spacing and mobile interaction patterns.',
    visual: 'systems',
  },
  {
    number: '02',
    title: 'CAMPUS HACKATHON VISUAL IDENTITY',
    description:
      'Event branding, presentation graphics, badges and promotional collateral.',
    visual: 'hackathon',
  },
  {
    number: '03',
    title: 'DIGITAL MARKETING & SOCIAL ASSETS',
    description:
      'Social posts, campaign graphics and visual content for digital platforms.',
    visual: 'social',
  },
  {
    number: '04',
    title: 'WORDMARKS & VECTOR SYSTEMS',
    description:
      'Typography, vector construction, wordmark exploration and visual identity studies.',
    visual: 'typography',
  },
]

const tools = [
  'FIGMA',
  'PHOTOSHOP',
  'ILLUSTRATOR',
  'CANVA',
  'UI/UX',
  'DESIGN SYSTEMS',
]

function DesignWork() {
  return (
    <section id="visuals" className="design-work-section">
      <div className="design-work-topline">
        <SectionLabel>03 / DESIGN WORK</SectionLabel>

        <p>
          UI/UX · GRAPHIC DESIGN · BRANDING /
          SOCIAL MEDIA · CREATIVE DIRECTION
        </p>
      </div>

      <div className="design-work-heading">
        <h2>DESIGN / VISUAL WORK</h2>
      </div>

      <div className="design-tool-tags">
        {tools.map((tool) => (
          <span key={tool}>{tool}</span>
        ))}
      </div>

      <div className="design-work-grid">
        {designProjects.map((project) => (
          <article className="design-card" key={project.number}>
            <div className="design-card-meta">
              PROJECT // {project.number}
            </div>

            <div
              className={`design-art design-art-${project.visual}`}
              aria-hidden="true"
            >
              <span className="design-art-shape shape-a" />
              <span className="design-art-shape shape-b" />
              <span className="design-art-shape shape-c" />
              <span className="design-art-shape shape-d" />
            </div>

            <h3>{project.title}</h3>

            <p>{project.description}</p>
          </article>
        ))}
      </div>

      <div className="design-work-footer">
        <a
          href="https://www.behance.net/harshitsinha16"
          target="_blank"
          rel="noreferrer"
        >
          VIEW DESIGN WORK ↗
        </a>
      </div>
    </section>
  )
}

export default DesignWork
