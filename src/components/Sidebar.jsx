import { useState } from 'react'
import { FileText } from 'lucide-react'
import NavigationItem from './NavigationItem'
import UserProfile from './UserProfile'
import projects from '../data/projects'
import '../styles/sidebar.css'
import '../styles/portfolio-navigation.css'

function Sidebar({ activePage, onNavigate }) {
  const [projectsExpanded, setProjectsExpanded] = useState(false)
  const projectActive = projects.some((project) => project.id === activePage)

  return (
    <aside className="sidebar" aria-label="Portfolio sidebar">
      <nav className="sidebar-navigation" aria-label="Main navigation">
        <NavigationItem
          label="Home"
          icon="home"
          active={activePage === 'Home'}
          onClick={() => onNavigate('Home')}
        />
        <div className={`project-navigation-group${projectsExpanded ? ' is-expanded' : ''}`}>
          <button
            className={`navigation-item project-navigation-toggle${projectActive ? ' is-active' : ''}`}
            type="button"
            aria-expanded={projectsExpanded}
            aria-label="Projects"
            onClick={() => setProjectsExpanded((isExpanded) => !isExpanded)}
          >
            <FileText className="navigation-icon" aria-hidden="true" />
            <span className="navigation-label">Projects</span>
          </button>
          <div
            className="project-subnavigation-clip"
            aria-hidden={!projectsExpanded}
          >
            <div className="project-subnavigation" aria-label="Project pages">
              {projects.map((project) => (
                <button
                  key={project.id}
                  className={`project-subnavigation-item${activePage === project.id ? ' is-active' : ''}`}
                  type="button"
                  aria-current={activePage === project.id ? 'page' : undefined}
                  tabIndex={projectsExpanded ? 0 : -1}
                  onClick={() => {
                    setProjectsExpanded(false)
                    onNavigate(project.id)
                  }}
                >
                  {project.name}
                </button>
              ))}
            </div>
          </div>
        </div>
        <NavigationItem
          label="About Me"
          icon="document"
          active={activePage === 'About Me'}
          onClick={() => onNavigate('About Me')}
        />
      </nav>
      <div className="sidebar-profile-area">
        <UserProfile activePage={activePage} onNavigate={onNavigate} />
      </div>
    </aside>
  )
}

export default Sidebar
