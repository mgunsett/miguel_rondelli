import { useRef } from 'react'
import { Box, Container, Flex } from '@chakra-ui/react'
import { useInView } from 'framer-motion'
import { coachData } from '../../data/coachData'
import { Grow } from '../../components/UI/Reveal'
import { PAGE_PX, Section } from '../../components/UI/Section'
import { CareerHeader } from './CareerHeader'
import { NODE_HALF, StopCard } from './StopCard'
import { YearRuler } from './YearRuler'
import useCareerRail from './useCareerRail'

const HIDE_SCROLLBAR = { scrollbarWidth: 'none', '&::-webkit-scrollbar': { display: 'none' } }

// Trayectoria · Recorrido: un carril horizontal de paradas, del club actual (izquierda) al
// comienzo (derecha). Se recorre con flechas, arrastrando o deslizando.
export function CareerSection() {
  const career = coachData.career
  const { railRef, rowRef, edges, bar, ticks, rowW, scrollStep } = useCareerRail(career)
  const drawn = useInView(rowRef, { once: true, amount: 0.2 })

  return (
    <Section id="trayectoria" bleed>
      <Container maxW="page" px={{ base: 5, md: 12 }}>
        <CareerHeader career={career} edges={edges} onStep={scrollStep} />
      </Container>

      <Box ref={railRef} overflowX="auto" px={PAGE_PX} cursor="grab" scrollSnapType="x mandatory" sx={{ ...HIDE_SCROLLBAR, scrollPaddingInline: PAGE_PX }}>
        <Flex ref={rowRef} position="relative" gap="1.375rem" w="max-content" pb={2.5}>
          <Box position="absolute" insetX={0} top={NODE_HALF} h="2px" bg="rgba(247,244,238,0.12)">
            <Grow on={drawn} duration={1.6} position="absolute" inset={0} bg="linear-gradient(90deg, #D9B627 0%, #C41E2A 100%)" />
          </Box>
          {career.map((item, i) => <StopCard key={`${item.club}-${item.years}`} item={item} current={i === 0} index={i} />)}
        </Flex>
        <YearRuler ticks={ticks} width={rowW} />
      </Box>

      <Container maxW="page" px={{ base: 5, md: 12 }}>
        <Box h="2px" borderRadius="full" bg="rgba(247,244,238,0.1)" mt={1.5} overflow="hidden">
          <Box h="100%" w={`${bar.w}%`} bg="brand.bone" transform={`translateX(${bar.x}%)`} transition="transform 0.15s linear" />
        </Box>
      </Container>
    </Section>
  )
}
