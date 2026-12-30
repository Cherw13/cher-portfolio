// The content panel scrolls on desktop; the whole document scrolls on small screens.
export function getScroller() {
  const panel = document.querySelector('.content-page-scroll')
  const panelScrolls = panel && getComputedStyle(panel).overflowY === 'auto'

  return panelScrolls
    ? { scroller: panel, top: panel.getBoundingClientRect().top }
    : { scroller: document.documentElement, top: 0 }
}

// scrollIntoView would also nudge the clipped panels around the scroller.
export function scrollToElement(element) {
  const { scroller, top } = getScroller()
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  scroller.scrollTo({
    top: scroller.scrollTop + element.getBoundingClientRect().top - top,
    behavior: reducedMotion ? 'auto' : 'smooth',
  })
}
