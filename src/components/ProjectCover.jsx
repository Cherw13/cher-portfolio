import { useEffect, useState } from 'react'

function useReducedMotion() {
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handleMotionChange = (event) => setReducedMotion(event.matches)

    motionPreference.addEventListener('change', handleMotionChange)
    return () => motionPreference.removeEventListener('change', handleMotionChange)
  }, [])

  return reducedMotion
}

// `classPrefix` picks the styling: "project-preview" on Home, "project-page" on a project page.
function ProjectCover({ project, classPrefix }) {
  const reducedMotion = useReducedMotion()
  const { name, coverText, imageSrc, videoSrc, poster } = project

  if (coverText) {
    return (
      <div className={`${classPrefix}-text-cover`} role="img" aria-label={`${name} project cover`}>
        <span className="playground-cover-label">{coverText}</span>
      </div>
    )
  }

  if (imageSrc) {
    return <img className={`${classPrefix}-cover`} src={imageSrc} alt={`${name} project cover`} />
  }

  return (
    <video
      className={`${classPrefix}-cover`}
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

export default ProjectCover
