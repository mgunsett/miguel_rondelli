import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Box } from '@chakra-ui/react'
import { coachData } from '../../data/coachData'
import { dtVars } from '../../styles/dtVars'

// Navbar · Cápsula: una cápsula flotante con la sigla del cargo, los links con una
// píldora roja que sigue a la sección activa y el botón de contacto. Se esconde al
// bajar y vuelve al subir. En mobile, una hoja que sube desde abajo.

const LINKS = [
  { label: 'Inicio', href: '#hero', mobileOnly: true },
  { label: 'Filosofía', href: '#filosofia' },
  { label: 'Trayectoria', href: '#trayectoria' },
  { label: 'Palmarés', href: '#palmares' },
  { label: 'Gestión', href: '#estadisticas' },
  { label: 'Staff', href: '#cuerpo-tecnico' },
  { label: 'Prensa', href: '#prensa' },
  { label: 'Galería', href: '#galeria' },
]
const CONTACT = '#contact'
const instagram = coachData.socialMedia.find((s) => s.label === 'Instagram')

function goTo(href) {
  const target = document.querySelector(href)
  if (!target) return
  if (window.__lenis) window.__lenis.scrollTo(target, { offset: href === '#hero' ? 0 : -10 })
  else target.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
}

export default function Navbar() {
  const [active, setActive] = useState('#hero')
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const [pill, setPill] = useState({ x: 0, w: 0, on: false })
  const linksRef = useRef(null)
  const burgerRef = useRef(null)

  // Sección activa: la que más ocupa la franja central de la pantalla
  useEffect(() => {
    const ids = [...LINKS.map((l) => l.href), CONTACT].map((h) => h.slice(1))
    const seen = {}
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { seen[e.target.id] = e.isIntersecting ? e.intersectionRatio : 0 })
      let best = ids[0]
      let r = -1
      ids.forEach((id) => { if ((seen[id] || 0) > r) { r = seen[id] || 0; best = id } })
      setActive(`#${best}`)
    }, { threshold: [0, 0.25, 0.5, 0.75, 1], rootMargin: '-20% 0px -40% 0px' })
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [])

  // Se esconde al bajar y aparece al subir
  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setHidden(y > last && y > 400)
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // La píldora se mueve debajo del link activo
  const placePill = useCallback(() => {
    const a = linksRef.current?.querySelector(`a[href="${active}"]`)
    if (a && a.offsetParent) setPill({ x: a.offsetLeft, w: a.offsetWidth, on: true })
    else setPill((p) => ({ ...p, on: false }))
  }, [active])
  useLayoutEffect(() => { placePill() }, [placePill])
  useEffect(() => {
    window.addEventListener('resize', placePill)
    document.fonts?.ready.then(placePill)
    return () => window.removeEventListener('resize', placePill)
  }, [placePill])

  // Hoja mobile: Escape la cierra y el scroll de la página se frena mientras está abierta
  useEffect(() => {
    if (!open) return
    window.__lenis?.stop()
    const onKey = (e) => { if (e.key === 'Escape') { setOpen(false); burgerRef.current?.focus() } }
    window.addEventListener('keydown', onKey)
    return () => { window.__lenis?.start(); window.removeEventListener('keydown', onKey) }
  }, [open])

  const onLink = (e, href) => {
    e.preventDefault()
    setOpen(false)
    goTo(href)
  }
  const cur = (href) => (active === href ? { 'aria-current': 'true' } : {})

  return (
    <Box sx={sx} className={open ? 'open' : ''}>
      <nav className={`cap${hidden && !open ? ' hide' : ''}`} aria-label="Principal">
        <a className="id" href="#hero" onClick={(e) => onLink(e, '#hero')} aria-label={`${coachData.name} ${coachData.fullName}, volver al inicio`}>
          <span className="n">{coachData.roleShort}</span>
          <b>{coachData.fullName.toLowerCase()} <span>· {coachData.roleShort}</span></b>
        </a>
        <div className="lk" ref={linksRef}>
          <span className="pill" style={{ width: pill.w, transform: `translateX(${pill.x}px)`, opacity: pill.on ? 1 : 0 }} />
          {LINKS.filter((l) => !l.mobileOnly).map((l) => (
            <a key={l.href} href={l.href} onClick={(e) => onLink(e, l.href)} {...cur(l.href)}>{l.label}</a>
          ))}
        </div>
        <a className="cta" href={CONTACT} onClick={(e) => onLink(e, CONTACT)}>Contacto</a>
        <button
          ref={burgerRef}
          type="button"
          className="burger"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
          aria-controls="nav-sheet"
          onClick={() => setOpen((o) => !o)}
        >
          <i /><i />
        </button>
      </nav>

      <div className="scrim" onClick={() => setOpen(false)} aria-hidden="true" />
      <div className="sheet" id="nav-sheet" role="dialog" aria-label="Menú" aria-hidden={!open}>
        <div className="grab" />
        {LINKS.map((l, i) => (
          <a key={l.href} className="l" href={l.href} tabIndex={open ? 0 : -1} onClick={(e) => onLink(e, l.href)} {...cur(l.href)}>
            <small>{String(i + 1).padStart(2, '0')}</small>{l.label}
          </a>
        ))}
        <div className="row">
          <a href={CONTACT} tabIndex={open ? 0 : -1} onClick={(e) => onLink(e, CONTACT)}>Contacto</a>
          {instagram && (
            <a href={instagram.url} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1}>{instagram.handle}</a>
          )}
        </div>
      </div>
    </Box>
  )
}

