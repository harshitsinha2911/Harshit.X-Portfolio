
import CaseStudyLayout from '../../components/CaseStudyLayout'

const screenshots = [
  {
    number: '01',
    title: 'HOME DASHBOARD',
    detail: 'Get a quick view of monthly balance, income, expenses and the Finance Score.',
    image: '/Images/montra/Home.jpeg',
    alt: 'Montra home dashboard showing monthly balance, income, expenses and Finance Score',
  },
  {
    number: '02',
    title: 'ADD TRANSACTION',
    detail: 'Record an expense, choose a category, split a bill and add an optional note.',
    image: '/Images/montra/Add expense.jpeg',
    alt: 'Montra Add Transaction screen with expense entry, bill splitting and categories',
  },
  {
    number: '03',
    title: 'FINANCIAL INSIGHTS',
    detail: 'Review income, expenses, savings rate and spending patterns.',
    image: '/Images/montra/Insights.jpeg',
    alt: 'Montra Insights screen showing income, expenses, savings rate and spending analysis',
  },
  {
    number: '04',
    title: 'FINANCIAL GOALS',
    detail: 'Set a savings target and track contributions towards the amount.',
    image: '/Images/montra/Goals.jpeg',
    alt: 'Montra Goals screen showing a savings target and progress',
  },
  {
    number: '05',
    title: 'PROFILE & SETTINGS',
    detail: 'View account details, income settings and notification preferences.',
    image: '/Images/montra/Profile.jpeg',
    alt: 'Montra Profile screen showing account details, income settings and notifications',
  },
]

const productFlow = [
  {
    number: '01',
    title: 'TRACK',
    detail: 'Record what happened.',
  },
  {
    number: '02',
    title: 'UNDERSTAND',
    detail: 'See where the money goes.',
  },
  {
    number: '03',
    title: 'ACT',
    detail: 'Use budgets, recurring entries and goals.',
  },
]

const features = [
  {
    number: '01',
    title: 'AI INSIGHTS',
    detail: 'Interprets financial activity to help users understand their spending position.',
    color: 'pink',
  },
  {
    number: '02',
    title: 'SPLIT BILL',
    detail: 'Split a shared expense when one person pays the full bill.',
    color: 'yellow',
  },
  {
    number: '03',
    title: 'RECEIPT SCAN',
    detail: 'Use a phone camera to scan a receipt and reduce manual entry.',
    color: 'blue',
  },
  {
    number: '04',
    title: 'RECURRING ENTRIES',
    detail: 'Save repeating expenses such as milk so you can log them with one click.',
    color: 'green',
  },
  {
    number: '05',
    title: 'CSV EXPORT',
    detail: 'Export monthly or yearly expense records in a spreadsheet-compatible format.',
    color: 'purple',
  },
  
{
  number: '06',
  title: 'BUDGET PLANNING',
  detail: 'Set a budget and keep planned spending visible while tracking everyday expenses.',
  color: 'orange',
},

]

function MontraScreenshot({ number, title, detail, image, alt }) {
  return (
    <figure className="montra-screen-card">
      <div className="montra-screen-label">
        <span>SCREEN // {number}</span>
        <span>MONTRA APP</span>
      </div>

      <div className="montra-phone-placeholder">
        <img src={image} alt={alt} loading="lazy" />
      </div>

      <figcaption>
        <strong>{title}</strong>
        <span>{detail}</span>
      </figcaption>
    </figure>
  )
}

