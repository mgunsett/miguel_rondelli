import { Box } from '@chakra-ui/react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { EASE } from '../../components/UI/Reveal'
import { FORMATIONS, PITCH_H, PITCH_W } from './formations'

// Pizarra táctica en SVG: una cancha de 105 x 68 con césped a franjas y todas sus
// marcas (áreas, puntos de penal, medialunas, córners y arcos). Al entrar en pantalla
// se dibujan las líneas y caen los jugadores; al cambiar de idea los mismos once
// jugadores se desplazan a sus nuevas posiciones y se redibujan flechas, pases y zonas.
//
// Ojo: los elementos de la cancha son SVG nativos (no chakra.rect): Chakra trata
// width/height como estilos del tema y deforma los rectángulos.

const LINE = 'rgba(244,241,232,0.55)'
const GOLD = 'var(--chakra-colors-brand-dorado)'
const RED = 'var(--chakra-colors-brand-rojo)'
const BONE = 'var(--chakra-colors-brand-bone)'
const W = PITCH_W
const H = PITCH_H

// Marcas de la cancha como trazos (para poder dibujarlas con pathLength)
const MARKS = [
  `M0 0H${W}V${H}H0Z`, // perímetro
  `M52.5 0V${H}`, // mitad de cancha
  'M52.5 24.85A9.15 9.15 0 1 1 52.5 43.15A9.15 9.15 0 1 1 52.5 24.85', // círculo central
  'M0 13.84H16.5V54.16H0', // área grande izquierda
  `M${W} 13.84H88.5V54.16H${W}`, // área grande derecha
  'M0 24.84H5.5V43.16H0', // área chica izquierda
  `M${W} 24.84H99.5V43.16H${W}`, // área chica derecha
  'M16.5 26.69A9.15 9.15 0 0 1 16.5 41.31', // medialuna izquierda
  'M88.5 26.69A9.15 9.15 0 0 0 88.5 41.31', // medialuna derecha
  'M0 1A1 1 0 0 0 1 0', `M${W - 1} 0A1 1 0 0 0 ${W} 1`, // córners de arriba
  `M0 ${H - 1}A1 1 0 0 1 1 ${H}`, `M${W - 1} ${H}A1 1 0 0 1 ${W} ${H - 1}`, // córners de abajo
]
const SPOTS = [[52.5, 34], [11, 34], [94, 34]]
const STRIPES = Array.from({ length: 10 }, (_, i) => i).filter((i) => i % 2 === 0)

function Pitch({ on, reduce }) {
  const draw = (i) => ({
    initial: reduce ? false : { pathLength: 0, opacity: 0 },
    animate: on || reduce ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 },
    transition: { pathLength: { duration: 1.1, delay: i * 0.05, ease: EASE }, opacity: { duration: 0.2, delay: i * 0.05 } },
  })
  return (
    <g>
      <rect x="0" y="0" width={W} height={H} fill="#0f1c16" />
      {STRIPES.map((i) => <rect key={i} x={i * 10.5} y="0" width="10.5" height={H} fill="rgba(255,255,255,0.028)" />)}
      <rect x="-2" y="30.34" width="2" height="7.32" fill="none" stroke={LINE} strokeWidth="0.35" />
      <rect x={W} y="30.34" width="2" height="7.32" fill="none" stroke={LINE} strokeWidth="0.35" />
      {MARKS.map((d, i) => (
        <motion.path key={d} d={d} fill="none" stroke={LINE} strokeWidth="0.35" strokeLinecap="round" {...draw(i)} />
      ))}
      {SPOTS.map(([x, y]) => <circle key={x} cx={x} cy={y} r="0.45" fill={LINE} />)}
    </g>
  )
}

