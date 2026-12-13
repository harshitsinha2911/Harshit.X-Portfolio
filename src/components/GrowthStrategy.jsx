
import SectionLabel from './SectionLabel'

const frameworks = [
  {
    number: '01',
    title: 'MARKET RESEARCH',
    description:
      'Understand the market, study alternatives and identify customer needs.',
    visual: 'research',
    keywords: ['MARKET', 'ALTERNATIVES', 'CUSTOMER NEEDS'],
  },
  {
    number: '02',
    title: 'CUSTOMER SEGMENTATION',
    description:
      'Recognise different audience groups and understand what matters to them.',
    visual: 'segmentation',
    keywords: ['AUDIENCE', 'NEEDS', 'BEHAVIOUR'],
  },
  {
    number: '03',
    title: 'POSITIONING STRATEGY',
    description:
      'Clarify a product’s value and how it can stand apart from alternatives.',
    visual: 'positioning',
    keywords: ['VALUE', 'DIFFERENTIATION'],
  },
  {
    number: '04',
    title: 'GTM FUNDAMENTALS',
    description:
      'Think through who a product serves, what value it offers and how it reaches people.',
    visual: 'gtm',
    keywords: ['WHO', 'VALUE', 'REACH'],
  },
]

function FrameworkVisual({ type, keywords }) {
  if (type === 'research') {
    return (
      <div className="framework-visual research-visual" aria-hidden="true">
        {keywords.map((keyword, index) => (
          <div className={`research-row research-row-${index + 1}`} key={keyword}>
            <span>0{index + 1}</span>
            <span>{keyword}</span>
            <span className="research-line" />
          </div>
        ))}
      </div>
    )
  }

  if (type === 'segmentation') {
    return (
      <div className="framework-visual segmentation-visual" aria-hidden="true">
        <div className="audience-group group-one">
          <i /><i /><i /><i />
        </div>
        <div className="audience-group group-two">
          <i /><i /><i /><i />
        </div>
        <div className="audience-group group-three">
          <i /><i /><i /><i />
        </div>
      </div>
    )
  }

  if (type === 'positioning') {
    return (
      <div className="framework-visual positioning-visual" aria-hidden="true">
        <span className="axis-label axis-top">DIFFERENTIATION</span>
        <span className="axis-label axis-side">VALUE</span>
        <span className="position-dot dot-one" />
        <span className="position-dot dot-two" />
        <span className="position-dot dot-three" />
        <span className="position-highlight" />
      </div>
    )
  }

  return (
    <div className="framework-visual gtm-visual" aria-hidden="true">
      {keywords.map((keyword, index) => (
        <div className="gtm-step" key={keyword}>
          <span>0{index + 1}</span>
          <strong>{keyword}</strong>
        </div>
      ))}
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
          Writing good code and polishing pixels is only half the battle.
          The real work is understanding what people need, finding friction
          in their experience, testing why they might choose a product, and
          figuring out how it reaches them.
        </p>

        <span className="growth-statement-mark">THINK BEYOND THE BUILD ↗</span>
      </div>

      <div className="framework-heading">
        <span>// 01 — STRATEGIC TOOLKIT</span>
        <span>HOW I APPROACH PRODUCT GROWTH</span>
      </div>

      <div className="framework-grid">
        {frameworks.map((framework) => (
          <article className="framework-card" key={framework.number}>
            <div className="framework-card-top">
              <span>{framework.number} / FRAMEWORK</span>
              <span className="framework-symbol">↗</span>
            </div>

            <FrameworkVisual
              type={framework.visual}
              keywords={framework.keywords}
            />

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
            // 02 — FEATURED GROWTH CASE STUDY
          </span>

          <h3>CAMPUS BITE</h3>

          <p>
            A featured case study in the Growth / Strategy section.
            The project context, research and strategic decisions will be
            presented on its dedicated case-study page.
          </p>

          <span className="campus-bite-category">
            GROWTH STRATEGY
          </span>
        </div>

        <div className="campus-bite-visual" aria-hidden="true">
          <div className="campus-bite-visual-label">CASE STUDY / OVERVIEW</div>
          <div className="campus-flow">
            <span>RESEARCH</span>
            <i>↓</i>
            <span>STRATEGY</span>
            <i>↓</i>
            <span>GROWTH</span>
          </div>
          <span className="campus-bite-sticker">CAMPUS BITE ↗</span>
        </div>
      </div>
    </section>
  )
}

export default GrowthStrategy
