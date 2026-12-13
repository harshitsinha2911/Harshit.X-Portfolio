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
    category: 'PERSONAL FINANCE × PRODUCT DESIGN',
    description:
      'A personal finance application designed to help users track expenses, understand spending and manage money.',
    tags: ['REACT', 'PYTHON', 'SQL'],
    cta: 'VIEW CASE STUDY ↗',
    href: '/work/montra',
  },
  {
    number: '03',
    title: 'PNEUMONIA DETECTION',
    badge: 'MACHINE LEARNING',
    badgeClass: 'badge-ml',
    visual: 'pneumonia',
    category: 'MACHINE LEARNING × COMPUTER VISION',
    description:
      'A deep-learning project exploring pneumonia classification using chest X-ray images.',
    tags: ['PYTHON', 'CNN', 'COMPUTER VISION'],
    cta: 'VIEW CASE STUDY ↗',
    href: '/work/pneumonia-detection',
  },
  {
    number: '04',
    title: 'PICK YOUR FONT',
    badge: 'IN PROGRESS',
    badgeClass: 'badge-progress',
    visual: 'font',
    category: 'TYPOGRAPHY × COMPUTER VISION',
    description:
      'An ongoing exploration into identifying likely typefaces from visual references using computer vision.',
    tags: ['PYTHON', 'OPENCV', 'MACHINE LEARNING'],
    cta: 'VIEW PROJECT ↗',
    href: '/work/pick-your-font',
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
              OPEN FOR PRODUCT &amp; TECH ROLES
            </span>
          </div>

          <div className="hero-grid">
            <div className="hero-copy">
              <p className="hero-kicker">TECH × DESIGN × GROWTH</p>

              <h1>
                HEY, I’M
                <span>HARSHIT</span>
                <span>SINHA.</span>
              </h1>

              <div className="hero-description">
                I build digital products, design experiences, and explore how
                products grow.
              </div>

              <p className="hero-supporting">
                I build things, redesign them, and try to understand why
                people would care.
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

        <div className="marquee">
          <div className="marquee-track">
            TECH × DESIGN × GROWTH&nbsp;&nbsp;&nbsp; TECH × DESIGN × GROWTH
          </div>
        </div>

        <section id="work" className="selected-work-section">
          <SectionLabel>02 / SELECTED WORK</SectionLabel>

          <div className="selected-work-heading">
            <h2>SELECTED WORK</h2>

            <p>
              A mix of digital products, ML experiments, and design-led
              projects.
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
