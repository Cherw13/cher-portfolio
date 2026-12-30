import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Eye, EyeOff } from 'lucide-react'
import GateMascot from './GateMascot'
import '../styles/password-gate.css'

const EMAIL_LINK = 'mailto:cherwang5200@gmail.com'
const GLASSES_MS = 1100
const OPEN_MS = 650

// A playful speed bump, not security: the password and the content behind it both ship in
// the site's code, so anything truly confidential must stay out of this project.
//
// `onReveal` fires as the card starts opening and `onOpened` once it is fully closed up.
function PasswordGate({ password, onReveal, onOpened }) {
  const [phase, setPhase] = useState('locked') // locked > success > opening
  const [value, setValue] = useState('')
  const [visible, setVisible] = useState(false)
  const [focused, setFocused] = useState(false)
  const [hasError, setHasError] = useState(false)
  const [attempt, setAttempt] = useState(0)
  const [shaking, setShaking] = useState(false)
  const inputRef = useRef(null)
  const callbacksRef = useRef({})

  useEffect(() => {
    callbacksRef.current = { onReveal, onOpened }
  })

  useEffect(() => {
    if (phase === 'locked') return undefined

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const timer = setTimeout(
      () => {
        if (phase === 'success') {
          setPhase('opening')
          callbacksRef.current.onReveal()
        } else {
          callbacksRef.current.onOpened()
        }
      },
      phase === 'success' ? GLASSES_MS : reducedMotion ? 0 : OPEN_MS,
    )
    return () => clearTimeout(timer)
  }, [phase])

  const handleSubmit = (event) => {
    event.preventDefault()
    if (phase !== 'locked') return

    if (value === password) {
      setHasError(false)
      setPhase('success')
      return
    }

    setHasError(true)
    setShaking(true)
    setAttempt((count) => count + 1)
    inputRef.current.focus()
  }

  const classes = [
    'password-gate',
    `is-${phase}`,
    focused && 'is-focused',
    shaking && 'is-shaking',
  ].filter(Boolean)

  return (
    <section
      className={classes.join(' ')}
      id="password-gate"
      aria-labelledby="password-gate-title"
      inert={phase === 'opening' ? '' : undefined}
    >
      <div className="password-gate-clip">
        <div className="password-gate-content">
          <h2 id="password-gate-title">The rest of the content is under wraps</h2>
          <p className="password-gate-body">
            Type in the password to reveal the full project scope. If you want to hear more about
            my time and work, feel free to <a href={EMAIL_LINK}>email me</a>!
          </p>

          <form className="password-gate-form" onSubmit={handleSubmit} noValidate>
            <div
              className="password-gate-field"
              onAnimationEnd={() => setShaking(false)}
            >
              <label className="password-gate-label" htmlFor="password-gate-input">
                Password
              </label>
              <input
                ref={inputRef}
                id="password-gate-input"
                type={visible ? 'text' : 'password'}
                value={value}
                placeholder="Enter password"
                autoComplete="off"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck="false"
                readOnly={phase !== 'locked'}
                aria-invalid={hasError}
                aria-describedby={hasError ? 'password-gate-error' : undefined}
                onChange={(event) => {
                  setValue(event.target.value)
                  setHasError(false)
                }}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
              />
              <button
                type="button"
                className="password-gate-toggle"
                aria-label={visible ? 'Hide password' : 'Show password'}
                onClick={() => setVisible((current) => !current)}
              >
                {visible ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
              </button>
              <button type="submit" className="password-gate-submit" aria-label="Submit password">
                <span>
                  <ArrowRight aria-hidden="true" />
                </span>
              </button>
            </div>
            <div className="password-gate-error" id="password-gate-error" role="alert">
              {/* A new key per attempt makes screen readers announce repeat errors. */}
              {hasError && (
                <p key={attempt}>
                  That’s not it. Try again or <a href={EMAIL_LINK}>email me</a> for access.
                </p>
              )}
            </div>
          </form>

          <div className="gate-mascot">
            <GateMascot />
          </div>
        </div>
      </div>
    </section>
  )
}

export default PasswordGate
