import { useEffect, useRef } from 'react'
import { Box } from '@chakra-ui/react'
import { coachData } from '../data/coachData'
import { secSx, reduceMotion } from '../styles/dtVars'

// Palmarés · Acta: cada logro es un renglón ancho, como un acta. El año en contorno
// gigante, el título, el club, el detalle y su escudo. El destacado lleva una barra
// roja y el año relleno en dorado.

// El escudo sale de la trayectoria: el club del logro con el que empieza un club de career
const logoFor = (club) =>
  coachData.career.find((c) => c.club === club || c.club.startsWith(club) || club.startsWith(c.club))?.logo

export function HonorsSection() {
  const listRef = useRef(null)

  useEffect(() => {
    const rows = [...(listRef.current?.querySelectorAll('.rw') || [])]
    if (reduceMotion()) { rows.forEach((r) => r.classList.add('in')); return }
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
    }), { threshold: 0.2 })
    rows.forEach((r) => io.observe(r))
    return () => io.disconnect()
  }, [])

  return (
    <Box as="section" id="palmares" sx={sx}>
      <div className="sh">
        <div className="k">Logros a nivel club</div>
        <h2>Palmarés</h2>
      </div>
      <div className="ls" ref={listRef}>
        {coachData.honors.map((h, i) => {
          const logo = logoFor(h.club)
          return (
            <article key={h.title} className={`rw${h.featured ? ' ft' : ''}`} style={{ '--d': `${i * 0.08}s` }}>
              <span className="y">{h.year.replace(/ /g, '')}</span>
              <div>
                <h3>{h.title}</h3>
                <div className="cl">{h.club}</div>
              </div>
              <p>{h.detail}</p>
              {logo ? <img src={logo} alt={`Escudo de ${h.club}`} loading="lazy" /> : <span />}
            </article>
          )
        })}
      </div>
    </Box>
  )
}

const sx = {
  ...secSx,
  bg: 'var(--bg2)',
  '.ls': { borderTop: '1px solid var(--line)' },
  '.rw': {
    display: 'grid', gridTemplateColumns: '220px minmax(0,1.1fr) minmax(0,1fr) 64px', gap: '28px', alignItems: 'center',
    p: '26px 0', borderBottom: '1px solid var(--line)', position: 'relative',
    opacity: 0, transform: 'translateY(16px)',
    transition: 'opacity .7s var(--ease) var(--d), transform .7s var(--ease) var(--d)',
  },
  '.rw.in': { opacity: 1, transform: 'none' },
  '.rw .y': {
    font: '400 64px/1 var(--disp)', color: 'transparent', WebkitTextStroke: '1.2px rgba(247,244,238,0.33)',
    whiteSpace: 'nowrap', transition: '-webkit-text-stroke-color .3s',
  },
  '.rw h3': { font: '400 38px/1 var(--disp)', textTransform: 'uppercase', color: 'var(--ink)' },
  '.rw .cl': { fontSize: '12px', fontWeight: 600, letterSpacing: '.2em', textTransform: 'uppercase', color: 'var(--acc2)', mt: '8px' },
  '.rw p': { font: '400 15px/1.55 var(--body)', color: 'var(--gray)' },
  '.rw img': { w: '56px', h: '56px', objectFit: 'contain', justifySelf: 'end' },
  '.rw.ft::before': { content: '""', position: 'absolute', left: '-60px', top: 0, bottom: 0, w: '6px', bg: 'var(--acc)' },
  '.rw.ft .y': { color: 'var(--acc2)', WebkitTextStroke: '0' },
  '@media (hover:hover) and (pointer:fine)': { '.rw:not(.ft):hover .y': { WebkitTextStrokeColor: 'var(--acc2)' } },
  '@media (prefers-reduced-motion: reduce)': { '.rw': { opacity: 1, transform: 'none', transition: 'none' } },
  '@media (max-width: 900px)': {
    '.rw': { gridTemplateColumns: '1fr 48px', gap: '8px 16px', p: '20px 0' },
    '.rw .y': { fontSize: '44px', gridColumn: 1 },
    '.rw img': { gridRow: 1, gridColumn: 2, w: '44px', h: '44px' },
    '.rw > div, .rw p': { gridColumn: '1 / -1' },
    '.rw h3': { fontSize: '30px' },
    '.rw.ft::before': { left: '-20px', w: '4px' },
  },
}
