import { Box, Circle, Heading, Icon, Image, LinkBox, LinkOverlay, Text } from '@chakra-ui/react'
import { Reveal } from '../../components/UI/Reveal'

// Logo de la tarjeta: un ícono de react-icons o una imagen.
function Logo({ card, ...props }) {
  return card.icon ? <Icon as={card.icon} aria-hidden="true" {...props} /> : <Image src={card.img} alt="" objectFit="contain" {...props} />
}

// Tarjeta de contacto: toda la tarjeta es el link. La destacada va en dorado.
export function ContactCard({ card, delay }) {
  const hl = card.hl
  return (
    <Reveal y={24} delay={delay} display="flex">
      <LinkBox
        role="group"
        flex={1}
        display="flex"
        flexDirection="column"
        justifyContent="space-between"
        overflow="hidden"
        p={{ base: 5, md: 'clamp(1rem, 2.8vh, 1.5rem)' }}
        minH={{ base: '180px', md: 'clamp(160px, calc((100vh - 290px) / 2), 210px)' }}
        bg={hl ? 'brand.dorado' : 'brand.surf'}
        color={hl ? 'brand.negro' : 'brand.bone'}
        border="1px solid"
        borderColor={hl ? 'brand.dorado' : 'brand.line'}
        transition="background 0.35s"
        _hover={hl ? {} : { bg: 'brand.surfHover' }}
      >
        <Box position="absolute" right="-20px" bottom="-28px" boxSize={{ base: '120px', md: '150px' }} opacity={hl ? 0.22 : 0.08} pointerEvents="none" color={hl ? 'brand.negro' : 'brand.bone'}>
          <Logo card={card} boxSize="100%" filter={hl ? 'grayscale(1) brightness(0.4)' : 'grayscale(1) brightness(1.6)'} mixBlendMode={hl ? 'multiply' : 'normal'} />
        </Box>
        <Box display="flex" justifyContent="space-between" alignItems="flex-start" position="relative">
          <Circle size={{ base: 12, md: '50px' }} bg="brand.negro" color="brand.dorado" fontSize="22px" overflow="hidden" p={1.5}>
            <Logo card={card} boxSize="100%" borderRadius="full" />
          </Circle>
          <Circle size={10} border="1.5px solid currentColor" fontSize="md" transition="transform 0.35s" _groupHover={{ transform: 'rotate(45deg)' }} aria-hidden="true">↗</Circle>
        </Box>
        <Box position="relative">
          <Text mt={{ base: 3, md: 'clamp(0.625rem, 2vh, 1.125rem)' }} fontSize="2xs" fontWeight={700} letterSpacing="0.22em" textTransform="uppercase" color={hl ? 'rgba(11,10,11,0.7)' : 'brand.rojo'}>{card.role}</Text>
          <Heading as="h3" textStyle="display" mt={1.5} fontSize={{ base: '26px', md: 'clamp(26px, 2.2vw, 34px)' }}>
            <LinkOverlay href={card.url} isExternal>{card.name}</LinkOverlay>
          </Heading>
          <Text mt={1.5} fontSize="sm" opacity={0.75}>{card.sub}</Text>
        </Box>
      </LinkBox>
    </Reveal>
  )
}
