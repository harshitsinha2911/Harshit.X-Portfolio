import CaseStudyLayout from '../../components/CaseStudyLayout'

const ASSET = '/Images/masalamind'

const screens = {
  splash: `${ASSET}/01-splash.png`,
  home: `${ASSET}/02-home.png`,
  ingredients: `${ASSET}/03-add-ingredients.png`,
  recipes: `${ASSET}/04-suggested-recipes.png`,
  details: `${ASSET}/05-recipe-details.png`,
  hindi: `${ASSET}/06-hindi-interface.png`,
}

const problems = [
  {
    number: '01',
    title: 'Repetitive meal choices',
    description: 'Falling back on familiar dishes because discovering alternatives takes effort.',
    accent: 'orange',
  },
  {
    number: '02',
    title: 'Underutilised ingredients',
    description: 'Having groceries available but not recognising all the different meals that can be made with them.',
    accent: 'purple',
  },
  {
    number: '03',
    title: 'Budget constraints',
    description: 'Wanting to try something different without constantly spending on additional groceries.',
    accent: 'pink',
  },
]

const pantryItems = ['Paneer', 'Tomato', 'Onion', 'Potato', 'Pulses', 'Eggs']

const productFlow = [
  {
    number: '01',
    title: 'What I Have',
    description: 'Select available ingredients via search or Quick Add and set how many people you are cooking for.',
    note: 'INPUT & SERVINGS',
  },
  {
    number: '02',
    title: 'Understand Input',
    description: 'Structure selected pantry items, scanned ingredients and serving count into a clear cooking context.',
    note: 'CONTEXT MAPPING',
  },
  {
    number: '03',
    title: 'Generate Possibilities',
    description: 'Surface practical recipe recommendations built around groceries already sitting in the kitchen.',
    note: 'RECOMMENDATIONS',
  },
  {
    number: '04',
    title: 'Choose Recipe',
    description: 'Compare options using Cook Score and transparent Available vs. Missing ingredient counts.',
    note: 'SCORE & AVAILABILITY',
  },
  {
    number: '05',
    title: 'Cook',
    description: 'Follow numbered cooking steps with scaled quantities, total time and English/Hindi support.',
    note: 'GUIDED EXECUTION',
  },
]

const coreCapabilities = [
  {
    number: 'CORE 01',
    title: 'Ingredient selection via search & Quick Add',
    description: 'Add available kitchen staples in seconds using instant search or one-tap Quick Add ingredient tiles.',
  },
  {
    number: 'CORE 02',
    title: 'Ingredient-based recipe discovery',
    description: 'Explore meal ideas anchored to the groceries already in your kitchen, breaking repetitive weekly routines.',
  },
  {
    number: 'CORE 03',
    title: 'Hybrid Cook Score & ingredient availability',
    description: 'See a Cook Score alongside clear Available at home and Missing ingredient counts to assess recipe feasibility.',
  },
  {
    number: 'CORE 04',
    title: 'Serving-size selection & quantity adjustment',
    description: 'Choose how many people you are cooking for and adjust ingredient quantities to match the serving size.',
  },
  {
    number: 'CORE 05',
    title: 'Step-by-step guided cooking',
    description: 'Follow clear, numbered cooking instructions designed for quick scanning while preparing a meal.',
  },
  {
    number: 'CORE 06',
    title: 'Cooking time & timer assistance',
    description: 'Check total preparation and cooking time upfront, with step-level timing cues and timer assistance.',
  },
]

const supportingCapabilities = [
  {
    title: 'AI-powered individual ingredient scanning',
    description: 'Identify a single ingredient with the camera as a quick alternative to typing.',
  },
  {
    title: 'AI-powered multiple ingredient scanning',
    description: 'Recognise several groceries in one frame to speed up kitchen check-in.',
  },
  {
    title: 'English / Hindi translation',
    description: 'Switch between EN and हिंदी to read ingredient lists and cooking steps in a familiar language.',
  },
]

const staticLimitations = [
  'A fixed catalogue can leave gaps when users combine everyday regional staples in unexpected ways.',
  'Exact-keyword filters may return no results when a secondary ingredient is missing or named differently.',
  'Pre-authored instructions need additional work to adapt smoothly across serving sizes and languages.',
]

