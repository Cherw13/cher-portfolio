import { useEffect, useState } from 'react'
import PasswordGate from './PasswordGate'
import ProjectCover from './ProjectCover'
import ProjectSection from './ProjectSection'
import ProjectSummary from './ProjectSummary'
import { projectSections, sectionElementId } from '../data/projects'
import { getScroller, scrollToElement } from '../utils/scrollToElement'
import '../styles/project-page.css'

// Unlocked projects stay open until the site is reloaded.
const unlockedProjects = new Set()

function ProjectSections({ project }) {
  const { passwordGate, sections } = project.caseStudy
  const [gate, setGate] = useState(() =>
    !passwordGate || unlockedProjects.has(project.id) ? 'none' : 'locked',
  ) // locked > opening > opened
  const firstLocked = passwordGate
    ? projectSections.findIndex(({ id }) => id === passwordGate.after) + 1
    : projectSections.length

  // The field is gone once the gate opens, so hand focus to the content it was hiding.
  useEffect(() => {
    if (gate !== 'opened') return
    const section = document.getElementById(sectionElementId(projectSections[firstLocked].id))
    section.focus({ preventScroll: true })
    if (section.getBoundingClientRect().top < getScroller().top) scrollToElement(section)
  }, [gate, firstLocked])

  const renderSection = (section, revealed) => (
    <ProjectSection
      key={section.id}
      section={section}
      content={sections?.[section.id]}
      revealed={revealed}
    />
  )

  return (
    <>
      {projectSections.slice(0, firstLocked).map((section) => renderSection(section, false))}
      {(gate === 'locked' || gate === 'opening') && (
        <PasswordGate
          password={passwordGate.password}
          onReveal={() => {
            unlockedProjects.add(project.id)
            setGate('opening')
          }}
          onOpened={() => setGate('opened')}
        />
      )}
      {gate !== 'locked' &&
        projectSections.slice(firstLocked).map((section) => renderSection(section, gate !== 'none'))}
    </>
  )
}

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
      <ProjectSections key={project.id} project={project} />
    </article>
  )
}

export default ProjectPage
