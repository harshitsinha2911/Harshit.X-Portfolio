import CaseStudyLayout from '../../components/CaseStudyLayout'

const segments = [
  {
    number: '01',
    title: 'Students',
    need: 'A good café experience at an affordable price.',
    priority: 'Price and value',
  },
  {
    number: '02',
    title: 'Young professionals',
    need: 'Convenience, quality and a comfortable environment.',
    priority: 'Convenience and value',
  },
  {
    number: '03',
    title: 'Social café users',
    need: 'A place with the right ambience, vibe and experience.',
    priority: 'Experience',
  },
  {
    number: '04',
    title: 'Coffee enthusiasts',
    need: 'High-quality coffee and a strong café experience.',
    priority: 'Product quality',
  },
]

const decisionDrivers = [
  { label: 'Affordability', value: 72 },
  { label: 'Food quantity', value: 65 },
  { label: 'Taste', value: 61 },
  { label: 'Delivery reliability', value: 48 },
  { label: 'Ambience', value: 43 },
  { label: 'Social media popularity', value: 18 },
]

const competitors = [
  {
    name: 'COMPETITOR A',
    position: 'Premium experience',
    detail: 'Best food quality and premium ambience, at a higher price.',
    tone: 'premium',
  },
  {
    name: 'COMPETITOR B',
    position: 'Lowest price',
    detail: 'Cheapest option with the largest portions, but weaker food quality.',
    tone: 'value',
  },
  {
    name: 'COMPETITOR C',
    position: 'Social visibility',
    detail: 'Good food, strong social presence and average pricing.',
    tone: 'social',
  },
  {
    name: 'CAMPUS BITE',
    position: 'Case profile',
    detail: 'A 4.1/5 food-quality rating, pricing slightly below A and C, plus good delivery.',
    tone: 'campus',
  },
]

const validationAreas = [
  {
    title: 'CUSTOMER VALUE',
    detail: 'Check whether people see the combination of price, portion size and food quality as better value than the alternatives.',
  },
  {
    title: 'PURCHASE BEHAVIOUR',
    detail: 'Understand recent meal choices, repeat behaviour, occasions and the reasons people switch between options.',
  },
  {
    title: 'DELIVERY EXPERIENCE',
    detail: 'Test whether reliable delivery changes choice or is simply a useful supporting feature.',
  },
  {
    title: 'COMMERCIAL FEASIBILITY',
    detail: 'Check portion costs, operating capacity and unit economics before committing to a price-led promise.',
  },
]

