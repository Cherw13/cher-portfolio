import projects from './projects'

// Pages live in the URL hash (e.g. #/coach-connect) so they can be linked to
// and refreshed on any static host without server configuration.
export function pageToHash(page) {
  if (page === 'Home') return '#/'
  if (page === 'About Me') return '#/about'
  return `#/${page}`
}

export function hashToPage(hash) {
  const slug = hash.replace(/^#\/?/, '')
  if (slug === 'about') return 'About Me'
  return projects.some((project) => project.id === slug) ? slug : 'Home'
}
