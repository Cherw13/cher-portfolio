import { sectionElementId } from '../data/projects'

function TokenIcon({ icon }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icon === 'type' ? (
        <path d="M2 5h12M8 5v14M14 11h8M18 11v8" />
      ) : (
        <>
          <path d="M12 2l8.7 5v10L12 22l-8.7-5V7z" />
          <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
        </>
      )}
    </svg>
  )
}

function ProjectSection({ section, content, revealed = false }) {
  return (
    <section
      className={`project-card project-section${revealed ? ' is-revealed' : ''}`}
      id={sectionElementId(section.id)}
      tabIndex={revealed ? -1 : undefined}
    >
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
                    {area.tokens?.map((token) => (
                      <div className="project-token" key={token.name}>
                        <TokenIcon icon={token.icon} />
                        <strong>{token.name}</strong>
                        <span>{token.value}</span>
                      </div>
                    ))}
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
