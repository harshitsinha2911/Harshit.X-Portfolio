
function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-card-meta">
        <span>PROJECT // {project.number}</span>
        <span className={`project-badge ${project.badgeClass}`}>
          {project.badge}
        </span>
      </div>

      <h3>{project.title}</h3>

      <div
        className={`project-artwork artwork-${project.visual}`}
        aria-hidden="true"
      >
        <span className="artwork-shape shape-one" />
        <span className="artwork-shape shape-two" />
        <span className="artwork-shape shape-three" />
        <span className="artwork-shape shape-four" />
      </div>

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
