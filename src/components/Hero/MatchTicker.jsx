import { Box, Flex, Image, Text } from '@chakra-ui/react'

// MatchBox · Zócalo de TV (M1 del catálogo, kit DT).
// Barra pegada abajo del hero con el último resultado y el próximo partido.
// Los partidos salen de useMatches() (panel /admin o matchData.js). Sin escudo se muestra la sigla.

const hasScore = (m) => m?.homeScore !== null && m?.homeScore !== undefined && m?.homeScore !== '' &&
  m?.awayScore !== null && m?.awayScore !== undefined && m?.awayScore !== ''

function Shield({ team, size = '28px' }) {
  if (team?.shield) return <Image src={team.shield} alt="" boxSize={size} objectFit="contain" flexShrink={0} />
  return (
    <Flex boxSize={size} flexShrink={0} align="center" justify="center" borderRadius="full" border="1.5px solid"
      borderColor="brand.gray" fontSize="9px" fontWeight="700" letterSpacing="0.04em" color="brand.bone" aria-hidden="true">
      {team?.name?.slice(0, 3).toUpperCase()}
    </Flex>
  )
}

function Row({ m, label, next }) {
  const score = !next && hasScore(m)
  return (
    <Flex direction={{ base: 'column', lg: 'row' }} align={{ base: 'stretch', lg: 'center' }} gap={{ base: 2, lg: 4 }} minW={0} flex={1} py={{ base: 3, lg: 0 }}>
      <Flex flexShrink={0} justify="space-between" align="baseline">
        <Text fontSize="10px" fontWeight="700" letterSpacing="0.24em" textTransform="uppercase" color={next ? 'brand.dorado' : 'brand.rojoLight'}>{label}</Text>
        <Text display={{ base: 'block', lg: 'none' }} fontSize="10px" color="brand.gray" letterSpacing="0.06em" textTransform="uppercase">{m.date}{m.competition ? ` · ${m.competition}` : ''}</Text>
      </Flex>
      <Flex align="center" gap={{ base: 2, lg: 3 }} minW={0} flex={1} justify={{ base: 'space-between', lg: 'flex-start' }}>
        <Shield team={m.home} />
        <Text fontSize={{ base: '12px', lg: '13px' }} fontWeight="700" letterSpacing="0.06em" textTransform="uppercase" noOfLines={1} minW={0}>{m.home?.name}</Text>
        <Flex flexShrink={0} align="center" justify="center" minW="64px" h="34px" px={2}
          bg={score ? 'brand.rojo' : 'transparent'} border="1.5px solid" borderColor={score ? 'brand.rojo' : 'brand.dorado'}
          color={score ? 'brand.bone' : 'brand.dorado'} fontFamily="heading" fontSize={score ? '22px' : '15px'}
          letterSpacing={score ? '0.04em' : '0.2em'} sx={{ fontVariantNumeric: 'tabular-nums' }}>
          {score ? `${m.homeScore} – ${m.awayScore}` : 'VS'}
        </Flex>
        <Text fontSize={{ base: '12px', lg: '13px' }} fontWeight="700" letterSpacing="0.06em" textTransform="uppercase" noOfLines={1} minW={0}>{m.away?.name}</Text>
        <Shield team={m.away} />
      </Flex>
      <Box display={{ base: 'none', xl: 'block' }} flexShrink={0} textAlign="right">
        <Text fontSize="11px" color="brand.bone" letterSpacing="0.08em" textTransform="uppercase">{m.date}</Text>
        <Text fontSize="10px" color="brand.gray" letterSpacing="0.06em">{[m.competition, m.stadium].filter(Boolean).join(' · ')}</Text>
      </Box>
    </Flex>
  )
}

export default function MatchTicker({ last, next }) {
  if (!last && !next) return null
  return (
    <Flex role="group" aria-label="Partidos" direction={{ base: 'column', lg: 'row' }} align={{ base: 'stretch', lg: 'center' }}
      gap={{ base: 0, lg: 8 }} bg={{ base: 'brand.carbon', lg: 'rgba(11,10,11,0.88)' }} backdropFilter={{ lg: 'blur(14px)' }}
      borderTop="2px solid" borderColor="brand.rojo" px={{ base: 4, lg: '60px' }} py={{ base: 1, lg: 4 }} fontFamily="mono"
      sx={{ '& > * + *': { borderTop: { base: '1px solid', lg: 0 }, borderLeft: { base: 0, lg: '1px solid' }, borderColor: 'rgba(247,244,238,0.12)', pl: { lg: 8 } } }}>
      {last && <Row m={last} label="Último partido" />}
      {next && <Row m={next} label="Próximo partido" next />}
    </Flex>
  )
}
