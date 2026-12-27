import { useEffect, useState } from 'react'

function TypingText({ text, reducedMotion, onComplete }) {
  const [characterCount, setCharacterCount] = useState(reducedMotion ? text.length : 0)
  const [cursorVisible, setCursorVisible] = useState(!reducedMotion)

  useEffect(() => {
    if (reducedMotion) {
      setCharacterCount(text.length)
      setCursorVisible(false)
      onComplete()
      return undefined
    }

    let index = 0
    let typingInterval
    let cursorTimeout
    const startTimeout = window.setTimeout(() => {
      typingInterval = window.setInterval(() => {
        index += 1
        setCharacterCount(index)

        if (index >= text.length) {
          window.clearInterval(typingInterval)
          cursorTimeout = window.setTimeout(() => setCursorVisible(false), 450)
          onComplete()
        }
      }, 75)
    }, 150)

    return () => {
      window.clearTimeout(startTimeout)
      window.clearInterval(typingInterval)
      window.clearTimeout(cursorTimeout)
    }
  }, [onComplete, reducedMotion, text])

  return (
    <span aria-label={text}>
      <span aria-hidden="true">{text.slice(0, characterCount)}</span>
      {cursorVisible && <span className="typing-cursor" aria-hidden="true" />}
    </span>
  )
}

export default TypingText
