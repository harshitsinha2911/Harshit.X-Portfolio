
import CaseStudyLayout from '../../components/CaseStudyLayout'

const productFlow = [
  { number: '01', title: 'WHAT I HAVE', detail: 'Start with available ingredients.' },
  { number: '02', title: 'UNDERSTAND INPUT', detail: 'Interpret the ingredients.' },
  { number: '03', title: 'GENERATE POSSIBILITIES', detail: 'Explore recipe options.' },
  { number: '04', title: 'CHOOSE RECIPE', detail: 'Select what to prepare.' },
  { number: '05', title: 'COOK', detail: 'Turn the idea into a meal.' },
]

const screenshots = [
  {
    number: '01',
    title: 'HOME SCREEN',
    detail: 'The starting point of the kitchen assistant.',
  },
  {
    number: '02',
    title: 'ENTER INGREDIENTS',
    detail: 'Add the ingredients already available.',
  },
  {
    number: '03',
    title: 'SUGGESTED RECIPES',
    detail: 'Explore recipes based on available ingredients.',
  },
  {
    number: '04',
    title: 'RECIPE DETAILS',
    detail: 'Review the selected recipe before cooking.',
  },
  {
    number: '05',
    title: 'HINDI INTERFACE',
    detail: 'The application with Hindi language enabled.',
  },
]

function ScreenshotPlaceholder({ number, title, detail }) {
  return (
    <figure className="mm-screenshot-card">
      <div className="mm-screenshot-top">
        <span>SCREEN // {number}</span>
        <span>IMAGE SLOT</span>
      </div>

      <div className="mm-phone-placeholder">
        <div className="mm-phone-top">
          <span>9:41</span>
          <span>● ● ●</span>
        </div>

        <div className="mm-placeholder-content">
          <span className="mm-placeholder-number">{number}</span>
          <strong>APP SCREENSHOT</strong>
          <span>ACTUAL UI IMAGE TO BE ADDED</span>
        </div>

        <div className="mm-phone-bottom" />
      </div>

      <figcaption>
        <strong>{title}</strong>
        <span>{detail}</span>
      </figcaption>
    </figure>
  )
}

