import { Grid } from '@chakra-ui/react'
import { coachData } from '../../data/coachData'
import { useCareer } from '../../hooks/useCareer'
import useMatches from '../../hooks/useMatches'
import { Reveal } from '../../components/UI/Reveal'
import { HeroText } from './HeroText'
import { HeroVisual } from './HeroVisual'
import { MatchTicker } from './MatchTicker'

// Hero · Split con partidos: texto a la izquierda, panel rojo en diagonal con el recorte
// a la derecha y, abajo, el zócalo de TV con el último y el próximo partido.
// En mobile se apila: foto, texto y zócalo. Ocupa siempre una pantalla completa.
export function Hero() {
  const { matches } = useMatches()
  const { totals } = useCareer()

  return (
    <Grid
      as="section"
      id="hero"
      position="relative"
      overflow="hidden"
      bg="brand.carbon"
      color="brand.bone"
      fontFamily="mono"
      h={{ base: 'auto', md: '100svh' }}
      minH={{ base: '100svh', md: '640px' }}
      templateColumns={{ base: '1fr', md: '1.05fr 1fr' }}
      templateRows={{ base: 'minmax(clamp(220px, 34svh, 320px), 1fr) auto auto', md: '1fr auto' }}
    >
      <HeroText coach={coachData} totals={totals} />
      <HeroVisual coach={coachData} />
      <Reveal onMount y={28} delay={0.9} gridColumn="1 / -1" gridRow={{ base: 3, md: 2 }} position="relative" zIndex={6}>
        <MatchTicker last={matches.last} next={matches.next} />
      </Reveal>
    </Grid>
  )
}
