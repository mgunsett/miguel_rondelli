import { chakra, shouldForwardProp } from '@chakra-ui/react'
import { isValidMotionProp, motion, useReducedMotion } from 'framer-motion'

// Bloques de animación de entrada. Todos respetan prefers-reduced-motion: con movimiento
// reducido el contenido aparece directamente en su estado final.

export const EASE = [0.23, 1, 0.32, 1]

const motionProps = (prop) => isValidMotionProp(prop) || shouldForwardProp(prop)

// Caja de Chakra con props de Framer Motion (initial, animate, variants, transition...)
export const MotionBox = chakra(motion.div, { shouldForwardProp: motionProps })
export const MotionG = chakra(motion.g, { shouldForwardProp: motionProps })
export const MotionCircle = chakra(motion.circle, { shouldForwardProp: motionProps })

const variants = {
  hidden: ({ x, y }) => ({ opacity: 0, x, y }),
  show: ({ delay }) => ({ opacity: 1, x: 0, y: 0, transition: { duration: 0.7, ease: EASE, delay } }),
}

// Entra con fade + desplazamiento al aparecer en pantalla (o al montarse si onMount).
export function Reveal({ x = 0, y = 24, delay = 0, amount = 0.15, onMount = false, ...props }) {
  const reduce = useReducedMotion()
  const trigger = onMount ? { animate: 'show' } : { whileInView: 'show', viewport: { once: true, amount } }
  return (
    <MotionBox
      variants={variants}
      custom={{ x, y, delay }}
      initial={reduce ? 'show' : 'hidden'}
      {...trigger}
      {...props}
    />
  )
}

// Crece en horizontal desde la izquierda cuando `on` es true (barras y líneas).
export function Grow({ on, delay = 0, duration = 1, ...props }) {
  const reduce = useReducedMotion()
  return (
    <MotionBox
      transformOrigin="left"
      initial={reduce ? false : { scaleX: 0 }}
      animate={{ scaleX: on ? 1 : 0 }}
      transition={{ duration: reduce ? 0 : duration, delay, ease: EASE }}
      {...props}
    />
  )
}
