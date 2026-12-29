import { Badge, Box, Circle, Flex, Grid, Icon, Image, Text } from '@chakra-ui/react'
import { Reveal } from '../../components/UI/Reveal'

// Medidas que se achican en pantallas bajas (escudo-parada y espacio hasta la tarjeta)
export const NODE_SIZE = { base: '4.5rem', md: 'clamp(3.75rem, 8.5vh, 5rem)' }
export const NODE_HALF = { base: '2.25rem', md: 'calc(clamp(3.75rem, 8.5vh, 5rem) / 2)' }
const CARD_GAP = { base: 5, md: 'clamp(0.75rem, 2.2vh, 1.25rem)' }

const splitName = (club) => {
  const [name, extra] = club.split(/\s+—\s+/)
  return { name, extra }
}

function Chip({ children, tone }) {
  const tones = {
    gold: { bg: 'brand.dorado', color: 'brand.negro', borderColor: 'brand.dorado' },
    soft: { bg: 'transparent', color: 'brand.gray', borderColor: 'rgba(247,244,238,0.15)' },
    red: { bg: 'rgba(196,30,42,0.14)', color: 'brand.bone', borderColor: 'rgba(196,30,42,0.5)' },
  }
  return <Badge variant="outline" border="1px solid" borderRadius="full" px={2} py={1} fontFamily="mono" fontSize="2xs" letterSpacing="0.16em" boxShadow="none" {...tones[tone]}>{children}</Badge>
}

const goalsAvg = (n, pj) => (n / pj).toFixed(1)

// Partidos de la etapa; con datos de la API suma goles por partido y % de puntos.
function Record({ record }) {
  const rows = [[[record.pj, 'PJ'], [record.pg, 'PG', true], [record.pe, 'PE'], [record.pp, 'PP']]]
  if (record.fromApi) {
    rows.push([[record.gf, 'GF'], [record.gc, 'GC'], [goalsAvg(record.gf, record.pj), 'GF/PJ'], [`${Math.round(record.pctPuntos)}%`, 'Pts', true]])
  }
  return (
    <Grid position="relative" templateColumns="repeat(4, auto)" justifyContent="space-between" mt={{ base: 4, md: 'clamp(0.75rem, 2vh, 1.125rem)' }} mb={{ base: 4, md: 'clamp(0.75rem, 2vh, 1.125rem)' }} columnGap={3} rowGap={{ base: 3, md: 'clamp(0.5rem, 1.4vh, 0.75rem)' }}>
      {rows.flat().map(([value, label, gold]) => (
        <Box key={label}>
          <Text textStyle="display" fontSize="24px" color={gold ? 'brand.dorado' : 'brand.bone'} sx={{ fontVariantNumeric: 'tabular-nums' }}>{value}</Text>
          <Text textStyle="label" letterSpacing="caps">{label}</Text>
        </Box>
      ))}
    </Grid>
  )
}

function Achievements({ items }) {
  return (
    <Flex mt="auto" pt={{ base: 4, md: 'clamp(0.75rem, 2vh, 1.125rem)' }} borderTop="1px solid" borderColor="rgba(247,244,238,0.1)" align="center" gap={3} color="brand.dorado">
      <Icon viewBox="0 0 24 24" boxSize={6} flexShrink={0} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M7 4h10v5a5 5 0 01-10 0z" />
        <path d="M7 6H4v1a3 3 0 003 3M17 6h3v1a3 3 0 01-3 3M12 14v4M8 20h8" />
      </Icon>
      <Box>
        <Text textStyle="label" letterSpacing="0.22em" color="brand.dorado">Logros</Text>
        <Text fontWeight={600} fontSize="sm" lineHeight={1.3} letterSpacing="0.03em" color="brand.bone">{items.join(' · ')}</Text>
      </Box>
    </Flex>
  )
}

// Una parada del recorrido: el escudo sobre la línea y la tarjeta con años, club, récord y logros.
export function StopCard({ item, current, index }) {
  const { name, extra } = splitName(item.club)
  const tags = [item.country, extra || item.role].filter(Boolean)

  return (
    <Reveal data-stop y={26} delay={index * 0.09} amount={0.1} role="group" scrollSnapAlign="start" flex="none" position="relative" display="flex" flexDirection="column" alignItems="center" w={{ base: 'min(78vw, 290px)', md: 'clamp(250px, 21vw, 282px)' }}>
      <Circle
        size={NODE_SIZE}
        position="relative"
        zIndex={1}
        bg="brand.negro"
        border={current ? '2px solid' : '1px solid'}
        borderColor={current ? 'brand.dorado' : 'rgba(196,30,42,0.45)'}
        boxShadow={current ? '0 0 0 8px #0B0A0B, 0 0 0 9px rgba(217,182,39,0.3), 0 0 30px rgba(217,182,39,0.22)' : '0 0 0 8px #0B0A0B, 0 8px 20px rgba(0,0,0,0.5)'}
        transition="transform 0.4s, border-color 0.3s"
        _groupHover={{ transform: 'translateY(-4px)', borderColor: 'brand.rojo' }}
      >
        <Image src={item.logo} alt={`Escudo de ${name}`} boxSize="62%" objectFit="contain" draggable={false} />
      </Circle>

      <Flex
        direction="column"
        flex={1}
        position="relative"
        overflow="hidden"
        w="100%"
        mt={CARD_GAP}
        p={{ base: 5, md: 'clamp(1rem, 2.6vh, 1.375rem) 1.25rem' }}
        minH={{ base: '300px', md: 'clamp(250px, calc(100vh - 420px), 310px)' }}
        borderRadius="xl"
        border="1px solid"
        borderColor={current ? 'rgba(217,182,39,0.4)' : 'brand.line'}
        bg={current ? 'linear-gradient(180deg, #1f1a10, #120f10 70%)' : 'linear-gradient(180deg, #1C181A, #121012)'}
        transition="transform 0.4s, border-color 0.3s"
        _groupHover={{ transform: 'translateY(-6px)', borderColor: 'rgba(247,244,238,0.25)' }}
      >
        <Image src={item.logo} alt="" aria-hidden="true" position="absolute" right="-18%" bottom="-16%" w="78%" opacity={current ? 0.1 : 0.07} filter="grayscale(1) brightness(1.6)" pointerEvents="none" draggable={false} transition="opacity 0.4s, transform 0.6s" _groupHover={{ opacity: 0.13, transform: 'scale(1.04) rotate(-3deg)' }} />
        <Text textStyle="display" position="relative" lineHeight={0.9} fontSize={{ base: '30px', md: 'clamp(26px, 2.2vw, 32px)' }} color={current ? 'brand.dorado' : 'brand.rojoLight'}>{item.years}</Text>
        <Text as="h3" textStyle="display" position="relative" lineHeight={0.95} mt={{ base: 2, md: 'clamp(0.375rem, 1.2vh, 0.625rem)' }} fontSize={{ base: '26px', md: 'clamp(22px, 1.9vw, 28px)' }}>{name}</Text>
        <Flex position="relative" wrap="wrap" gap={1.5} mt={{ base: 3, md: 'clamp(0.625rem, 1.6vh, 0.875rem)' }}>
          {current && <Chip tone="gold">Actual</Chip>}
          {tags.map((t, i) => <Chip key={t} tone={i ? 'red' : 'soft'}>{t}</Chip>)}
        </Flex>
        {item.record && <Record record={item.record} />}
        {item.highlights?.length > 0 && <Achievements items={item.highlights} />}
      </Flex>
    </Reveal>
  )
}
