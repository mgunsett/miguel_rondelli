// Pizarra táctica en SVG: cancha horizontal de 105 x 68 que ataca hacia la derecha.
// type: posesion | presion | estructura | linea343. Las piezas aparecen en orden
// cuando el contenedor tiene la clase .in (ver boardSx).
const FORMS = {
  estructura: {
    p: [[6, 34], [24, 10], [21, 26], [21, 42], [24, 58], [40, 25], [40, 43], [58, 11], [56, 34], [58, 57], [77, 34]],
    a: [[1, 44, 20], [4, 44, 48], [7, 74, 6], [9, 74, 62]],
    tag: '4-2-3-1 → 3-2-5',
  },
  linea343: {
    p: [[6, 34], [22, 16], [20, 34], [22, 52], [42, 6], [40, 25], [40, 43], [42, 62], [66, 12], [71, 34], [66, 56]],
    a: [[4, 60, 4], [7, 60, 64]],
    tag: '3-4-3',
  },
  posesion: {
    p: [[6, 34], [24, 10], [20, 27], [20, 41], [24, 58], [38, 30], [42, 44], [58, 14], [57, 34], [60, 55], [78, 30]],
    pass: [0, 2, 5, 8, 7, 10],
    tag: 'Salida limpia',
  },
  presion: {
    p: [[14, 34], [46, 12], [44, 28], [44, 40], [46, 56], [60, 26], [60, 44], [76, 12], [74, 34], [76, 56], [88, 30]],
    a: [[8, 88, 22], [10, 92, 34], [7, 86, 16]],
    zone: [70, 6, 33, 56],
    ball: [93, 24],
    tag: 'Bloque alto',
  },
}

const W = 105
const H = 68

export default function TacticBoard({ type }) {
  const F = FORMS[type] ?? FORMS.estructura
  const d = (s) => ({ '--d': `${s}s` })
  return (
    <svg className="board" viewBox={`-2 -2 ${W + 4} ${H + 4}`} role="img" aria-label={`Pizarra: ${F.tag}`}>
      <defs>
        <marker id="tb-ah" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="4" markerHeight="4" orient="auto">
          <path d="M0 0L6 3L0 6z" fill="var(--acc2)" />
        </marker>
      </defs>
      <rect x="0" y="0" width={W} height={H} className="pl" />
      <line x1="52.5" y1="0" x2="52.5" y2={H} className="pl" />
      <circle cx="52.5" cy="34" r="9.15" className="pl" />
      <rect x="0" y="13.85" width="16.5" height="40.3" className="pl" />
      <rect x="88.5" y="13.85" width="16.5" height="40.3" className="pl" />
      <rect x="0" y="24.85" width="5.5" height="18.3" className="pl" />
      <rect x="99.5" y="24.85" width="5.5" height="18.3" className="pl" />
      {F.zone && <rect x={F.zone[0]} y={F.zone[1]} width={F.zone[2]} height={F.zone[3]} className="zn" />}
      {F.pass?.slice(0, -1).map((from, i) => {
        const a = F.p[from]
        const b = F.p[F.pass[i + 1]]
        return (
          <g key={`ps${i}`} style={d(i * 0.18)}>
            <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} className="ps" />
          </g>
        )
      })}
      {F.a?.map(([i, x, y], k) => (
        <g key={`ar${k}`} style={d(0.5 + k * 0.12)}>
          <line x1={F.p[i][0]} y1={F.p[i][1]} x2={x} y2={y} className="ar" />
        </g>
      ))}
      {F.ball && <circle cx={F.ball[0]} cy={F.ball[1]} r="1.6" className="bl" />}
      {F.p.map(([x, y], i) => (
        <g key={`p${i}`} className="pg" style={d(i * 0.04)}>
          <circle cx={x} cy={y} r="2.6" className={i ? 'p' : 'p gk'} />
        </g>
      ))}
    </svg>
  )
}

// Estilos de la pizarra para el sx del contenedor (necesita las variables de dtVars)
export const boardSx = {
  '.board': { display: 'block', w: '100%', h: 'auto', overflow: 'visible' },
  '.board .pl': { fill: 'none', stroke: 'rgba(247,244,238,0.18)', strokeWidth: 0.35 },
  '.board .zn': { fill: 'rgba(196,30,42,0.15)', stroke: 'rgba(196,30,42,0.53)', strokeWidth: 0.35, strokeDasharray: '1.2 1' },
  '.board .p': { fill: 'var(--acc)', stroke: 'var(--ink)', strokeWidth: 0.5 },
  '.board .gk': { fill: 'var(--acc2)' },
  '.board .bl': { fill: 'var(--ink)' },
  '.board .ps': { stroke: 'var(--acc2)', strokeWidth: 0.45, strokeDasharray: '1.4 1' },
  '.board .ar': { stroke: 'var(--acc2)', strokeWidth: 0.55, markerEnd: 'url(#tb-ah)' },
  '.board g': { transition: 'opacity .6s var(--ease) var(--d,0s), transform .6s var(--ease) var(--d,0s)' },
  '.board .pg': { transformBox: 'fill-box', transformOrigin: 'center' },
  '.anim .board g': { opacity: 0 },
  '.anim .board .pg': { transform: 'scale(.3)' },
  '.anim.in .board g': { opacity: 1 },
  '.anim.in .board .pg': { transform: 'none' },
  '@media (prefers-reduced-motion: reduce)': {
    '.anim .board g': { opacity: 1 },
    '.anim .board .pg': { transform: 'none' },
  },
}
