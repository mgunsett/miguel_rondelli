import { useCallback, useEffect, useRef, useState } from 'react'
import { Box, Portal, useBreakpointValue } from '@chakra-ui/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { coachData } from '../../data/coachData'
import { secSx, dtVars } from '../../styles/dtVars'

// Galería · Mosaico con pestañas: grilla de 4 columnas (2 en mobile) con una foto
// grande cada cinco, una pestaña por club, "Ver más" y visor a pantalla completa.

const ALL = coachData.gallery
const CATS = [{ key: 'all', label: 'Todas' }, ...coachData.galleryCats]

// Formas [columnas, filas] que cierran la grilla sin huecos: grupos de 5
// (una grande 2x2 + cuatro chicas) y el resto ajustado al ancho.
function shapesFor(n, cols) {
  const out = []
  while (n - out.length >= 5) out.push([2, 2], [1, 1], [1, 1], [1, 1], [1, 1])
  const rest = {
    4: { 1: [[4, 1]], 2: [[2, 1], [2, 1]], 3: [[2, 1], [1, 1], [1, 1]], 4: [[1, 1], [1, 1], [1, 1], [1, 1]] },
    2: { 1: [[2, 1]], 2: [[1, 1], [1, 1]], 3: [[2, 1], [1, 1], [1, 1]], 4: [[1, 1], [1, 1], [1, 1], [1, 1]] },
  }[cols][n - out.length]
  return rest ? out.concat(rest) : out
}

function Lightbox({ list, index, onClose, onMove }) {
  const closeRef = useRef(null)
  const touchX = useRef(0)
  const photo = list[index]

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onMove(1)
      if (e.key === 'ArrowLeft') onMove(-1)
    }
    window.addEventListener('keydown', onKey)
    window.__lenis?.stop()
    closeRef.current?.focus()
    return () => { window.removeEventListener('keydown', onKey); window.__lenis?.start() }
  }, [onClose, onMove])

  return (
    <Box
      sx={lbSx}
      role="dialog"
      aria-modal="true"
      aria-label="Foto ampliada"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX }}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - touchX.current
        if (Math.abs(dx) > 50) onMove(dx > 0 ? -1 : 1)
      }}
    >
      <img key={photo.id} src={photo.src} alt={photo.alt} draggable={false} />
      <button ref={closeRef} type="button" className="b x" aria-label="Cerrar" onClick={onClose}>✕</button>
      <button type="button" className="b p" aria-label="Foto anterior" onClick={() => onMove(-1)}>←</button>
      <button type="button" className="b n" aria-label="Foto siguiente" onClick={() => onMove(1)}>→</button>
      <span className="ct">{index + 1} / {list.length}</span>
    </Box>
  )
}

