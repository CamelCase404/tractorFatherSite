import { useEffect, useRef, useState } from 'react'
import { useCountUp } from '../lib/useCountUp'

interface Props {
  target: number
  suffix?: string
  label: string
}

export default function AnimatedStat({ target, suffix = '', label }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const [started, setStarted] = useState(false)
  const value = useCountUp(target, 1500)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            setStarted(true)
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.3 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div className="stat" ref={ref}>
      <div className="stat__value">
        {started ? value : 0}
        {suffix}
      </div>
      <div className="stat__label">{label}</div>
    </div>
  )
}
