import { Box, Container, Flex, Heading, Text } from '@chakra-ui/react'

// Margen lateral que alinea el contenido a la columna de 1200px (para elementos a sangre).
export const PAGE_GUTTER = 'max(var(--chakra-space-12), calc((100vw - var(--chakra-sizes-content)) / 2))'

// Mismo margen en versión responsive (20px en mobile) para elementos a sangre.
export const PAGE_PX = { base: 5, md: PAGE_GUTTER }

// Aire arriba y abajo: deja lugar a la navbar flotante y separa cada sección de la vecina.
export const SECTION_PT = { base: 24, md: 'clamp(6rem, 12vh, 9rem)' }
export const SECTION_PB = { base: 20, md: 'clamp(4rem, 9vh, 7.5rem)' }
export const HEADER_MB = { base: 6, md: 'clamp(1rem, 3vh, 2rem)' }

// Rótulo + título grande de una sección. `children` va a la derecha (tabs, totales...).
export function SectionHeader({ kicker, title, children, ...rest }) {
  return (
    <Flex justify="space-between" align={{ base: 'flex-start', md: 'flex-end' }} direction={{ base: 'column', md: 'row' }} gap={5} mb={HEADER_MB} {...rest}>
      <Box>
        <Text textStyle="kicker">{kicker}</Text>
        <Heading as="h2" textStyle="display" lineHeight={0.9} letterSpacing="0.02em" mt={2} color="brand.bone" fontSize={{ base: '4xl', md: 'clamp(2.125rem, min(3.4vw, 6.4vh), 3.5rem)' }}>
          {title}
        </Heading>
      </Box>
      {children}
    </Flex>
  )
}

// Sección de la landing: ocupa al menos una pantalla, centra su contenido en vertical
// y lo acota a 1200px. Con `bleed` el contenido maneja su propio ancho (carriles a sangre).
export function Section({ id, bg = 'brand.negro', bleed = false, children, ...rest }) {
  return (
    <Box
      as="section"
      id={id}
      bg={bg}
      position="relative"
      overflow="hidden"
      minH="100svh"
      display="flex"
      flexDirection="column"
      justifyContent="center"
      fontFamily="mono"
      color="brand.bone"
      pt={SECTION_PT}
      pb={SECTION_PB}
      {...rest}
    >
      {bleed ? children : <Container maxW="page" px={{ base: 5, md: 12 }}>{children}</Container>}
    </Box>
  )
}
