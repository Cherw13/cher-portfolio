import { sectionElementId } from '../data/projects'

function ProjectSection({ section, content }) {
  return (
    <section className="project-card project-section" id={sectionElementId(section.id)}>
      {content ? (
        <>
          <div className="project-section-intro">
            <div>
              <h2 className="project-small-title">{section.title}</h2>
              <h3 className="project-section-heading">{content.heading}</h3>
            </div>
            <div className="project-section-body">
              {content.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
          {content.areas && (
            <ul className="project-areas">
              {content.areas.map((area) => (
                <li key={area.title}>
                  <div className="project-area-media">
                    {area.image && <img src={area.image} alt={area.imageAlt ?? ''} loading="lazy" />}
                  </div>
                  <h4>{area.title}</h4>
                  <p>{area.description}</p>
                </li>
              ))}
            </ul>
          )}
        </>
      ) : (
        <>
          <h2 className="project-small-title">{section.title}</h2>
          <p className="project-section-placeholder">Coming soon</p>
        </>
      )}
    </section>
  )
}

export default ProjectSection
