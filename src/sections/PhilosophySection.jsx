import { useEffect, useRef, useState } from 'react'
import { Box } from '@chakra-ui/react'
import { coachData } from '../data/coachData'
import { secSx } from '../styles/dtVars'
import TacticBoard, { boardSx } from '../components/Tactical/TacticBoard'

// Filosofía · Pizarra con pestañas: las ideas de juego en una lista (pestañas) y una
// pizarra grande que se redibuja con cada idea, con el dato que la respalda.
const IDEAS = coachData.philosophy

export function PhilosophySection() {
  const [active, setActive] = useState(0)
  const [seen, setSeen] = useState(false)
  const boardRef = useRef(null)
  const tabsRef = useRef([])
  const idea = IDEAS[active]

  // La pizarra se dibuja la primera vez que entra en pantalla
  useEffect(() => {
    const el = boardRef.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setSeen(true); io.disconnect() }
    }, { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // Cada cambio de idea vuelve a dibujar las piezas
  useEffect(() => {
    const el = boardRef.current
    if (!el || !seen) return
    el.classList.remove('in')
    let r2
    const r1 = requestAnimationFrame(() => { r2 = requestAnimationFrame(() => el.classList.add('in')) })
    return () => { cancelAnimationFrame(r1); cancelAnimationFrame(r2) }
  }, [active, seen])

  const onKey = (e) => {
    const n = IDEAS.length
    let next
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (active + 1) % n
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (active - 1 + n) % n
    else return
    e.preventDefault()
    setActive(next)
    tabsRef.current[next]?.focus()
  }

  return (
    <Box as="section" id="filosofia" sx={sx}>
      <div className="sh">
        <div className="k">Idea de juego</div>
        <h2>Filosofía</h2>
      </div>
      <div className="wrap">
        <div>
          <div className="tl" role="tablist" aria-label="Ideas de juego" onKeyDown={onKey}>
            {IDEAS.map((p, i) => (
              <button
                key={p.id}
                ref={(el) => { tabsRef.current[i] = el }}
                type="button"
                className="tb"
                role="tab"
                id={`filo-tab-${i}`}
                aria-controls="filo-panel"
                aria-selected={i === active}
                tabIndex={i === active ? 0 : -1}
                onClick={() => setActive(i)}
              >
                <span className="n">{String(i + 1).padStart(2, '0')}</span>
                <b>{p.title}</b>
                <i>{p.tag}</i>
              </button>
            ))}
          </div>
          <div className="txt" id="filo-panel" role="tabpanel" aria-labelledby={`filo-tab-${active}`}>
            <div className="fade" key={idea.id}>
              <p>{idea.text}</p>
              {idea.kpi && (
                <div className="kpi"><b>{idea.kpi}</b><span>{idea.kpiLabel}</span></div>
              )}
            </div>
          </div>
        </div>
        <div className="pz anim" ref={boardRef}>
          <div className="hd">
            <span>Pizarra · {idea.tag}</span>
            <b>{String(active + 1).padStart(2, '0')} / {String(IDEAS.length).padStart(2, '0')}</b>
          </div>
          <TacticBoard type={idea.board} />
        </div>
      </div>
    </Box>
  )
}

const sx = {
  ...secSx,
  ...boardSx,
  '@keyframes filoIn': { from: { opacity: 0, transform: 'translateY(14px)' }, to: { opacity: 1, transform: 'none' } },
  '.wrap': { display: 'grid', gridTemplateColumns: 'minmax(0,5fr) minmax(0,7fr)', gap: '56px', alignItems: 'center' },
  '.tl': { display: 'flex', flexDirection: 'column', borderTop: '1px solid var(--line)' },
  '.tb': {
    display: 'grid', gridTemplateColumns: '44px 1fr auto', gap: '14px', alignItems: 'center', textAlign: 'left',
    p: '20px 4px', borderBottom: '1px solid var(--line)', color: 'var(--gray)', transition: 'color .3s var(--ease)',
  },
  '.tb:focus-visible': { outline: '2px solid var(--acc2)', outlineOffset: '2px' },
  '.tb .n': { font: '400 26px/1 var(--disp)', color: 'inherit' },
  '.tb b': { font: '600 15px/1.2 var(--cond)', letterSpacing: '.14em', textTransform: 'uppercase' },
  '.tb i': {
    fontStyle: 'normal', fontSize: '11px', letterSpacing: '.2em', textTransform: 'uppercase', color: 'var(--acc2)',
    opacity: 0, transform: 'translateX(-8px)', transition: 'opacity .3s var(--ease), transform .3s var(--ease)',
  },
  '.tb[aria-selected=true]': { color: 'var(--ink)' },
  '.tb[aria-selected=true] .n': { color: 'var(--acc)' },
  '.tb[aria-selected=true] i': { opacity: 1, transform: 'none' },
  '@media (hover:hover) and (pointer:fine)': { '.tb:hover': { color: 'var(--ink)' } },
  '.txt': { mt: '28px', minH: '120px' },
  '.txt p': { font: '400 17px/1.6 var(--body)', color: '#d9d3cc', maxW: '46ch' },
  '.kpi': { display: 'flex', alignItems: 'baseline', gap: '12px', mt: '20px' },
  '.kpi b': { font: '400 56px/1 var(--disp)', color: 'var(--acc2)' },
  '.kpi span': { fontSize: '12px', letterSpacing: '.2em', textTransform: 'uppercase', color: 'var(--gray)' },
  '.pz': {
    position: 'relative', bg: 'radial-gradient(120% 90% at 50% 40%,#1c181a,#0e0c0d)',
    border: '1px solid var(--line)', borderRadius: '14px', p: '30px',
  },
  '.pz .hd': {
    display: 'flex', justifyContent: 'space-between', fontSize: '11px', letterSpacing: '.24em',
    textTransform: 'uppercase', color: 'var(--gray)', mb: '18px',
  },
  '.pz .hd b': { color: 'var(--acc2)' },
  '.fade': { animation: 'filoIn .6s var(--ease) both' },
  '@media (prefers-reduced-motion: reduce)': { ...boardSx['@media (prefers-reduced-motion: reduce)'], '.fade': { animation: 'none' } },
  '@media (max-width: 900px)': {
    '.wrap': { gridTemplateColumns: '1fr', gap: '28px' },
    '.pz': { order: -1, p: '16px' },
    '.tb': { p: '16px 2px' },
    '.kpi b': { fontSize: '44px' },
  },
}
