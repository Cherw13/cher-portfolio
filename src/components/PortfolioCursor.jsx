import { useEffect, useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import '../styles/portfolio-cursor.css'

function PortfolioCursor() {
  const cursorRef = useRef(null)

  useEffect(() => {
    const hideCursor = () => {
      cursorRef.current?.classList.remove('is-visible', 'is-over-cover')
    }

    const handlePointerMove = (event) => {
      const cursor = cursorRef.current
      const target = event.target instanceof Element ? event.target : null

      if (!cursor || event.pointerType === 'touch' || !target?.closest('.app-shell')) {
        hideCursor()
        return
      }

      const cover = target.closest('.project-preview-cover, .project-preview-text-cover')
      cursor.style.setProperty('--cursor-x', `${event.clientX}px`)
      cursor.style.setProperty('--cursor-y', `${event.clientY}px`)
      cursor.classList.add('is-visible')
      cursor.classList.toggle('is-over-cover', Boolean(cover))
    }

    // The card under the pointer is gone once its project page opens.
    const handleClick = () => cursorRef.current?.classList.remove('is-over-cover')

    window.addEventListener('click', handleClick)
    window.addEventListener('pointermove', handlePointerMove)
    window.addEventListener('pointerleave', hideCursor)
    window.addEventListener('blur', hideCursor)

    return () => {
      window.removeEventListener('click', handleClick)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerleave', hideCursor)
      window.removeEventListener('blur', hideCursor)
    }
  }, [])

  return (
    <div className="portfolio-cursor" ref={cursorRef} aria-hidden="true">
      <span className="portfolio-cursor-label">Check it out</span>
      <ArrowUpRight className="portfolio-cursor-arrow" />
    </div>
  )
}

export default PortfolioCursor
