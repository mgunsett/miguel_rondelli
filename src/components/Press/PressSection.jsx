import { useRef } from 'react'
import { Box } from '@chakra-ui/react'
import { coachData } from '../../data/coachData'
import { secSx } from '../../styles/dtVars'
import useReveal from '../../hooks/useReveal'

// Prensa · Nota destacada: la primera nota grande con foto de fondo y las demás al
// costado, apiladas. Toda la tarjeta es el link a la nota.

export default function PressSection() {
  const ref = useRef(null)
  const on = useReveal(ref, 0.15)
  const [featured, ...rest] = coachData.press || []
  if (!featured) return null

  const label = (n) => `Leer en ${n.media}: ${n.title}`
  const Source = ({ n }) => (
    <div className="src">
      <img src={n.logo} alt="" />
      {n.media}
      {n.date && <span>· {n.date}</span>}
    </div>
  )

  return (
    <Box as="section" id="prensa" sx={sx}>
      <div className="sh">
        <div className="k">En los medios</div>
        <h2>Prensa</h2>
      </div>
      <div className={`g${on ? ' in' : ''}${rest.length ? '' : ' one'}`} ref={ref}>
        <a className="big" href={featured.url} target="_blank" rel="noopener noreferrer" aria-label={label(featured)} style={{ '--d': '0s', gridRow: rest.length ? `span ${rest.length}` : undefined }}>
          {coachData.pressImage && <img className="ph" src={coachData.pressImage} alt="" loading="lazy" />}
          <span className="lbl">Nota destacada</span>
          <Source n={featured} />
          <h3>{featured.title}</h3>
          {featured.summary && <p>{featured.summary}</p>}
          <span className="go">Leer la nota ↗</span>
        </a>
        {rest.map((n, i) => (
          <a key={n.url} className="sm" href={n.url} target="_blank" rel="noopener noreferrer" aria-label={label(n)} style={{ '--d': `${(i + 1) * 0.1}s` }}>
            <Source n={n} />
            <h3>{n.title}</h3>
            <span className="go">Leer ↗</span>
          </a>
        ))}
      </div>
    </Box>
  )
}

const sx = {
  ...secSx,
  '.g': { display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '12px' },
  '.g.one': { gridTemplateColumns: '1fr' },
  '.g a': {
    position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', overflow: 'hidden',
    color: 'var(--ink)', bg: 'var(--bg2)', p: '28px', minH: '260px',
    opacity: 0, transform: 'translateY(24px)',
    transition: 'opacity .8s var(--ease) var(--d), transform .8s var(--ease) var(--d), background .3s var(--ease)',
  },
  '.g.in a': { opacity: 1, transform: 'none' },
  '.g a:focus-visible': { outline: '2px solid var(--acc2)', outlineOffset: '2px' },
  '.big': { minH: 'clamp(520px,44vw,640px) !important', p: '40px !important' },
  '.big .ph': {
    position: 'absolute', inset: 0, w: '100%', h: '100%', objectFit: 'cover', objectPosition: '50% 20%',
    transition: 'transform .9s var(--ease)',
  },
  '.big::after': {
    content: '""', position: 'absolute', inset: 0,
    bg: 'linear-gradient(0deg,#0B0A0B 8%,rgba(11,10,11,.6) 45%,transparent 75%)',
  },
  '.big > *:not(.ph)': { position: 'relative', zIndex: 1 },
  '.src': { display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap', fontSize: '12px', fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase' },
  '.src img': { w: '38px', h: '38px', borderRadius: '8px', objectFit: 'cover', flexShrink: 0 },
  '.src span': { color: 'var(--gray)', fontWeight: 400, whiteSpace: 'nowrap' },
  '.big .lbl': {
    position: 'absolute !important', top: '28px', left: '28px', bg: 'var(--acc2)', color: 'var(--bg)',
    fontSize: '11px', fontWeight: 700, letterSpacing: '.2em', textTransform: 'uppercase', p: '8px 12px',
  },
  '.big h3': { mt: '18px', font: '400 clamp(30px,3.4vw,52px)/1 var(--disp)', textTransform: 'uppercase', maxW: '18ch' },
  '.big p': { mt: '14px', font: '400 15px/1.5 var(--body)', color: '#d9d4cb', maxW: '48ch' },
  '.sm': { border: '1px solid var(--line)' },
  '.sm h3': { mt: '14px', font: '400 clamp(20px,1.8vw,28px)/1.08 var(--disp)', textTransform: 'uppercase', letterSpacing: '.01em' },
  '.go': { mt: '18px', fontSize: '11px', fontWeight: 700, letterSpacing: '.18em', textTransform: 'uppercase', color: 'var(--acc2)' },
  '@media (hover:hover) and (pointer:fine)': {
    '.big:hover .ph': { transform: 'scale(1.04)' },
    '.sm:hover': { bg: '#1f1a1c' },
  },
  '@media (prefers-reduced-motion: reduce)': { '.g a': { opacity: 1, transform: 'none', transition: 'none' } },
  '@media (max-width: 820px)': {
    '.g': { gridTemplateColumns: '1fr' },
    '.big': { gridRow: 'auto !important', minH: '480px !important', p: '24px !important' },
    '.big .lbl': { top: '18px', left: '18px' },
    '.g a': { minH: '200px', p: '22px' },
  },
}
