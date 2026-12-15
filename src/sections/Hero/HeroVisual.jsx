import { Box, Flex, Image, Text } from '@chakra-ui/react'
import { Reveal } from '../../components/UI/Reveal'

const FADE_BOTTOM = 'linear-gradient(#000 78%, transparent)'

// Panel rojo en diagonal con la sigla del cargo en contorno y el recorte de Miguel.
export function HeroVisual({ coach }) {
  return (
    <Box position="relative" gridRow={1} gridColumn={{ base: 1, md: 2 }}>
      <Reveal
        onMount
        x="30%"
        y={0}
        position="absolute"
        inset={{ base: 0, md: '0 0 0 -8%' }}
        bg="brand.rojo"
        overflow="hidden"
        clipPath={{ base: 'polygon(0 0, 100% 0, 100% 84%, 0 100%)', md: 'polygon(22% 0, 100% 0, 100% 100%, 0 100%)' }}
      >
        <Text
          aria-hidden="true"
          textStyle="display"
          position="absolute"
          top="-8%"
          right={{ base: '-6%', md: '-2%' }}
          fontSize={{ base: '50vh', md: '78vh' }}
          color="transparent"
          sx={{ WebkitTextStroke: '2px rgba(255,255,255,0.15)' }}
        >
          {coach.roleShort}
        </Text>
        <Box display={{ base: 'none', md: 'block' }} position="absolute" insetX={0} bottom={0} h={2.5} bg="brand.dorado" />
      </Reveal>

      <Flex position="absolute" inset={0} justify="center" align="flex-end" zIndex={3} pointerEvents="none">
        <Reveal onMount x="-40%" y={0} delay={0.3} display="flex" alignItems="flex-end" h={{ base: 'calc(100% - 68px)', md: '86%' }}>
          <Image
            src={coach.image}
            alt={`${coach.displayName}, director técnico de ${coach.currentClub}, de brazos cruzados`}
            fetchpriority="high"
            h={{ base: 'auto', md: '100%' }}
            w={{ base: 'min(100vw, 460px)', md: 'auto' }}
            maxW="none"
            maxH="100%"
            objectFit="contain"
            objectPosition="bottom"
            filter="drop-shadow(-24px 20px 40px #00000055)"
            sx={{ WebkitMaskImage: { base: FADE_BOTTOM, md: 'none' }, maskImage: { base: FADE_BOTTOM, md: 'none' } }}
          />
        </Reveal>
      </Flex>
    </Box>
  )
}
