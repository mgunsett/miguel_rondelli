import { useCallback, useState } from 'react'
import { Button, Flex, Text, useBreakpointValue } from '@chakra-ui/react'
import { coachData } from '../../data/coachData'
import { Section, SectionHeader } from '../../components/UI/Section'
import { GalleryGrid } from './GalleryGrid'
import { GalleryLightbox } from './GalleryLightbox'
import { GalleryTabs } from './GalleryTabs'

const ALL = coachData.gallery
const CATEGORIES = [{ key: 'all', label: 'Todas' }, ...coachData.galleryCats]
const inCategory = (key) => (g) => key === 'all' || g.club === key
const COUNTS = Object.fromEntries(CATEGORIES.map((c) => [c.key, ALL.filter(inCategory(c.key)).length]))

// Galería · Mosaico con pestañas: una pestaña por club, "Ver más" y visor a pantalla completa.
export function GallerySection() {
  const [category, setCategory] = useState('all')
  const [expanded, setExpanded] = useState(false)
  const [viewing, setViewing] = useState(null)
  const cols = useBreakpointValue({ base: 2, md: 4 }, { ssr: false }) || 4

  const list = ALL.filter(inCategory(category))
  const firstPage = cols === 4 ? 10 : 5
  const shown = (expanded ? list : list.slice(0, firstPage)).map((g) => ({ ...g, key: `${category}-${g.id}` }))

  const move = useCallback((d) => setViewing((i) => (i + d + list.length) % list.length), [list.length])
  const pick = (key) => { setCategory(key); setExpanded(false) }

  return (
    <Section id="galeria">
      <SectionHeader kicker="Fotos" title="Galería">
        <GalleryTabs categories={CATEGORIES} counts={COUNTS} active={category} onPick={pick} />
      </SectionHeader>
      <GalleryGrid photos={shown} cols={cols} onOpen={setViewing} />
      <Flex justify="space-between" align="center" mt={{ base: 4, md: 'clamp(0.625rem, 1.8vh, 1.125rem)' }} fontSize="xs" letterSpacing="0.12em" color="brand.gray">
        <Text>{shown.length} de {list.length} fotos</Text>
        {list.length > firstPage && (
          <Button variant="outline" borderRadius="full" borderWidth="1.5px" borderColor="brand.dorado" color="brand.dorado" fontSize="xs" letterSpacing="0.18em" textTransform="uppercase" px={5} h={10} aria-expanded={expanded} onClick={() => setExpanded((o) => !o)} _hover={{ bg: 'brand.dorado', color: 'brand.negro' }}>
            {expanded ? 'Ver menos' : 'Ver más fotos'}
          </Button>
        )}
      </Flex>
      {viewing !== null && <GalleryLightbox photos={list} index={viewing} onClose={() => setViewing(null)} onMove={move} />}
    </Section>
  )
}
