import { useEffect, useRef } from 'react'
import { Flex, IconButton, Image, Modal, ModalCloseButton, ModalContent, ModalOverlay, Text } from '@chakra-ui/react'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa6'

const NAV_BUTTON = { isRound: true, variant: 'outline', boxSize: '2.875rem', color: 'brand.dorado', borderColor: 'brand.dorado', bg: 'rgba(11,10,11,0.6)', _hover: { bg: 'rgba(11,10,11,0.85)' } }

// Visor a pantalla completa: flechas del teclado, swipe en touch y Escape para cerrar.
// El Modal de Chakra se ocupa del foco y del bloqueo del scroll.
export function GalleryLightbox({ photos, index, onClose, onMove }) {
  const touchX = useRef(0)
  const photo = photos[index]

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') onMove(1)
      if (e.key === 'ArrowLeft') onMove(-1)
    }
    window.addEventListener('keydown', onKey)
    window.__lenis?.stop()
    return () => { window.removeEventListener('keydown', onKey); window.__lenis?.start() }
  }, [onMove])

  const onTouchEnd = (e) => {
    const dx = e.changedTouches[0].clientX - touchX.current
    if (Math.abs(dx) > 50) onMove(dx > 0 ? -1 : 1)
  }

  return (
    <Modal isOpen onClose={onClose} size="full" motionPreset="fade">
      <ModalOverlay bg="rgba(8,6,7,0.95)" />
      <ModalContent role="dialog" aria-label="Foto ampliada" bg="transparent" boxShadow="none" position="relative" onTouchStart={(e) => { touchX.current = e.touches[0].clientX }} onTouchEnd={onTouchEnd}>
        <Flex position="absolute" inset={0} align="center" justify="center" px={{ base: 3, md: '70px' }} py={{ base: '70px', md: '3.75rem' }} onClick={(e) => e.target === e.currentTarget && onClose()}>
          <Image key={photo.id} src={photo.src} alt={photo.alt} draggable={false} maxW="100%" maxH="100%" objectFit="contain" />
        </Flex>
        <ModalCloseButton top={4} right={4} borderRadius="full" border="1.5px solid" borderColor="brand.dorado" color="brand.dorado" bg="rgba(11,10,11,0.6)" boxSize="2.875rem" />
        <IconButton aria-label="Foto anterior" icon={<FaChevronLeft />} onClick={() => onMove(-1)} position="absolute" left={{ base: 'calc(50% - 56px)', md: 3.5 }} top={{ base: 'auto', md: '50%' }} bottom={{ base: 3, md: 'auto' }} {...NAV_BUTTON} />
        <IconButton aria-label="Foto siguiente" icon={<FaChevronRight />} onClick={() => onMove(1)} position="absolute" right={{ base: 'calc(50% - 56px)', md: 3.5 }} top={{ base: 'auto', md: '50%' }} bottom={{ base: 3, md: 'auto' }} {...NAV_BUTTON} />
        <Text position="absolute" top={7} insetX={0} textAlign="center" fontSize="sm" fontWeight={700} letterSpacing="0.16em">{index + 1} / {photos.length}</Text>
      </ModalContent>
    </Modal>
  )
}
