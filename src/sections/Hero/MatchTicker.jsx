import { Box, Flex, Image, Text } from '@chakra-ui/react'
import { PAGE_GUTTER } from '../../components/UI/Section'

// Zócalo de TV: último resultado y próximo partido (salen de useMatches).
// Sin escudo se muestra la sigla del equipo.

const hasScore = (m) => [m?.homeScore, m?.awayScore].every((s) => s !== null && s !== undefined && s !== '')

function Shield({ team }) {
  if (team?.shield) return <Image src={team.shield} alt="" boxSize={7} objectFit="contain" flexShrink={0} />
  return (
    <Flex boxSize={7} flexShrink={0} align="center" justify="center" borderRadius="full" border="1.5px solid" borderColor="brand.gray" fontSize="2xs" fontWeight={700} aria-hidden="true">
      {team?.name?.slice(0, 3).toUpperCase()}
    </Flex>
  )
}

function Result({ match, played }) {
  const score = played && hasScore(match)
  return (
    <Flex flexShrink={0} align="center" justify="center" minW={14} h={8} px={2} border="1.5px solid" borderColor={score ? 'brand.rojo' : 'brand.dorado'} bg={score ? 'brand.rojo' : 'transparent'} color={score ? 'brand.bone' : 'brand.dorado'} fontFamily="heading" fontSize={score ? 'xl' : 'sm'} letterSpacing={score ? '0.04em' : 'caps'} sx={{ fontVariantNumeric: 'tabular-nums' }}>
      {score ? `${match.homeScore} – ${match.awayScore}` : 'VS'}
    </Flex>
  )
}

function TeamName({ team }) {
  return <Text fontSize={{ base: 'xs', lg: 'sm' }} fontWeight={700} letterSpacing="0.06em" textTransform="uppercase" noOfLines={1} minW={0}>{team?.name}</Text>
}

function MatchRow({ match, label, next, divided }) {
  return (
    <Flex
      direction={{ base: 'column', lg: 'row' }}
      align={{ base: 'stretch', lg: 'center' }}
      gap={{ base: 2, lg: 4 }}
      flex={1}
      minW={0}
      py={{ base: 2.5, lg: 0 }}
      ps={{ lg: divided ? 8 : 0 }}
      borderTop={{ base: divided ? '1px solid' : 0, lg: 0 }}
      borderLeft={{ base: 0, lg: divided ? '1px solid' : 0 }}
      borderColor="brand.line"
    >
      <Flex flexShrink={0} justify="space-between" align="baseline">
        <Text textStyle="label" letterSpacing="0.24em" color={next ? 'brand.dorado' : 'brand.rojoLight'}>{label}</Text>
        <Text display={{ base: 'block', lg: 'none' }} fontSize="2xs" color="brand.gray" letterSpacing="0.06em" textTransform="uppercase">
          {match.date}{match.competition ? ` · ${match.competition}` : ''}
        </Text>
      </Flex>
      <Flex align="center" gap={{ base: 2, lg: 3 }} flex={1} minW={0} justify={{ base: 'space-between', lg: 'flex-start' }}>
        <Shield team={match.home} />
        <TeamName team={match.home} />
        <Result match={match} played={!next} />
        <TeamName team={match.away} />
        <Shield team={match.away} />
      </Flex>
      <Box display={{ base: 'none', xl: 'block' }} flexShrink={0} textAlign="right">
        <Text fontSize="xs" letterSpacing="0.08em" textTransform="uppercase">{match.date}</Text>
        <Text fontSize="2xs" color="brand.gray" letterSpacing="0.06em">{[match.competition, match.stadium].filter(Boolean).join(' · ')}</Text>
      </Box>
    </Flex>
  )
}

export function MatchTicker({ last, next }) {
  if (!last && !next) return null
  const rows = [last && { match: last, label: 'Último partido' }, next && { match: next, label: 'Próximo partido', next: true }].filter(Boolean)

  return (
    <Flex
      aria-label="Partidos"
      direction={{ base: 'column', lg: 'row' }}
      align={{ base: 'stretch', lg: 'center' }}
      gap={{ base: 0, lg: 8 }}
      bg={{ base: 'brand.carbon', lg: 'rgba(11,10,11,0.88)' }}
      backdropFilter={{ lg: 'blur(14px)' }}
      borderTop="2px solid"
      borderColor="brand.rojo"
      px={{ base: 4, lg: PAGE_GUTTER }}
      py={{ base: 1, lg: 3 }}
    >
      {rows.map((r, i) => <MatchRow key={r.label} {...r} divided={i > 0} />)}
    </Flex>
  )
}
