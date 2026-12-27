import { useEffect, useState } from 'react'
import ProjectPreview from './ProjectPreview'
import projects from '../data/projects'
import '../styles/introduction.css'

function Introduction() {
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handleMotionChange = (event) => {
      setReducedMotion(event.matches)
    }

    motionPreference.addEventListener('change', handleMotionChange)
    return () => motionPreference.removeEventListener('change', handleMotionChange)
  }, [])

  return (
    <section className="introduction" aria-label="Selected projects">
      <div className="project-gallery">
        {projects.map((project) => (
          <ProjectPreview key={project.id} {...project} reducedMotion={reducedMotion} />
        ))}
      </div>
    </section>
  )
}

export default Introduction