const sx = {
  ...dtVars,
  '.cap': {
    position: 'fixed', top: '18px', left: '50%', zIndex: 1000, transform: 'translateX(-50%)',
    transition: 'transform .5s var(--ease)', display: 'flex', alignItems: 'center', gap: '6px', p: '6px',
    borderRadius: '999px', bg: 'rgba(28,24,26,0.85)', border: '1px solid var(--line)',
    backdropFilter: 'blur(14px) saturate(160%)', boxShadow: '0 10px 40px rgba(0,0,0,0.35)',
    animation: 'navIn .9s var(--ease) .3s backwards',
  },
  '@keyframes navIn': { from: { opacity: 0, transform: 'translate(-50%, -30px)' }, to: { opacity: 1 } },
  '.cap.hide': { transform: 'translate(-50%, -140%)' },
  '.id': { display: 'flex', alignItems: 'center', gap: '10px', pr: '14px' },
  '.id .n': {
    w: '40px', h: '40px', borderRadius: '50%', bg: 'var(--acc)', color: '#fff', display: 'grid', placeItems: 'center',
    fontFamily: 'var(--disp)', fontSize: '18px', letterSpacing: '.02em', position: 'relative',
  },
  '.id .n::after': {
    content: '""', position: 'absolute', right: '-1px', bottom: '-1px', w: '12px', h: '12px',
    borderRadius: '50%', bg: 'var(--acc2)', border: '2px solid #1C181A',
  },
  '.id b': { fontWeight: 700, fontSize: '14px', letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--ink)' },
  '.id b span': { color: 'var(--gray)', fontWeight: 400 },
  '.lk': { position: 'relative', display: 'flex' },
  '.lk a': {
    position: 'relative', zIndex: 1, p: '11px 16px', fontSize: '13px', fontWeight: 500, letterSpacing: '.16em',
    textTransform: 'uppercase', color: 'var(--gray)', transition: 'color .3s',
  },
  '.lk a[aria-current]': { color: '#fff' },
  '.lk .pill': {
    position: 'absolute', top: 0, left: 0, h: '100%', borderRadius: '999px', bg: 'var(--acc)', zIndex: 0,
    transition: 'transform .5s var(--ease), width .5s var(--ease), opacity .3s',
  },
  '.cta': {
    ml: '4px', p: '12px 18px', borderRadius: '999px', bg: 'var(--acc2)', color: 'var(--bg)', fontSize: '13px',
    fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase', transition: 'transform .25s var(--ease)',
  },
  'a:focus-visible, button:focus-visible': { outline: '2px solid var(--acc2)', outlineOffset: '2px', borderRadius: '999px' },
  '@media (hover:hover) and (pointer:fine)': {
    '.lk a:not([aria-current]):hover': { color: 'var(--ink)' },
    '.cta:hover': { transform: 'translateY(-1px)' },
  },
  '.burger': { display: 'none', w: '44px', h: '44px', borderRadius: '50%', bg: 'var(--acc)', position: 'relative' },
  '.burger i': {
    position: 'absolute', left: '14px', right: '14px', h: '2px', bg: 'var(--ink)',
    transition: 'transform .4s var(--ease)',
  },
  '.burger i:nth-of-type(1)': { top: '17px' },
  '.burger i:nth-of-type(2)': { top: '25px' },
  '.burger[aria-expanded=true] i:nth-of-type(1)': { transform: 'translateY(4px) rotate(45deg)' },
  '.burger[aria-expanded=true] i:nth-of-type(2)': { transform: 'translateY(-4px) rotate(-45deg)' },
  '.scrim': {
    position: 'fixed', inset: 0, zIndex: 998, bg: 'rgba(0,0,0,0.55)', opacity: 0, pointerEvents: 'none',
    transition: 'opacity .4s',
  },
  '.sheet': {
    position: 'fixed', left: '10px', right: '10px', bottom: '10px', zIndex: 999, bg: '#1C181A',
    border: '1px solid var(--line)', borderRadius: '24px', p: '10px 10px 14px', transform: 'translateY(110%)',
    transition: 'transform .55s var(--ease), visibility 0s .55s', visibility: 'hidden', boxShadow: '0 -10px 50px rgba(0,0,0,0.4)',
    maxH: 'calc(100svh - 90px)', overflowY: 'auto',
  },
  '&.open .scrim': { opacity: 1, pointerEvents: 'auto' },
  '&.open .sheet': { transform: 'none', visibility: 'visible', transitionDelay: '0s' },
  '.sheet .grab': { w: '44px', h: '4px', borderRadius: '4px', bg: 'var(--line)', m: '4px auto 10px' },
  '.sheet a.l': {
    display: 'flex', alignItems: 'baseline', gap: '14px', p: '11px 14px', borderRadius: '14px',
    fontFamily: 'var(--disp)', fontSize: '26px', letterSpacing: '.02em', textTransform: 'uppercase', color: 'var(--ink)',
  },
  '.sheet a.l small': { fontFamily: 'var(--cond)', fontSize: '13px', color: 'var(--acc2)', letterSpacing: '.1em', fontWeight: 500 },
  '.sheet a.l[aria-current]': { bg: 'var(--acc-l)' },
  '.sheet .row': { display: 'flex', gap: '8px', mt: '8px' },
  '.sheet .row a': {
    flex: 1, textAlign: 'center', p: '14px', borderRadius: '999px', fontSize: '13px', fontWeight: 700,
    letterSpacing: '.16em', textTransform: 'uppercase', bg: 'var(--acc)', color: '#fff',
  },
  '.sheet .row a + a': { bg: 'var(--acc-l)', color: 'var(--ink)', textTransform: 'none', letterSpacing: '.06em' },
  '@media (prefers-reduced-motion: reduce)': { '.cap': { animation: 'none' } },
  '@media (max-width: 1180px)': {
    '.cap': { left: '12px', right: '12px', transform: 'none', justifyContent: 'space-between', animation: 'none' },
    '.cap.hide': { transform: 'translateY(-140%)' },
    '.lk, .cta': { display: 'none' },
    '.burger': { display: 'block' },
  },
}
