import { Box, Flex, Grid, Image, Text } from '@chakra-ui/react'
import CountUp from '../../components/UI/CountUp'
import { coachData } from '../../data/coachData'
import { useCareer } from '../../hooks/useCareer'
import { StatCard } from './StatCard'

const MONTHS = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']
const monthYear = (iso) => {
  const [y, m] = String(iso).split('-')
  return `${MONTHS[Number(m) - 1]} ${y}`
}

// Etapa actual: los números del equipo desde que asumió, actualizados después de cada
// partido. No aparece si todavía no hay datos.
export function CurrentClubCard({ on }) {
  const { current } = useCareer()
  if (!current) return null

  const items = [
    [current.pj, 'Partidos'],
    [current.g, 'Ganados', true],
    [current.e, 'Empatados'],
    [current.p, 'Perdidos'],
    [current.gf, 'Goles a favor'],
    [current.gc, 'Goles en contra'],
    [current.vallasInvictas, 'Vallas invictas'],
    [current.pctPuntos, '% de puntos', true],
  ]

  return (
    <StatCard px={{ base: 4, md: '1.375rem' }} py={{ base: 5, md: 'clamp(0.875rem, 2.2vh, 1.25rem)' }}>
      <Flex align="center" gap={3} mb={{ base: 5, md: 4 }}>
        <Image src={coachData.logoCurrentClub} alt="" boxSize={9} objectFit="contain" />
        <Box>
          <Text as="h3" textStyle="kicker" letterSpacing="0.26em">En {current.equipo}</Text>
          <Text textStyle="label" mt={1} fontWeight={400} letterSpacing="0.14em">Desde {monthYear(current.desde)} · Partidos oficiales</Text>
        </Box>
      </Flex>
      <Grid templateColumns={{ base: 'repeat(2, 1fr)', sm: 'repeat(4, 1fr)', lg: 'repeat(8, 1fr)' }} rowGap={5} columnGap={3}>
        {items.map(([value, label, gold]) => (
          <Box key={label} borderLeft="1px solid" borderColor="brand.line" ps={3}>
            <Text textStyle="display" fontSize={{ base: '30px', md: 'clamp(26px, 4vh, 36px)' }} color={gold ? 'brand.dorado' : 'brand.bone'} sx={{ fontVariantNumeric: 'tabular-nums' }}>
              <CountUp value={value} run={on} />
            </Text>
            <Text textStyle="label" fontSize="2xs" mt={1.5}>{label}</Text>
          </Box>
        ))}
      </Grid>
    </StatCard>
  )
}
