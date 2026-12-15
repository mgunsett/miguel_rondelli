import { useEffect, useState } from 'react'

// Cuenta de 0 al valor cuando run pasa a true. Respeta los decimales del valor.
export default function CountUp({ value, run, duration = 1200 }) {
  const raw = String(value)
  const to = parseFloat(raw)
  const dec = (raw.split('.')[1] || '').length
  const [v, setV] = useState(run ? to : 0)
  useEffect(() => {
    if (!run || Number.isNaN(to)) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setV(to); return }
    let raf
    const t0 = performance.now()
    const tick = (t) => {
      const k = Math.min(1, (t - t0) / duration)
      setV(to * (1 - Math.pow(1 - k, 3)))
      if (k < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [run, to, duration])
  if (Number.isNaN(to)) return raw
  return v.toFixed(dec)
}
