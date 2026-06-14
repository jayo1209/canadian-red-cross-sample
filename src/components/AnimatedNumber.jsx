import { useEffect, useRef, useState } from 'react'
import { useInView } from 'react-intersection-observer'

export default function AnimatedNumber({ value, suffix = '', prefix = '', duration = 2000 }) {
  const [display, setDisplay] = useState(0)
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 })
  const started = useRef(false)

  useEffect(() => {
    if (inView && !started.current) {
      started.current = true
      const numVal = parseFloat(String(value).replace(/[^0-9.]/g, ''))
      const start = performance.now()
      const tick = (now) => {
        const p = Math.min((now - start) / duration, 1)
        const ease = 1 - Math.pow(1 - p, 3)
        setDisplay(+(numVal * ease).toFixed(numVal % 1 !== 0 ? 1 : 0))
        if (p < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    }
  }, [inView, value, duration])

  return (
    <span ref={ref}>
      {prefix}{typeof display === 'number' ? display.toLocaleString() : display}{suffix}
    </span>
  )
}
