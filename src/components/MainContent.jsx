import Introduction from './Introduction'
import AboutPage from './AboutPage'
import ProjectPage from './ProjectPage'
import ContactNote from './ContactNote'
import PageHeader from './PageHeader'
import projects from '../data/projects'

function MainContent({ activePage, theme, onToggleTheme }) {
  const activeProject = projects.find((project) => project.id === activePage)

  return (
    <div className="main-content-stack">
      <main
        className={`content-panel${activePage === 'Home' ? ' is-home-panel' : ''}`}
        aria-label="Portfolio content"
      >
        <PageHeader
          pageTitle={activeProject?.name ?? activePage}
          theme={theme}
          onToggleTheme={onToggleTheme}
        />
        <div className="content-page-scroll">
          {activePage === 'Home' && <Introduction />}
          {activePage === 'About Me' && <AboutPage />}
          {activeProject && <ProjectPage project={activeProject} />}
        </div>
      </main>
      {activePage === 'Home' && <ContactNote />}
    </div>
  )
}

export default MainContent
