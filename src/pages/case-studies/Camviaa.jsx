import CaseStudyLayout from '../../components/CaseStudyLayout'

const stages = [
  {
    number: '01',
    label: 'ASSESS',
    title: 'Readiness Snapshot',
    detail: 'An initial view of institutional readiness.',
  },
  {
    number: '02',
    label: 'DIAGNOSE',
    title: 'DeepMirror Diagnostic',
    detail: 'A deeper interpretation of priority areas.',
  },
  {
    number: '03',
    label: 'ACT',
    title: '90-Day Action BluePrint',
    detail: 'A structured path towards next steps.',
  },
]

const observations = [
  {
    number: '01',
    title: 'Progress and completion confidence',
    detail:
      'Labels such as “Not saved yet” and a continuation prompt after all questions were answered could leave users uncertain about their progress and next step.',
    image: '/Images/camviaa/01-assessment-progress.png',
    alt: 'Camviaa readiness assessment screen with progress and completion areas highlighted during the review',
  },
  {
    number: '02',
    title: 'CTA visibility and interaction',
    detail:
      'I documented CTA issues, including actions that were not working as expected and a primary hover state where the white label blended into the white background. This made the action harder to recognise and use.',
    image: '/Images/camviaa/02-cta-hierarchy.png',
    alt: 'Camviaa product landing page screenshot used to review the primary call to action and page hierarchy',
  },
  {
    number: '03',
    title: 'CTA repetition and visual congestion',
    detail:
      'The same actions appeared repeatedly across the landing page, sometimes directly one above another. These repeated prompts added to visual density and made it harder to distinguish the primary action from supporting content.',
    image: '/Images/camviaa/03-repeated-ctas.png',
    alt: 'Camviaa landing page screenshot showing repeated calls to action highlighted in the product observation review',
  },
  {
    number: '04',
    title: 'Clarity between assessment steps',
    detail:
      'Action labels such as “Save & next maturity question” could be made more direct, provided the response is saved before the next question opens.',
    image: '/Images/camviaa/04-assessment-action.png',
    alt: 'Camviaa assessment question interface with the save and continue action highlighted',
  },
]

const workstreams = [
  {
    number: '01',
    eyebrow: 'PRODUCT EXPERIENCE',
    title: 'Product observations',
    detail:
      'Reviewed the website and the onboarding-to-assessment journey. Documented non-functional or unclear CTAs, repeated actions, dense sections, progress language and ambiguous next steps, then shared observations to support product improvements.',
    tags: ['PRODUCT WALKTHROUGH', 'UX OBSERVATIONS', 'RECOMMENDATIONS'],
  },
  {
    number: '02',
    eyebrow: 'CREATIVE EXECUTION',
    title: 'Brochures and collateral',
    detail:
      'Independently created brochures and supporting marketing collateral to explain the product, communicate its value and make the journey easier to understand in institutional conversations.',
    tags: ['BROCHURE', 'PRODUCT COMMUNICATION', 'COLLATERAL'],
  },
  {
    number: '03',
    eyebrow: 'CONTENT STRATEGY',
    title: 'LinkedIn strategy and calendar',
    detail:
      'Independently developed the LinkedIn strategy and content calendar, connecting campus-readiness themes with product education and audience-relevant communication.',
    tags: ['LINKEDIN STRATEGY', 'CONTENT CALENDAR', 'EDITORIAL PLANNING'],
  },
  {
    number: '04',
    eyebrow: 'AUDIENCE AND DISTRIBUTION',
    title: 'Institutional outreach',
    detail:
      'Worked on institutional segmentation, target stakeholder identification and direct outreach. Approaches covered email, LinkedIn and calls, with messaging shaped around the role and context of the person being approached.',
    tags: ['SEGMENTATION', 'TARGET PERSONAS', 'EMAIL · LINKEDIN · CALLS'],
  },
  {
    number: '05',
    eyebrow: 'PAID MEDIA CREATIVE',
    title: 'Google Ads creative and copy',
    detail:
      'Collaborated with the founder on Google Ads planning, while taking primary ownership of the ad creative direction, visual assets and descriptions.',
    tags: ['COLLABORATIVE PLANNING', 'AD CREATIVE', 'AD COPY'],
  },
]

