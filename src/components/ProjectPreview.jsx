function ProjectPreview({
  name,
  metadata,
  coverText,
  videoSrc,
  imageSrc,
  poster,
  reducedMotion,
}) {
  return (
    <figure className="project-preview" aria-label={`${name} project preview`}>
      {projectCover(name, { coverText, imageSrc, videoSrc, poster, reducedMotion })}
      <figcaption className="project-preview-info">
        <div className="project-preview-heading">
          <h3 className="project-preview-title">{name}</h3>
        </div>
        <p className="project-preview-metadata">{metadata}</p>
      </figcaption>
    </figure>
  )
}

function projectCover(name, { coverText, imageSrc, videoSrc, poster, reducedMotion }) {
  if (coverText) {
    return (
      <div className="project-preview-text-cover" role="img" aria-label={`${name} project cover`}>
        <span className="playground-cover-label">{coverText}</span>
      </div>
    )
  }

  if (imageSrc) {
    return <img className="project-preview-cover" src={imageSrc} alt={`${name} project cover`} />
  }

  return (
    <video
      className="project-preview-cover"
      aria-label={`${name} cover video`}
      autoPlay={!reducedMotion}
      loop={!reducedMotion}
      muted
      playsInline
      poster={poster}
      preload="metadata"
    >
      <source src={videoSrc} type="video/mp4" />
      Your browser does not support video playback.
    </video>
  )
}

export default ProjectPreview
