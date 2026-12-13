import CaseStudyLayout from "../../components/CaseStudyLayout";

export default function PickYourFont() {
  return (
    <CaseStudyLayout
      number="04"
      projectName="PICK YOUR FONT"
      category="TYPOGRAPHY × COMPUTER VISION"
      nextProject={null}
    >
      <section className="pyf-hero">
        <div className="pyf-eyebrow">PROJECT IS STILL IN PROGRESS</div>

        <h1>
          A FONT YOU
          <br />
          <span>CAN'T IDENTIFY?</span>
        </h1>

        <p className="pyf-intro">
          Turning typography in visual references into something identifiable.
          Exploring how computer vision can help people discover typefaces
          they come across in everyday designs.
        </p>

        <div className="pyf-tags">
          <span>PYTHON</span>
          <span>COMPUTER VISION</span>
          <span>DEEP LEARNING</span>
          <span>TYPOGRAPHY</span>
        </div>

        <div className="pyf-hero-visual">
          <div className="pyf-visual-label">01 / THE IDEA</div>
          <div className="pyf-specimen">Aa</div>
          <div className="pyf-visual-caption">
            ONE IMAGE. ONE TYPEFACE TO DISCOVER.
          </div>
        </div>
      </section>

      <section className="pyf-section">
        <div className="pyf-section-label">01 / PROJECT CONTEXT</div>
        <h2>THE PROBLEM ISN'T FINDING GOOD TYPE. IT'S IDENTIFYING IT.</h2>
        <p>
          Sometimes I come across a design or visual reference with a typeface
          I really like. Finding out which font it is can be a slow and
          frustrating process.
        </p>
        <p>
          Pick Your Font explores a simpler approach: use an image as the
          starting point and investigate whether machine learning can help
          identify the typeface.
        </p>
      </section>

      <section className="pyf-section">
        <div className="pyf-section-label">02 / THE PROPOSED EXPERIENCE</div>
        <h2>FROM VISUAL REFERENCE TO FONT DISCOVERY.</h2>

        <div className="pyf-flow">
          <article>
            <span>01</span>
            <h3>UPLOAD IMAGE</h3>
            <p>Start with a visual reference containing typography.</p>
          </article>

          <article>
            <span>02</span>
            <h3>ANALYZE</h3>
            <p>Explore the typography using image-processing techniques.</p>
          </article>

          <article>
            <span>03</span>
            <h3>MATCH</h3>
            <p>Compare visual characteristics against available font data.</p>
          </article>

          <article>
            <span>04</span>
            <h3>DISCOVER</h3>
            <p>Present a likely typeface match for further exploration.</p>
          </article>
        </div>
      </section>

      <section className="pyf-section">
        <div className="pyf-section-label">03 / TECHNICAL EXPLORATION</div>
        <h2>TEACHING A MODEL TO RECOGNIZE TYPOGRAPHY.</h2>
        <p>
          The technical exploration focuses on building labelled font-image
          data and investigating computer-vision approaches for recognizing
          typefaces.
        </p>

        <div className="pyf-tech-grid">
          <article>
            <span>01</span>
            <h3>DATA GENERATION</h3>
            <p>
              Exploring synthetic labelled images generated from available
              font files.
            </p>
          </article>

          <article>
            <span>02</span>
            <h3>IMAGE PROCESSING</h3>
            <p>
              Using image-processing techniques to prepare typography
              samples.
            </p>
          </article>

          <article>
            <span>03</span>
            <h3>MODEL EXPLORATION</h3>
            <p>
              Investigating deep-learning architectures for font recognition.
            </p>
          </article>
        </div>
      </section>

      <section className="pyf-section">
        <div className="pyf-section-label">04 / PROJECT VISUALS</div>
        <h2>THE WORK IN PROGRESS.</h2>
        <div className="pyf-placeholder-grid">
          <div>FONT DATASET / VISUAL 01</div>
          <div>IMAGE PROCESSING / VISUAL 02</div>
          <div>MODEL EXPLORATION / VISUAL 03</div>
        </div>
      </section>

      <section className="pyf-section pyf-learning">
        <div className="pyf-section-label">05 / CURRENT STATUS</div>
        <h2>STILL EXPLORING. STILL BUILDING.</h2>
        <p>
          The project is currently in progress. Model performance, recognition
          accuracy, and the final user experience have not yet been established.
        </p>
        <p>
          The next challenge is to evaluate the approach with a structured
          dataset and determine how reliably it can distinguish between
          visually similar typefaces.
        </p>
      </section>
    </CaseStudyLayout>
  );
}