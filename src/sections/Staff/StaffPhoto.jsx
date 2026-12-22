import { Box, Image, Text } from '@chakra-ui/react'
import { Reveal } from '../../components/UI/Reveal'

// Foto del cuerpo técnico completo con STAFF en contorno detrás. En escritorio llena todo
// el recuadro de su columna (mismo alto que la lista) y recorta de abajo para no dejar
// espacios vacíos; si la columna queda más angosta que la foto (tablets), se ve entera.
// En mobile se ve entera con su proporción.
export function StaffPhoto({ src, alt }) {
  return (
    <Box
      position="relative"
      w="100%"
      h={{ md: '100%' }}
      minH={{ md: '380px' }}
      aspectRatio={{ base: '1170 / 983', md: 'auto' }}
      sx={{
        '@media (min-width: 48em)': { containerType: 'size' },
        // Si el recuadro queda más angosto que la foto, se ve entera (sin cortar a nadie)
        '@container (max-aspect-ratio: 1170 / 983)': { img: { objectFit: 'contain', objectPosition: '50% 100%' } },
      }}
    >
      <Text
        aria-hidden="true"
        textStyle="display"
        position="absolute"
        insetX={0}
        top="-1%"
        lineHeight={0.8}
        textAlign="center"
        letterSpacing="0.06em"
        fontSize="clamp(96px, 31vw, 280px)"
        color="transparent"
        sx={{ WebkitTextStroke: '1.5px rgba(196, 30, 41, 0.18)' }}
      >
        STAFF
      </Text>
      <Reveal y={30} position="relative" w="100%" h="100%">
        <Image src={src} alt={alt} loading="lazy" w="100%" h="100%" objectFit={{ base: 'contain', md: 'cover' }} objectPosition={{ base: '50% 100%', md: '50% 0%' }} />
      </Reveal>
      <Box position="absolute" insetX={0} bottom={0} h="22%" bg="linear-gradient(180deg, transparent, #151315)" pointerEvents="none" />
    </Box>
  )
}
