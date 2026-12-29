import { Box, Flex, Heading, Image, LinkBox, LinkOverlay, Text } from '@chakra-ui/react'
import { coachData } from '../../data/coachData'
import { Reveal } from '../../components/UI/Reveal'

function Source({ note }) {
  return (
    <Flex align="center" wrap="wrap" gap={2.5} fontSize="xs" fontWeight={700} letterSpacing="0.16em" textTransform="uppercase">
      <Image src={note.logo} alt="" boxSize="1.875rem" borderRadius="md" objectFit="cover" flexShrink={0} />
      {note.media}
      {note.date && <Text as="span" fontWeight={400} color="brand.gray" whiteSpace="nowrap">· {note.date}</Text>}
    </Flex>
  )
}

// Nota de prensa: toda la tarjeta es el link. La destacada lleva foto de fondo y resumen.
export function PressNote({ note, featured = false, span = 1, delay = 0 }) {
  return (
    <Reveal y={24} delay={delay} display="flex" gridRow={{ md: featured ? `span ${span}` : 'auto' }}>
      <LinkBox
        as="article"
        role="group"
        flex={1}
        display="flex"
        flexDirection="column"
        justifyContent="flex-end"
        overflow="hidden"
        p={featured ? { base: 6, md: 'clamp(1.25rem, 3.6vh, 1.875rem)' } : { base: 5, md: 'clamp(1rem, 2.8vh, 1.375rem)' }}
        minH={featured ? { base: '420px', md: 'clamp(320px, min(34vw, calc(100vh - 270px)), 500px)' } : { base: '180px', md: 'clamp(150px, calc((100vh - 290px) / 2), 210px)' }}
        bg="brand.carbon"
        border={featured ? 0 : '1px solid'}
        borderColor="brand.line"
        transition="background 0.3s"
        _hover={featured ? {} : { bg: 'brand.surfHover' }}
      >
        {featured && (
          <>
            {coachData.pressImage && <Image src={coachData.pressImage} alt="" loading="lazy" position="absolute" inset={0} w="100%" h="100%" objectFit="cover" objectPosition="50% 20%" transition="transform 0.9s" _groupHover={{ transform: 'scale(1.04)' }} />}
            {/* La imagen trae texto propio: se oscurece solo la esquina del título y el resto queda a la vista */}
            <Box position="absolute" inset={0} bg={{ base: 'radial-gradient(ellipse 105% 66% at 0% 100%, #0B0A0B 62%, rgba(11,10,11,0.9) 78%, transparent 100%)', md: 'radial-gradient(ellipse 78% 68% at 0% 100%, #0B0A0B 62%, rgba(11,10,11,0.9) 78%, transparent 100%)' }} />
            <Box position="absolute" inset={0} bg="linear-gradient(0deg, #0B0A0B 0%, transparent 28%)" />
            <Text position="absolute" top={{ base: 4, md: "1.375rem" }} left={{ base: 4, md: "1.375rem" }} px={2.5} py={1.5} bg="brand.dorado" color="brand.negro" fontSize="2xs" fontWeight={700} letterSpacing="caps" textTransform="uppercase">Nota destacada</Text>
          </>
        )}
        <Box position="relative">
          <Source note={note} />
          <Heading as="h3" textStyle="display" lineHeight={featured ? 1.02 : 1.08} letterSpacing="0.01em" maxW={featured ? '22ch' : 'none'} mt={featured ? { base: 3, md: 'clamp(0.5rem, 1.6vh, 0.875rem)' } : 3} fontSize={featured ? { base: '28px', md: 'clamp(24px, min(2.2vw, 4.4vh), 34px)' } : { base: '20px', md: 'clamp(18px, 1.5vw, 22px)' }}>
            <LinkOverlay href={note.url} isExternal aria-label={`Leer en ${note.media}: ${note.title}`}>{note.title}</LinkOverlay>
          </Heading>
          {featured && note.summary && <Text fontFamily="body" fontSize="sm" lineHeight={1.5} color="brand.bone70" maxW="48ch" mt={{ base: 2.5, md: 'clamp(0.375rem, 1.4vh, 0.75rem)' }}>{note.summary}</Text>}
          <Text mt={{ base: 3, md: 'clamp(0.5rem, 1.6vh, 0.875rem)' }} textStyle="label" fontSize="2xs" letterSpacing="0.18em" color="brand.dorado">{featured ? 'Leer la nota ↗' : 'Leer ↗'}</Text>
        </Box>
      </LinkBox>
    </Reveal>
  )
}