export default function GallerySection() {
  const [cat, setCat] = useState('all')
  const [open, setOpen] = useState(false)
  const [lightbox, setLightbox] = useState(null)
  const cols = useBreakpointValue({ base: 2, md: 4 }, { ssr: false }) || 4

  const list = ALL.filter((g) => cat === 'all' || g.club === cat)
  const first = cols === 4 ? 10 : 5
  const shown = open ? list : list.slice(0, first)
  const shapes = shapesFor(shown.length, cols)

  const total = list.length
  const move = useCallback((d) => setLightbox((i) => (i + d + total) % total), [total])
  const close = useCallback(() => setLightbox(null), [])

  // Al cambiar de pestaña o abrir "Ver más" cambia el alto de la página
  useEffect(() => { ScrollTrigger.refresh() }, [open, cat])

  const pick = (key) => { setCat(key); setOpen(false) }

  return (
    <Box as="section" id="galeria" sx={sx}>
      <div className="top">
        <div className="sh">
          <div className="k">Fotos</div>
          <h2>Galería</h2>
        </div>
        <div className="tabs" role="tablist" aria-label="Filtrar fotos por club">
          {CATS.map((c) => (
            <button key={c.key} type="button" role="tab" aria-selected={cat === c.key} onClick={() => pick(c.key)}>
              {c.label}
              <span>{ALL.filter((g) => c.key === 'all' || g.club === c.key).length}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="m">
        {shown.map((g, i) => {
          const [w, h] = shapes[i]
          // En escritorio, la foto grande alterna de lado en cada grupo
          const flip = cols === 4 && Math.floor(i / 5) % 2 === 1 && i % 5 === 0
          return (
            <button
              key={`${cat}-${g.id}`}
              type="button"
              aria-label={`Ampliar foto: ${g.alt}`}
              onClick={() => setLightbox(i)}
              style={{
                gridColumn: `span ${w}`,
                gridRow: `span ${h}`,
                gridColumnEnd: flip ? -1 : undefined,
                animationDelay: `${(i % 10) * 0.04}s`,
              }}
            >
              <img src={g.src} alt="" loading="lazy" draggable={false} />
            </button>
          )
        })}
      </div>

      <div className="foot">
        <span>{shown.length} de {list.length} fotos</span>
        {list.length > first && (
          <button type="button" className="more" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            {open ? 'Ver menos' : 'Ver más fotos'}
          </button>
        )}
      </div>

      <Portal>
        {lightbox !== null && <Lightbox list={list} index={lightbox} onClose={close} onMove={move} />}
      </Portal>
    </Box>
  )
}

const sx = {
  ...secSx,
  '@keyframes galIn': { from: { opacity: 0, transform: 'translateY(24px)' }, to: { opacity: 1, transform: 'none' } },
  '.top': { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '20px', flexWrap: 'wrap', mb: '28px' },
  '.top .sh': { mb: 0 },
  '.tabs': { display: 'flex', gap: '6px', flexWrap: 'wrap' },
  '.tabs button': {
    font: '700 12px/1 var(--cond)', letterSpacing: '.16em', textTransform: 'uppercase', p: '11px 16px',
    borderRadius: '999px', border: '1px solid var(--line)', color: 'var(--gray)', transition: 'background .25s, color .25s',
  },
  '.tabs button[aria-selected=true]': { bg: 'var(--acc2)', color: 'var(--bg)', borderColor: 'var(--acc2)' },
  '.tabs button span': { opacity: 0.6, ml: '6px' },
  'button:focus-visible': { outline: '2px solid var(--acc)', outlineOffset: '2px' },
  '.m': {
    display: 'grid', gridAutoFlow: 'dense', gridTemplateColumns: 'repeat(4,1fr)',
    gridAutoRows: 'clamp(150px,15vw,230px)', gap: '8px',
  },
  '.m button': {
    position: 'relative', overflow: 'hidden', bg: '#000', cursor: 'zoom-in',
    animation: 'galIn .7s var(--ease) both',
  },
  '.m img': { w: '100%', h: '100%', objectFit: 'cover', objectPosition: '50% 25%', transition: 'transform .7s var(--ease)' },
  '.m button::after': { content: '""', position: 'absolute', inset: 0, boxShadow: 'inset 0 0 0 0 var(--acc2)', transition: 'box-shadow .3s var(--ease)' },
  '@media (hover:hover) and (pointer:fine)': {
    '.m button:hover img': { transform: 'scale(1.05)' },
    '.m button:hover::after': { boxShadow: 'inset 0 0 0 3px var(--acc2)' },
    '.more:hover': { bg: 'var(--acc2)', color: 'var(--bg)' },
  },
  '.foot': { display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: '22px', fontSize: '13px', color: 'var(--gray)', letterSpacing: '.12em' },
  '.more': {
    font: '700 13px/1 var(--cond)', letterSpacing: '.18em', textTransform: 'uppercase', p: '14px 22px',
    borderRadius: '999px', border: '1.5px solid var(--acc2)', color: 'var(--acc2)', transition: 'background .25s, color .25s',
  },
  '@media (prefers-reduced-motion: reduce)': { '.m button': { animation: 'none' } },
  '@media (max-width: 767px)': { '.m': { gridTemplateColumns: 'repeat(2,1fr)', gridAutoRows: '42vw', gap: '6px' } },
}

const lbSx = {
  ...dtVars,
  position: 'fixed', inset: 0, zIndex: 2000, bg: 'rgba(8,6,7,.95)', display: 'flex', alignItems: 'center',
  justifyContent: 'center', px: { base: 3, md: '70px' }, py: { base: '70px', md: '60px' },
  animation: 'lbFade .25s ease both',
  '@keyframes lbFade': { from: { opacity: 0 }, to: { opacity: 1 } },
  '@keyframes lbIn': { from: { opacity: 0, transform: 'scale(.97)' }, to: { opacity: 1, transform: 'none' } },
  '> img': { maxW: '100%', maxH: '100%', objectFit: 'contain', animation: 'lbIn .5s var(--ease) both' },
  '.b': {
    position: 'absolute', w: '46px', h: '46px', borderRadius: '50%', border: '1.5px solid var(--acc2)',
    color: 'var(--acc2)', bg: 'rgba(11,10,11,.6)', fontSize: '18px', display: 'grid', placeItems: 'center', zIndex: 2,
  },
  '.b:focus-visible': { outline: '2px solid var(--ink)', outlineOffset: '2px' },
  '.x': { top: '16px', right: '16px' },
  '.p': { left: { base: 'calc(50% - 56px)', md: '14px' }, top: { base: 'auto', md: '50%' }, bottom: { base: '12px', md: 'auto' } },
  '.n': { right: { base: 'calc(50% - 56px)', md: '14px' }, top: { base: 'auto', md: '50%' }, bottom: { base: '12px', md: 'auto' } },
  '.ct': { position: 'absolute', top: '28px', left: 0, right: 0, textAlign: 'center', fontSize: '13px', fontWeight: 700, letterSpacing: '.16em', color: 'var(--ink)' },
  '@media (prefers-reduced-motion: reduce)': { animation: 'none', '> img': { animation: 'none' } },
}
