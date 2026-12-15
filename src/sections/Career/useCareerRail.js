import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'

export const firstYear = (years = '') => parseInt(String(years).match(/\d{4}/)?.[0], 10)

// Estado del carril de etapas: bordes alcanzados, barra de avance, posición de cada año,
// arrastre con el mouse y avance de a una tarjeta. (En touch el scroll es nativo.)
export default function useCareerRail(career) {
  const railRef = useRef(null)
  const rowRef = useRef(null)
  const [edges, setEdges] = useState({ left: false, right: true })
  const [bar, setBar] = useState({ w: 30, x: 0 })
  const [ticks, setTicks] = useState([])
  const [rowW, setRowW] = useState(0)

  const update = useCallback(() => {
    const el = railRef.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    const f = max > 0 ? el.scrollLeft / max : 0
    const w = el.clientWidth / el.scrollWidth
    setEdges({ left: el.scrollLeft > 4, right: el.scrollLeft < max - 4 })
    setBar({ w: w * 100, x: f * (1 / w - 1) * 100 })
  }, [])

  // Regla de años: un año debajo de cada parada
  const measure = useCallback(() => {
    const stops = rowRef.current?.querySelectorAll('[data-stop]') || []
    setRowW(rowRef.current?.scrollWidth || 0)
    setTicks([...stops].map((s, i) => ({ left: s.offsetLeft + s.offsetWidth / 2, year: firstYear(career[i].years) })))
    update()
  }, [career, update])

  useLayoutEffect(() => { measure() }, [measure])

  useEffect(() => {
    const el = railRef.current
    if (!el) return undefined
    let down = false
    let x0 = 0
    let s0 = 0
    let moved = false
    const onDown = (e) => { if (e.pointerType !== 'mouse') return; down = true; moved = false; x0 = e.clientX; s0 = el.scrollLeft }
    const onMove = (e) => {
      if (!down) return
      if (Math.abs(e.clientX - x0) > 4) { moved = true; el.style.scrollSnapType = 'none'; el.style.cursor = 'grabbing' }
      el.scrollLeft = s0 - (e.clientX - x0)
    }
    const onUp = () => { if (!down) return; down = false; el.style.scrollSnapType = ''; el.style.cursor = '' }
    const onClick = (e) => { if (moved) { e.preventDefault(); e.stopPropagation() } }
    el.addEventListener('scroll', update, { passive: true })
    el.addEventListener('pointerdown', onDown)
    el.addEventListener('click', onClick, true)
    window.addEventListener('resize', measure)
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    return () => {
      el.removeEventListener('scroll', update)
      el.removeEventListener('pointerdown', onDown)
      el.removeEventListener('click', onClick, true)
      window.removeEventListener('resize', measure)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
    }
  }, [update, measure])

  // Avanza de a una tarjeta con scrollTo (nunca scrollIntoView, que mueve la página)
  const scrollStep = useCallback((dir) => {
    const el = railRef.current
    const stop = rowRef.current?.querySelector('[data-stop]')
    if (!el || !stop) return
    const next = stop.nextElementSibling
    const step = next ? next.offsetLeft - stop.offsetLeft : stop.offsetWidth
    el.scrollTo({ left: el.scrollLeft + dir * step, behavior: 'smooth' })
  }, [])

  return { railRef, rowRef, edges, bar, ticks, rowW, scrollStep }
}
