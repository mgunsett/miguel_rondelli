import { useRef } from 'react'
import { Box } from '@chakra-ui/react'
import { FaInstagram } from 'react-icons/fa'
import { coachData } from '../../data/coachData'
import { secSx } from '../../styles/dtVars'
import useReveal from '../../hooks/useReveal'

// Contacto · Tarjetas grandes: 2x2 y toda la tarjeta es el link. Arriba las redes
// (Instagram y Transfermarkt), abajo la representación (en dorado) y el marketing.
// De fondo, el logo de cada una en gris y tenue.

function buildCards() {
  const ig = coachData.socialMedia.find((s) => s.label === 'Instagram')
  const tm = coachData.socialMedia.find((s) => s.label === 'TransferMarkt')
  const [rep, mkt] = coachData.contact
  const first = coachData.name.charAt(0) + coachData.name.slice(1).toLowerCase()
  return [
    ig && { role: `Directo con ${first}`, name: 'Instagram', sub: ig.handle, url: ig.url, icon: FaInstagram },
    tm && { role: 'Ficha profesional', name: 'Transfermarkt', sub: 'Trayectoria y récord como DT', url: tm.url, img: tm.image },
    rep && { role: rep.title, name: rep.label, sub: `${rep.handle} · Clubes y propuestas deportivas`, url: rep.url, img: rep.image, hl: true },
    mkt && { role: mkt.title, name: mkt.label, sub: `${mkt.handle} · Marcas, prensa y acciones comerciales`, url: mkt.url, img: mkt.image },
  ].filter(Boolean)
}

const Logo = ({ c }) => (c.icon ? <c.icon aria-hidden="true" /> : <img src={c.img} alt="" />)

export default function ContactSection() {
  const ref = useRef(null)
  const on = useReveal(ref, 0.15)
  const cards = buildCards()

  return (
    <Box as="section" id="contact" sx={sx}>
      <div className="sh">
        <div className="k">Hablemos</div>
        <h2>Contacto</h2>
      </div>
      <div className={`g${on ? ' in' : ''}`} ref={ref}>
        {cards.map((c, i) => (
          <a key={c.name} className={c.hl ? 'hl' : ''} href={c.url} target="_blank" rel="noopener noreferrer" style={{ '--d': `${i * 0.07}s` }}>
            <span className="wm" aria-hidden="true"><Logo c={c} /></span>
            <div className="top">
              <span className="lg"><Logo c={c} /></span>
              <span className="ar" aria-hidden="true">↗</span>
            </div>
            <div>
              <div className="r">{c.role}</div>
              <h3>{c.name}</h3>
              <div className="h">{c.sub}</div>
            </div>
          </a>
        ))}
      </div>
    </Box>
  )
}

const sx = {
  ...secSx,
  bg: 'var(--bg2)',
  '.g': { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' },
  '.g a': {
    position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minH: '260px',
    p: '30px', bg: '#1C181A', color: 'var(--ink)', overflow: 'hidden', border: '1px solid var(--line)',
    opacity: 0, transform: 'translateY(24px)',
    transition: 'opacity .8s var(--ease) var(--d), transform .8s var(--ease) var(--d), background .35s var(--ease)',
  },
  '.g.in a': { opacity: 1, transform: 'none' },
  '.g a.hl': { bg: 'var(--acc2)', color: 'var(--bg)', borderColor: 'var(--acc2)' },
  '.g a:focus-visible': { outline: '2px solid var(--acc2)', outlineOffset: '2px' },
  '.top': { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', position: 'relative' },
  '.lg': {
    w: '64px', h: '64px', borderRadius: '50%', bg: 'var(--bg)', display: 'grid', placeItems: 'center',
    color: 'var(--acc2)', fontSize: '28px', overflow: 'hidden', p: '7px',
  },
  '.lg img': { w: '100%', h: '100%', objectFit: 'contain', borderRadius: '50%' },
  '.ar': {
    w: '48px', h: '48px', borderRadius: '50%', border: '1.5px solid currentColor', display: 'grid', placeItems: 'center',
    fontSize: '18px', transition: 'transform .35s var(--ease)',
  },
  '.r': { position: 'relative', mt: '24px', fontSize: '11px', fontWeight: 700, letterSpacing: '.22em', textTransform: 'uppercase', color: 'var(--acc)' },
  '.hl .r': { color: 'var(--bg)', opacity: 0.7 },
  '.g h3': { position: 'relative', mt: '8px', font: '400 clamp(30px,2.8vw,44px)/1 var(--disp)', textTransform: 'uppercase' },
  '.h': { position: 'relative', mt: '8px', fontSize: '15px', opacity: 0.75 },
  '.wm': {
    position: 'absolute', right: '-24px', bottom: '-34px', w: '190px', h: '190px', display: 'grid', placeItems: 'center',
    fontSize: '190px', lineHeight: 0, opacity: 0.08, pointerEvents: 'none', color: 'var(--ink)',
  },
  '.wm img': { w: '100%', h: '100%', objectFit: 'contain', filter: 'grayscale(1) brightness(1.6)' },
  '.hl .wm': { opacity: 0.22, color: 'var(--bg)' },
  '.hl .wm img': { filter: 'grayscale(1) brightness(.4)', mixBlendMode: 'multiply' },
  '@media (hover:hover) and (pointer:fine)': {
    '.g a:not(.hl):hover': { bg: '#241e21' },
    '.g a:hover .ar': { transform: 'rotate(45deg)' },
  },
  '@media (prefers-reduced-motion: reduce)': { '.g a': { opacity: 1, transform: 'none', transition: 'none' } },
  '@media (max-width: 820px)': {
    '.g': { gridTemplateColumns: '1fr' },
    '.g a': { minH: '200px', p: '22px' },
    '.wm': { w: '140px', h: '140px', fontSize: '140px' },
  },
}
