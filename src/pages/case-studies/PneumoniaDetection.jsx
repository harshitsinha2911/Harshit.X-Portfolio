
import CaseStudyLayout from '../../components/CaseStudyLayout'

const metrics = [
  { value: '96.47%', label: 'ACCURACY' },
  { value: '98.81%', label: 'PRECISION' },
  { value: '96.40%', label: 'RECALL' },
  { value: '99.56%', label: 'AUC' },
]

const modelProgression = [
  {
    number: '01',
    title: 'CUSTOM CNN',
    status: 'INITIAL APPROACH',
    detail:
      'Built and trained a CNN model for pneumonia classification using chest X-ray images.',
  },
  {
    number: '02',
    title: 'DENSENET121',
    status: 'EXPLORED, NOT RETAINED',
    detail:
      'Explored DenseNet121 as an alternative model during development. It was not selected for the final approach.',
  },
  {
    number: '03',
    title: 'RESNET',
    status: 'FINAL MODEL APPROACH',
    detail:
      'Moved to a ResNet-based approach for the final pneumonia classification model.',
  },
]

const technicalWork = [
  {
    number: '01',
    title: 'IMAGE PREPROCESSING',
    detail:
      'Prepared chest X-ray images as inputs for the deep-learning classification workflow.',
  },
  {
    number: '02',
    title: 'MODEL TRAINING',
    detail:
      'Built and trained a CNN-based model and explored alternative architectures.',
  },
  {
    number: '03',
    title: 'MODEL EVALUATION',
    detail:
      'Evaluated model performance using accuracy, precision, recall and AUC.',
  },
]

const visualSlots = [
  {
    number: '01',
    title: 'PROJECT WORKFLOW',
    detail: 'Project architecture and classification workflow visual.',
  },
  {
    number: '02',
    title: 'MODEL PROGRESSION',
    detail: 'Visual evidence of the model development process.',
  },
  {
    number: '03',
    title: 'EVALUATION RESULTS',
    detail: 'Actual evaluation charts or result screenshots.',
  },
]

function PneumoniaVisualPlaceholder({ number, title, detail }) {
  return (
    <figure className="pneumonia-visual-card">
      <div className="pneumonia-visual-label">
        <span>VISUAL // {number}</span>
        <span>IMAGE SLOT</span>
      </div>

      <div className="pneumonia-visual-placeholder">
        <span>{number}</span>
        <strong>{title}</strong>
        <small>ACTUAL PROJECT VISUAL TO BE ADDED</small>
      </div>

      <figcaption>{detail}</figcaption>
    </figure>
  )
}

