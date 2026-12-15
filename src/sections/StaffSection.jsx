import { useRef } from 'react'
import { Box } from '@chakra-ui/react'
import { coachData } from '../data/coachData'
import { secSx } from '../styles/dtVars'
import useReveal from '../hooks/useReveal'

// Staff · Foto de equipo: el recorte del cuerpo técnico completo grande, con STAFF en
// contorno detrás, y al lado la lista de integrantes con su retrato chico (para
// ubicarlos en la foto), rol, nombre y tarea.

export function StaffSection() {
  const ref = useRef(null)
  const on = useReveal(ref, 0.2)

  return (
    <Box as="section" id="cuerpo-tecnico" sx={sx}>
      <div className="sh">
        <div className="k">Cuerpo técnico</div>
        <h2>El equipo detrás del equipo</h2>
      </div>
      <div className={`wrap${on ? ' in' : ''}`} ref={ref}>
        <div className="ph">
          <span className="bg" aria-hidden="true">STAFF</span>
          <img src={coachData.staffImage} alt={`${coachData.name} ${coachData.fullName} junto a su cuerpo técnico`} loading="lazy" />
        </div>
        <div>
          <div className="dt">
            <b>{coachData.displayName}</b>· {coachData.role} · {coachData.currentClub}
          </div>
          <div className="ls">
            {coachData.staff.map((s, i) => (
              <article key={s.name} className="rw" style={{ '--d': `${0.2 + i * 0.08}s` }}>
                <span className="av">
                  <img src={s.avatar || s.photo} alt={`${s.name}, ${s.role.toLowerCase()}`} loading="lazy" />
                </span>
                <span className="r">{s.role}</span>
                <h3>{s.name}</h3>
                <p>{s.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </Box>
  )
}

const sx = {
  ...secSx,
  bg: 'var(--bg2)',
  '.wrap': { display: 'grid', gridTemplateColumns: 'minmax(0,1.15fr) minmax(0,1fr)', gap: '48px', alignItems: 'center' },
  '.ph': { position: 'relative', aspectRatio: '1170/983' },
  '.ph .bg': {
    position: 'absolute', left: 0, right: 0, top: '8%', font: '400 clamp(120px,15vw,240px)/.8 var(--disp)',
    color: 'transparent', WebkitTextStroke: '1.5px rgba(196,30,42,.47)', textAlign: 'center', letterSpacing: '.04em',
  },
  '.ph img': {
    position: 'relative', w: '100%', h: '100%', objectFit: 'contain', objectPosition: '50% 100%',
    opacity: 0, transform: 'translateY(30px)', transition: 'opacity 1s var(--ease), transform 1s var(--ease)',
  },
  '.ph::after': { content: '""', position: 'absolute', left: 0, right: 0, bottom: 0, h: '22%', bg: 'linear-gradient(180deg,transparent,var(--bg2))' },
  '.wrap.in .ph img': { opacity: 1, transform: 'none' },
  '.dt': { display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap', mb: '18px', fontSize: '12px', letterSpacing: '.2em', textTransform: 'uppercase', color: 'var(--gray)' },
  '.dt b': { color: 'var(--ink)', fontWeight: 700 },
  '.ls': { borderTop: '1px solid var(--line)' },
  '.rw': {
    display: 'grid', gridTemplateColumns: '64px 1fr', gap: '4px 18px', alignItems: 'center', p: '18px 0',
    borderBottom: '1px solid var(--line)', opacity: 0, transform: 'translateX(20px)',
    transition: 'opacity .7s var(--ease) var(--d), transform .7s var(--ease) var(--d), background .3s var(--ease)',
  },
  '.wrap.in .rw': { opacity: 1, transform: 'none' },
  '.rw .av': {
    gridRow: '1 / 4', alignSelf: 'start', w: '64px', h: '64px', borderRadius: '50%', overflow: 'hidden',
    bg: '#1C181A', border: '2px solid rgba(196,30,42,.6)', transition: 'border-color .3s var(--ease)',
  },
  '.rw .av img': { w: '100%', h: '100%', objectFit: 'cover' },
  '.rw .r': { fontSize: '11px', fontWeight: 700, letterSpacing: '.22em', textTransform: 'uppercase', color: 'var(--acc2)' },
  '.rw h3': { font: '400 30px/1 var(--disp)', textTransform: 'uppercase', color: 'var(--ink)', transition: 'color .3s' },
  '.rw p': { font: '400 14px/1.5 var(--body)', color: 'var(--gray)' },
  '@media (hover:hover) and (pointer:fine)': {
    '.rw:hover': { bg: 'linear-gradient(90deg,rgba(196,30,42,.12),transparent)' },
    '.rw:hover h3': { color: 'var(--acc2)' },
    '.rw:hover .av': { borderColor: 'var(--acc2)' },
  },
  '@media (prefers-reduced-motion: reduce)': { '.ph img, .rw': { opacity: 1, transform: 'none', transition: 'none' } },
  '@media (max-width: 900px)': {
    '.wrap': { gridTemplateColumns: '1fr', gap: '20px' },
    '.rw': { gridTemplateColumns: '52px 1fr', gap: '2px 14px' },
    '.rw .av': { w: '52px', h: '52px' },
    '.rw h3': { fontSize: '26px' },
  },
}
