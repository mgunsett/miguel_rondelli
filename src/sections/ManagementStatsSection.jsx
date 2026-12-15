import { useRef } from 'react'
import { Box } from '@chakra-ui/react'
import { coachData, careerTotals } from '../data/coachData'
import { secSx } from '../styles/dtVars'
import useReveal from '../hooks/useReveal'
import CountUp from '../components/UI/CountUp'

// Gestión · Tablero: arriba cuatro números clave; abajo, la efectividad en un anillo
// sobre una foto en blanco y negro, el récord total en una barra partida y la línea de
// puntos por partido de cada club con su escudo y el promedio de la carrera.
// Los totales salen de careerTotals (la suma del récord de cada club).

const C = 2 * Math.PI * 45
const T = careerTotals
const goalsPerGame = coachData.managementStats.kpis.find((k) => /goles/i.test(k.label))?.value
// Etapas con récord, de la más vieja a la actual
const CLUBS = coachData.career.filter((c) => c.record).reverse()
const best = Math.max(...CLUBS.map((c) => c.record.ppm))
const lo = Math.floor((Math.min(...CLUBS.map((c) => c.record.ppm)) - 0.2) * 5) / 5
const hi = Math.ceil((best + 0.2) * 5) / 5
const Y = (v) => (1 - (v - lo) / (hi - lo)) * 100
const X = (i) => (CLUBS.length > 1 ? 6 + (i * 88) / (CLUBS.length - 1) : 50)
const PTS = CLUBS.map((c, i) => [X(i), Y(c.record.ppm)])
const TICKS = []
for (let t = lo; t <= hi + 1e-9; t += 0.2) TICKS.push(+t.toFixed(1))
const line = PTS.map((p) => p.join(' ')).join(' L')
const pct = (n) => Math.round((n / T.pj) * 100)
const shortName = (club) => club.split(/\s+—\s+/)[0].replace(/^Universidad\s/, 'U. ')

