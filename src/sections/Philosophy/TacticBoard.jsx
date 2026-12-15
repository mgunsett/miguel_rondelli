import { chakra } from '@chakra-ui/react'
import { useReducedMotion } from 'framer-motion'
import { EASE, MotionG } from '../../components/UI/Reveal'
import { FORMATIONS, PITCH_H, PITCH_W } from './formations'

const Svg = chakra.svg
const Rect = chakra.rect
const Line = chakra.line
const Circle = chakra.circle
const Path = chakra.path
const Marker = chakra('marker')
const Defs = chakra.defs

const LINE = 'rgba(247,244,238,0.18)'

// Elemento de la pizarra que aparece en orden (fade, y escala si es una ficha).
function Piece({ on, delay = 0, grow, ...props }) {
  const reduce = useReducedMotion()
  const from = { opacity: 0, scale: grow ? 0.3 : 1 }
  return (
    <MotionG
      initial={reduce ? false : from}
      animate={on ? { opacity: 1, scale: 1 } : from}
      transition={{ duration: 0.6, delay, ease: EASE }}
      sx={{ transformBox: 'fill-box' }}
      transformOrigin="center"
      {...props}
    />
  )
}

function Pitch() {
  const mark = { fill: 'none', stroke: LINE, strokeWidth: 0.35 }
  return (
    <>
      <Rect x="0" y="0" width={PITCH_W} height={PITCH_H} {...mark} />
      <Line x1="52.5" y1="0" x2="52.5" y2={PITCH_H} {...mark} />
      <Circle cx="52.5" cy="34" r="9.15" {...mark} />
      <Rect x="0" y="13.85" width="16.5" height="40.3" {...mark} />
      <Rect x="88.5" y="13.85" width="16.5" height="40.3" {...mark} />
      <Rect x="0" y="24.85" width="5.5" height="18.3" {...mark} />
      <Rect x="99.5" y="24.85" width="5.5" height="18.3" {...mark} />
    </>
  )
}

// Pizarra táctica en SVG. `on` dispara la animación (cuando entra en pantalla).
export function TacticBoard({ type, on }) {
  const F = FORMATIONS[type] ?? FORMATIONS.estructura
  const gold = 'brand.dorado'

  return (
    <Svg viewBox={`-2 -2 ${PITCH_W + 4} ${PITCH_H + 4}`} role="img" aria-label={`Pizarra: ${F.tag}`} display="block" w="100%" h="auto" mx="auto" overflow="visible" maxH={{ md: 'max(260px, calc(100vh - 300px))' }}>
      <Defs>
        <Marker id="tb-ah" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="4" markerHeight="4" orient="auto">
          <Path d="M0 0L6 3L0 6z" fill={gold} />
        </Marker>
      </Defs>
      <Pitch />
      {F.zone && <Rect x={F.zone[0]} y={F.zone[1]} width={F.zone[2]} height={F.zone[3]} fill="rgba(196,30,42,0.15)" stroke="rgba(196,30,42,0.53)" strokeWidth={0.35} strokeDasharray="1.2 1" />}
      {F.pass?.slice(0, -1).map((from, i) => {
        const [x1, y1] = F.p[from]
        const [x2, y2] = F.p[F.pass[i + 1]]
        return <Piece key={`pass${i}`} on={on} delay={i * 0.18}><Line x1={x1} y1={y1} x2={x2} y2={y2} stroke={gold} strokeWidth={0.45} strokeDasharray="1.4 1" /></Piece>
      })}
      {F.a?.map(([i, x, y], k) => (
        <Piece key={`arrow${k}`} on={on} delay={0.5 + k * 0.12}>
          <Line x1={F.p[i][0]} y1={F.p[i][1]} x2={x} y2={y} stroke={gold} strokeWidth={0.55} markerEnd="url(#tb-ah)" />
        </Piece>
      ))}
      {F.ball && <Circle cx={F.ball[0]} cy={F.ball[1]} r="1.6" fill="brand.bone" />}
      {F.p.map(([x, y], i) => (
        <Piece key={`player${i}`} on={on} grow delay={i * 0.04}>
          <Circle cx={x} cy={y} r="2.6" fill={i ? 'brand.rojo' : gold} stroke="brand.bone" strokeWidth={0.5} />
        </Piece>
      ))}
    </Svg>
  )
}