function MasalaMind() {
  return (
    <CaseStudyLayout
      number="01"
      projectName="MASALAMIND"
      category="AI × PRODUCT DESIGN"
      nextProjectName="MONTRA"
      nextProjectHref="/work/montra"
    >
      <article className="mm-case-study">

        {/* HERO */}

        <section className="mm-hero">
          <div className="mm-hero-copy">
            <span className="mm-section-label">
              PROJECT 01 / AI × PRODUCT DESIGN
            </span>

            <p className="mm-eyebrow">
              AN INDIAN KITCHEN ASSISTANT
            </p>

            <h1>MASALAMIND<span>.</span></h1>

            <p className="mm-hero-description">
              Discover more meals using the ingredients you
              already have.
            </p>

            <div className="mm-tech-tags">
              <span>FLUTTER</span>
              <span>OPENROUTER API</span>
              <span>GOOGLE GEMINI</span>
              <span>GOOGLE SHEETS</span>
            </div>
          </div>

          <div className="mm-hero-visual">
            <span className="mm-visual-label">
              PRODUCT VISUAL / IMAGE SLOT
            </span>
            <div className="mm-hero-image-placeholder">
              <span>MASALAMIND</span>
              <strong>APP PREVIEW</strong>
              <small>ACTUAL PRODUCT IMAGE TO BE ADDED</small>
            </div>
            <span className="mm-hero-sticker">COOK SOMETHING DIFFERENT ↗</span>
          </div>
        </section>

        {/* PROBLEM DISCOVERY */}

        <section className="mm-section">
          <span className="mm-section-label">
            01 / PROBLEM DISCOVERY
          </span>

          <h2>THE EVERYDAY QUESTION: WHAT SHOULD I COOK TODAY?</h2>

          <div className="mm-two-column">
            <p>
              While living alone in a flat, I often struggled with
              deciding what to cook. I had a limited grocery budget
              and a limited selection of vegetables, cereals and
              masalas.
            </p>

            <p>
              The bigger frustration was repetition. I wanted to
              discover different meals using the ingredients I
              already had instead of repeatedly preparing the same
              dishes or buying new ingredients.
            </p>
          </div>

          <blockquote className="mm-problem-quote">
            HOW MIGHT I HELP PEOPLE LIVING ALONE DISCOVER
            DIFFERENT MEALS USING THE INGREDIENTS THEY ALREADY HAVE?
          </blockquote>

          <div className="mm-insight-strip">
            <span>THE CORE INSIGHT</span>
            <strong>
              The problem wasn't always a lack of ingredients.
              It was a lack of ideas for using them differently.
            </strong>
          </div>
        </section>

        {/* AUDIENCE */}

        <section className="mm-section mm-audience-section">
          <span className="mm-section-label">
            02 / WHO IS IT FOR?
          </span>

          <h2>PEOPLE LIVING ON THEIR OWN.</h2>

          <p className="mm-section-intro">
            People who manage their own cooking and groceries,
            often with limited budgets and ingredients.
          </p>

          <div className="mm-audience-grid">
            <div>
              <span>01</span>
              <strong>STUDENTS</strong>
              <p>Managing meals alongside college routines.</p>
            </div>

            <div>
              <span>02</span>
              <strong>BACHELORS</strong>
              <p>Making everyday food decisions independently.</p>
            </div>

            <div>
              <span>03</span>
              <strong>PG RESIDENTS</strong>
              <p>Working with limited kitchen resources.</p>
            </div>

            <div>
              <span>04</span>
              <strong>PEOPLE LIVING ALONE</strong>
              <p>Looking for variety from available ingredients.</p>
            </div>
          </div>
        </section>

        {/* PRODUCT IDEA */}

        <section className="mm-section">
          <span className="mm-section-label">
            03 / THE PRODUCT IDEA
          </span>

          <h2>TURN EXISTING INGREDIENTS INTO MORE POSSIBILITIES.</h2>

          <p className="mm-section-intro">
            MasalaMind helps users move from knowing what they have
            to exploring what they can cook with it.
          </p>

          <div className="mm-flow">
            {productFlow.map((step, index) => (
              <div className="mm-flow-step" key={step.number}>
                <span className="mm-flow-number">{step.number}</span>
                <strong>{step.title}</strong>
                <p>{step.detail}</p>
                {index < productFlow.length - 1 && (
                  <span className="mm-flow-arrow">↓</span>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* KEY FEATURES */}

        <section className="mm-section mm-features-section">
          <span className="mm-section-label">
            04 / PRODUCT EXPERIENCE
          </span>

          <h2>SMALL FEATURES. PRACTICAL KITCHEN DECISIONS.</h2>

          <div className="mm-feature-grid">

            <article className="mm-feature-card mm-feature-score">
              <span className="mm-feature-number">FEATURE // 01</span>

              <div className="mm-feature-graphic">
                <span>COOK</span>
                <strong>SCORE</strong>
                <small>INGREDIENT AVAILABILITY</small>
              </div>

              <h3>COOK SCORE</h3>

              <p>
                A quick signal showing how many of the recipe's
                required ingredients the user already has versus
                what may need to be purchased.
              </p>

              <span className="mm-feature-note">
                A PRACTICAL RECIPE READINESS SIGNAL
              </span>
            </article>

            <article className="mm-feature-card mm-feature-language">
              <span className="mm-feature-number">FEATURE // 02</span>

              <div className="mm-language-graphic">
                <span className="mm-language-active">ENGLISH</span>
                <span>हिंदी</span>
              </div>

              <h3>HINDI / ENGLISH</h3>

              <p>
                A language toggle that allows users to switch
                between Hindi and English.
              </p>

              <span className="mm-feature-note">
                TWO LANGUAGE OPTIONS
              </span>
            </article>

          </div>
        </section>

        {/* WHY AI */}

        <section className="mm-section mm-ai-section">
          <span className="mm-section-label">
            05 / WHY GENERATIVE AI?
          </span>

          <h2>WHY NOT JUST USE A STATIC RECIPE DATABASE?</h2>

          <p className="mm-section-intro">
            The product idea needed more than retrieving a fixed
            recipe whenever a user entered an ingredient.
          </p>

          <div className="mm-ai-comparison">

            <article className="mm-ai-card mm-static-card">
              <span>APPROACH 01</span>
              <h3>STATIC DATABASE</h3>

              <div className="mm-static-visual">
                <div>INGREDIENTS</div>
                <span>↓</span>
                <div>PREDEFINED RECIPES</div>
              </div>

              <p>
                Returns options from an existing, predefined
                collection of stored recipes.
              </p>
            </article>

            <article className="mm-ai-card mm-generative-card">
              <span>APPROACH 02</span>
              <h3>GENERATIVE AI</h3>

              <div className="mm-generative-visual">
                <div>INGREDIENTS</div>
                <span>↓</span>
                <div>AI INTERPRETATION</div>
                <span>↓</span>
                <div>RECIPE POSSIBILITIES</div>
              </div>

              <p>
                Interprets ingredient combinations and generates
                recipe possibilities beyond a fixed list.
              </p>
            </article>

          </div>

          <div className="mm-ai-takeaway">
            <span>THE DESIGN RATIONALE</span>
            <strong>
              USE AI WHERE FLEXIBLE GENERATION ADDS VALUE.
              DON'T USE IT JUST FOR THE SAKE OF USING AI.
            </strong>
          </div>
        </section>

        {/* IMPLEMENTATION DECISIONS */}

        <section className="mm-section">
          <span className="mm-section-label">
            06 / IMPLEMENTATION DECISIONS
          </span>

          <h2>AI FOR GENERATION. LOGIC FOR CORRECTNESS.</h2>

          <p className="mm-section-intro">
            Not every part of a product needs to be handled by
            a generative model.
          </p>

          <div className="mm-decision-grid">
            <article className="mm-decision-card">
              <span>GENERATIVE AI</span>
              <h3>INTERPRET &amp; GENERATE</h3>
              <p>
                Used for interpreting ingredient combinations and
                generating recipe possibilities.
              </p>
            </article>

            <div className="mm-decision-connector">+</div>

            <article className="mm-decision-card">
              <span>APPLICATION LOGIC</span>
              <h3>EXACT INGREDIENT MATCHING</h3>
              <p>
                Flutter logic uses the available
                <code>widget.userIngredients</code> input for
                deterministic ingredient matching.
              </p>
            </article>
          </div>

          <div className="mm-conditional-card">
            <span>INTERFACE DECISION</span>
            <strong>SHOW MISSING INGREDIENTS WHEN THEY MATTER.</strong>
            <p>
              Missing-ingredient information is presented conditionally,
              keeping the recipe experience focused on what the user
              needs to know.
            </p>
          </div>
        </section>

        {/* APPLICATION SHOWCASE */}

        <section className="mm-section mm-showcase-section">
          <span className="mm-section-label">
            07 / THE PRODUCT INTERFACE
          </span>

          <h2>FROM INGREDIENTS TO RECIPE POSSIBILITIES.</h2>

          <p className="mm-section-intro">
            The actual application screens will be integrated here
            during the asset-integration phase. The screen frames
            and layout are being prepared now.
          </p>

          <div className="mm-screens-grid">
            {screenshots.map((screen) => (
              <ScreenshotPlaceholder
                key={screen.number}
                {...screen}
              />
            ))}
          </div>
        </section>

        {/* TECHNOLOGY */}

        <section className="mm-section mm-stack-section">
          <span className="mm-section-label">
            08 / BUILDING THE PRODUCT
          </span>

          <h2>THE TECHNOLOGY BEHIND THE EXPERIENCE.</h2>

          <div className="mm-stack-grid">
            <div>
              <span>APPLICATION</span>
              <strong>FLUTTER</strong>
            </div>

            <div>
              <span>AI INTEGRATION</span>
              <strong>OPENROUTER API</strong>
            </div>

            <div>
              <span>AI MODEL</span>
              <strong>GOOGLE GEMINI</strong>
            </div>

            <div>
              <span>DATA</span>
              <strong>GOOGLE SHEETS</strong>
            </div>
          </div>
        </section>

        {/* LEARNING */}

        <section className="mm-section mm-learning-section">
          <span className="mm-section-label">
            09 / WHAT I LEARNED
          </span>

          <h2>
            SOME OF THE MOST USEFUL PRODUCT IDEAS COME FROM
            VERY SMALL PROBLEMS IN EVERYDAY LIFE.
          </h2>

          <p>
            MasalaMind started with a personal frustration:
            deciding what to cook using what was already available.
            It taught me to pay attention to recurring everyday
            problems and explore how technology can make those
            decisions easier.
          </p>

          <div className="mm-final-loop">
            <span>WHAT I HAVE</span>
            <span>→</span>
            <span>WHAT I CAN MAKE</span>
            <span>→</span>
            <span>WHAT I CHOOSE</span>
          </div>
        </section>

      </article>
    </CaseStudyLayout>
  )
}

export default MasalaMind
 