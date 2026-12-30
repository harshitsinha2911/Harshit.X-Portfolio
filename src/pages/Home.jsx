import Contact from '../components/Contact'
import HomeFooter from '../components/HomeFooter'
import Experience from '../components/Experience'
import Skills from '../components/Skills'
import About from '../components/About'
import GrowthStrategy from '../components/GrowthStrategy'
import DesignWork from '../components/DesignWork'
import Navbar from '../components/Navbar'
import SectionLabel from '../components/SectionLabel'
import ProjectCard from '../components/ProjectCard'

const projects = [
  {
    number: '01',
    title: 'MASALAMIND',
    badge: 'FEATURED PROJECT',
    badgeClass: 'badge-featured',
    visual: 'masala',
    brandImage: '/Images/project-logos/masalamind-full-logo.webp',
    brandImageAlt: 'MasalaMind white script wordmark on its orange brand background',
    category: 'AI × PRODUCT DESIGN',
    description:
      'An Indian kitchen assistant that helps people discover different recipes using ingredients they already have.',
    tags: ['FLUTTER', 'GENERATIVE AI', 'PRODUCT DESIGN'],
    cta: 'VIEW CASE STUDY ↗',
    href: '/work/masalamind',
  },
  {
    number: '02',
    title: 'MONTRA',
    badge: 'PRODUCT DESIGN',
    badgeClass: 'badge-design',
    visual: 'montra',
    brandImage: '/Images/project-logos/montra-full-logo.webp',
    brandImageAlt: 'Montra full logo with the M symbol, wordmark and Track Plan Save tagline',
    category: 'PERSONAL FINANCE × PRODUCT DESIGN',
    description:
      'A personal finance application designed to help users track expenses, understand spending and manage money.',
    tags: ['REACT', 'TYPESCRIPT', 'SUPABASE', 'GEMINI', 'LOVABLE'],
    cta: 'VIEW CASE STUDY ↗',
    href: '/work/montra',
  },
  {
    number: '03',
    title: 'CAMVIAA',
    badge: 'PRODUCT MARKETING',
    badgeClass: 'badge-marketing',
    visual: 'camviaa',
    brandImage: '/Images/project-logos/camviaa-full-logo.webp',
    brandImageAlt: 'Camviaa complete logo with Assess Guide Advance descriptor and by Humppl endorsement',
    category: 'PRODUCT MARKETING × GROWTH',
    description:
      'Product observations, marketing collateral, LinkedIn strategy and institutional outreach for a campus-readiness product.',
    tags: ['PRODUCT MARKETING', 'LINKEDIN', 'OUTREACH', 'AD CREATIVE'],
    cta: 'VIEW CASE STUDY ↗',
    href: '/work/camviaa',
  },
]

function Home() {
  return (
    <div id="top" className="portfolio-page">
      <Navbar />

      <main>
        <section className="hero-section">
          <div className="hero-topline">
            <SectionLabel>01 / INTRO</SectionLabel>
            <span className="hero-status">
              OPEN TO PRODUCT, DESIGN &amp; MARKETING OPPORTUNITIES
            </span>
          </div>

          <div className="hero-grid">
            <div className="hero-copy">
              <p className="hero-kicker">TECHNOLOGY · DESIGN · PRODUCT MARKETING</p>

              <h1>
                HEY, I’M
                <span>HARSHIT</span>
                <span>SINHA.</span>
              </h1>

              <div className="hero-description">
                A technical foundation. A creative perspective. A product-minded
                approach.
              </div>

              <p className="hero-supporting">
                My journey started with Information Science and technology,
                then followed my curiosity into visual design, creative
                communication and product marketing.
              </p>

              <div className="hero-actions">
                <a className="button button-primary" href="#work">
                  VIEW MY WORK ↘
                </a>
                <a className="button button-secondary" href="#contact">
                  LET&apos;S TALK ↗
                </a>
              </div>
            </div>

            <div className="hero-visual">
              <img
                className="hero-photo-placeholder"
                src="/Images/profile.jpeg"
                alt="Harshit Sinha"
              />
              <div className="sticker sticker-yellow">
                BUILDS + BREAKS + REBUILDS
              </div>
              <div className="sticker sticker-pink">
                CODE × DESIGN
              </div>
              <div className="sticker sticker-green">
                CURIOUS ABOUT GROWTH
              </div>
            </div>
          </div>
        </section>

        <div
          className="marquee"
          role="img"
          aria-label="Technology, design and growth"
        >
          <div className="marquee-track" aria-hidden="true">
            {[0, 1, 2].map((group) => (
              <div className="marquee-group" key={group}>
                {[0, 1, 2, 3, 4, 5].map((item) => (
                  <span key={item}>TECH × DESIGN × GROWTH</span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <section id="work" className="selected-work-section">
          <SectionLabel>02 / SELECTED WORK</SectionLabel>

          <div className="selected-work-heading">
            <h2>SELECTED WORK</h2>

            <p>
              A collection of digital product work shaped by experimentation,
              problem-solving and curiosity. Each project reflects a different
              way I approach ideas, understand users and shape useful
              experiences.
            </p>
          </div>

          <div className="project-grid">
            {projects.map((project) => (
              <ProjectCard key={project.number} project={project} />
            ))}
          </div>
        </section>
        <DesignWork />
        <GrowthStrategy />
        <About />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <HomeFooter />
    </div>
  )
}

export default Home
