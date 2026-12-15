import { Box, Container, Flex, Grid, IconButton, Image, Link, Text, Tooltip } from '@chakra-ui/react'
import { FaArrowUp } from 'react-icons/fa'
import { coachData } from '../../data/coachData'
import { scrollToTop } from '../../utils/scroll'
import sportfolioWeb from '@assets/sportfolio_web.webp'

// Footer · Escudos: la fila de clubes de su carrera (el actual a color y subrayado en
// dorado), y abajo las iniciales, el copyright, el crédito del desarrollo y "volver arriba".

const shortName = (club) => club.split(/\s+—\s+/)[0]
// Un escudo por club (U. Católica aparece dos veces en la trayectoria)
const CRESTS = coachData.career.filter((c, i, all) => all.findIndex((x) => x.logo === c.logo) === i)

function Crests() {
  return (
    <Box borderBottom="1px solid" borderColor="brand.line">
      <Flex as="ul" aria-label="Clubes de su carrera" listStyleType="none" justify="center" wrap="wrap" gap={{ base: 3.5, md: 'clamp(1rem, 2.6vw, 2.75rem)' }} px={4} py={6}>
        {CRESTS.map((c, i) => (
          <Tooltip key={c.club} label={`${shortName(c.club)} · ${c.years.replace(/\s/g, '')}`} hasArrow bg="brand.dorado" color="brand.negro" fontSize="2xs" letterSpacing="0.16em" textTransform="uppercase">
            <Box as="li" position="relative">
              <Image src={c.logo} alt={shortName(c.club)} loading="lazy" boxSize={{ base: 8, md: 'clamp(30px, 2.8vw, 42px)' }} objectFit="contain" filter={i === 0 ? 'none' : 'grayscale(1) brightness(1.2)'} opacity={i === 0 ? 1 : 0.55} transition="filter 0.35s, opacity 0.35s, transform 0.35s" _hover={{ filter: 'none', opacity: 1, transform: 'translateY(-3px)' }} />
              {i === 0 && <Box position="absolute" insetX="20%" bottom={-3} h="2px" bg="brand.dorado" />}
            </Box>
          </Tooltip>
        ))}
      </Flex>
    </Box>
  )
}

export default function Footer() {
  return (
    <Box as="footer" bg="brand.footer" borderTop="1px solid" borderColor="brand.line" color="brand.bone" fontFamily="mono">
      <Crests />
      <Container maxW="page" px={{ base: 5, md: 12 }}>
        <Grid templateColumns={{ base: '1fr', md: '1fr auto 1fr' }} alignItems="center" gap={{ base: 4, md: 6 }} py={{ base: 6, md: 6 }}>
          <Link href="#hero" onClick={(e) => { e.preventDefault(); scrollToTop() }} aria-label="Volver al inicio" textStyle="display" fontSize="30px" letterSpacing="0.08em" color="brand.dorado" _hover={{ textDecoration: 'none' }}>
            {coachData.initials}<Text as="span" color="brand.rojo">_</Text>
          </Link>
          <Text fontSize="xs" letterSpacing="0.12em" textTransform="uppercase" color="brand.gray" textAlign={{ base: 'left', md: 'center' }}>
            © 2026 {coachData.displayName} · DT · Todos los derechos reservados
          </Text>
          <Flex justify={{ base: 'space-between', md: 'flex-end' }} align="center" gap={8}>
            <Flex direction="column" align="flex-start"  fontSize="xs" letterSpacing="0.05em">
              Desarrollo Web
              <Link href="https://matiasgunsett.netlify.app/" isExternal aria-label="Sportfolio Web" transition="opacity 0.2s" _hover={{ opacity: 0.6 }}>
                <Image src={sportfolioWeb} alt="Sportfolio Web" display="block" w="75px" h="auto" pt={1} />
              </Link>
            </Flex>
            <IconButton aria-label="Volver arriba" icon={<FaArrowUp size={14} />} onClick={scrollToTop} isRound variant="outline" boxSize="2.5rem" color="brand.dorado" borderWidth="1.5px" borderColor="brand.dorado" transition="transform 0.3s" _hover={{ bg: 'transparent', transform: 'translateY(-4px)' }} />
          </Flex>
        </Grid>
      </Container>
    </Box>
  )
}