function CampusBite() {
  return (
    <CaseStudyLayout
      number="04"
      projectName="CAMPUS BITE"
      category="MARKET RESEARCH × STP × COMPETITIVE STRATEGY"
    >
      <article className="cb-case-study">
        <section className="cb-hero">
          <div className="cb-container cb-hero-grid">
            <div className="cb-hero-copy">
              <span className="cb-label">CONCEPT EXPLORATION / STRATEGY EXERCISE</span>
              <p className="cb-eyebrow">CUSTOMER INSIGHT · STP · COMPETITIVE ANALYSIS</p>
              <h1>Campus Bite<span>.</span></h1>
              <h2>Finding a reason to choose beyond the lowest price.</h2>
              <p className="cb-lead">
                An early-stage café and food concept explored through customer segmentation, targeting and competitor analysis. The work focused on understanding what different people value, where alternatives already compete and what kind of value proposition could be worth testing.
              </p>

              <dl className="cb-meta-grid">
                <div>
                  <dt>Project type</dt>
                  <dd>Strategy exercise</dd>
                </div>
                <div>
                  <dt>Category</dt>
                  <dd>Café and food concept</dd>
                </div>
                <div>
                  <dt>Focus</dt>
                  <dd>Customer and competitor understanding</dd>
                </div>
                <div>
                  <dt>Status</dt>
                  <dd>Early-stage concept, not launched</dd>
                </div>
              </dl>
            </div>

            <div className="cb-hero-visual" role="group" aria-label="The three lenses used in the Campus Bite strategy exercise">
              <div className="cb-visual-topline">
                <span>THE STRATEGY LENS</span>
                <span>3C FRAMEWORK</span>
              </div>
              <div className="cb-3c-grid">
                <div className="cb-3c-customer">
                  <span>01</span>
                  <strong>CUSTOMER</strong>
                  <small>Needs and decision drivers</small>
                </div>
                <div className="cb-3c-competitor">
                  <span>02</span>
                  <strong>COMPETITOR</strong>
                  <small>Alternatives and positions</small>
                </div>
                <div className="cb-3c-company">
                  <span>03</span>
                  <strong>COMPANY</strong>
                  <small>Capabilities and constraints</small>
                </div>
              </div>
              <div className="cb-visual-outcome">
                <span>STRATEGIC QUESTION</span>
                <strong>Where can customer value and the ability to deliver meet?</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="cb-section cb-context">
          <div className="cb-container">
            <div className="cb-section-heading">
              <span className="cb-section-label">01 / START WITH THE PROBLEM</span>
              <h2>Before deciding how to advertise, understand why someone would choose it.</h2>
              <p>
                The concept was a starting point, not the answer. The strategy exercise moved from customer needs to competing alternatives, then towards a position that could be relevant to a specific audience and realistic for the business to deliver.
              </p>
            </div>

            <div className="cb-thinking-flow">
              {['OBSERVE', 'UNDERSTAND', 'COMPARE', 'PRIORITISE', 'VALIDATE'].map((step, index) => (
                <div className="cb-thinking-step" key={step}>
                  <span>0{index + 1}</span>
                  <strong>{step}</strong>
                </div>
              ))}
            </div>

            <div className="cb-insight-panel">
              <span>THE STRATEGIC PRINCIPLE</span>
              <p>
                A market gap is useful only when customers care about it, existing alternatives leave room to improve and the business can deliver the promise sustainably.
              </p>
            </div>
          </div>
        </section>

        <section className="cb-section cb-segments">
          <div className="cb-container">
            <div className="cb-section-heading">
              <span className="cb-section-label">02 / CUSTOMER SEGMENTATION</span>
              <h2>Different people visit cafés for different reasons.</h2>
              <p>
                The audience was divided by needs, motivations and decision priorities rather than by age alone. This made it easier to see why the same offer may not matter equally to every group.
              </p>
            </div>

            <div className="cb-segment-grid">
              {segments.map((segment) => (
                <article className="cb-segment-card" key={segment.number}>
                  <span className="cb-card-number">{segment.number} / SEGMENT</span>
                  <h3>{segment.title}</h3>
                  <p>{segment.need}</p>
                  <div>
                    <small>PRIMARY PRIORITY</small>
                    <strong>{segment.priority}</strong>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="cb-section cb-targeting">
          <div className="cb-container">
            <div className="cb-section-heading">
              <span className="cb-section-label">03 / TARGETING DECISION</span>
              <h2>Choose who to prioritise, not everyone to please.</h2>
              <p>
                The initial STP exercise prioritised the segments based on usage occasions, value sensitivity and the concept's potential ability to serve them.
              </p>
            </div>

            <div className="cb-target-grid">
              <article className="cb-target-primary">
                <span>PRIMARY TARGET</span>
                <h3>Young professionals</h3>
                <p>
                  A potential work and convenience use case, with stronger spending potential and a need for quality in a comfortable environment.
                </p>
              </article>
              <article className="cb-target-secondary">
                <span>SECONDARY TARGET</span>
                <h3>Students</h3>
                <p>
                  A value-sensitive group with potential for frequent visits, volume and word-of-mouth discovery.
                </p>
              </article>
            </div>

            <p className="cb-clarification-note">
              This was the initial targeting decision. A later competitor exercise explored a more focused student value-for-money hypothesis. That later hypothesis is shown separately below and was not treated as a validated change in target market.
            </p>
          </div>
        </section>

        <section className="cb-section cb-competition">
          <div className="cb-container">
            <div className="cb-section-heading">
              <span className="cb-section-label">04 / COMPETITIVE LANDSCAPE</span>
              <h2>Being cheaper is not the same as offering better value.</h2>
              <p>
                The competitor exercise compared the concept with alternatives on price, food quality, portion size, ambience and social presence. It showed why a position built only around being the cheapest would be difficult to defend.
              </p>
            </div>

            <div className="cb-competitor-grid">
              {competitors.map((competitor) => (
                <article className={`cb-competitor-card cb-competitor-${competitor.tone}`} key={competitor.name}>
                  <span>{competitor.name}</span>
                  <h3>{competitor.position}</h3>
                  <p>{competitor.detail}</p>
                </article>
              ))}
            </div>

            <div className="cb-driver-panel">
              <div className="cb-driver-heading">
                <div>
                  <span>CASE EXERCISE INPUTS</span>
                  <h3>What students said mattered in the scenario</h3>
                </div>
                <small>Share of students in the case scenario who identified each factor as important</small>
              </div>
              <div className="cb-driver-list">
                {decisionDrivers.map((driver) => (
                  <div className="cb-driver-row" key={driver.label}>
                    <span>{driver.label}</span>
                    <div className="cb-driver-track" role="img" aria-label={`${driver.label}: ${driver.value}%`}>
                      <i style={{ width: `${driver.value}%` }} />
                    </div>
                    <strong>{driver.value}%</strong>
                  </div>
                ))}
              </div>
              <p className="cb-source-note">
                These percentages and competitor profiles are inputs from the supplied learning case. They are not presented as a new survey conducted for this portfolio.
              </p>
            </div>
          </div>
        </section>

        <section className="cb-section cb-positioning">
          <div className="cb-container cb-positioning-grid">
            <div>
              <span className="cb-section-label">05 / POSITIONING HYPOTHESIS</span>
              <h2>Value for money, not price alone.</h2>
              <p>
                The competitor analysis suggested that the concept did not own the absolute lowest price or the strongest premium ambience. A more useful direction to investigate was a balance of affordability, satisfying quantity and good food quality.
              </p>
            </div>
            <blockquote>
              Value-for-money food for students: affordable enough for frequent ordering, satisfying in quantity and good enough in quality to avoid the trade-off associated with the cheapest option.
            </blockquote>
            <div className="cb-positioning-support">
              <span>SUPPORTING ELEMENTS</span>
              <div>Accessible pricing</div>
              <div>Satisfying portions</div>
              <div>Consistent food quality</div>
              <div>Reliable delivery as a supporting benefit</div>
            </div>
            <p className="cb-clarification-note cb-positioning-note">
              This is a positioning hypothesis from the case analysis. It requires customer, operational and economic validation before it can be treated as a final strategy.
            </p>
          </div>
        </section>

        <section className="cb-section cb-validation">
          <div className="cb-container">
            <div className="cb-section-heading">
              <span className="cb-section-label">06 / WHAT NEEDS VALIDATION</span>
              <h2>Turn the hypothesis into questions that can be tested.</h2>
              <p>
                The next step is not to assume the positioning is correct. It is to collect evidence about actual choices, trade-offs and the concept's ability to deliver consistently.
              </p>
            </div>

            <div className="cb-validation-grid">
              {validationAreas.map((area, index) => (
                <article className="cb-validation-card" key={area.title}>
                  <span>0{index + 1}</span>
                  <h3>{area.title}</h3>
                  <p>{area.detail}</p>
                </article>
              ))}
            </div>

            <div className="cb-question-panel">
              <span>EXAMPLE RESEARCH QUESTIONS</span>
              <ul>
                <li>Where did you order your last three meals and why?</li>
                <li>Which alternative gives you the best value, not just the lowest price?</li>
                <li>What would make you pay a little more for a meal?</li>
                <li>What would make you order again or switch to another option?</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="cb-section cb-learning">
          <div className="cb-container">
            <span className="cb-section-label">07 / WHAT I TOOK FROM THE EXERCISE</span>
            <h2>Strategy begins with the reason someone chooses.</h2>
            <p>
              Campus Bite helped me connect customer understanding with competitive analysis and positioning. I learned to separate observations from insights, distinguish a strength from a real differentiator and treat positioning as a hypothesis that needs evidence behind it.
            </p>
            <div className="cb-final-sequence">
              <span>UNDERSTAND</span>
              <i>→</i>
              <span>COMPARE</span>
              <i>→</i>
              <span>CHOOSE</span>
              <i>→</i>
              <span>VALIDATE</span>
            </div>
            <p className="cb-disclosure">
              Scope note: Campus Bite is presented as an early-stage concept and strategy exercise. No launch, live customer research, completed validation, advertising campaign or commercial outcome is claimed here.
            </p>
          </div>
        </section>
      </article>
    </CaseStudyLayout>
  )
}

export default CampusBite
