import { Box, Flex, Image, Text, chakra } from '@chakra-ui/react'
import { useReducedMotion } from 'framer-motion'
import { EASE, MotionBox } from '../../components/UI/Reveal'
import { StatCard } from './StatCard'
import { useCareer } from '../../hooks/useCareer'
import { shortName } from './careerStats'

const Svg = chakra.svg
const Line = chakra.line
const Path = chakra.path
const Defs = chakra.defs
const Gradient = chakra.linearGradient
const Stop = chakra.stop

// Líneas guía y promedio de la carrera (siempre visibles)
function Guides() {
  const { ticks, totals, yOf } = useCareer()
  return (
    <Svg viewBox="0 0 100 100" preserveAspectRatio="none" position="absolute" inset={0} w="100%" h="100%" overflow="visible" aria-hidden="true">
      {ticks.map((t) => <Line key={t} x1="0" x2="100" y1={yOf(t)} y2={yOf(t)} stroke="rgba(247,244,238,0.08)" strokeWidth={1} vectorEffect="non-scaling-stroke" />)}
      <Line x1="0" x2="100" y1={yOf(totals.ppm)} y2={yOf(totals.ppm)} stroke="rgba(247,244,238,0.4)" strokeWidth={1.2} strokeDasharray="5 5" vectorEffect="non-scaling-stroke" />
    </Svg>
  )
}

// Línea y área de la evolución: se descubren de izquierda a derecha.
function Trend({ on }) {
  const { linePath, points } = useCareer()
  const reduce = useReducedMotion()
  const hidden = 'inset(-10% 100% -10% 0)'
  return (
    <MotionBox position="absolute" inset={0} initial={reduce ? false : { clipPath: hidden }} animate={{ clipPath: on ? 'inset(-10% 0% -10% 0)' : hidden }} transition={{ duration: reduce ? 0 : 1.6, delay: 0.3, ease: EASE }}>
      <Svg viewBox="0 0 100 100" preserveAspectRatio="none" w="100%" h="100%" overflow="visible" aria-hidden="true">
        <Defs>
          <Gradient id="trend-fill" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor="#D9B627" stopOpacity={0.22} />
            <Stop offset="1" stopColor="#D9B627" stopOpacity={0} />
          </Gradient>
        </Defs>
        <Path d={`M${points[0][0]} 100 L${linePath} L${points.at(-1)[0]} 100Z`} fill="url(#trend-fill)" />
        <Path d={`M${linePath}`} fill="none" stroke="brand.dorado" strokeWidth={3} strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      </Svg>
    </MotionBox>
  )
}

// Punto de un club: valor arriba, escudo y nombre abajo.
function ClubPoint({ club, point, index, on }) {
  const { bestPpm } = useCareer()
  const best = club.record.ppm === bestPpm
  return (
    <Box position="absolute" left={`${point[0]}%`} top={`${point[1]}%`} transform="translate(-50%, -50%)">
      <MotionBox display="flex" flexDirection="column" alignItems="center" animate={{ opacity: on ? 1 : 0 }} initial={false} transition={{ duration: 0.5, delay: 0.5 + index * 0.15 }}>
        <Box boxSize={3} borderRadius="full" bg={best ? 'brand.bone' : 'brand.dorado'} boxShadow={`0 0 0 5px rgba(217,182,39,${best ? 0.4 : 0.15})`} />
        <Text textStyle="display" position="absolute" bottom="calc(100% + 8px)" fontSize={{ base: '18px', md: '20px' }}>{club.record.ppm.toFixed(2)}</Text>
        <Flex direction="column" align="center" gap={1} position="absolute" top="calc(100% + 10px)" whiteSpace="nowrap">
          <Image src={club.logo} alt={`Escudo de ${shortName(club.club)}`} loading="lazy" boxSize={{ base: 5, md: "1.375rem" }} objectFit="contain" />
          <Text fontSize={{ base: '2xs', md: 'xs' }} fontWeight={700} letterSpacing="0.12em" textTransform="uppercase">{shortName(club.club)}</Text>
          <Text display={{ base: 'none', md: 'block' }} fontSize="2xs" letterSpacing="0.12em" color="brand.gray" sx={{ '@media (max-height: 860px)': { display: 'none' } }}>
            {club.years.replace(/\s/g, '')}
          </Text>
        </Flex>
      </MotionBox>
    </Box>
  )
}

// Puntos por partido de cada club, con el promedio de la carrera como línea punteada.
export function PointsChart({ on }) {
  const { clubs, points, ticks, totals, yOf } = useCareer()
  const label = `Puntos por partido: ${clubs.map((c) => `${shortName(c.club)} ${c.record.ppm}`).join(', ')}`

  return (
    <StatCard delay={0.2} display="flex" flexDirection="column" px={{ base: 4, md: "1.375rem" }} pt={{ base: 5, md: 'clamp(0.875rem, 2.2vh, 1.25rem)' }} pb={{ base: 6, md: "1.625rem" }}>
      <Flex justify="space-between" direction={{ base: 'column', md: 'row' }} align={{ base: 'flex-start', md: 'baseline' }} gap={{ base: 1.5, md: 3 }}>
        <Text textStyle="kicker" letterSpacing="0.26em">Puntos por partido según club</Text>
        <Flex align="center" gap={2} textStyle="label" fontWeight={400} letterSpacing="0.18em" whiteSpace="nowrap">
          <Box w="1.125rem" borderTop="1.5px dashed rgba(247,244,238,0.53)" />
          Carrera {totals.ppm.toFixed(2)} pts / PJ
        </Flex>
      </Flex>
      <Box role="img" aria-label={label} position="relative" flex={1} ml={{ base: "1.875rem", md: 8 }} mr={{ base: 1, md: 0 }} mt={{ base: 6, md: 'clamp(1rem, 2.6vh, 1.375rem)' }} minH={{ base: '240px', md: 'clamp(130px, calc(100vh - 660px), 220px)' }}>
        <Guides />
        <Trend on={on} />
        {ticks.map((t) => <Text key={t} position="absolute" left={-8} top={`${yOf(t)}%`} transform="translateY(-50%)" fontSize="2xs" letterSpacing="0.08em" color="brand.gray">{t.toFixed(1)}</Text>)}
        {clubs.map((club, i) => <ClubPoint key={club.club} club={club} point={points[i]} index={i} on={on} />)}
      </Box>
    </StatCard>
  )
}