const generativeBenefits = [
  'Generative AI can propose diverse dish possibilities from the ingredients a user has available.',
  'Application-side logic is intended to handle ingredient matching and availability consistently.',
  'The combination aims to provide creative variety without asking AI to invent readiness calculations.',
]

const learnings = [
  {
    title: 'Restraint makes AI more trustworthy:',
    description: 'Pairing generative recipe ideas with deterministic ingredient matching helps prevent contradictory Cook Scores and builds confidence.',
  },
  {
    title: 'Clarity on what is missing matters as much as what matches:',
    description: 'Separating Available at home from Missing ingredients helps cooks decide without surprises during preparation.',
  },
  {
    title: 'Localisation works best as structural parity:',
    description: 'English and Hindi states should share the same layout so bilingual cooking remains familiar and effortless.',
  },
]

const roadmap = [
  { title: 'Smart kitchen inventory', description: 'Persistent pantry tracking across cooking sessions.' },
  { title: 'Grocery reminders', description: 'Gentle restock nudges for frequently missing staples.' },
  { title: 'Nutrition-based recommendations', description: 'Filter suggestions around protein or dietary goals.' },
  { title: 'Meal categories', description: 'Browse dedicated breakfast, lunch and dinner ideas.' },
  { title: 'Mood-based discovery', description: 'Match comfort meals or quick fixes to the moment.' },
]

function SectionLabel({ children, tone = 'light' }) {
  return (
    <div className={`mmv-section-label mmv-label-${tone}`}>
      <span aria-hidden="true" className="mmv-label-mark" />
      <span>{children}</span>
    </div>
  )
}

function ScreenCard({ number, eyebrow, title, description, src, alt, className = '' }) {
  return (
    <figure className={`mmv-screen-card ${className}`}>
      <div className="mmv-screen-card-top">
        <span>{number} / {eyebrow}</span>
        <span>APP SCREEN</span>
      </div>
      <div className="mmv-device-stage">
        <div className="mmv-device-frame">
          <img src={src} alt={alt} loading="lazy" />
        </div>
      </div>
      <figcaption className="mmv-screen-caption">
        <span className="mmv-caption-title">{title}</span>
        <span>{description}</span>
      </figcaption>
    </figure>
  )
}

