import { Box } from '@chakra-ui/react'
import { coachData } from '../../data/coachData'
import { Section, SectionHeader } from '../../components/UI/Section'
import { HonorRow } from './HonorRow'

// El escudo sale de la trayectoria: el club del logro coincide con un club de career
const logoFor = (club) =>
  coachData.career.find((c) => c.club === club || c.club.startsWith(club) || club.startsWith(c.club))?.logo

// Palmarés · Acta: cada logro es un renglón ancho, como un acta.
export function HonorsSection() {
  return (
    <Section id="palmares" bg="brand.carbon">
      <SectionHeader kicker="Logros a nivel club" title="Palmarés" />
      <Box borderTop="1px solid" borderColor="brand.line">
        {coachData.honors.map((honor, i) => <HonorRow key={`${honor.title}-${honor.club}-${honor.year}`} honor={honor} logo={logoFor(honor.club)} index={i} featured={i === 0} />)}
      </Box>
    </Section>
  )
}
