import { Grid, Text } from '@chakra-ui/react'
import CountUp from '../../components/UI/CountUp'
import { Grow } from '../../components/UI/Reveal'
import { useCareer } from '../../hooks/useCareer'
import { GOALS_PER_GAME } from './careerStats'
import { StatCard } from './StatCard'

const goalsPerGame = (totals) => (totals.gf === null ? GOALS_PER_GAME : totals.gf / totals.pj)

const kpisOf = (totals) => [
  { value: totals.pj, label: 'Partidos dirigidos' },
  { value: totals.pg, label: 'Victorias', gold: true },
  { value: totals.ppm.toFixed(2), label: 'Puntos por partido' },
  ...(goalsPerGame(totals) ? [{ value: goalsPerGame(totals).toFixed(1), label: 'Goles a favor / PJ' }] : []),
]

// Cuatro números clave de la carrera.
export function KpiRow({ on }) {
  const { totals } = useCareer()
  return (
    <Grid templateColumns={{ base: '1fr 1fr', md: 'repeat(4, 1fr)' }} gap="clamp(0.625rem, 1.6vh, 0.875rem)">
      {kpisOf(totals).map((k, i) => (
        <StatCard key={k.label} delay={0.1 + i * 0.1} px={5} py={{ base: 5, md: 'clamp(0.75rem, 2.2vh, 1.25rem)' }} transition="border-color 0.3s, transform 0.3s" _hover={{ borderColor: 'rgba(217,182,39,0.4)', transform: 'translateY(-3px)' }}>
          <Text textStyle="display" lineHeight={0.9} fontSize={{ base: '38px', md: 'clamp(34px, 5.2vh, 48px)' }} color={k.gold ? 'brand.dorado' : 'brand.bone'} sx={{ fontVariantNumeric: 'tabular-nums' }}>
            <CountUp value={k.value} run={on} />
          </Text>
          <Text textStyle="label" fontSize={{ base: '2xs', md: 'xs' }} fontWeight={600} mt={{ base: 2, md: 'clamp(0.375rem, 1.2vh, 0.625rem)' }}>{k.label}</Text>
          <Grow on={on} delay={0.3 + i * 0.1} position="absolute" left={5} bottom={0} w={9} h="3px" bg="brand.rojo" />
        </StatCard>
      ))}
    </Grid>
  )
}
