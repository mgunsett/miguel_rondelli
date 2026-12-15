import { Grid } from '@chakra-ui/react'
import { coachData } from '../../data/coachData'
import { Section, SectionHeader } from '../../components/UI/Section'
import { PressNote } from './PressNote'

// Prensa · Nota destacada: la primera nota grande con foto de fondo y las demás al
// costado, apiladas.
export function PressSection() {
  const [featured, ...rest] = coachData.press || []
  if (!featured) return null

  return (
    <Section id="prensa">
      <SectionHeader kicker="En los medios" title="Prensa" />
      <Grid templateColumns={{ base: '1fr', md: rest.length ? '1.5fr 1fr' : '1fr' }} gap={3}>
        <PressNote note={featured} featured span={rest.length || 1} />
        {rest.map((note, i) => <PressNote key={note.url} note={note} delay={(i + 1) * 0.1} />)}
      </Grid>
    </Section>
  )
}