function PneumoniaDetection() {
  return (
    <CaseStudyLayout
      number="03"
      projectName="PNEUMONIA DETECTION"
      category="MACHINE LEARNING × COMPUTER VISION"
      nextProjectName="PICK YOUR FONT"
      nextProjectHref="/work/pick-your-font"
    >
      <article className="pneumonia-case-study">

        {/* HERO */}

        <section className="pneumonia-hero">
          <div className="pneumonia-hero-copy">
            <span className="pneumonia-label">
              PROJECT 03 / MACHINE LEARNING
            </span>

            <p className="pneumonia-eyebrow">
              DEEP LEARNING × MEDICAL IMAGE CLASSIFICATION
            </p>

            <h1>
              PNEUMONIA
              <span>DETECTION.</span>
            </h1>

            <p className="pneumonia-hero-description">
              A deep-learning project exploring pneumonia
              classification from chest X-ray images using
              convolutional neural networks.
            </p>

            <div className="pneumonia-tags">
              <span>PYTHON</span>
              <span>DEEP LEARNING</span>
              <span>CNN</span>
              <span>RESNET</span>
              <span>OPENCV</span>
            </div>
          </div>

          <div className="pneumonia-hero-visual">
            <span>PROJECT VISUAL / IMAGE SLOT</span>
            <div className="pneumonia-hero-placeholder">
              <strong>IMAGE</strong>
              <span>CLASSIFICATION</span>
              <small>ACTUAL PROJECT VISUAL TO BE ADDED</small>
            </div>
            <span className="pneumonia-sticker">
              CNN × COMPUTER VISION
            </span>
          </div>
        </section>

        {/* PROJECT CONTEXT */}

        <section className="pneumonia-section">
          <span className="pneumonia-label">
            01 / PROJECT CONTEXT
          </span>

          <h2>EXPLORING DEEP LEARNING THROUGH CHEST X-RAY IMAGES.</h2>

          <div className="pneumonia-two-column">
            <p>
              This project was developed as part of my internship
              at the Center of Cybersecurity, NMIT. The work
              focused on building a deep-learning based system
              to classify pneumonia from chest X-ray images.
            </p>

            <p>
              The project involved working with image data,
              developing a CNN-based classification approach,
              exploring model architectures and evaluating
              the resulting model.
            </p>
          </div>

          <div className="pneumonia-context-note">
            <span>PROJECT FOCUS</span>
            <strong>
              Applying computer vision and deep learning to
              an image-classification problem.
            </strong>
          </div>
        </section>

        {/* TECHNICAL WORKFLOW */}

        <section className="pneumonia-section">
          <span className="pneumonia-label">
            02 / TECHNICAL APPROACH
          </span>

          <h2>FROM IMAGE INPUT TO MODEL EVALUATION.</h2>

          <div className="pneumonia-workflow">
            {technicalWork.map((item) => (
              <article key={item.number}>
                <span>{item.number}</span>
                <strong>{item.title}</strong>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
        </section>

        {/* MODEL PROGRESSION */}

        <section className="pneumonia-section pneumonia-progression">
          <span className="pneumonia-label">
            03 / MODEL DEVELOPMENT
          </span>

          <h2>THE MODEL WASN'T A STRAIGHT LINE.</h2>

          <p className="pneumonia-intro">
            The development process involved exploring
            different model architectures before settling
            on the final approach.
          </p>

          <div className="pneumonia-model-grid">
            {modelProgression.map((model) => (
              <article key={model.number}>
                <span>{model.number}</span>
                <small>{model.status}</small>
                <h3>{model.title}</h3>
                <p>{model.detail}</p>
              </article>
            ))}
          </div>

          <div className="pneumonia-progression-line">
            <span>CNN</span>
            <span>→</span>
            <span>DENSENET121</span>
            <span>→</span>
            <span>RESNET</span>
          </div>
        </section>

        {/* EVALUATION */}

        <section className="pneumonia-section pneumonia-evaluation">
          <span className="pneumonia-label">
            04 / MODEL EVALUATION
          </span>

          <h2>MEASURING MODEL PERFORMANCE.</h2>

          <p className="pneumonia-intro">
            The final model was evaluated using multiple
            classification metrics rather than accuracy alone.
          </p>

          <div className="pneumonia-metrics-grid">
            {metrics.map((metric) => (
              <article key={metric.label}>
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </article>
            ))}
          </div>

          <div className="pneumonia-loss">
            <span>REPORTED LOSS</span>
            <strong>0.1128</strong>
          </div>
        </section>

        {/* VISUAL EVIDENCE */}

        <section className="pneumonia-section pneumonia-showcase">
          <span className="pneumonia-label">
            05 / PROJECT VISUALS
          </span>

          <h2>BEHIND THE MODEL.</h2>

          <p className="pneumonia-intro">
            Project screenshots and actual evaluation visuals
            will be integrated during the asset-integration phase.
          </p>

          <div className="pneumonia-visual-grid">
            {visualSlots.map((visual) => (
              <PneumoniaVisualPlaceholder
                key={visual.number}
                {...visual}
              />
            ))}
          </div>
        </section>

        {/* LEARNINGS AND LIMITATIONS */}

        <section className="pneumonia-section">
          <span className="pneumonia-label">
            06 / LEARNINGS & LIMITATIONS
          </span>

          <h2>BUILDING A MODEL IS ALSO ABOUT EVALUATING ITS LIMITS.</h2>

          <div className="pneumonia-learning-grid">
            <article>
              <span>WHAT I LEARNED</span>
              <h3>ITERATION MATTERS.</h3>
              <p>
                Working through different architectures helped
                me understand that model development involves
                experimentation, evaluation and adaptation,
                not just selecting an architecture and training it.
              </p>
            </article>

            <article>
              <span>WHAT THIS PROJECT DOES NOT CLAIM</span>
              <h3>RESEARCH PROJECT, NOT CLINICAL VALIDATION.</h3>
              <p>
                These results represent project-level model
                evaluation. The system was not clinically
                validated or established as a medical diagnostic
                tool.
              </p>
            </article>
          </div>

          <div className="pneumonia-final-statement">
            <span>THE TAKEAWAY</span>
            <strong>
              A useful model is not just trained. It is
              explored, evaluated and understood.
            </strong>
          </div>
        </section>

      </article>
    </CaseStudyLayout>
  )
}

export default PneumoniaDetection
