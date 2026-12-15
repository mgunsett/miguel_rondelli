import { useRef } from 'react'
import { Grid, Text } from '@chakra-ui/react'
import useReveal from '../../hooks/useReveal'
import { Section, SectionHeader } from '../../components/UI/Section'
import { EffectivenessCard } from './EffectivenessCard'
import { KpiRow } from './KpiRow'
import { PointsChart } from './PointsChart'
import { RecordCard } from './RecordCard'

const GAP = 'clamp(0.625rem, 1.6vh, 0.875rem)'

// Gestión · Tablero: cuatro números clave, la efectividad en un anillo, el récord total
// en una barra partida y la línea de puntos por partido de cada club.
// Los totales salen de careerTotals (la suma del récord de cada club).
export function ManagementSection() {
  const ref = useRef(null)
  const on = useReveal(ref, 0.15)

  return (
    <Section id="estadisticas">
      <SectionHeader kicker="Estadísticas de gestión" title="Números de carrera" />
      <Grid ref={ref} gap={GAP}>
        <KpiRow on={on} />
        <Grid templateColumns={{ base: '1fr', md: 'minmax(0, 4fr) minmax(0, 8fr)' }} gap={GAP}>
          <EffectivenessCard on={on} />
          <Grid templateRows="auto 1fr" gap={GAP}>
            <RecordCard on={on} />
            <PointsChart on={on} />
          </Grid>
        </Grid>
        <Text textStyle="label" mt={1} fontWeight={400} letterSpacing="0.14em" color="rgba(167,158,161,0.6)">
          Fuente: Transfermarkt y BeSoccer · Julio 2026
        </Text>
      </Grid>
    </Section>
  )
}
