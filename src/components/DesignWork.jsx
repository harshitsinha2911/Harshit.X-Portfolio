import SectionLabel from './SectionLabel'

const designProjects = [
  {
    number: '01',
    title: 'UI/UX CONCEPT EXPLORATIONS',
    description:
      'Independent interface explorations, including a LinkedIn dashboard redesign and landing-page concepts for Apple Vision Pro and PlayStation DualSense.',
    visual: 'image',
    image: '/Images/design-work/linkedin-dashboard-redesign.webp',
    imageAlt: 'LinkedIn dashboard redesign UI/UX concept presentation',
    imageFit: 'contain',
    meta: 'UI/UX CONCEPTS / DASHBOARD DESIGN',
  },
  {
    number: '02',
    title: 'PRODUCT INTERFACE DESIGN',
    description:
      'Interface work across Montra and MasalaMind, exploring user flows, information hierarchy and everyday product interactions.',
    image: '/Images/design-work/product-interface-design.webp',
    imageAlt: 'Editorial workspace with personal finance and recipe app interface explorations',
    imageFit: 'cover',
    meta: 'DIGITAL PRODUCTS / INTERFACE DESIGN',
  },
  {
    number: '03',
    title: 'FREELANCE GRAPHIC DESIGN',
    description:
      'Promotional posters, social content and campaign banners created for Hydra Club & Kitchen.',
    image: '/Images/design-work/freelance-graphic-design.webp',
    imageAlt: 'Hospitality branding and promotional graphic design materials arranged on a studio desk',
    imageFit: 'cover',
    meta: 'CLIENT WORK / HOSPITALITY',
  },
  {
    number: '04',
    title: 'EVENT & CAMPUS VISUALS',
    description:
      'Visual communication for ASE Club initiatives, including I-Solve, workshops and student-led events.',
    image: '/Images/design-work/event-campus-visuals.webp',
    imageAlt: 'Purple and yellow campus event identity materials, poster, badge and stationery',
    imageFit: 'cover',
    meta: 'EVENTS / STUDENT INITIATIVES',
  },
]

const tools = [
  'FIGMA',
  'PHOTOSHOP',
  'ILLUSTRATOR',
  'CANVA',
  'BLENDER',
  'UI/UX',
  '3D & VFX',
  'VIDEO EDITING',
]

function DesignWork() {
  return (
    <section id="visuals" className="design-work-section">
      <div className="design-work-topline">
        <SectionLabel>03 / DESIGN WORK</SectionLabel>

        <p>
          UI/UX CONCEPTS · PRODUCT INTERFACES · GRAPHIC DESIGN · EVENT VISUALS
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
              <span>PROJECT // {project.number}</span>
              <span>{project.meta}</span>
            </div>

            {project.image ? (
              <div
                className={`design-art design-art-image ${
                  project.imageFit === 'contain' ? 'design-art-contain' : 'design-art-cover'
                }`}
              >
                <img src={project.image} alt={project.imageAlt} loading="lazy" />
              </div>
            ) : (
              <div
                className={`design-art design-art-${project.visual}`}
                aria-hidden="true"
              >
                <span className="design-art-shape shape-a" />
                <span className="design-art-shape shape-b" />
                <span className="design-art-shape shape-c" />
                <span className="design-art-shape shape-d" />
              </div>
            )}

            <h3>{project.title}</h3>
            <p>{project.description}</p>
          </article>
        ))}
      </div>

      <div className="design-work-footer">
        <a
          href="https://www.behance.net/harshitsinha16"
          target="_blank"
          rel="noopener noreferrer"
        >
          VIEW DESIGN WORK ↗
        </a>
      </div>
    </section>
  )
}

export default DesignWork
