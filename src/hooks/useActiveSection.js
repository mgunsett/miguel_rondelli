import { useEffect, useState } from 'react'

// Devuelve el id (con #) de la sección que más ocupa la franja central de la pantalla.
export default function useActiveSection(hrefs) {
  const [active, setActive] = useState(hrefs[0])

  useEffect(() => {
    const ids = hrefs.map((h) => h.slice(1))
    const seen = {}
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { seen[e.target.id] = e.isIntersecting ? e.intersectionRatio : 0 })
      const best = ids.reduce((a, id) => ((seen[id] || 0) > (seen[a] || 0) ? id : a), ids[0])
      setActive(`#${best}`)
    }, { threshold: [0, 0.25, 0.5, 0.75, 1], rootMargin: '-20% 0px -40% 0px' })
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [hrefs])

  return active
}
