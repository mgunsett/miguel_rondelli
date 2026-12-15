import { Box, Grid, Image } from '@chakra-ui/react'
import { Reveal } from '../../components/UI/Reveal'
import { shapesFor } from './shapes'

function Tile({ photo, shape, flip, index, onOpen }) {
  const [cols, rows] = shape
  return (
    <Reveal y={24} delay={(index % 10) * 0.04} amount={0.1} role="group" gridColumn={`span ${cols}`} gridColumnEnd={flip ? -1 : undefined} gridRow={`span ${rows}`}>
      <Box as="button" type="button" aria-label={`Ampliar foto: ${photo.alt}`} onClick={onOpen} position="relative" overflow="hidden" w="100%" h="100%" bg="black" cursor="zoom-in">
        <Image src={photo.src} alt="" loading="lazy" draggable={false} w="100%" h="100%" objectFit="cover" objectPosition="50% 25%" transition="transform 0.7s" _groupHover={{ transform: 'scale(1.05)' }} />
        <Box position="absolute" inset={0} pointerEvents="none" boxShadow="inset 0 0 0 0 #D9B627" transition="box-shadow 0.3s" _groupHover={{ boxShadow: 'inset 0 0 0 3px #D9B627' }} />
      </Box>
    </Reveal>
  )
}

// Mosaico de fotos: una grande 2x2 cada cinco (que alterna de lado en escritorio).
export function GalleryGrid({ photos, cols, onOpen }) {
  const shapes = shapesFor(photos.length, cols)

  return (
    <Grid
      gridAutoFlow="dense"
      templateColumns={{ base: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' }}
      autoRows={{ base: '42vw', md: 'clamp(110px, min(12vw, calc((100vh - 320px) / 3)), 180px)' }}
      gap={{ base: 1.5, md: 2 }}
    >
      {photos.map((photo, i) => (
        <Tile key={photo.key} photo={photo} shape={shapes[i]} flip={cols === 4 && Math.floor(i / 5) % 2 === 1 && i % 5 === 0} index={i} onOpen={() => onOpen(i)} />
      ))}
    </Grid>
  )
}
