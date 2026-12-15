import { useRef, useState } from 'react'
import { Box, Flex, Grid, Text } from '@chakra-ui/react'
import { useInView } from 'framer-motion'
import { coachData } from '../../data/coachData'
import { Section, SectionHeader } from '../../components/UI/Section'
import { IdeaTabs } from './IdeaTabs'
import { TacticBoard } from './TacticBoard'

const IDEAS = coachData.philosophy
const pad = (n) => String(n).padStart(2, '0')

// Filosofía · Pizarra con pestañas: las ideas de juego a la izquierda y una pizarra
// que se redibuja con cada idea a la derecha. En mobile la pizarra va primero.
export function PhilosophySection() {
  const [active, setActive] = useState(0)
  const boardRef = useRef(null)
  const seen = useInView(boardRef, { once: true, amount: 0.25 })
  const idea = IDEAS[active]

  return (
    <Section id="filosofia">
      <SectionHeader kicker="Idea de juego" title="Filosofía" />
      <Grid templateColumns={{ base: '1fr', md: 'minmax(0, 5fr) minmax(0, 7fr)' }} gap={{ base: 7, md: 12 }} alignItems="center">
        <IdeaTabs ideas={IDEAS} active={active} onChange={setActive} />
        <Box ref={boardRef} order={{ base: -1, md: 0 }} p={{ base: 4, md: 'clamp(0.875rem, 2.6vh, 1.375rem)' }} border="1px solid" borderColor="brand.line" borderRadius="xl" bg="radial-gradient(120% 90% at 50% 40%, #1c181a, #0e0c0d)">
          <Flex justify="space-between" mb={{ base: 3, md: 'clamp(0.5rem, 2vh, 1rem)' }} textStyle="label" letterSpacing="0.24em">
            <Text>Pizarra · {idea.tag}</Text>
            <Text color="brand.dorado">{pad(active + 1)} / {pad(IDEAS.length)}</Text>
          </Flex>
          <TacticBoard key={idea.id} type={idea.board} on={seen} />
        </Box>
      </Grid>
    </Section>
  )
}
