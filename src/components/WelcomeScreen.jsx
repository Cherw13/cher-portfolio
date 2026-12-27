import { useEffect, useState } from 'react'
import { LottieLight } from 'lottie-react'
import characterAnimation from '../assets/character.json'
import '../styles/welcome-screen.css'

function WelcomeScreen({ onComplete }) {
  const [isExiting, setIsExiting] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handleMotionChange = (event) => setReducedMotion(event.matches)

    motionPreference.addEventListener('change', handleMotionChange)
    return () => motionPreference.removeEventListener('change', handleMotionChange)
  }, [])

  useEffect(() => {
    const exitTimer = window.setTimeout(() => setIsExiting(true), 2500)
    const completeTimer = window.setTimeout(onComplete, 3150)

    return () => {
      window.clearTimeout(exitTimer)
      window.clearTimeout(completeTimer)
    }
  }, [onComplete])

  return (
    <div
      className={`welcome-screen${isExiting ? ' is-exiting' : ''}`}
      aria-label="Welcome"
      aria-live="polite"
    >
      <div className="welcome-content">
        <p className="welcome-message">
          Hello there! I’m Cher who adores miniature, minimalism, and simple design.
        </p>
        <div className="welcome-character" role="img" aria-label="Animated character">
          <LottieLight
            src={characterAnimation}
            className="welcome-animation"
            autoplay={!reducedMotion}
            loop={!reducedMotion}
          />
        </div>
        <div className="welcome-loader" role="status" aria-label="Loading portfolio">
          <span className="welcome-loader-dot" />
          <span className="welcome-loader-dot" />
          <span className="welcome-loader-dot" />
        </div>
      </div>
    </div>
  )
}

export default WelcomeScreen
