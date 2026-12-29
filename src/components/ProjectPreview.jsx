import ProjectCover from './ProjectCover'
import { pageToHash } from '../data/routes'

function ProjectPreview({ project }) {
  return (
    <a
      className="project-preview"
      href={pageToHash(project.id)}
      aria-label={`View ${project.name} project`}
    >
      <ProjectCover project={project} classPrefix="project-preview" />
      <div className="project-preview-info">
        <div className="project-preview-heading">
          <h3 className="project-preview-title">{project.name}</h3>
        </div>
        <p className="project-preview-metadata">{project.metadata}</p>
      </div>
    </a>
  )
}

export default ProjectPreview
