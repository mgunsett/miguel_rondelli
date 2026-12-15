import { SimpleGrid } from '@chakra-ui/react'
import { FaInstagram } from 'react-icons/fa'
import { coachData } from '../../data/coachData'
import { Section, SectionHeader } from '../../components/UI/Section'
import { ContactCard } from './ContactCard'

// Las cuatro tarjetas: redes (Instagram y Transfermarkt) y, abajo, representación y marketing.
function buildCards() {
  const instagram = coachData.socialMedia.find((s) => s.label === 'Instagram')
  const transfermarkt = coachData.socialMedia.find((s) => s.label === 'TransferMarkt')
  const [rep, marketing] = coachData.contact
  const first = coachData.name.charAt(0) + coachData.name.slice(1).toLowerCase()
  return [
    instagram && { role: `Personal`, name: 'Instagram', sub: instagram.handle, url: instagram.url, icon: FaInstagram },
    transfermarkt && { role: 'Ficha', name: 'Transfermarkt', sub: 'Estadísticas extendidas', url: transfermarkt.url, img: transfermarkt.image },
    rep && { role: rep.title, name: rep.label, sub: `${rep.handle}`, url: rep.url, img: rep.image, hl: true },
    marketing && { role: marketing.title, name: marketing.label, sub: `${marketing.handle}`, url: marketing.url, img: marketing.image },
  ].filter(Boolean)
}

// Contacto · Tarjetas grandes en 2x2.
export function ContactSection() {
  return (
    <Section id="contact" bg="brand.carbon">
      <SectionHeader kicker="Hablemos" title="Contacto" />
      <SimpleGrid columns={{ base: 1, md: 2 }} gap={3}>
        {buildCards().map((card, i) => <ContactCard key={card.name} card={card} delay={i * 0.07} />)}
      </SimpleGrid>
    </Section>
  )
}
