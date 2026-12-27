import '../styles/project-page.css'

function ProjectPage({ project }) {
  return (
    <section className="project-page" aria-label={`${project.name} project`}>
      <div className="project-page-heading">
        <div>
          <h2 className="project-page-title">{project.name}</h2>
          <p className="project-page-metadata">{project.metadata}</p>
        </div>
      </div>
      {project.coverText ? (
        <div className="project-page-text-cover" role="img" aria-label={`${project.name} project cover`}>
          <span className="playground-cover-label">{project.coverText}</span>
        </div>
      ) : project.imageSrc ? (
        <img
          className="project-page-cover"
          src={project.imageSrc}
          alt={`${project.name} project cover`}
        />
      ) : (
        <video
          className="project-page-cover"
          aria-label={`${project.name} project cover`}
          autoPlay
          loop
          muted
          playsInline
          poster={project.poster}
          preload="metadata"
        >
          <source src={project.videoSrc} type="video/mp4" />
          Your browser does not support video playback.
        </video>
      )}
    </section>
  )
}

export default ProjectPage