export function ManagementStatsSection() {
  const ref = useRef(null)
  const on = useReveal(ref, 0.15)
  const win = (T.pg / T.pj) * 100

  const kpis = [
    { v: T.pj, l: 'Partidos dirigidos' },
    { v: T.pg, l: 'Victorias', hl: true },
    { v: T.ppm.toFixed(2), l: 'Puntos por partido' },
    ...(goalsPerGame ? [{ v: goalsPerGame.toFixed(1), l: 'Goles a favor / PJ' }] : []),
  ]

  return (
    <Box as="section" id="estadisticas" sx={sx}>
      <div className="sh">
        <div className="k">Estadísticas de gestión</div>
        <h2>Números de carrera</h2>
      </div>
      <div className={`tb5${on ? ' in' : ''}`} ref={ref}>
        <div className="kp">
          {kpis.map((k, i) => (
            <div key={k.l} className={`card${k.hl ? ' hl' : ''}`} style={{ '--d': `${0.1 + i * 0.1}s` }}>
              <b><CountUp value={k.v} run={on} /></b>
              <span>{k.l}</span>
            </div>
          ))}
        </div>

        <div className="dn">
          <div className="card ef">
            <img src={coachData.image2} alt="" loading="lazy" />
            <div className="lb">Efectividad</div>
            <div className="ring" style={{ '--c': C, '--o': C * (1 - win / 100) }}>
              <svg viewBox="0 0 100 100" aria-hidden="true">
                <circle className="bk" cx="50" cy="50" r="45" />
                <circle className="fg" cx="50" cy="50" r="45" />
              </svg>
              <div className="c">
                <b><CountUp value={win.toFixed(1)} run={on} /><small>%</small></b>
                <span>de victorias</span>
              </div>
            </div>
            <div className="ft">Carrera completa · {T.pj} partidos</div>
          </div>

          <div className="rt">
            <div className="card rc">
              <div className="hd">
                <div className="lb">Récord total · {T.pj} partidos</div>
                <div className="lg">
                  <span><i style={{ background: 'var(--acc2)' }} />Victorias</span>
                  <span><i style={{ background: '#8f878a' }} />Empates</span>
                  <span><i style={{ background: 'var(--acc)' }} />Derrotas</span>
                </div>
              </div>
              <div className="bar" role="img" aria-label={`${T.pg} victorias, ${T.pe} empates y ${T.pp} derrotas`}>
                <div className="w" style={{ flex: T.pg, '--d': '.3s' }} />
                <div className="d" style={{ flex: T.pe, '--d': '.45s' }} />
                <div className="l" style={{ flex: T.pp, '--d': '.6s' }} />
              </div>
              <div className="nums">
                {[[T.pg, 'V'], [T.pe, 'E'], [T.pp, 'D']].map(([n, l]) => (
                  <div key={l} style={{ flex: n }}>
                    <b><CountUp value={n} run={on} /></b>
                    <span>{l} · {pct(n)}%</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="card ln">
              <div className="hd">
                <div className="lb">Puntos por partido según club</div>
                <small><i />Carrera {T.ppm.toFixed(2)} pts / PJ</small>
              </div>
              <div className="plot" role="img" aria-label={`Puntos por partido: ${CLUBS.map((c) => `${shortName(c.club)} ${c.record.ppm}`).join(', ')}`}>
                <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                  <defs>
                    <linearGradient id="g5a" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#D9B627" stopOpacity=".22" />
                      <stop offset="1" stopColor="#D9B627" stopOpacity="0" />
                    </linearGradient>
                    <mask id="g5m" maskUnits="userSpaceOnUse" x="-5" y="-10" width="110" height="120">
                      <rect className="mk" x="-5" y="-10" width="110" height="120" fill="#fff" />
                    </mask>
                  </defs>
                  {TICKS.map((t) => (
                    <line key={t} className="gl" x1="0" x2="100" y1={Y(t)} y2={Y(t)} vectorEffect="non-scaling-stroke" />
                  ))}
                  <line className="av" x1="0" x2="100" y1={Y(T.ppm)} y2={Y(T.ppm)} vectorEffect="non-scaling-stroke" />
                  <path className="ar" d={`M${PTS[0][0]} 100 L${line} L${PTS.at(-1)[0]} 100Z`} />
                  <path className="pth" mask="url(#g5m)" d={`M${line}`} vectorEffect="non-scaling-stroke" />
                </svg>
                {TICKS.map((t) => (
                  <span key={t} className="yt" style={{ top: `${Y(t)}%` }}>{t.toFixed(1)}</span>
                ))}
                {CLUBS.map((c, i) => (
                  <div
                    key={c.club}
                    className={`pt${c.record.ppm === best ? ' top' : ''}`}
                    style={{ left: `${PTS[i][0]}%`, top: `${PTS[i][1]}%`, '--d': `${0.5 + i * 0.15}s` }}
                  >
                    <i className="dot" />
                    <b className="v">{c.record.ppm.toFixed(2)}</b>
                    <div className="cl">
                      <img src={c.logo} alt={`Escudo de ${shortName(c.club)}`} loading="lazy" />
                      <b>{shortName(c.club)}</b>
                      <small>{c.years.replace(/\s/g, '')}</small>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="src">Fuente: Transfermarkt y BeSoccer · Julio 2026</div>
      </div>
    </Box>
  )
}

const sx = {
  ...secSx,
  '.tb5': { display: 'grid', gap: '18px' },
  '.card': {
    position: 'relative', bg: 'linear-gradient(180deg,#1a1618,#121012)', border: '1px solid var(--line)',
    borderRadius: '16px', overflow: 'hidden',
  },
  '.lb': { fontSize: '11px', fontWeight: 700, letterSpacing: '.26em', textTransform: 'uppercase', color: 'var(--acc2)' },
  '.kp': { display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '18px' },
  '.kp .card': { p: '26px 26px 24px', transition: 'border-color .3s var(--ease), transform .3s var(--ease)' },
  '.kp b': { display: 'block', font: '400 64px/.9 var(--disp)', color: 'var(--ink)', fontVariantNumeric: 'tabular-nums' },
  '.kp .hl b': { color: 'var(--acc2)' },
  '.kp span': { display: 'block', mt: '12px', fontSize: '12px', fontWeight: 600, letterSpacing: '.2em', textTransform: 'uppercase', color: 'var(--gray)' },
  '.kp .card::after': {
    content: '""', position: 'absolute', left: '26px', bottom: 0, w: '44px', h: '3px', bg: 'var(--acc)',
    transform: 'scaleX(0)', transformOrigin: 'left', transition: 'transform .8s var(--ease) var(--d)',
  },
  '.tb5.in .kp .card::after': { transform: 'none' },
  '.dn': { display: 'grid', gridTemplateColumns: 'minmax(0,4fr) minmax(0,8fr)', gap: '18px' },
  '.rt': { display: 'grid', gap: '18px', gridTemplateRows: 'auto 1fr' },
  '.ef': { minH: '520px', p: '28px', display: 'flex', flexDirection: 'column' },
  '.ef > img': {
    position: 'absolute', inset: 0, w: '100%', h: '100%', objectFit: 'cover', objectPosition: '50% 30%',
    filter: 'grayscale(1) contrast(1.05) brightness(.55)',
  },
  '.ef::before': {
    content: '""', position: 'absolute', inset: 0, zIndex: 1,
    bg: 'linear-gradient(180deg,rgba(11,10,11,.8) 0%,rgba(11,10,11,.33) 40%,rgba(11,10,11,.9) 100%)',
  },
  '.ef > *:not(img)': { position: 'relative', zIndex: 2 },
  '.ring': { position: 'relative', w: 'min(240px,74%)', aspectRatio: '1', m: 'auto' },
  '.ring svg': { w: '100%', h: '100%', transform: 'rotate(-90deg)' },
  '.ring circle': { fill: 'none', strokeWidth: 7 },
  '.ring .bk': { stroke: 'rgba(247,244,238,.12)' },
  '.ring .fg': {
    stroke: 'var(--acc2)', strokeLinecap: 'round', strokeDasharray: 'var(--c)', strokeDashoffset: 'var(--c)',
    transition: 'stroke-dashoffset 1.6s var(--ease) .2s',
  },
  '.tb5.in .ring .fg': { strokeDashoffset: 'var(--o)' },
  '.ring .c': { position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' },
  '.ring b': { font: '400 76px/1 var(--disp)', color: 'var(--ink)', fontVariantNumeric: 'tabular-nums' },
  '.ring b small': { fontSize: '.42em', color: 'var(--acc2)' },
  '.ring .c > span': { fontSize: '11px', letterSpacing: '.24em', textTransform: 'uppercase', color: 'var(--gray)' },
  '.ef .ft': { textAlign: 'center', fontSize: '12px', fontWeight: 600, letterSpacing: '.2em', textTransform: 'uppercase', color: '#d9d3cc' },
  '.rc': { p: '26px 28px 24px' },
  '.rc .hd': { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' },
  '.lg': { display: 'flex', gap: '18px', fontSize: '11px', letterSpacing: '.18em', textTransform: 'uppercase', color: 'var(--gray)' },
  '.lg i': { display: 'inline-block', w: '10px', h: '10px', borderRadius: '2px', mr: '8px', verticalAlign: '-1px' },
  '.bar': { display: 'flex', gap: '3px', h: '18px', mt: '22px', borderRadius: '6px', overflow: 'hidden' },
  '.bar div': { transform: 'scaleX(0)', transformOrigin: 'left', transition: 'transform 1s var(--ease) var(--d)' },
  '.tb5.in .bar div': { transform: 'none' },
  '.bar .w': { bg: 'var(--acc2)' }, '.bar .d': { bg: '#8f878a' }, '.bar .l': { bg: 'var(--acc)' },
  '.nums': { display: 'flex', gap: '3px', mt: '12px' },
  '.nums b': { display: 'block', font: '400 32px/1 var(--disp)', color: 'var(--ink)' },
  '.nums span': { fontSize: '11px', letterSpacing: '.16em', textTransform: 'uppercase', color: 'var(--gray)' },
  '.ln': { p: '26px 28px 30px', display: 'flex', flexDirection: 'column' },
  '.ln .hd': { display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '12px' },
  '.ln .hd small': { fontSize: '11px', letterSpacing: '.18em', textTransform: 'uppercase', color: 'var(--gray)', whiteSpace: 'nowrap' },
  '.ln .hd small i': { display: 'inline-block', w: '18px', borderTop: '1.5px dashed rgba(247,244,238,.53)', m: '0 8px 3px 0', verticalAlign: 'middle' },
  '.plot': { position: 'relative', flex: 1, minH: '270px', m: '26px 0 0 34px' },
  '.plot svg': { position: 'absolute', inset: 0, w: '100%', h: '100%', overflow: 'visible' },
  '.plot .gl': { stroke: 'rgba(247,244,238,.08)', strokeWidth: 1 },
  '.plot .av': { stroke: 'rgba(247,244,238,.4)', strokeWidth: 1.2, strokeDasharray: '5 5' },
  '.plot .pth': { fill: 'none', stroke: 'var(--acc2)', strokeWidth: 3, strokeLinejoin: 'round', strokeLinecap: 'round' },
  '.plot .mk': { transformBox: 'fill-box', transformOrigin: 'left', transform: 'scaleX(0)', transition: 'transform 1.6s var(--ease) .3s' },
  '.plot .ar': { fill: 'url(#g5a)', opacity: 0, transition: 'opacity 1s var(--ease) 1s' },
  '.tb5.in .plot .mk': { transform: 'none' },
  '.tb5.in .plot .ar': { opacity: 1 },
  '.yt': { position: 'absolute', left: '-34px', transform: 'translateY(-50%)', fontSize: '11px', letterSpacing: '.08em', color: 'var(--gray)' },
  '.pt': {
    position: 'absolute', transform: 'translate(-50%,-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center',
    opacity: 0, transition: 'opacity .5s var(--ease) var(--d)',
  },
  '.tb5.in .pt': { opacity: 1 },
  '.pt .dot': { w: '16px', h: '16px', borderRadius: '50%', bg: 'var(--acc2)', boxShadow: '0 0 0 5px rgba(217,182,39,.15)' },
  '.pt.top .dot': { bg: 'var(--ink)', boxShadow: '0 0 0 5px rgba(217,182,39,.4)' },
  '.pt .v': { position: 'absolute', bottom: 'calc(100% + 8px)', font: '400 26px/1 var(--disp)', color: 'var(--ink)' },
  '.pt .cl': { position: 'absolute', top: 'calc(100% + 10px)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', whiteSpace: 'nowrap' },
  '.pt .cl img': { w: '26px', h: '26px', objectFit: 'contain' },
  '.pt .cl b': { fontSize: '12px', fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--ink)' },
  '.pt .cl small': { fontSize: '10px', letterSpacing: '.12em', color: 'var(--gray)' },
  '.src': { mt: '4px', fontSize: '11px', letterSpacing: '.14em', textTransform: 'uppercase', color: 'rgba(167,158,161,.6)' },
  '@media (hover:hover) and (pointer:fine)': { '.kp .card:hover': { borderColor: 'rgba(217,182,39,.4)', transform: 'translateY(-3px)' } },
  '@media (prefers-reduced-motion: reduce)': { '.tb5 *': { transition: 'none !important' } },
  '@media (max-width: 900px)': {
    '.kp': { gridTemplateColumns: '1fr 1fr', gap: '12px' },
    '.kp .card': { p: '20px 18px' },
    '.kp b': { fontSize: '46px' },
    '.kp span': { fontSize: '10px', letterSpacing: '.16em' },
    '.kp .card::after': { left: '18px' },
    '.dn': { gridTemplateColumns: '1fr', gap: '12px' },
    '.rt': { gap: '12px' },
    '.ef': { minH: '420px', p: '22px' },
    '.ring b': { fontSize: '64px' },
    '.rc, .ln': { p: '22px 18px' },
    '.lg': { gap: '12px', fontSize: '10px' },
    '.ln .hd': { flexDirection: 'column', gap: '6px' },
    '.plot': { minH: '240px', m: '22px 4px 0 30px' },
    '.pt .v': { fontSize: '22px' },
    '.pt .cl b': { fontSize: '10px' },
    '.pt .cl small': { display: 'none' },
    '.pt .cl img': { w: '22px', h: '22px' },
  },
}
