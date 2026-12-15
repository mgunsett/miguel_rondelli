import { Box, Image, Text } from '@chakra-ui/react'
import { Reveal } from '../../components/UI/Reveal'

// Foto del cuerpo técnico completo con STAFF en contorno detrás. En escritorio no pasa del
// alto disponible (el ancho sale de la proporción de la foto).
export function StaffPhoto({ src, alt }) {
  return (
    <Box position="relative" w="100%" justifySelf="center" aspectRatio="1170 / 983" maxW={{ md: 'calc((78vh - 150px) * 1170 / 983)' }}>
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
        <Image src={src} alt={alt} loading="lazy" w="100%" h="100%" objectFit="contain" objectPosition="50% 100%" />
      </Reveal>
      <Box position="absolute" insetX={0} bottom={0} h="22%" bg="linear-gradient(180deg, transparent, #151315)" pointerEvents="none" />
    </Box>
  )
}
