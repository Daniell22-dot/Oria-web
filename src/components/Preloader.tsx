import { useState, useEffect } from 'react'

export default function Preloader() {
  const [visible, setVisible] = useState(true)
  const [filledCount, setFilledCount] = useState(0)

  useEffect(() => {
    const letters = ['O', 'R', 'I', 'A']
    const PACE = 2400
    const HOLD = 3000
    const timers: ReturnType<typeof setTimeout>[] = []

    letters.forEach((_, i) => {
      timers.push(setTimeout(() => {
        setFilledCount(i + 1)
      }, 200 + i * PACE))
    })

    timers.push(setTimeout(() => {
      setVisible(false)
    }, 200 + letters.length * PACE + HOLD))

    return () => timers.forEach(clearTimeout)
  }, [])

  if (!visible) return null

  return (
    <div id="preloader" className={filledCount >= 4 ? 'done' : ''}>
      <div style={{ textAlign: 'center' }}>
        <div className="pl-word">
          {['O', 'R', 'I', 'A'].map((char, i) => (
            <span
              key={i}
              className={`pld ${i < filledCount ? 'filled' : ''}`}
              style={{ transitionDelay: `${i * 120}ms` }}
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