// Flechas, pases y zona de la idea elegida: entran dibujándose y salen con fade
function Overlay({ F, type, reduce, on }) {
  if (!on) return null
  const t = (delay, duration = 0.7) => ({ duration: reduce ? 0 : duration, delay: reduce ? 0 : delay, ease: EASE })
  const fade = { opacity: 0, transition: { duration: 0.2 } }
  return (
    <motion.g key={type} exit={fade}>
      {F.zone && (
        <motion.rect
          x={F.zone[0]} y={F.zone[1]} width={F.zone[2]} height={F.zone[3]} rx="1"
          fill="rgba(196,30,42,0.16)" stroke="rgba(196,30,42,0.7)" strokeWidth="0.35" strokeDasharray="1.2 1"
          style={{ transformBox: 'fill-box', transformOrigin: 'right center' }}
          initial={reduce ? false : { opacity: 0, scaleX: 0.4 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={t(0.35, 0.8)}
        />
      )}
      {F.pass?.slice(0, -1).map((from, i) => {
        const [x1, y1] = F.p[from]
        const [x2, y2] = F.p[F.pass[i + 1]]
        return (
          <motion.path
            key={`pass${i}`} d={`M${x1} ${y1}L${x2} ${y2}`} stroke={GOLD} strokeWidth="0.5" strokeDasharray="1.4 1" fill="none"
            initial={reduce ? false : { opacity: 0, pathLength: 0 }}
            animate={{ opacity: 1, pathLength: 1 }}
            transition={t(0.55 + i * 0.22, 0.45)}
          />
        )
      })}
      {F.a?.map(([i, x, y], k) => (
        <motion.path
          key={`arrow${k}`} d={`M${F.p[i][0]} ${F.p[i][1]}L${x} ${y}`} stroke={GOLD} strokeWidth="0.6" strokeLinecap="round"
          fill="none" markerEnd="url(#tb-ah)"
          initial={reduce ? false : { opacity: 0, pathLength: 0 }}
          animate={{ opacity: 1, pathLength: 1 }}
          transition={t(0.6 + k * 0.14, 0.55)}
        />
      ))}
    </motion.g>
  )
}

export function TacticBoard({ type, on }) {
  const reduce = useReducedMotion()
  const F = FORMATIONS[type] ?? FORMATIONS.estructura

  return (
    <Box
      as="svg"
      viewBox={`-3 -2 ${W + 6} ${H + 4}`}
      role="img"
      aria-label={`Pizarra: ${F.tag}`}
      display="block"
      w="100%"
      h="auto"
      mx="auto"
      maxH={{ md: 'max(260px, calc(100vh - 300px))' }}
      borderRadius="md"
    >
      <defs>
        <marker id="tb-ah" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="4" markerHeight="4" orient="auto">
          <path d="M0 0L6 3L0 6z" fill={GOLD} />
        </marker>
        <clipPath id="tb-pitch"><rect x="0" y="0" width={W} height={H} /></clipPath>
      </defs>

      <Pitch on={on} reduce={reduce} />

      {/* Todo lo táctico queda dentro de la cancha */}
      <g clipPath="url(#tb-pitch)">
        <AnimatePresence mode="wait">
          <Overlay key={type} F={F} type={type} reduce={reduce} on={on} />
        </AnimatePresence>
      </g>

      {F.ball && on && (
        <motion.circle
          key={`ball-${type}`} r="1.3" fill={BONE} stroke="#0B0A0B" strokeWidth="0.3"
          initial={reduce ? false : { opacity: 0, cx: F.ball[0] - 6, cy: F.ball[1] }}
          animate={{ opacity: 1, cx: F.ball[0], cy: F.ball[1] }}
          transition={{ duration: reduce ? 0 : 0.6, delay: reduce ? 0 : 0.9, ease: EASE }}
        />
      )}

      {/* Los once jugadores son siempre los mismos: al cambiar de idea se desplazan */}
      {F.p.map(([x, y], i) => (
        <motion.g
          key={i}
          initial={reduce ? false : { x, y: y - 6, opacity: 0, scale: 0.4 }}
          animate={on || reduce ? { x, y, opacity: 1, scale: 1 } : { x, y: y - 6, opacity: 0, scale: 0.4 }}
          transition={{
            duration: reduce ? 0 : 0.8,
            delay: reduce ? 0 : 0.3 + i * 0.035,
            ease: EASE,
            opacity: { duration: 0.3, delay: reduce ? 0 : 0.3 + i * 0.035 },
          }}
        >
          <ellipse cx="0.5" cy="2.4" rx="2.4" ry="0.8" fill="rgba(0,0,0,0.35)" />
          <circle r="2.6" fill={i ? RED : GOLD} stroke={BONE} strokeWidth="0.5" />
        </motion.g>
      ))}
    </Box>
  )
}
