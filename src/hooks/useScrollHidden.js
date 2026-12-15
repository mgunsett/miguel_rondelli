import { useEffect, useState } from 'react'

// true mientras el usuario baja por la página (pasados los primeros 400px); false al subir.
export default function useScrollHidden(after = 400) {
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setHidden(y > last && y > after)
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [after])

  return hidden
}
