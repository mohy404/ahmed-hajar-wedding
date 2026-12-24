import { useMemo } from 'react'

export default function Petals({ count = 18 }) {
  const petals = useMemo(() => Array.from({ length: count }, (_, i) => ({
    left: `${(i * 100) / count + Math.random() * 4}%`,
    size: 9 + Math.random() * 12,
    dur: 12 + Math.random() * 12,
    delay: -Math.random() * 24,
    drift: `${-80 + Math.random() * 160}px`,
  })), [count])
  return (
    <div className="petals" aria-hidden="true">
      {petals.map((p, i) => (
        <span key={i} style={{ left: p.left, width: p.size, height: p.size * 0.6,
          animationDuration: `${p.dur}s`, animationDelay: `${p.delay}s`, '--drift': p.drift }} />
      ))}
    </div>
  )
}
