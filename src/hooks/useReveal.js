import { useEffect, useState } from 'react'

// Devuelve true la primera vez que el elemento entra en pantalla (una sola vez).
// Con prefers-reduced-motion devuelve true de entrada.
export default function useReveal(ref, threshold = 0.2) {
  const [shown, setShown] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  useEffect(() => {
    if (shown || !ref.current) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setShown(true); io.disconnect() }
    }, { threshold })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [ref, threshold, shown])
  return shown
}
