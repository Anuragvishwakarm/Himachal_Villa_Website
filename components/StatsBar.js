'use client'
import { useEffect, useRef, useState } from 'react'

const stats = [
  { num: 6,    suffix: '',    label: 'Private Plots' },
  { num: 74,   suffix: ' sqmt', label: 'Cottage Built Area' },
  { num: 2150, suffix: 'm',   label: 'Altitude (Approx)' },
  { num: 2.40, suffix: ' Cr+', label: 'Starting Price (₹)', decimal: true },
]

function Counter({ target, suffix, decimal }) {
  const [val, setVal] = useState(0)
  const ref = useRef()
  const started = useRef(false)

  useEffect(() => {
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true
        const dur = 1800
        const start = performance.now()
        const tick = now => {
          const p = Math.min((now - start) / dur, 1)
          const ease = 1 - Math.pow(1 - p, 3)
          setVal(decimal ? +(ease * target).toFixed(2) : Math.floor(ease * target))
          if (p < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      }
    }, { threshold: 0.5 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [target, decimal])

  return <span ref={ref}>{decimal ? val.toFixed(2) : val.toLocaleString()}{suffix}</span>
}

export default function StatsBar() {
  return (
    <div className="py-0" style={{ background:'var(--pine)', borderTop:'1px solid rgba(201,168,76,0.2)', borderBottom:'1px solid rgba(201,168,76,0.2)' }}>
      <div className="grid grid-cols-2 md:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className="py-10 px-8 text-center"
            style={{ borderRight: i < stats.length-1 ? '1px solid rgba(201,168,76,0.12)' : 'none' }}
          >
            <div className="font-display text-3xl md:text-4xl mb-2" style={{ color:'var(--gold)' }}>
              <Counter target={s.num} suffix={s.suffix} decimal={s.decimal} />
            </div>
            <div className="eyebrow" style={{ color:'rgba(201,216,216,0.65)', fontSize:'0.62rem' }}>
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
