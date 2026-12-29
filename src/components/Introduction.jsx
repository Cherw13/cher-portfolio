import ProjectPreview from './ProjectPreview'
import projects from '../data/projects'
import '../styles/introduction.css'

function Introduction() {
  return (
    <section className="introduction" aria-label="Selected projects">
      <div className="project-gallery">
        {projects.map((project) => (
          <ProjectPreview key={project.id} project={project} />
        ))}
      </div>
    </section>
  )
}

export default Introduction
