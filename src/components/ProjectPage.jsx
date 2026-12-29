import ProjectCover from './ProjectCover'
import ProjectSection from './ProjectSection'
import ProjectSummary from './ProjectSummary'
import { projectSections } from '../data/projects'
import '../styles/project-page.css'

function ProjectPage({ project, header }) {
  const { caseStudy, wideCover } = project
  const cover = <ProjectCover project={project} classPrefix="project-page" />

  if (!caseStudy) {
    return (
      <article className="project-page" aria-label={`${project.name} project`}>
        {cover}
        <div className="project-page-heading">
          <h2 className="project-page-title">{project.name}</h2>
          <p className="project-page-metadata">{project.metadata}</p>
        </div>
      </article>
    )
  }

  return (
    <article className="project-card-stack" aria-label={`${project.name} project`}>
      <div className="project-card">
        {header}
        <div className="project-page">
          {wideCover ? (
            <div
              className="project-page-wide-cover"
              style={{
                '--cover-background': wideCover.background,
                '--cover-scale': wideCover.scale,
                '--cover-shift': wideCover.shift,
              }}
            >
              {cover}
            </div>
          ) : (
            cover
          )}
          <ProjectSummary summary={caseStudy.summary} metrics={caseStudy.metrics} />
        </div>
      </div>
      {projectSections.map((section) => (
        <ProjectSection
          key={section.id}
          section={section}
          content={caseStudy.sections?.[section.id]}
        />
      ))}
    </article>
  )
}

export default ProjectPage
