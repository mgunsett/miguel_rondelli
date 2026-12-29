import { Box, Flex, Image, Text, chakra } from '@chakra-ui/react'
import { useReducedMotion } from 'framer-motion'
import { coachData } from '../../data/coachData'
import CountUp from '../../components/UI/CountUp'
import { EASE, MotionCircle } from '../../components/UI/Reveal'
import { StatCard } from './StatCard'
import { useCareer } from '../../hooks/useCareer'

const CIRCUMFERENCE = 2 * Math.PI * 45

// Efectividad: anillo de victorias sobre una foto en blanco y negro.
export function EffectivenessCard({ on }) {
  const reduce = useReducedMotion()
  const { totals } = useCareer()
  const winRate = (totals.pg / totals.pj) * 100
  const ring = { cx: 50, cy: 50, r: 45, fill: 'none', strokeWidth: 7 }

  return (
    <StatCard display="flex" flexDirection="column" p={{ base: 5, md: 'clamp(1rem, 2.6vh, 1.375rem)' }} minH={{ base: '360px', md: 'clamp(260px, calc(100vh - 430px), 420px)' }}>
      <Image src={coachData.image2} alt="" loading="lazy" position="absolute" inset={0} w="100%" h="100%" objectFit="cover" objectPosition="50% 30%" filter="grayscale(1) contrast(1.05) brightness(0.55)" />
      <Box position="absolute" inset={0} bg="linear-gradient(180deg, rgba(11,10,11,0.8) 0%, rgba(11,10,11,0.33) 40%, rgba(11,10,11,0.9) 100%)" />
      <Text textStyle="kicker" position="relative" letterSpacing="0.26em">Efectividad</Text>

      <Box position="relative" w="min(190px, 70%, 26vh)" aspectRatio={1} m="auto">
        <chakra.svg viewBox="0 0 100 100" w="100%" h="100%" transform="rotate(-90deg)" aria-hidden="true">
          <chakra.circle {...ring} stroke="rgba(247,244,238,0.12)" />
          <MotionCircle
            {...ring}
            stroke="brand.dorado"
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            initial={reduce ? false : { strokeDashoffset: CIRCUMFERENCE }}
            animate={{ strokeDashoffset: on ? CIRCUMFERENCE * (1 - winRate / 100) : CIRCUMFERENCE }}
            transition={{ duration: reduce ? 0 : 1.6, delay: 0.2, ease: EASE }}
          />
        </chakra.svg>
        <Flex position="absolute" inset={0} direction="column" align="center" justify="center">
          <Text textStyle="display" fontSize={{ base: '54px', md: 'clamp(40px, 6.6vh, 58px)' }} sx={{ fontVariantNumeric: 'tabular-nums' }}>
            <CountUp value={winRate.toFixed(1)} run={on} />
            <Text as="small" fontSize="0.42em" color="brand.dorado">%</Text>
          </Text>
          <Text textStyle="label" letterSpacing="0.24em">de victorias</Text>
        </Flex>
      </Box>

      <Text position="relative" textAlign="center" fontSize={{ base: '2xs', md: 'xs' }} fontWeight={600} letterSpacing="caps" textTransform="uppercase" color="brand.bone70">
        Carrera completa · {totals.pj} partidos
      </Text>
    </StatCard>
  )
}
