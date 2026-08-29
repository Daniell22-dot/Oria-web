import { useEffect, useState } from 'react'

export default function Preloader() {
  const [visible, setVisible] = useState(true)
  const [lettersFilled, setLettersFilled] = useState(false)

  useEffect(() => {
    const letterTimer = setTimeout(() => setLettersFilled(true), 200)
    const dismissTimer = setTimeout(() => setVisible(false), 10000)

    return () => {
      clearTimeout(letterTimer)
      clearTimeout(dismissTimer)
    }
  }, [])

  if (!visible) return null

  return (
    <div id="preloader" className={lettersFilled ? 'done' : ''}>
      <div style={{ textAlign: 'center' }}>
        <div className="pl-word">
          {['O', 'R', 'I', 'A'].map((char, i) => (
            <span
              key={i}
              className={`pld ${lettersFilled ? 'filled' : ''}`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              {char}
            </span>
          ))}
        </div>
        <div className="pl-glow">Finance · Reimagined</div>
      </div>
    </div>
  )
}
