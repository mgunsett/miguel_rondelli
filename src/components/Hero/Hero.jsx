import { Box, Image } from '@chakra-ui/react'
import MatchTicker from './MatchTicker'
import { coachData, careerTotals } from '../../data/coachData'
import useMatches from '../../hooks/useMatches'
import { dtVars } from '../../styles/dtVars'

// Hero · Split con partidos (opción 5 del rediseño, kit DT).
// Texto a la izquierda (cargo, nombre, club y país, edad / partidos / victorias) y a la derecha
// un panel rojo en diagonal con DT en contorno y el recorte. Abajo, el Zócalo de TV con los partidos.
// Una sola entrada coordinada con CSS (transform + opacity), sin animación si hay movimiento reducido.

const sx = {
  ...dtVars,
  '--sv': '1vh',
  '@supports (height:1svh)': { '--sv': '1svh' },
  position: 'relative', height: 'calc(100 * var(--sv))', minHeight: '640px', overflow: 'hidden',
  display: 'grid', gridTemplateColumns: '1.05fr 1fr', gridTemplateRows: '1fr auto', bg: 'var(--bg2)',
  '.txt': { position: 'relative', zIndex: 5, display: 'flex', flexDirection: 'column', justifyContent: 'center', p: '96px 0 40px 60px' },
  '.pos': { display: 'inline-flex', alignItems: 'center', gap: '10px', alignSelf: 'flex-start', p: '8px 14px 8px 8px', borderRadius: '999px', bg: 'var(--acc-l)', fontSize: '13px', fontWeight: 700, letterSpacing: '.2em', textTransform: 'uppercase', color: 'var(--acc)' },
  '.pos b': { w: '26px', h: '26px', borderRadius: '50%', bg: 'var(--acc2)', color: 'var(--bg)', display: 'grid', placeItems: 'center', fontSize: '12px', letterSpacing: 0 },
  'h1': { mt: '22px', textTransform: 'uppercase', lineHeight: 0.84, fontFamily: 'var(--disp)', fontWeight: 400 },
  'h1 .n1': { display: 'block', fontSize: 'clamp(30px,3.6vw,60px)', color: 'var(--gray)', letterSpacing: '.08em' },
  'h1 .n2': { display: 'block', fontSize: 'clamp(84px,11.5vw,206px)', color: 'var(--acc)', ml: '-.05em', whiteSpace: 'nowrap' },
  '.idr': { display: 'flex', alignItems: 'center', gap: '18px', mt: '20px', fontSize: '13px', fontWeight: 500, letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--ink)' },
  '.idr span': { display: 'flex', alignItems: 'center', gap: '8px' },
  '.idr img': { w: '24px', h: '24px', objectFit: 'contain' },
  '.idr i': { w: '1px', h: '18px', bg: 'var(--line)' },
  '.dt3': { display: 'flex', mt: '26px', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)', alignSelf: 'flex-start' },
  '.dt3 div': { p: '14px 34px 12px 0' },
  '.dt3 div+div': { pl: '22px', borderLeft: '1px solid var(--line)' },
  '.dt3 b': { display: 'block', fontFamily: 'var(--disp)', fontWeight: 400, fontSize: '34px', lineHeight: 1, letterSpacing: '.02em', color: 'var(--acc)' },
  '.dt3 .hl b': { color: 'var(--acc2)' },
  '.dt3 small': { display: 'block', mt: '6px', fontSize: '11px', fontWeight: 600, letterSpacing: '.22em', textTransform: 'uppercase', color: 'var(--gray)' },
  '.vis': { position: 'relative' },
  '.panel': { position: 'absolute', inset: '0 0 0 -8%', bg: 'var(--acc)', clipPath: 'polygon(22% 0,100% 0,100% 100%,0 100%)', overflow: 'hidden', animation: 'hsPn 1.2s var(--ease) both' },
  '.panel::before': { content: 'attr(data-n)', position: 'absolute', right: '-2%', top: '-8%', fontFamily: 'var(--disp)', fontSize: '78vh', lineHeight: 1, color: 'transparent', WebkitTextStroke: '2px rgba(255,255,255,0.15)' },
  '.panel::after': { content: '""', position: 'absolute', left: 0, right: 0, bottom: 0, h: '10px', bg: 'var(--acc2)' },
  '.player': { position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)', h: '90%', w: 'auto', maxW: 'none', zIndex: 3, filter: 'drop-shadow(-24px 20px 40px #00000055)', animation: 'hsPl 1.4s var(--ease) .3s both' },
  '.tk': { gridColumn: '1 / -1', position: 'relative', zIndex: 6, animation: 'hsUp 1s var(--ease) .9s both' },
  '.rv': { animation: 'hsUp 1s var(--ease) both' },
  '@keyframes hsUp': { from: { opacity: 0, transform: 'translateY(28px)' }, to: { opacity: 1, transform: 'none' } },
  '@keyframes hsPn': { from: { transform: 'translateX(30%)', opacity: 0 } },
  '@keyframes hsPl': { from: { opacity: 0, transform: 'translate(-40%,0)' } },
  '@media (max-width:1180px)': { '.txt': { pl: '40px' } },
  '@media (max-width:820px)': {
    gridTemplateColumns: '1fr', gridTemplateRows: 'calc(50 * var(--sv)) auto auto', height: 'auto', minHeight: 0,
    '.vis': { gridRow: 1, position: 'relative' },
    '.panel': { inset: 0, clipPath: 'polygon(0 0,100% 0,100% 84%,0 100%)' },
    '.panel::before': { fontSize: '50vh', right: '-6%' },
    '.panel::after': { display: 'none' },
    '.player': { h: 'auto', w: 'min(100vw,460px)', maxH: '92%', objectFit: 'contain', objectPosition: 'bottom', WebkitMaskImage: 'linear-gradient(#000 78%,transparent)', maskImage: 'linear-gradient(#000 78%,transparent)' },
    '.txt': { gridRow: 2, p: '8px 20px 28px' },
    '.pos': { fontSize: '11px', gap: '8px', letterSpacing: '.14em' },
    'h1': { mt: '14px' }, 'h1 .n1': { fontSize: '6.5vw' }, 'h1 .n2': { fontSize: '22vw' },
    '.idr': { gap: '10px', mt: '12px' },
    '.dt3': { mt: '16px', alignSelf: 'stretch' }, '.dt3 div': { flex: 1, p: '10px 0 9px' }, '.dt3 div+div': { pl: '14px' },
    '.dt3 b': { fontSize: '28px' }, '.dt3 small': { fontSize: '10px', letterSpacing: '.16em' },
    '.tk': { gridRow: 3 },
  },
  '@media (prefers-reduced-motion: reduce)': { '.rv, .panel, .player, .tk': { animation: 'none' } },
}

export default function Hero() {
  const { matches } = useMatches()
  const c = coachData
  return (
    <Box as="section" id="hero" sx={sx}>
      <div className="txt">
        <span className="pos rv" style={{ animationDelay: '.2s' }}><b>{c.roleShort}</b>{c.role}</span>
        <h1>
          <span className="n1 rv" style={{ animationDelay: '.3s' }}>{c.name}</span>
          <span className="n2 rv" style={{ animationDelay: '.4s' }}>{c.fullName}</span>
        </h1>
        <div className="idr rv" style={{ animationDelay: '.5s' }}>
          <span><img src={c.logoCurrentClub} alt="" />{c.currentClub}</span><i />
          <span><img src={c.nationalityFlag} alt="" />{c.nationality}</span>
        </div>
        <div className="dt3 rv" style={{ animationDelay: '.55s' }}>
          <div><b>{c.age}</b><small>Edad</small></div>
          <div><b>{careerTotals.pj}</b><small>Partidos</small></div>
          <div className="hl"><b>{careerTotals.pg}</b><small>Victorias</small></div>
        </div>
      </div>
      <div className="vis">
        <div className="panel" data-n={c.roleShort} />
        <Image className="player" src={c.image} alt={`${c.displayName}, director técnico de ${c.currentClub}, de brazos cruzados`} fetchpriority="high" />
      </div>
      <div className="tk"><MatchTicker last={matches.last} next={matches.next} /></div>
    </Box>
  )
}
