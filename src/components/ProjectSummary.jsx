const placeholderMetrics = Array.from({ length: 3 }, () => ({
  value: '–',
  label: 'Metric coming soon',
}))

function ProjectSummary({ summary, metrics = placeholderMetrics }) {
  return (
    <section className="project-summary" aria-label="Project summary">
      <h2 className="project-small-title">TL;DR</h2>
      <p className={`project-summary-text${summary ? '' : ' is-placeholder'}`}>
        {summary ?? 'Summary coming soon'}
      </p>
      <ul className="project-metrics">
        {metrics.map((metric, index) => (
          <li className="project-metric" key={index}>
            <span className="project-metric-value">{metric.value}</span>
            <span className="project-metric-label">{metric.label}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default ProjectSummary
