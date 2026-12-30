function ProjectCard({ project }) {
  const hasImages = Array.isArray(project.images) && project.images.length > 0

  return (
    <article className="project-card">
      <div className="project-card-meta">
        <span>PROJECT // {project.number}</span>
        <span className={`project-badge ${project.badgeClass}`}>
          {project.badge}
        </span>
      </div>

      <h3>{project.title}</h3>

      {project.brandImage ? (
        <div className={`project-artwork project-artwork-brand project-brand-${project.visual}`}>
          <img
            src={project.brandImage}
            alt={project.brandImageAlt || `${project.title} logo`}
            loading="lazy"
          />
        </div>
      ) : hasImages ? (
        <div className={`project-artwork project-artwork-images artwork-${project.visual}`}>
          <div className="project-image-main">
            <img
              src={project.images[0]}
              alt={project.imageAlts?.[0] || `${project.title} project screen`}
              loading="lazy"
            />
          </div>
          <div className="project-image-stack">
            {project.images.slice(1, 3).map((image, index) => (
              <div className="project-image-side" key={image}>
                <img
                  src={image}
                  alt={project.imageAlts?.[index + 1] || `${project.title} additional screen ${index + 2}`}
                  loading="lazy"
                />
              </div>
            ))}
          </div>
          <span className="project-artwork-caption">{project.imageLabel}</span>
        </div>
      ) : (
        <div
          className={`project-artwork artwork-${project.visual}`}
          aria-hidden="true"
        >
          <span className="artwork-shape shape-one" />
          <span className="artwork-shape shape-two" />
          <span className="artwork-shape shape-three" />
          <span className="artwork-shape shape-four" />
        </div>
      )}

      <p className="project-category">{project.category}</p>
      <p className="project-description">{project.description}</p>

      <div className="project-tags">
        {project.tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>

      <a className="project-card-link" href={project.href}>
        {project.cta}
      </a>
    </article>
  )
}

export default ProjectCard
