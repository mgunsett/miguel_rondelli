import { Box, Grid, Heading, Image, Text } from '@chakra-ui/react'
import { Reveal } from '../../components/UI/Reveal'

// Un logro como renglón de acta: año en contorno, título, club, detalle y escudo.
// El destacado (el más reciente) lleva una barra roja y el año relleno en dorado.
export function HonorRow({ honor, logo, index, featured = false }) {
  return (
    <Reveal delay={index * 0.08} role="group" position="relative" borderBottom="1px solid" borderColor="brand.line">
      {featured && <Box position="absolute" top={0} bottom={0} left={{ base: -5, md: -6 }} w={{ base: "3px", md: 1 }} bg="brand.rojo" />}
      <Grid
        as="article"
        templateColumns={{ base: '1fr 48px', md: '170px minmax(0, 1.1fr) minmax(0, 1fr) 48px' }}
        columnGap={{ base: 4, md: 6 }}
        rowGap={{ base: 2, md: 6 }}
        alignItems="center"
        py={{ base: 5, md: 'clamp(0.75rem, 2.2vh, 1.25rem)' }}
      >
        <Text
          textStyle="display"
          whiteSpace="nowrap"
          fontSize={{ base: '38px', md: 'clamp(38px, 6vh, 50px)' }}
          color={featured ? 'brand.dorado' : 'transparent'}
          sx={{ WebkitTextStroke: featured ? 0 : '1.2px rgba(247,244,238,0.33)', transition: '-webkit-text-stroke-color 0.3s' }}
          _groupHover={featured ? {} : { WebkitTextStrokeColor: '#D9B627' }}
        >
          {honor.year.replace(/ /g, '')}
        </Text>
        <Box gridColumn={{ base: '1 / -1', md: 'auto' }}>
          <Heading as="h3" textStyle="display" fontSize={{ base: '26px', md: 'clamp(24px, 3.6vh, 30px)' }}>{honor.title}</Heading>
          <Text mt={2} fontSize="xs" fontWeight={600} letterSpacing="caps" textTransform="uppercase" color="brand.dorado">{honor.club}</Text>
        </Box>
        <Text gridColumn={{ base: '1 / -1', md: 'auto' }} fontFamily="body" fontSize="sm" lineHeight={1.55} color="brand.gray">{honor.detail}</Text>
        {logo ? <Image src={logo} alt={`Escudo de ${honor.club}`} loading="lazy" boxSize={{ base: 10, md: "2.75rem" }} objectFit="contain" justifySelf="end" gridRow={{ base: 1, md: 'auto' }} gridColumn={{ base: 2, md: 'auto' }} /> : <Box />}
      </Grid>
    </Reveal>
  )
}
