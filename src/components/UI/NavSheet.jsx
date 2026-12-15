import { Box, Drawer, DrawerContent, DrawerOverlay, Flex, Link, Text } from '@chakra-ui/react'

// Menú mobile: una hoja que sube desde abajo (Drawer de Chakra: foco, Escape y scroll lock).
export function NavSheet({ isOpen, onClose, finalFocusRef, links, active, onNavigate, contactHref, instagram }) {
  return (
    <Drawer isOpen={isOpen} onClose={onClose} placement="bottom" finalFocusRef={finalFocusRef}>
      <DrawerOverlay bg="rgba(0,0,0,0.55)" />
      <DrawerContent id="nav-sheet" aria-label="Menú" bg="brand.surf" border="1px solid" borderColor="brand.line" borderRadius="3xl" boxShadow="0 -10px 50px rgba(0,0,0,0.4)" fontFamily="mono" color="brand.bone" maxW="calc(100% - 20px)" maxH="calc(100svh - 90px)" overflowY="auto" mx="auto" mb={2.5} p={2.5} pb={3.5}>
        <Box w={11} h={1} borderRadius="full" bg="brand.line" mx="auto" mt={1} mb={2.5} />
        {links.map((l, i) => (
          <Link key={l.href} href={l.href} onClick={(e) => onNavigate(e, l.href)} aria-current={active === l.href ? 'true' : undefined} display="flex" alignItems="baseline" gap={3.5} px={3.5} py={3} borderRadius="xl" bg={active === l.href ? 'brand.rojoAlpha' : 'transparent'} _hover={{ textDecoration: 'none' }}>
            <Text as="small" fontSize="sm" fontWeight={500} letterSpacing="0.1em" color="brand.dorado">{String(i + 1).padStart(2, '0')}</Text>
            <Text textStyle="display" fontSize="26px" letterSpacing="0.02em">{l.label}</Text>
          </Link>
        ))}
        <Flex gap={2} mt={2}>
          <Link href={contactHref} onClick={(e) => onNavigate(e, contactHref)} flex={1} textAlign="center" p={3.5} borderRadius="full" bg="brand.rojo" color="white" fontSize="sm" fontWeight={700} letterSpacing="0.16em" textTransform="uppercase" _hover={{ textDecoration: 'none' }}>Contacto</Link>
          {instagram && <Link href={instagram.url} isExternal flex={1} textAlign="center" p={3.5} borderRadius="full" bg="brand.rojoAlpha" fontSize="sm" fontWeight={700} letterSpacing="0.06em" _hover={{ textDecoration: 'none' }}>{instagram.handle}</Link>}
        </Flex>
      </DrawerContent>
    </Drawer>
  )
}
