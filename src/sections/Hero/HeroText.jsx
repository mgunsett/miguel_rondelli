import { Box, Circle, Divider, Flex, Heading, Image, Text } from '@chakra-ui/react'
import { Reveal } from '../../components/UI/Reveal'
import { PAGE_GUTTER } from '../../components/UI/Section'

function RoleBadge({ short, role }) {
  return (
    <Flex align="center" gap={2} py={1.5} pe={3} ps={1.5} borderRadius="full" bg="brand.rojoAlpha" color="brand.rojo" fontSize={{ base: '2xs', md: 'xs' }} fontWeight={700} letterSpacing="caps" textTransform="uppercase">
      <Circle size={6} bg="brand.dorado" color="brand.negro" fontSize="2xs" letterSpacing={0}>{short}</Circle>
      {role}
    </Flex>
  )
}

function Identity({ coach }) {
  return (
    <Flex align="center" gap={{ base: 2.5, md: 4 }} mt={{ base: 3, md: 4 }} fontSize="xs" fontWeight={500} letterSpacing="0.1em" textTransform="uppercase">
      <Flex align="center" gap={2}>
        <Image src={coach.logoCurrentClub} alt="" boxSize={5} objectFit="contain" />
        {coach.currentClub}
      </Flex>
      <Divider orientation="vertical" h={4} borderColor="brand.line" />
      <Flex align="center" gap={2}>
        <Image src={coach.nationalityFlag} alt="" boxSize={5} objectFit="contain" />
        {coach.nationality}
      </Flex>
    </Flex>
  )
}

function Stat({ value, label, gold, first }) {
  return (
    <Box py={{ base: 2.5, md: 3 }} pe={{ base: 0, md: 7 }} ps={first ? 0 : { base: 3.5, md: 5 }} flex={{ base: 1, md: 'none' }} borderLeft={first ? 0 : '1px solid'} borderColor="brand.line">
      <Text textStyle="display" fontSize={{ base: '2xl', md: '28px' }} letterSpacing="0.02em" color={gold ? 'brand.dorado' : 'brand.rojo'}>{value}</Text>
      <Text textStyle="label" fontSize="2xs" mt={1}>{label}</Text>
    </Box>
  )
}

// Columna de texto: cargo, nombre, club y país, y las tres cifras de la carrera.
export function HeroText({ coach, totals }) {
  const stats = [
    { value: coach.age, label: 'Edad' },
    { value: totals.pj, label: 'Partidos' },
    { value: totals.pg, label: 'Victorias', gold: true },
  ]

  return (
    <Flex
      direction="column"
      justify="center"
      position="relative"
      zIndex={5}
      gridRow={{ base: 2, md: 1 }}
      gridColumn={1}
      ps={{ base: 5, md: PAGE_GUTTER }}
      pe={{ base: 5, md: 0 }}
      pt={{ base: 1, md: 'clamp(5rem, 11vh, 6.5rem)' }}
      pb={{ base: 5, md: 'clamp(1.5rem, 5vh, 2.75rem)' }}
    >
      <Reveal onMount y={28} delay={0.2} alignSelf="flex-start">
        <RoleBadge short={coach.roleShort} role={coach.role} />
      </Reveal>
      <Reveal onMount y={28} delay={0.3}>
        <Heading as="h1" textStyle="display" lineHeight={0.84} mt={{ base: 3, md: 4 }}>
          <Text as="span" display="block" color="brand.gray" letterSpacing="0.08em" fontSize={{ base: '6.5vw', md: 'clamp(1.625rem, min(2.8vw, 6vh), 2.875rem)' }}>
            {coach.name}
          </Text>
          <Text as="span" display="block" color="brand.rojo" ml="-0.05em" whiteSpace="nowrap" fontSize={{ base: '22vw', md: 'clamp(4.5rem, min(9vw, 19vh), 10rem)' }}>
            {coach.fullName}
          </Text>
        </Heading>
      </Reveal>
      <Reveal onMount y={28} delay={0.5}><Identity coach={coach} /></Reveal>
      <Reveal onMount y={28} delay={0.55} alignSelf={{ base: 'stretch', md: 'flex-start' }}>
        <Flex mt={{ base: 4, md: 5 }} borderY="1px solid" borderColor="brand.line">
          {stats.map((s, i) => <Stat key={s.label} {...s} first={i === 0} />)}
        </Flex>
      </Reveal>
    </Flex>
  )
}
