import { useEffect, useRef, useState } from 'react'
import { projectSections, sectionElementId } from '../data/projects'
import { getScroller, scrollToElement } from '../utils/scrollToElement'

// Tracks which project section is being read. Listens in the capture phase to catch
// scrolling from either scroller.
function useActiveSection() {
  const [activeSection, setActiveSection] = useState(projectSections[0].id)
  const clickedRef = useRef(false)

  useEffect(() => {
    const updateActiveSection = () => {
      if (clickedRef.current) return

      const { scroller, top } = getScroller()
      const scrollable = scroller.scrollHeight - scroller.clientHeight
      const progress = scrollable > 0 ? scroller.scrollTop / scrollable : 0
      // The reading line moves down with progress so the last short sections can be reached.
      const readingLine = top + progress * scroller.clientHeight

      const current = projectSections.findLast(({ id }) => {
        const element = document.getElementById(sectionElementId(id))
        return element && element.getBoundingClientRect().top <= readingLine
      })
      setActiveSection((current ?? projectSections[0]).id)
    }

    // Keep a clicked section highlighted until the visitor scrolls themselves.
    const releaseClick = () => {
      clickedRef.current = false
    }
    const releaseEvents = ['wheel', 'touchmove', 'pointerdown', 'keydown']

    window.addEventListener('scroll', updateActiveSection, { capture: true, passive: true })
    releaseEvents.forEach((name) => window.addEventListener(name, releaseClick, { passive: true }))

    return () => {
      window.removeEventListener('scroll', updateActiveSection, { capture: true })
      releaseEvents.forEach((name) => window.removeEventListener(name, releaseClick))
    }
  }, [])

  const goToSection = (id) => {
    clickedRef.current = true
    setActiveSection(id)
    // Sections still behind the password lead to the gate instead.
    const element =
      document.getElementById(sectionElementId(id)) ?? document.getElementById('password-gate')
    if (element) scrollToElement(element)
  }

  return [activeSection, goToSection]
}

function ProjectDetails({ project }) {
  const [activeSection, goToSection] = useActiveSection()
  const { role, timeline, tools } = project.caseStudy
  const facts = [
    { label: 'Role', value: role },
    { label: 'Timeline', value: timeline },
    { label: 'Tools', value: tools },
  ].filter((fact) => fact.value)

  return (
    <div className="sidebar-bio sidebar-project">
      <dl className="sidebar-project-facts">
        {facts.map((fact) => (
          <div key={fact.label}>
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>
      <nav className="sidebar-project-contents" aria-label="On this page">
        <h3>On this page</h3>
        <ul>
          {projectSections.map((section) => (
            <li key={section.id}>
              <button
                type="button"
                className={activeSection === section.id ? 'is-active' : undefined}
                aria-current={activeSection === section.id ? 'location' : undefined}
                onClick={() => goToSection(section.id)}
              >
                {section.title}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}

export default ProjectDetails