function MasalaMind() {
  return (
    <CaseStudyLayout
      number="01"
      projectName="MASALAMIND"
      category="PRODUCT DESIGN × AI"
      nextProjectName="MONTRA"
      nextProjectHref="/work/montra"
    >
      <article className="mmv-case-study">
        {/* HERO */}
        <section className="mmv-hero-section">
          <div className="mmv-container mmv-hero-grid">
            <div className="mmv-hero-copy">
              <SectionLabel>CASE STUDY 01 / PRODUCT DESIGN</SectionLabel>
              <p className="mmv-eyebrow">AN INGREDIENT-FIRST COOKING ASSISTANT</p>
              <h1>Masalamind</h1>
              <h2>Your groceries deserve a plot twist.</h2>
              <p className="mmv-hero-description">
                An ingredient-first cooking assistant that helps people break repetitive meal routines by discovering affordable new dishes using ingredients they already have.
              </p>

              <dl className="mmv-meta-grid">
                <div><dt>Category</dt><dd>Food &amp; Cooking</dd></div>
                <div><dt>Platform</dt><dd>Mobile Application</dd></div>
                <div><dt>Focus</dt><dd>Product Design</dd></div>
                <div><dt>Core Experience</dt><dd>Ingredient-first Discovery</dd></div>
              </dl>
            </div>

            <div className="mmv-hero-visual">
              <div className="mmv-figure-heading">
                <span>FIG. 01 / CORE PRODUCT FLOW</span>
                <span>MOBILE UI</span>
              </div>
              <div className="mmv-hero-stage">
                <div className="mmv-hero-phone mmv-hero-phone-back">
                  <img src={screens.recipes} alt="MasalaMind suggested recipes screen" />
                </div>
                <div className="mmv-hero-phone mmv-hero-phone-front">
                  <img src={screens.home} alt="MasalaMind home screen" />
                </div>
              </div>
              <div className="mmv-figure-footer">
                <span>01 HOME → 04 SUGGESTED RECIPES</span>
                <span>ANDROID UI</span>
              </div>
            </div>
          </div>
        </section>

        {/* 02: PROBLEM DISCOVERY */}
        <section className="mmv-section mmv-section-base" id="overview">
          <div className="mmv-container mmv-section-stack">
            <div className="mmv-problem-intro">
              <div className="mmv-problem-copy">
                <SectionLabel>02 / PROBLEM DISCOVERY</SectionLabel>
                <h2>It wasn't about finding recipes. It was about figuring out what else to cook.</h2>
                <div className="mmv-body-stack">
                  <p>The idea behind MasalaMind started with a personal experience of moving away from home and managing everyday cooking independently.</p>
                  <p>Initially, cooking meant figuring out groceries, learning unfamiliar recipes and managing food expenses.</p>
                  <p className="mmv-strong-copy">But another problem gradually became more apparent: even with ingredients already available in the kitchen, everyday meals kept revolving around the same familiar dishes.</p>
                  <p>Trying something different often meant finding a new recipe, purchasing additional groceries and figuring out how to prepare it.</p>
                </div>
              </div>

              <figure className="mmv-context-figure">
                <div className="mmv-figure-heading">
                  <span>FIG. 02 / EVERYDAY CONTEXT</span>
                  <span>KITCHEN REALITY</span>
                </div>
                <div className="mmv-pantry-board" aria-label="Example ingredients already available in a home kitchen">
                  <div className="mmv-pantry-board-intro">
                    <span>WHAT'S ALREADY IN THE KITCHEN?</span>
                    <strong>Everyday ingredients.</strong>
                    <p>A few familiar staples can lead to more than the same familiar meals.</p>
                  </div>
                  <div className="mmv-pantry-items">
                    {pantryItems.map((item, index) => (
                      <span className={`mmv-pantry-item mmv-pantry-item-${index + 1}`} key={item}>{item}</span>
                    ))}
                  </div>
                  <div className="mmv-pantry-board-note">THE OPPORTUNITY: DISCOVER NEW COMBINATIONS BEFORE BUYING MORE.</div>
                </div>
                <figcaption>Same pantry staples. More possibilities to explore.</figcaption>
              </figure>
            </div>

            <div className="mmv-problem-grid">
              {problems.map((problem) => (
                <article className={`mmv-problem-card mmv-accent-${problem.accent}`} key={problem.number}>
                  <div className="mmv-card-topline">
                    <span>{problem.number}</span>
                  </div>
                  <h3>{problem.title}</h3>
                  <p>{problem.description}</p>
                  <span className="mmv-accent-bar" />
                </article>
              ))}
            </div>

            <div className="mmv-insight-banner">
              <span className="mmv-insight-label">KEY INSIGHT</span>
              <p>“The ingredients were already there. The possibilities weren't obvious.”</p>
            </div>

            <div className="mmv-question-wrap">
              <div className="mmv-question-card">
                <div className="mmv-question-heading">
                  <span>CENTRAL DESIGN QUESTION</span>
                </div>
                <p>“How might we help people who cook for themselves break out of repetitive meal routines by discovering affordable new dishes using ingredients they already have?”</p>
              </div>
            </div>
          </div>
        </section>

        {/* 03: WHO IS IT FOR */}
        <section className="mmv-section mmv-section-pink" id="audience">
          <div className="mmv-container mmv-section-stack">
            <div className="mmv-section-heading-block">
              <SectionLabel>03 / WHO IS IT FOR?</SectionLabel>
              <h2>Designed for cooks who already know the basics, but are tired of their own rotation.</h2>
            </div>

            <div className="mmv-audience-grid">
              <article className="mmv-persona-card">
                <div className="mmv-card-dark-heading">
                  <span>PRIMARY USER ARCHETYPE</span>
                </div>
                <div className="mmv-persona-content">
                  <h3>The Routine-Weary Everyday Cook</h3>
                  <p>Budget-conscious students and young professionals living away from home who already cook their own meals, yet keep falling back on the same handful of dishes because discovering new combinations from existing groceries feels like extra work.</p>
                  <dl className="mmv-persona-traits">
                    <div><dt>Kitchen Skill</dt><dd>Already cooks regularly</dd></div>
                    <div><dt>Spending Habit</dt><dd>Budget-conscious</dd></div>
                    <div><dt>Core Friction</dt><dd>Meal fatigue, not skill</dd></div>
                  </dl>
                </div>
              </article>

              <article className="mmv-positioning-card">
                <SectionLabel tone="purple">AUDIENCE POSITIONING</SectionLabel>
                <h3>Not built exclusively for first-time cooks</h3>
                <p>While beginners can still follow the step-by-step instructions, MasalaMind is anchored around people who already manage their own kitchen and groceries. They do not need another culinary textbook. They need a fast way to see fresh possibilities in the ingredients they already bought.</p>
                <div className="mmv-positioning-footer">
                  <strong>Use what is on hand first</strong>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* 04: PRODUCT IDEA */}
        <section className="mmv-section mmv-section-base" id="product-idea">
          <div className="mmv-container mmv-section-stack">
            <div className="mmv-section-heading-block">
              <SectionLabel>04 / THE PRODUCT IDEA</SectionLabel>
              <h2>Flipping the recipe search: start with your kitchen, not a craving.</h2>
              <p className="mmv-section-intro">Instead of asking users to browse endless feeds and then shop for missing groceries, MasalaMind structures the entire journey around five consecutive stages.</p>
            </div>

            <div className="mmv-flow-grid">
              {productFlow.map((step, index) => (
                <article className={`mmv-flow-card ${index === productFlow.length - 1 ? 'mmv-flow-card-final' : ''}`} key={step.number}>
                  <div className="mmv-flow-top"><span>{step.number}</span></div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                  <span className="mmv-flow-note">{step.note}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 05: PRODUCT EXPERIENCE */}
        <section className="mmv-section mmv-section-pink" id="product-experience">
          <div className="mmv-container mmv-section-stack">
            <div className="mmv-section-heading-row">
              <div>
                <SectionLabel>05 / PRODUCT EXPERIENCE</SectionLabel>
                <h2>Core discovery and guided cooking, supported by quick capture and localisation.</h2>
              </div>
              <span className="mmv-side-note">PRIMARY WORKFLOW</span>
            </div>

            <div className="mmv-capability-heading">
              <strong>CORE CAPABILITIES</strong>
              <span>What powers the everyday experience</span>
            </div>
            <div className="mmv-capability-grid">
              {coreCapabilities.map((feature) => (
                <article className="mmv-capability-card" key={feature.number}>
                  <div className="mmv-capability-top"><span>{feature.number}</span></div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                  <span className="mmv-capability-rule" />
                </article>
              ))}
            </div>

            <div className="mmv-capability-heading mmv-support-heading">
              <strong>SUPPORTING CAPABILITIES</strong>
              <span>Accelerators &amp; accessibility</span>
            </div>
            <div className="mmv-support-grid">
              {supportingCapabilities.map((feature, index) => (
                <article className="mmv-support-card" key={feature.title}>
                  <div className="mmv-capability-top"><span>SUPPORTING {String(index + 1).padStart(2, '0')}</span></div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 06: STATIC VS AI */}
        <section className="mmv-section mmv-section-base" id="ai-vs-static">
          <div className="mmv-container mmv-section-stack">
            <div className="mmv-section-heading-block">
              <SectionLabel>06 / STATIC DATABASE VS. GENERATIVE AI</SectionLabel>
              <h2>Why a static recipe catalogue wasn't enough and where AI should stop.</h2>
            </div>

            <div className="mmv-principle-banner">
              <span>GUIDING PRINCIPLE</span>
              <p>“Use AI where flexible generation adds value. Don't use it just for the sake of using AI.”</p>
            </div>

            <div className="mmv-ai-comparison">
              <article className="mmv-ai-card">
                <div className="mmv-ai-card-heading"><h3>Static Recipe Database</h3><span>RIGID LOOKUP</span></div>
                <ul>
                  {staticLimitations.map((item) => <li key={item}><span className="mmv-list-marker" aria-hidden="true" /><p>{item}</p></li>)}
                </ul>
              </article>
              <article className="mmv-ai-card mmv-ai-card-highlight">
                <div className="mmv-ai-card-heading"><h3>Generative AI + Deterministic Logic</h3><span>MASALAMIND MODEL</span></div>
                <ul>
                  {generativeBenefits.map((item) => <li key={item}><span className="mmv-list-marker" aria-hidden="true" /><p>{item}</p></li>)}
                </ul>
              </article>
            </div>
          </div>
        </section>

        {/* 07: IMPLEMENTATION DECISIONS */}
        <section className="mmv-section mmv-section-pink" id="implementation-decisions">
          <div className="mmv-container mmv-section-stack">
            <div className="mmv-section-heading-block">
              <SectionLabel>07 / IMPLEMENTATION DECISIONS</SectionLabel>
              <h2>AI for Generation. Logic for Correctness.</h2>
              <p className="mmv-section-intro">Asking an AI model to guess readiness percentages or track which pantry items are missing introduces subtle contradictions. The architectural intent is to separate creative recipe generation from deterministic application logic so the interface stays grounded and scannable.</p>
            </div>

            <div className="mmv-decision-grid">
              <article className="mmv-decision-card">
                <div className="mmv-decision-card-heading"><span>PROPOSED COOK SCORE LOGIC</span></div>
                <h3>Ingredient-based feasibility, separate from recipe quality</h3>
                <p>The hybrid Cook Score is a proposed product logic that is awaiting full validation, designed to communicate ingredient-based recipe feasibility rather than taste, nutrition or overall recipe quality.</p>
                <ul className="mmv-decision-points">
                  <li>Essential ingredients carry greater weight than supporting pantry staples.</li>
                  <li>Optional additions do not reduce the proposed score.</li>
                </ul>
              </article>
              <article className="mmv-decision-card">
                <div className="mmv-decision-card-heading"><span>MISSING-INGREDIENT PRESENTATION</span></div>
                <h3>Available at home vs. Missing ingredients</h3>
                <p>Instead of burying missing items inside a long paragraph, Recipe Details separates ingredients into two scannable groups: what is already available at home and what is missing, each with quantities scaled to the chosen serving size.</p>
                <div className="mmv-availability-preview">
                  <span><i className="mmv-dot mmv-dot-green" /> Available at home</span>
                  <span><i className="mmv-dot mmv-dot-orange" /> Missing ingredients</span>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* 08: PRODUCT INTERFACE */}
        <section className="mmv-section mmv-section-base" id="product-interface">
          <div className="mmv-container mmv-section-stack">
            <div className="mmv-section-heading-block">
              <SectionLabel>08 / PRODUCT INTERFACE</SectionLabel>
              <h2>Six approved mobile screens from kitchen check-in to bilingual cooking.</h2>
            </div>

            <div className="mmv-showcase-group">
              <div className="mmv-showcase-heading"><span>01–02 / INTRODUCTORY PAIR</span><strong>Arrival &amp; dual entry</strong></div>
              <div className="mmv-showcase-grid mmv-showcase-two">
                <ScreenCard number="01" eyebrow="INTRO & SPLASH" title="Warm Brand Arrival" description="Sets MasalaMind's approachable culinary tone before transitioning into kitchen discovery." src={screens.splash} alt="MasalaMind splash screen with orange gradient and wordmark" />
                <ScreenCard number="02" eyebrow="HOME" title="Start With What's Inside" description="Focuses the user on adding ingredients manually as the primary action, with camera scanning available below." src={screens.home} alt="MasalaMind home screen with Add Ingredients and Scan Ingredients actions" />
              </div>
            </div>

            <div className="mmv-showcase-group">
              <div className="mmv-showcase-heading"><span>03–04 / CORE-FLOW SHOWCASE</span><strong>Ingredient input → Ranked discovery</strong></div>
              <div className="mmv-showcase-grid mmv-showcase-two">
                <ScreenCard number="03" eyebrow="ADD INGREDIENTS" title="Pantry Selection & Serving Size" description="Combines search, one-tap Quick Add tiles, the EN / हिंदी toggle and a compact Cooking for selector above Find recipes." src={screens.ingredients} alt="MasalaMind Add Ingredients screen" />
                <ScreenCard number="04" eyebrow="SUGGESTED RECIPES" title="Cook Score & Live Servings" description="Displays matched dishes with Cook Score badges and keeps the serving-size control aligned beside Recipes for you." src={screens.recipes} alt="MasalaMind Suggested Recipes screen with Cook Score badges" />
              </div>
            </div>

            <div className="mmv-showcase-feature">
              <ScreenCard number="05" eyebrow="RECIPE DETAILS" title="Transparent readiness before you turn on the stove" description="Food photography, Cook Score, a compact metadata strip, scaled ingredient rows and a clear availability split support the decision before cooking." src={screens.details} alt="MasalaMind Recipe Details screen showing Paneer Bhurji, Cook Score 88 percent and ingredient availability" className="mmv-screen-featured" />
              <div className="mmv-showcase-notes">
                <h3>Decision &amp; prep screen</h3>
                <p>Every detail needed to commit to a dish sits together in one scannable view.</p>
                <ul>
                  <li><strong>Four-part metadata:</strong> Total Time, Difficulty, Servings and Meal Type.</li>
                  <li><strong>Clear availability split:</strong> Available at home versus Missing ingredients, with scaled quantities.</li>
                  <li><strong>Single primary CTA:</strong> Start cooking leads into the numbered instructions.</li>
                </ul>
                <div className="mmv-screen-stat"><strong>88%</strong><span>DISPLAYED COOK SCORE<br />PANEER BHURJI · 3 OF 8 ON HAND</span></div>
              </div>
            </div>

            <div className="mmv-showcase-feature mmv-showcase-hindi">
              <div className="mmv-showcase-notes">
                <div className="mmv-showcase-heading mmv-showcase-heading-stack"><span>06 / DEDICATED ACCESSIBILITY SHOWCASE</span><strong>Bilingual kitchen parity</strong></div>
                <h3>Natural Hindi cooking guidance without redesigning the flow</h3>
                <p>Switching to हिंदी in the top navigation translates the recipe title, Cook Score badge, ingredient headings and numbered instructions into conversational Hindi while retaining the same visual hierarchy.</p>
                <ul>
                  <li><strong>Devanagari readability:</strong> Balanced line height and weight for scanning numbered steps mid-cook.</li>
                  <li><strong>Structural parity:</strong> The same layout, hero proportions and fixed bottom CTA across both languages.</li>
                </ul>
              </div>
              <ScreenCard number="06" eyebrow="HINDI INTERFACE" title="Bilingual parity" description="The same guided cooking experience in Hindi." src={screens.hindi} alt="MasalaMind Hindi recipe interface with Devanagari cooking instructions" className="mmv-screen-featured" />
            </div>
          </div>
        </section>

        {/* 09: TECHNOLOGY, LEARNINGS & ROADMAP */}
        <section className="mmv-section mmv-section-yellow" id="stack-and-learnings">
          <div className="mmv-container mmv-section-stack">
            <div className="mmv-section-heading-block">
              <SectionLabel>09 / TECHNOLOGY STACK &amp; LEARNINGS</SectionLabel>
              <h2>Built with a grounded stack, clear takeaways and room to grow.</h2>
            </div>

            <div className="mmv-stack-learning-grid">
              <article className="mmv-stack-card">
                <div className="mmv-card-heading"><strong>APPLICATION TECHNOLOGY STACK</strong></div>
                <dl>
                  <div><dt>Mobile Application</dt><dd>Flutter &amp; Dart</dd></div>
                  <div><dt>AI Generation &amp; Model</dt><dd>OpenRouter API &amp; Google Gemma</dd></div>
                  <div><dt>Application Data Source</dt><dd>Google Sheets</dd></div>
                  <div><dt>Portfolio Case Study</dt><dd>React, Vite &amp; HARSHIT.X design system</dd></div>
                </dl>
              </article>

              <article className="mmv-learning-card">
                <div className="mmv-card-heading"><strong>KEY LEARNINGS</strong></div>
                <ol>
                  {learnings.map((learning, index) => (
                    <li key={learning.title}><span>{String(index + 1).padStart(2, '0')}</span><p><strong>{learning.title}</strong> {learning.description}</p></li>
                  ))}
                </ol>
              </article>
            </div>

            <div className="mmv-roadmap-card">
              <div className="mmv-roadmap-heading">
                <div><span>LIMITATIONS &amp; FUTURE ROADMAP</span><h3>Future possibilities (not currently implemented)</h3></div>
                <span className="mmv-roadmap-tag">CONCEPT HORIZON</span>
              </div>
              <p className="mmv-roadmap-intro">The current MasalaMind concept focuses on ingredient-first discovery, serving-size scaling, Cook Score matching and bilingual guidance. These capabilities represent potential next explorations rather than live features today.</p>
              <div className="mmv-roadmap-grid">
                {roadmap.map((item) => (
                  <article key={item.title}><span>PLANNED CONCEPT</span><h4>{item.title}</h4><p>{item.description}</p></article>
                ))}
              </div>
            </div>
          </div>
        </section>
      </article>
    </CaseStudyLayout>
  )
}

export default MasalaMind
