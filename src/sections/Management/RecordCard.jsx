import { Box, Flex, Text } from '@chakra-ui/react'
import CountUp from '../../components/UI/CountUp'
import { Grow } from '../../components/UI/Reveal'
import { StatCard } from './StatCard'
import { useCareer } from '../../hooks/useCareer'

const RESULTS = [
  { key: 'pg', letter: 'V', name: 'Victorias', color: 'brand.dorado', delay: 0.3 },
  { key: 'pe', letter: 'E', name: 'Empates', color: '#8f878a', delay: 0.45 },
  { key: 'pp', letter: 'D', name: 'Derrotas', color: 'brand.rojo', delay: 0.6 },
]

// Récord total: una barra partida en victorias, empates y derrotas.
export function RecordCard({ on }) {
  const { totals, percent } = useCareer()
  return (
    <StatCard delay={0.1} px={{ base: 4, md: "1.375rem" }} py={{ base: 5, md: 'clamp(0.875rem, 2.2vh, 1.25rem)' }}>
      <Flex justify="space-between" align="center" wrap="wrap" gap={3}>
        <Text textStyle="kicker" letterSpacing="0.26em">Récord total · {totals.pj} partidos</Text>
        <Flex gap={{ base: 3, md: 3.5 }} textStyle="label" fontWeight={400} letterSpacing="0.18em">
          {RESULTS.map((r) => (
            <Flex key={r.key} align="center" gap={2}>
              <Box boxSize={2.5} borderRadius="2px" bg={r.color} />
              {r.name}
            </Flex>
          ))}
        </Flex>
      </Flex>
      <Flex role="img" aria-label={`${totals.pg} victorias, ${totals.pe} empates y ${totals.pp} derrotas`} gap="3px" h={3.5} mt={{ base: 3, md: 'clamp(0.625rem, 1.8vh, 1rem)' }} borderRadius="md" overflow="hidden">
        {RESULTS.map((r) => <Grow key={r.key} on={on} delay={r.delay} flex={totals[r.key]} bg={r.color} />)}
      </Flex>
      <Flex gap="3px" mt={{ base: 2, md: 'clamp(0.5rem, 1.4vh, 0.75rem)' }}>
        {RESULTS.map((r) => (
          <Box key={r.key} flex={totals[r.key]}>
            <Text textStyle="display" fontSize={{ base: '22px', md: 'clamp(22px, 3.2vh, 26px)' }}><CountUp value={totals[r.key]} run={on} /></Text>
            <Text textStyle="label" fontWeight={400} letterSpacing="0.16em">{r.letter} · {percent(totals[r.key])}%</Text>
          </Box>
        ))}
      </Flex>
    </StatCard>
  )
}