const audiences = [
  {
    number: '01',
    title: 'Institutional leadership',
    roles: 'VCs · Pro-VCs · Chairpersons · Trustees · Principals',
    focus: 'A wider view of campus readiness and the priorities that need leadership attention.',
  },
  {
    number: '02',
    title: 'Academic and administrative leaders',
    roles: 'Deans · Directors · Registrars · HODs',
    focus: 'A clearer way to discuss readiness gaps and organise institutional priorities.',
  },
  {
    number: '03',
    title: 'Placement and TPO leaders',
    roles: 'TPOs · Placement Heads',
    focus: 'A way to examine student-readiness and employability-related priorities.',
  },
]

const processSteps = [
  { number: '01', title: 'OBSERVE', detail: 'Review the product journey and identify friction.' },
  { number: '02', title: 'CLARIFY', detail: 'Make the product story and value progression easier to explain.' },
  { number: '03', title: 'EQUIP', detail: 'Create collateral, content and campaign communication.' },
  { number: '04', title: 'REACH', detail: 'Connect with relevant institutional stakeholders through the right channels.' },
]

function CamviaaLabel({ children }) {
  return <span className="cv-label">{children}</span>
}

function Camviaa() {
  return (
    <CaseStudyLayout
      number="03"
      projectName="CAMVIAA"
      category="PRODUCT MARKETING × GROWTH"
      nextProjectName="CAMPUS BITE"
      nextProjectHref="/work/campus-bite"
    >
      <article className="cv-case-study">
        <section className="cv-hero">
          <div className="cv-container cv-hero-grid">
            <div className="cv-hero-copy">
              <CamviaaLabel>CASE STUDY 03 / PRODUCT MARKETING</CamviaaLabel>
              <p className="cv-eyebrow">HIGHER EDUCATION · PRODUCT EXPERIENCE · GROWTH</p>
              <h1>Camviaa<span>.</span></h1>
              <h2>Making a complex product easier to understand and act on.</h2>
              <p className="cv-lead">
                As a Product Marketing Intern at Humppl, I worked on Camviaa, a campus-readiness product for higher-education leaders. My work connected product observations with hands-on marketing execution, from collateral and LinkedIn strategy to institutional outreach and advertising creative.
              </p>

              <dl className="cv-meta-grid">
                <div>
                  <dt>Role</dt>
                  <dd>Product Marketing Intern</dd>
                </div>
                <div>
                  <dt>Organisation</dt>
                  <dd>Humppl</dd>
                </div>
                <div>
                  <dt>Timeline</dt>
                  <dd>12 October 2026 to Present</dd>
                </div>
                <div>
                  <dt>Focus</dt>
                  <dd>Product communication and institutional growth</dd>
                </div>
              </dl>
            </div>

            <div className="cv-hero-visual">
              <div className="cv-visual-heading">
                <span>THE PRODUCT JOURNEY</span>
                <span>ASSESS / DIAGNOSE / ACT</span>
              </div>
              <div className="cv-journey-stack">
                {stages.map((stage) => (
                  <div className={`cv-journey-stage cv-stage-${stage.number}`} key={stage.number}>
                    <span className="cv-stage-number">{stage.number}</span>
                    <div>
                      <span className="cv-stage-label">{stage.label}</span>
                      <strong>{stage.title}</strong>
                      <small>{stage.detail}</small>
                    </div>
                  </div>
                ))}
              </div>
              <p className="cv-visual-note">
                Three connected levels. One progression from an initial view to diagnosis and action planning.
              </p>
            </div>
          </div>
        </section>

        <section className="cv-section cv-context-section">
          <div className="cv-container">
            <div className="cv-section-heading">
              <CamviaaLabel>01 / PRODUCT CONTEXT</CamviaaLabel>
              <h2>A product journey that needed a clear story at every step.</h2>
              <p>
                Camviaa brings campus-readiness assessment, deeper diagnosis and structured action planning into one journey. Its audience includes institutional leaders, academic and administrative decision-makers and placement or TPO leaders. Each group approaches campus readiness from a different responsibility, so the product story needs to make its value and next step easy to understand.
              </p>
            </div>

            <div className="cv-product-levels">
              {stages.map((stage) => (
                <article className="cv-product-level" key={stage.number}>
                  <span>{stage.number} / {stage.label}</span>
                  <h3>{stage.title}</h3>
                  <p>{stage.detail}</p>
                </article>
              ))}
            </div>
            <p className="cv-context-note">
              The product levels describe the assessment, diagnosis and action-planning journey. Programme pathways sit separately as possible interventions informed by institutional needs.
            </p>
          </div>
        </section>

        <section className="cv-section cv-observations-section">
          <div className="cv-container">
            <div className="cv-section-heading cv-section-heading-wide">
              <CamviaaLabel>02 / PRODUCT OBSERVATIONS</CamviaaLabel>
              <h2>Before bringing more people in, understand where the experience creates friction.</h2>
              <p>
                I reviewed the website and the journey from onboarding through completion of the free Readiness Snapshot. The review focused on clarity, confidence, effort and guidance, then translated the observations into recommendations for the product team.
              </p>
            </div>

            <div className="cv-observation-grid">
              {observations.map((item) => (
                <figure className="cv-observation-card" key={item.number}>
                  <div className="cv-observation-image">
                    <img src={item.image} alt={item.alt} loading="lazy" />
                  </div>
                  <figcaption>
                    <span>{item.number} / OBSERVATION</span>
                    <h3>{item.title}</h3>
                    <p>{item.detail}</p>
                  </figcaption>
                </figure>
              ))}
            </div>

            <div className="cv-method-note">
              <strong>Review method</strong>
              <p>
                These findings came from a screenshot-led walkthrough and desk review. They describe observed risks and recommendations, not measured usability-test results or a full QA certification. Product implementation remained with the product team. My contribution was identifying, documenting and communicating the friction points.
              </p>
            </div>
          </div>
        </section>

        <section className="cv-section cv-work-section">
          <div className="cv-container">
            <div className="cv-section-heading">
              <CamviaaLabel>03 / MY CONTRIBUTION</CamviaaLabel>
              <h2>From product observations to marketing execution.</h2>
              <p>
                My role moved across product communication, creative production and outreach. Some workstreams were independently owned, while paid advertising planning was collaborative with the founder.
              </p>
            </div>

            <div className="cv-workstream-list">
              {workstreams.map((item) => (
                <article className="cv-workstream-card" key={item.number}>
                  <span className="cv-workstream-number">{item.number}</span>
                  <div className="cv-workstream-main">
                    <span className="cv-workstream-eyebrow">{item.eyebrow}</span>
                    <h3>{item.title}</h3>
                    <p>{item.detail}</p>
                    <div className="cv-workstream-tags">
                      {item.tags.map((tag) => <span key={tag}>{tag}</span>)}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="cv-section cv-audience-section">
          <div className="cv-container">
            <div className="cv-section-heading">
              <CamviaaLabel>04 / AUDIENCE AND OUTREACH</CamviaaLabel>
              <h2>One product. Different institutional conversations.</h2>
              <p>
                I worked on identifying the people involved in institutional decisions and shaping how we approached them. The stakeholder groups below formed the working segmentation for outreach. They are not presented as personas validated through formal customer interviews.
              </p>
            </div>

            <div className="cv-audience-grid">
              {audiences.map((audience) => (
                <article className="cv-audience-card" key={audience.number}>
                  <span>{audience.number} / STAKEHOLDER GROUP</span>
                  <h3>{audience.title}</h3>
                  <strong>{audience.roles}</strong>
                  <p>{audience.focus}</p>
                </article>
              ))}
            </div>

            <div className="cv-channel-panel">
              <div>
                <span>EMAIL</span>
                <p>Introduce the product with a relevant context and one clear next step.</p>
              </div>
              <div>
                <span>LINKEDIN</span>
                <p>Build familiarity and open a relevant conversation with institutional stakeholders.</p>
              </div>
              <div>
                <span>CALLS</span>
                <p>Add context directly and understand whether a follow-up would be useful.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="cv-section cv-process-section">
          <div className="cv-container">
            <div className="cv-section-heading">
              <CamviaaLabel>05 / WORKING APPROACH</CamviaaLabel>
              <h2>A connected process, not isolated marketing tasks.</h2>
            </div>

            <div className="cv-process-grid">
              {processSteps.map((step) => (
                <article className="cv-process-step" key={step.number}>
                  <span>{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.detail}</p>
                </article>
              ))}
            </div>

            <div className="cv-learning-block">
              <span>WHAT THIS WORK TAUGHT ME</span>
              <p>
                Product marketing starts with understanding the product experience. Clear communication, relevant creative and thoughtful distribution work together. The message that reaches an institutional leader should connect to a product journey that is equally clear once they arrive.
              </p>
            </div>
          </div>
        </section>
      </article>
    </CaseStudyLayout>
  )
}

export default Camviaa
