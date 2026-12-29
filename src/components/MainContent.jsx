import { useEffect, useRef } from 'react'
import Introduction from './Introduction'
import AboutPage from './AboutPage'
import ProjectPage from './ProjectPage'
import ContactNote from './ContactNote'
import PageHeader from './PageHeader'
import projects from '../data/projects'

function MainContent({ activePage, theme, onToggleTheme }) {
  const activeProject = projects.find((project) => project.id === activePage)
  const isCaseStudy = Boolean(activeProject?.caseStudy)
  const panelRef = useRef(null)

  // On small screens the whole document scrolls, so bring a newly opened page back into view.
  useEffect(() => {
    if (panelRef.current.getBoundingClientRect().top < 0) {
      panelRef.current.scrollIntoView()
    }
  }, [activePage])

  const header = (
    <PageHeader
      pageTitle={activeProject?.name ?? activePage}
      theme={theme}
      onToggleTheme={onToggleTheme}
    />
  )

  return (
    <div className="main-content-stack">
      <main
        ref={panelRef}
        className={`content-panel${activePage === 'Home' ? ' is-home-panel' : ''}${isCaseStudy ? ' is-card-stack' : ''}`}
        aria-label="Portfolio content"
      >
        {/* Case studies split into cards, so the header moves into the first card. */}
        {!isCaseStudy && header}
        <div className="content-page-scroll" key={activePage}>
          {activePage === 'Home' && <Introduction />}
          {activePage === 'About Me' && <AboutPage />}
          {activeProject && <ProjectPage project={activeProject} header={header} />}
        </div>
      </main>
      {activePage === 'Home' && <ContactNote />}
    </div>
  )
}

export default MainContent
