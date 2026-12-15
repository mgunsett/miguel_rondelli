import { Box, Link, useToken } from '@chakra-ui/react'
import { LiaLaptopCodeSolid } from 'react-icons/lia'
import { coachData } from '../../data/coachData'
import { dtVars } from '../../styles/dtVars'

// Footer · Escudos: una fila con los escudos de su carrera (el club actual a color y
// subrayado en dorado, los demás en gris), y abajo las iniciales, el copyright, la
// firma del desarrollador y el botón para volver arriba.

const shortName = (club) => club.split(/\s+—\s+/)[0]
// Un escudo por club (U. Católica aparece dos veces en la trayectoria)
const CRESTS = coachData.career.filter((c, i, a) => a.findIndex((x) => x.logo === c.logo) === i)

function toTop() {
  if (window.__lenis) window.__lenis.scrollTo(0)
  else window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
}

export default function Footer() {
  const [devCream] = useToken('colors', ['dev.cream'])

  return (
    <Box as="footer" sx={sx}>
      <ul className="cr" aria-label="Clubes de su carrera">
        {CRESTS.map((c, i) => (
          <li key={c.club} className={i === 0 ? 'cur' : ''}>
            <img src={c.logo} alt={shortName(c.club)} loading="lazy" />
            <span className="tt" aria-hidden="true">{shortName(c.club)} · {c.years.replace(/\s/g, '')}</span>
          </li>
        ))}
      </ul>
      <div className="mid">
        <a className="logo" href="#hero" onClick={(e) => { e.preventDefault(); toTop() }} aria-label="Volver al inicio">
          {coachData.initials}<span>_</span>
        </a>
        <span className="cp">© 2026 {coachData.displayName} · DT · Todos los derechos reservados</span>
        <div className="r">
          <Box as="span" fontSize="12px" color="brand.bone" letterSpacing="0.05em">
            Desarrollo Web -{' '}
            <Link
              href="https://matiasgunsett.netlify.app/"
              isExternal
              color="dev.green"
              _hover={{ borderColor: 'rgba(232,213,163,0.44)', color: 'rgba(232,213,163,0.5)' }}
              transition="color 0.3s"
              fontSize="14px"
            >
              Matias Gunsett <LiaLaptopCodeSolid style={{ marginLeft: '4px', display: 'inline-block', verticalAlign: 'middle', fontSize: '20px', color: devCream }} />
            </Link>
          </Box>
          <button type="button" className="up" onClick={toTop} aria-label="Volver arriba">↑</button>
        </div>
      </div>
    </Box>
  )
}

const sx = {
  ...dtVars,
  bg: '#060506',
  borderTop: '1px solid var(--line)',
  '.cr': {
    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'clamp(18px,3.4vw,56px)', p: '34px 60px',
    borderBottom: '1px solid var(--line)', flexWrap: 'wrap', listStyle: 'none',
  },
  '.cr li': { position: 'relative' },
  '.cr img': {
    w: 'clamp(36px,3.6vw,54px)', h: 'clamp(36px,3.6vw,54px)', objectFit: 'contain', filter: 'grayscale(1) brightness(1.2)',
    opacity: 0.55, transition: 'filter .35s var(--ease), opacity .35s var(--ease), transform .35s var(--ease)',
  },
  '.cr li.cur img': { filter: 'none', opacity: 1 },
  '.cr li.cur::after': { content: '""', position: 'absolute', left: '20%', right: '20%', bottom: '-12px', h: '2px', bg: 'var(--acc2)' },
  '.cr .tt': {
    position: 'absolute', bottom: 'calc(100% + 10px)', left: '50%', transform: 'translateX(-50%)', whiteSpace: 'nowrap',
    fontSize: '10px', letterSpacing: '.16em', textTransform: 'uppercase', bg: 'var(--acc2)', color: 'var(--bg)',
    p: '5px 8px', opacity: 0, pointerEvents: 'none', transition: 'opacity .25s var(--ease)',
  },
  '.mid': { display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center', gap: '24px', p: '30px 60px' },
  '.logo': { font: '400 36px/1 var(--disp)', letterSpacing: '.08em', color: 'var(--acc2)' },
  '.logo span': { color: 'var(--acc)' },
  '.cp': { fontSize: '12px', letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--gray)', textAlign: 'center' },
  '.r': { display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '22px', flexWrap: 'wrap' },
  '.up': {
    w: '46px', h: '46px', borderRadius: '50%', border: '1.5px solid var(--acc2)', color: 'var(--acc2)', fontSize: '18px',
    transition: 'transform .3s var(--ease)',
  },
  'a:focus-visible, button:focus-visible': { outline: '2px solid var(--acc)', outlineOffset: '3px' },
  '@media (hover:hover) and (pointer:fine)': {
    '.cr li:hover img': { filter: 'none', opacity: 1, transform: 'translateY(-3px)' },
    '.cr li:hover .tt': { opacity: 1 },
    '.up:hover': { transform: 'translateY(-4px)' },
  },
  '@media (max-width: 820px)': {
    '.cr': { p: '26px 16px', gap: '14px' },
    '.cr img': { w: '34px', h: '34px' },
    '.cr .tt': { display: 'none' },
    '.mid': { gridTemplateColumns: '1fr auto', p: '26px 20px', gap: '18px' },
    '.cp': { gridColumn: '1 / -1', gridRow: 2, textAlign: 'left' },
    '.r': { gridColumn: '1 / -1', gridRow: 3, justifyContent: 'space-between' },
  },
}
