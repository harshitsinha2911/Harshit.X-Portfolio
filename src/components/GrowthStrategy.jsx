import SectionLabel from './SectionLabel'

const frameworks = [
  {
    number: '01',
    title: 'MARKET RESEARCH',
    description:
      'Explore markets, alternatives and audience needs to understand where a product fits.',
    image: '/Images/growth-strategy/01-market-research.webp',
    imageAlt: 'Research desk with competitor comparison materials and a magnifying glass',
  },
  {
    number: '02',
    title: 'AUDIENCE SEGMENTATION',
    description:
      'Identify audience groups, develop target personas and understand what matters to each.',
    image: '/Images/growth-strategy/02-audience-segmentation.webp',
    imageAlt: 'Customer persona cards and a customer journey map arranged on a planning desk',
  },
  {
    number: '03',
    title: 'POSITIONING STRATEGY',
    description:
      'Translate a product’s strengths into clear value and messaging for the audiences it serves.',
    image: '/Images/growth-strategy/03-positioning-strategy.webp',
    imageAlt: 'A positioning map with competitor markers and brand colour references',
  },
  {
    number: '04',
    title: 'GTM FUNDAMENTALS',
    description:
      'Plan how a product is introduced and communicated through relevant channels and touchpoints.',
    image: '/Images/growth-strategy/04-gtm-fundamentals.webp',
    imageAlt: 'Go-to-market planning board with audience, messaging, campaign and channel notes',
  },
]

function FrameworkVisual({ src, alt }) {
  return (
    <div className="framework-visual">
      <img src={src} alt={alt} loading="lazy" decoding="async" />
    </div>
  )
}

function GrowthStrategy() {
  return (
    <section id="growth" className="growth-section">
      <div className="growth-topline">
        <SectionLabel>04 / GROWTH &amp; STRATEGY</SectionLabel>
        <span className="growth-index">BEYOND THE BUILD // UNDERSTAND THE WHY</span>
      </div>

      <h2 className="growth-heading">
        GROWTH <span>/ STRATEGY</span>
      </h2>

      <div className="growth-statement">
        <span className="growth-statement-label">THE WAY I THINK</span>

        <h3>
          I DON&apos;T JUST BUILD THE PRODUCT.
          <br />
          I WANT TO UNDERSTAND
          <br />
          WHY PEOPLE CHOOSE IT.
        </h3>

        <p>
          I enjoy looking beyond the product itself: understanding who it is
          for, what problems it addresses, how it is positioned and how its
          value reaches the right audience. That means connecting product
          observations with clear messaging, creative execution and outreach.
        </p>

        <span className="growth-statement-mark">THINK BEYOND THE BUILD ↗</span>
      </div>

      <div className="framework-heading">
        <span>// 01 / STRATEGIC TOOLKIT</span>
        <span>HOW I APPROACH PRODUCT GROWTH</span>
      </div>

      <div className="framework-grid">
        {frameworks.map((framework) => (
          <article className="framework-card" key={framework.number}>
            <div className="framework-card-top">
              <span>{framework.number} / FRAMEWORK</span>
              <span className="framework-symbol">↗</span>
            </div>

            <FrameworkVisual src={framework.image} alt={framework.imageAlt} />

            <h3>{framework.title}</h3>
            <p>{framework.description}</p>

            <span className="framework-card-bottom">
              GROWTH / STRATEGY
            </span>
          </article>
        ))}
      </div>

      <div className="campus-bite-block">
        <div className="campus-bite-copy">
          <span className="campus-bite-label">
            // 02 / CONCEPT EXPLORATION
          </span>

          <h3>CAMPUS BITE</h3>

          <p>
            An early-stage café concept shaped around student needs and
            everyday campus routines. The project explores potential
            audiences, target personas, positioning and ways to validate the
            idea with real people. It reflects my approach to early product
            thinking rather than a launched business.
          </p>

          <a className="campus-bite-cta" href="/work/campus-bite">
            EXPLORE THE STRATEGY ↗
          </a>

          <span className="campus-bite-category">
            GROWTH STRATEGY / CONCEPT EXPLORATION
          </span>
        </div>

        <div className="campus-bite-visual" aria-hidden="true">
          <img
            className="campus-bite-photo"
            src="/Images/growth-strategy/campus-bite-concept.webp"
            alt=""
            loading="lazy"
            decoding="async"
          />
          <div className="campus-bite-visual-label">CONCEPT / CASE STUDY</div>
          <div className="campus-bite-stage">
            <span className="campus-bite-stage-item">RESEARCH</span>
            <span className="campus-bite-stage-arrow">→</span>
            <span className="campus-bite-stage-item">STRATEGY</span>
            <span className="campus-bite-stage-arrow">→</span>
            <span className="campus-bite-stage-item">GROWTH</span>
          </div>
          <span className="campus-bite-sticker">CAMPUS BITE</span>
        </div>
      </div>
    </section>
  )
}

export default GrowthStrategy