function Montra() {
  return (
    <CaseStudyLayout
      number="02"
      projectName="MONTRA"
      category="PERSONAL FINANCE × PRODUCT DESIGN"
      nextProjectName="CAMVIAA"
      nextProjectHref="/work/camviaa"
    >
      <article className="montra-case-study">

        {/* HERO */}

        <section className="montra-hero">
          <div className="montra-hero-copy">
            <span className="montra-section-label">
              PROJECT 02 / PERSONAL FINANCE × PRODUCT DESIGN
            </span>

            <p className="montra-eyebrow">
              PERSONAL FINANCE MANAGEMENT
            </p>

            <h1>MONTRA<span>.</span></h1>

            <p className="montra-hero-description">
              A personal finance application designed to help users
              record, understand and manage their everyday spending.
            </p>

            <div className="montra-tech-tags">
              <span>PYTHON</span>
              <span>SQL</span>
              <span>REACT</span>
              <span>FIGMA</span>
            </div>
          </div>

          <div className="montra-hero-visual">
            <span>PRODUCT SCREEN // HOME DASHBOARD</span>

            <img
              className="montra-hero-screen"
              src="/Images/montra/Home.jpeg"
              alt="Montra home dashboard showing monthly balance, Finance Score, AI Insight and quick actions"
              fetchPriority="high"
            />

            <span className="montra-hero-sticker">
              KNOW WHERE IT GOES ↗
            </span>
          </div>
        </section>

        {/* PROBLEM DISCOVERY */}

        <section className="montra-section">
          <span className="montra-section-label">
            01 / PROBLEM DISCOVERY
          </span>

          <h2>MONEY WAS MOVING. TRACKING IT WAS THE HARD PART.</h2>

          <div className="montra-two-column">
            <p>
              Since my first year of college, I had been using one
              or two UPI apps regularly while keeping four or more
              UPI apps installed. Tracking transactions across
              different apps created additional effort.
            </p>

            <p>
              I wanted a single place to understand my spending,
              manage a limited monthly allowance and avoid reaching
              the end of the month without knowing where the money
              had gone.
            </p>
          </div>

          <blockquote className="montra-problem-quote">
            HOW MIGHT I HELP USERS UNDERSTAND WHERE THEIR MONEY
            GOES AND MANAGE THEIR SPENDING WITH LESS MANUAL EFFORT?
          </blockquote>

          <div className="montra-insight">
            <span>THE CORE INSIGHT</span>
            <strong>
              Recording transactions is only one part of money
              management. Users also need to understand their
              spending and decide what to do next.
            </strong>
          </div>
        </section>

        {/* AUDIENCE */}

        <section className="montra-section montra-audience">
          <span className="montra-section-label">
            02 / WHO IS IT FOR?
          </span>

          <h2>PEOPLE WHO WANT MORE CONTROL OVER THEIR SPENDING.</h2>

          <p className="montra-section-intro">
            The primary focus was on students and young users
            managing a limited monthly allowance, while the
            product concept can apply to anyone who wants
            clearer expense records.
          </p>

          <div className="montra-audience-grid">
            <div>
              <span>01</span>
              <strong>STUDENTS</strong>
              <p>Managing a limited monthly allowance.</p>
            </div>

            <div>
              <span>02</span>
              <strong>YOUNG EARNERS</strong>
              <p>Keeping track of everyday expenses.</p>
            </div>

            <div>
              <span>03</span>
              <strong>SHARED EXPENSES</strong>
              <p>Handling bills paid on behalf of others.</p>
            </div>

            <div>
              <span>04</span>
              <strong>BUDGET-CONSCIOUS USERS</strong>
              <p>Trying to understand and manage spending.</p>
            </div>
          </div>
        </section>

        {/* PRODUCT APPROACH */}

        <section className="montra-section">
          <span className="montra-section-label">
            03 / THE PRODUCT APPROACH
          </span>

          <h2>FROM RECORDING TRANSACTIONS TO TAKING ACTION.</h2>

          <p className="montra-section-intro">
            Montra is organised around three connected stages
            of personal finance management.
          </p>

          <div className="montra-flow">
            {productFlow.map((step, index) => (
              <div className="montra-flow-step" key={step.number}>
                <span>{step.number}</span>
                <strong>{step.title}</strong>
                <p>{step.detail}</p>

                {index < productFlow.length - 1 && (
                  <span className="montra-flow-arrow">→</span>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* FEATURES */}

        <section className="montra-section montra-features">
          <span className="montra-section-label">
            04 / PRODUCT EXPERIENCE
          </span>

          <h2>FUNCTIONS THAT SUPPORT EVERYDAY MONEY MANAGEMENT.</h2>

          <div className="montra-feature-grid">
            {features.map((feature) => (
              <article
                className={`montra-feature-card montra-feature-${feature.color}`}
                key={feature.number}
              >
                <span>FEATURE // {feature.number}</span>
                <div className="montra-feature-graphic">
                  {feature.number}
                </div>

                <h3>{feature.title}</h3>
                <p>{feature.detail}</p>
              </article>
            ))}
          </div>
        </section>

        {/* AI INSIGHTS AND FINANCE SCORE */}

        <section className="montra-section montra-insights-section">
          <span className="montra-section-label">
            05 / MAKING SPENDING EASIER TO UNDERSTAND
          </span>

          <h2>FROM NUMBERS TO A MORE UNDERSTANDABLE PICTURE.</h2>

          <div className="montra-insight-grid">
            <article>
              <span>01 / AI INSIGHTS</span>
              <h3>INTERPRETING FINANCIAL ACTIVITY.</h3>
              <p>
                AI Insights were intended to help users interpret
                their financial activity and understand their
                money-management position.
              </p>
            </article>

            <article>
              <span>02 / FINANCE SCORE</span>
              <h3>A QUICK SIGNAL, NOT A VALIDATED MEASURE.</h3>
              <p>
                The Finance Score provides a quick indication
                within the application. It should not be treated
                as a validated measure of financial health or
                professional financial advice.
              </p>
            </article>
          </div>
        </section>

        {/* SMS TRACKING / IMPLEMENTATION BOUNDARY */}

        <section className="montra-section montra-sms-section">
          <span className="montra-section-label">
            06 / AN IMPORTANT IMPLEMENTATION TRADE-OFF
          </span>

          <h2>THE IDEA WAS AUTOMATIC. THE IMPLEMENTATION WASN'T.</h2>

          <div className="montra-sms-grid">
            <article className="montra-sms-concept">
              <span>PRODUCT CONCEPT</span>
              <h3>SMS-BASED TRANSACTION TRACKING</h3>
              <p>
                The intended idea was to read transaction messages
                and automatically record relevant financial
                activity across payment apps.
              </p>
              <strong>INTENDED CAPABILITY</strong>
            </article>

            <article className="montra-sms-reality">
              <span>IMPLEMENTATION STATUS</span>
              <h3>NOT IMPLEMENTED</h3>
              <p>
                The SMS integration was not completed because
                the required integration involved costs and
                subscription constraints that were outside
                the project's available budget.
              </p>
              <strong>CONCEPTUALISED, NOT SHIPPED</strong>
            </article>
          </div>

          <div className="montra-sms-takeaway">
            A product idea and a shipped feature are not the same
            thing. This distinction matters when communicating
            product capabilities.
          </div>
        </section>

        {/* DESIGN DECISIONS */}

        <section className="montra-section">
          <span className="montra-section-label">
            07 / DESIGN DECISIONS
          </span>

          <h2>REDUCE THE EFFORT BETWEEN SPENDING AND UNDERSTANDING.</h2>

          <div className="montra-decision-list">
            <article>
              <span>DECISION 01</span>
              <div>
                <strong>QUICK TRANSACTION ENTRY</strong>
                <p>
                  Provide a direct way to record income and expenses,
                  with categories and notes.
                </p>
              </div>
            </article>

            <article>
              <span>DECISION 02</span>
              <div>
                <strong>RECURRING EXPENSES</strong>
                <p>
                  Support repeat entries so common expenses do
                  not need to be entered from scratch every time.
                </p>
              </div>
            </article>

            <article>
              <span>DECISION 03</span>
              <div>
                <strong>SPENDING VISIBILITY</strong>
                <p>
                  Bring income, expenses and category-level
                  spending into an understandable view.
                </p>
              </div>
            </article>

            <article>
              <span>DECISION 04</span>
              <div>
                <strong>GOALS AND EXPORT</strong>
                <p>
                  Let users track a savings goal and export
                  expense records for further review.
                </p>
              </div>
            </article>
          </div>
        </section>

        {/* PRODUCT SCREENSHOTS */}

        <section className="montra-section montra-showcase">
          <span className="montra-section-label">
            08 / THE PRODUCT INTERFACE
          </span>

          <h2>THE EXPERIENCE, SCREEN BY SCREEN.</h2>

          <p className="montra-section-intro">
            A closer look at the screens that support everyday
            money management in Montra.
          </p>

          <div className="montra-screens-grid">
            {screenshots.map((screen) => (
              <MontraScreenshot
                key={screen.number}
                {...screen}
              />
            ))}
          </div>
        </section>

        {/* LEARNING */}

        <section className="montra-section montra-learning">
          <span className="montra-section-label">
            09 / WHAT I LEARNED
          </span>

          <h2>MONEY MANAGEMENT IS A HABIT THAT CAN BE BUILT.</h2>

          <p>
            Building Montra helped me understand the difference
            between recording financial activity and helping
            someone make sense of it. AI Insights and the Finance
            Score were intended to make financial information
            easier to understand, while features such as recurring
            entries, goals and exports supported practical actions.
          </p>

          <div className="montra-final-loop">
            <span>TRACK</span>
            <span>→</span>
            <span>UNDERSTAND</span>
            <span>→</span>
            <span>ACT</span>
          </div>
        </section>

      </article>
    </CaseStudyLayout>
  )
}

export default Montra
