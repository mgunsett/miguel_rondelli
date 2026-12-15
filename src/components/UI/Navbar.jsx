import { useEffect, useRef, useState } from 'react'
import { Box, Circle, Flex, IconButton, Link, Text } from '@chakra-ui/react'
import { FaBars, FaXmark } from 'react-icons/fa6'
import { coachData } from '../../data/coachData'
import useActiveSection from '../../hooks/useActiveSection'
import useScrollHidden from '../../hooks/useScrollHidden'
import { scrollToSection } from '../../utils/scroll'
import { EASE, MotionBox } from './Reveal'
import { NavSheet } from './NavSheet'

// Navbar · Cápsula: cápsula flotante con la sigla del cargo, los links con una píldora roja
// que sigue a la sección activa y el botón de contacto. Se esconde al bajar y vuelve al
// subir. En pantallas chicas los links pasan a una hoja que sube desde abajo.

const LINKS = [
  { label: 'Inicio', href: '#hero', mobileOnly: true },
  { label: 'Filosofía', href: '#filosofia' },
  { label: 'Trayectoria', href: '#trayectoria' },
  { label: 'Palmarés', href: '#palmares' },
  { label: 'Gestión', href: '#estadisticas' },
  { label: 'Staff', href: '#cuerpo-tecnico' },
  { label: 'Prensa', href: '#prensa' },
  { label: 'Galería', href: '#galeria' },
]
const CONTACT = '#contact'
const TRACKED = [...LINKS.map((l) => l.href), CONTACT]
const instagram = coachData.socialMedia.find((s) => s.label === 'Instagram')

function NavLink({ link, active, onNavigate }) {
  return (
    <Link href={link.href} onClick={(e) => onNavigate(e, link.href)} aria-current={active ? 'true' : undefined} position="relative" zIndex={1} px={3.5} py={2.5} fontSize="xs" fontWeight={500} letterSpacing="0.16em" textTransform="uppercase" color={active ? 'white' : 'brand.gray'} transition="color 0.3s" _hover={{ textDecoration: 'none', color: active ? 'white' : 'brand.bone' }}>
      {active && <MotionBox layoutId="nav-pill" position="absolute" inset={0} zIndex={-1} borderRadius="full" bg="brand.rojo" transition={{ duration: 0.5, ease: EASE }} />}
      {link.label}
    </Link>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const hidden = useScrollHidden()
  const active = useActiveSection(TRACKED)
  const burgerRef = useRef(null)

  // Con el menú abierto el scroll de la página se frena
  useEffect(() => {
    if (!open) return undefined
    window.__lenis?.stop()
    return () => window.__lenis?.start()
  }, [open])

  const navigate = (e, href) => {
    e.preventDefault()
    setOpen(false)
    scrollToSection(href)
  }

  return (
    <>
      <Flex as="header" position="fixed" top={4} insetX={3} zIndex={1000} justify="center" pointerEvents="none">
        <MotionBox pointerEvents="auto" w={{ base: '100%', xl: 'auto' }} initial={{ opacity: 0, y: -30 }} animate={{ opacity: 1, y: hidden && !open ? '-140%' : 0 }} transition={{ duration: 0.5, ease: EASE }}>
          <Flex as="nav" aria-label="Principal" align="center" justify={{ base: 'space-between', xl: 'flex-start' }} gap={1.5} p={1.5} borderRadius="full" border="1px solid" borderColor="brand.line" bg="rgba(28,24,26,0.85)" backdropFilter="blur(14px) saturate(160%)" boxShadow="0 10px 40px rgba(0,0,0,0.35)" fontFamily="mono">
            <Link href="#hero" onClick={(e) => navigate(e, '#hero')} display="flex" alignItems="center" gap={2.5} pe={3.5} _hover={{ textDecoration: 'none' }} aria-label={`${coachData.name} ${coachData.fullName}, volver al inicio`}>
              <Circle size="34px" position="relative" bg="brand.rojo" color="white" fontFamily="heading" fontSize="md" letterSpacing="0.02em">
                {coachData.roleShort}
                <Box position="absolute" right="-1px" bottom="-1px" boxSize={3} borderRadius="full" bg="brand.dorado" border="2px solid" borderColor="brand.surf" />
              </Circle>
              <Text as="b" fontSize="sm" letterSpacing="0.08em" textTransform="uppercase">
                {coachData.fullName.toLowerCase()} <Text as="span" fontWeight={400} color="brand.gray">· {coachData.roleShort}</Text>
              </Text>
            </Link>
            <Flex display={{ base: 'none', xl: 'flex' }} position="relative">
              {LINKS.filter((l) => !l.mobileOnly).map((l) => <NavLink key={l.href} link={l} active={active === l.href} onNavigate={navigate} />)}
            </Flex>
            <Link href={CONTACT} onClick={(e) => navigate(e, CONTACT)} display={{ base: 'none', xl: 'inline-flex' }} ms={1} px={4} py={2.5} borderRadius="full" bg="brand.dorado" color="brand.negro" fontSize="xs" fontWeight={700} letterSpacing="0.16em" textTransform="uppercase" transition="transform 0.25s" _hover={{ textDecoration: 'none', transform: 'translateY(-1px)' }}>
              Contacto
            </Link>
            <IconButton ref={burgerRef} display={{ base: 'inline-flex', xl: 'none' }} isRound boxSize="2.75rem" bg="brand.rojo" color="brand.bone" _hover={{ bg: 'brand.rojoDark' }} icon={open ? <FaXmark /> : <FaBars />} aria-label={open ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={open} aria-controls="nav-sheet" onClick={() => setOpen((o) => !o)} />
          </Flex>
        </MotionBox>
      </Flex>
      <NavSheet isOpen={open} onClose={() => setOpen(false)} finalFocusRef={burgerRef} links={LINKS} active={active} onNavigate={navigate} contactHref={CONTACT} instagram={instagram} />
    </>
  )
}
