import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Box, Flex, Image, Text } from '@chakra-ui/react'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa6'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { coachData } from '../data/coachData'
import { dtVars } from '../styles/dtVars'

gsap.registerPlugin(ScrollTrigger)

// Trayectoria · Recorrido: la carrera en un encuadre grande, del club actual
// (izquierda) al comienzo (derecha). Cada escudo es una parada sobre una línea
// dorada, con una tarjeta de años, club, país, rol y logros. Se recorre con flechas,
// arrastrando o deslizando; la regla de abajo marca los años.

const GAP = 28
const firstYear = (years = '') => parseInt(String(years).match(/\d{4}/)?.[0], 10)
// "Vélez Sarsfield — Inferiores" → nombre "Vélez Sarsfield" y etiqueta "Inferiores"
const splitName = (club) => {
  const [name, extra] = club.split(/\s+—\s+/)
  return { name, extra }
}

function CupIcon() {
  return (
    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M7 4h10v5a5 5 0 01-10 0z" />
      <path d="M7 6H4v1a3 3 0 003 3M17 6h3v1a3 3 0 01-3 3M12 14v4M8 20h8" />
    </svg>
  )
}

const chip = {
  fontFamily: 'mono', fontWeight: 700, fontSize: '12px', letterSpacing: '0.18em', textTransform: 'uppercase',
  px: '10px', py: '6px', borderRadius: 'full',
}

function Stop({ item, current }) {
  const { name, extra } = splitName(item.club)
  const tags = [item.country, extra || item.role].filter(Boolean)
  const r = item.record
  return (
    <Box
      as="article"
      data-stop
      position="relative"
      flex="none"
      w={{ base: 'min(80vw, 320px)', md: 'clamp(300px, 26vw, 380px)' }}
      display="flex"
      flexDirection="column"
      alignItems="center"
      sx={{
        scrollSnapAlign: 'start',
        '@media (hover:hover) and (pointer:fine)': {
          '&:hover [data-card]': { transform: 'translateY(-6px)', borderColor: 'rgba(247,244,238,0.25)' },
          '&:hover [data-node]': { transform: 'translateY(-4px)', borderColor: 'brand.rojo' },
          '&:hover [data-ghost]': { opacity: 0.13, transform: 'scale(1.04) rotate(-3deg)' },
        },
      }}
    >
      {/* Parada: el escudo sobre la línea */}
      <Flex
        data-node
        position="relative"
        zIndex={1}
        w={{ base: '92px', md: '112px' }}
        h={{ base: '92px', md: '112px' }}
        borderRadius="full"
        align="center"
        justify="center"
        bg="brand.negro"
        border={current ? '2px solid' : '1px solid'}
        borderColor={current ? 'brand.dorado' : 'rgba(196,30,42,0.45)'}
        boxShadow={
          current
            ? '0 0 0 10px #0B0A0B, 0 0 0 11px rgba(217,182,39,0.3), 0 0 40px rgba(217,182,39,0.25)'
            : '0 0 0 10px #0B0A0B, 0 10px 24px rgba(0,0,0,0.5)'
        }
        transition="transform .4s cubic-bezier(0.23,1,0.32,1), border-color .3s"
      >
        <Image src={item.logo} alt={`Escudo de ${name}`} w="62%" h="62%" objectFit="contain" draggable={false} />
      </Flex>

      {/* Tarjeta */}
      <Box
        data-card
        position="relative"
        mt="28px"
        w="100%"
        minH={{ base: '340px', md: '380px' }}
        borderRadius="18px"
        border="1px solid"
        borderColor={current ? 'rgba(217,182,39,0.4)' : 'rgba(247,244,238,0.12)'}
        bg={current ? 'linear-gradient(180deg,#1f1a10,#120f10 70%)' : 'linear-gradient(180deg,#1C181A,#121012)'}
        p={{ base: '24px 22px', md: '30px 28px' }}
        overflow="hidden"
        display="flex"
        flexDirection="column"
        transition="transform .4s cubic-bezier(0.23,1,0.32,1), border-color .3s"
        sx={{ '&::before': { content: '""', position: 'absolute', left: '50%', top: '-29px', w: '1px', h: '28px', bg: 'rgba(247,244,238,0.15)' } }}
      >
        <Image
          data-ghost
          src={item.logo}
          alt=""
          aria-hidden="true"
          position="absolute"
          right="-18%"
          bottom="-16%"
          w="78%"
          opacity={current ? 0.1 : 0.07}
          filter="grayscale(1) brightness(1.6)"
          pointerEvents="none"
          draggable={false}
          transition="opacity .4s, transform .6s cubic-bezier(0.23,1,0.32,1)"
        />
        <Text position="relative" fontFamily="heading" fontSize={{ base: '36px', md: 'clamp(36px, 3vw, 48px)' }} lineHeight={0.9} letterSpacing="0.01em" color={current ? 'brand.dorado' : 'brand.rojoLight'}>
          {item.years}
        </Text>
        <Text as="h3" position="relative" mt="14px" fontFamily="heading" fontWeight={400} fontSize={{ base: '32px', md: 'clamp(32px, 2.6vw, 42px)' }} lineHeight={0.95} letterSpacing="0.01em" color="brand.bone">
          {name}
        </Text>
        <Flex position="relative" wrap="wrap" gap={2} mt="18px">
          {current && <Text {...chip} bg="brand.dorado" color="brand.negro">Actual</Text>}
          {tags.map((t, i) => (
            <Text
              key={t}
              {...chip}
              border="1px solid"
              borderColor={i ? 'rgba(196,30,42,0.5)' : 'rgba(247,244,238,0.15)'}
              bg={i ? 'rgba(196,30,42,0.14)' : 'transparent'}
              color={i ? 'brand.bone' : 'brand.gray'}
            >
              {t}
            </Text>
          ))}
        </Flex>
        {r && (
          <Flex position="relative" mt="22px" gap={5} fontFamily="mono" color="brand.gray">
            {[[r.pj, 'PJ'], [r.pg, 'PG'], [r.pe, 'PE'], [r.pp, 'PP']].map(([v, l]) => (
              <Box key={l}>
                <Text fontFamily="heading" fontSize="30px" lineHeight={1} color={l === 'PG' ? 'brand.dorado' : 'brand.bone'}>{v}</Text>
                <Text fontSize="11px" fontWeight={700} letterSpacing="0.2em">{l}</Text>
              </Box>
            ))}
          </Flex>
        )}
        {item.highlights?.length > 0 && (
          <Flex position="relative" mt="auto" pt="22px" borderTop="1px solid rgba(247,244,238,0.1)" align="center" gap={3} color="brand.dorado">
            <Box flex="none"><CupIcon /></Box>
            <Box>
              <Text fontFamily="mono" fontWeight={700} fontSize="12px" letterSpacing="0.22em" textTransform="uppercase" color="brand.dorado">
                Logros
              </Text>
              <Text fontFamily="mono" fontWeight={600} fontSize="16px" lineHeight={1.3} letterSpacing="0.03em" color="brand.bone">
                {item.highlights.join(' · ')}
              </Text>
            </Box>
          </Flex>
        )}
      </Box>
    </Box>
  )
}

export function CareerSection() {
  const career = coachData.career
  const railRef = useRef(null)
  const rowRef = useRef(null)
  const [edges, setEdges] = useState({ left: false, right: true })
  const [bar, setBar] = useState({ w: 30, x: 0 })
  const [ticks, setTicks] = useState([])
  const [rowW, setRowW] = useState(0)

  const clubs = new Set(career.map((c) => splitName(c.club).name)).size
  const countries = new Set(career.map((c) => c.country)).size
  const dtClubs = career.filter((c) => c.stage === 'primera').length
  const since = Math.min(...career.map((c) => firstYear(c.years)).filter(Number.isFinite))

  const update = useCallback(() => {
    const el = railRef.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    const f = max > 0 ? el.scrollLeft / max : 0
    const w = el.clientWidth / el.scrollWidth
    setEdges({ left: el.scrollLeft > 4, right: el.scrollLeft < max - 4 })
    setBar({ w: w * 100, x: f * (1 / w - 1) * 100 })
  }, [])

  // Regla de años: un año debajo de cada parada
  const measure = useCallback(() => {
    const stops = rowRef.current?.querySelectorAll('[data-stop]') || []
    setRowW(rowRef.current?.scrollWidth || 0)
    setTicks([...stops].map((s, i) => ({ left: s.offsetLeft + s.offsetWidth / 2, year: firstYear(career[i].years) })))
    update()
  }, [career, update])

  useLayoutEffect(() => { measure() }, [measure])

  useEffect(() => {
    const el = railRef.current
    if (!el) return
    el.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', measure)
    // Arrastrar con el mouse (en touch el scroll es nativo)
    let down = false; let x0 = 0; let s0 = 0; let moved = false
    const onDown = (e) => { if (e.pointerType !== 'mouse') return; down = true; moved = false; x0 = e.clientX; s0 = el.scrollLeft }
    const onMove = (e) => {
      if (!down) return
      if (Math.abs(e.clientX - x0) > 4) { moved = true; el.style.scrollSnapType = 'none'; el.style.cursor = 'grabbing' }
      el.scrollLeft = s0 - (e.clientX - x0)
    }
    const onUp = () => { if (!down) return; down = false; el.style.scrollSnapType = ''; el.style.cursor = '' }
    const onClick = (e) => { if (moved) { e.preventDefault(); e.stopPropagation() } }
    el.addEventListener('pointerdown', onDown)
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    el.addEventListener('click', onClick, true)
    return () => {
      el.removeEventListener('scroll', update)
      window.removeEventListener('resize', measure)
      el.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      el.removeEventListener('click', onClick, true)
    }
  }, [update, measure])

  // Entrada: la línea se dibuja y las paradas suben en orden
  useEffect(() => {
    const row = rowRef.current
    if (!row || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: row, start: 'top 80%', once: true } })
      tl.from('[data-line]', { scaleX: 0, transformOrigin: 'left center', duration: 1.6, ease: 'power2.inOut' })
      tl.from('[data-stop]', { y: 26, opacity: 0, duration: 0.9, ease: 'expo.out', stagger: 0.09 }, 0.2)
    }, row)
    return () => ctx.revert()
  }, [])

  // Avanza de a una tarjeta con scrollTo (nunca scrollIntoView, que mueve la página)
  const scrollStep = (dir) => {
    const el = railRef.current
    const stop = rowRef.current?.querySelector('[data-stop]')
    if (!el || !stop) return
    el.scrollTo({ left: el.scrollLeft + dir * (stop.offsetWidth + GAP), behavior: 'smooth' })
  }

  const summary = [
    [clubs, 'Clubes'],
    [dtClubs, 'Como DT'],
    [countries, 'Países'],
    ...(Number.isFinite(since) ? [[since, 'Desde', true]] : []),
  ]

  return (
    <Box
      as="section"
      id="trayectoria"
      position="relative"
      bg="brand.negro"
      px={{ base: '20px', md: '60px' }}
      py={{ base: '64px', md: '96px' }}
      overflow="clip"
      sx={dtVars}
    >
      {/* Encabezado: título, totales y flechas */}
      <Flex direction={{ base: 'column', md: 'row' }} justify="space-between" align={{ base: 'flex-start', md: 'flex-end' }} gap={6} mb={{ base: 7, md: 10 }}>
        <Box>
          <Text fontFamily="mono" fontWeight={700} fontSize="11px" letterSpacing="0.28em" textTransform="uppercase" color="brand.dorado">
            Recorrido · {career.length} etapas
          </Text>
          <Text as="h2" fontFamily="heading" fontWeight={400} fontSize="clamp(44px,5.4vw,84px)" lineHeight={0.9} letterSpacing="0.02em" textTransform="uppercase" color="brand.bone" mt="8px">
            Trayectoria
          </Text>
        </Box>
        <Flex w={{ base: '100%', md: 'auto' }} justify="space-between" align="flex-end" gap={{ base: 4, md: 10 }}>
          <Flex gap={{ base: 4, md: 7 }}>
            {summary.map(([n, l, gold]) => (
              <Box key={l}>
                <Text fontFamily="heading" fontSize={{ base: '32px', md: '44px' }} lineHeight={0.9} color={gold ? 'brand.dorado' : 'brand.bone'} mb={1}>
                  {n}
                </Text>
                <Text fontFamily="mono" fontWeight={700} fontSize={{ base: '10px', md: '13px' }} letterSpacing="0.2em" textTransform="uppercase" color="brand.gray">
                  {l}
                </Text>
              </Box>
            ))}
          </Flex>
          <Flex gap={2}>
            {[
              { dir: -1, Icon: FaChevronLeft, on: edges.left, label: 'Etapas más recientes' },
              { dir: 1, Icon: FaChevronRight, on: edges.right, label: 'Etapas anteriores' },
            ].map(({ dir, Icon, on, label }) => (
              <Box
                key={label}
                as="button"
                type="button"
                aria-label={label}
                onClick={() => scrollStep(dir)}
                disabled={!on}
                w={{ base: '44px', md: '52px' }}
                h={{ base: '44px', md: '52px' }}
                borderRadius="full"
                border="1px solid rgba(247,244,238,0.2)"
                display="grid"
                placeItems="center"
                color="brand.bone"
                opacity={on ? 1 : 0.3}
                cursor={on ? 'pointer' : 'default'}
                transition="transform .16s ease-out, background .2s, border-color .2s"
                _active={{ transform: on ? 'scale(0.94)' : 'none' }}
                _focusVisible={{ outline: '2px solid', outlineColor: 'brand.dorado', outlineOffset: '2px' }}
                sx={{ '@media (hover:hover) and (pointer:fine)': { '&:not(:disabled):hover': { bg: 'brand.rojo', borderColor: 'brand.rojo' } } }}
              >
                <Icon size={14} />
              </Box>
            ))}
          </Flex>
        </Flex>
      </Flex>

      {/* Carril */}
      <Box
        ref={railRef}
        overflowX="auto"
        mx={{ base: '-20px', md: '-60px' }}
        px={{ base: '20px', md: '60px' }}
        cursor="grab"
        sx={{
          scrollSnapType: 'x mandatory',
          scrollPaddingInline: { base: '20px', md: '60px' },
          scrollbarWidth: 'none',
          '&::-webkit-scrollbar': { display: 'none' },
        }}
      >
        <Flex ref={rowRef} position="relative" gap={`${GAP}px`} w="max-content" pb="10px">
          <Box position="absolute" left={0} right={0} top={{ base: '46px', md: '56px' }} h="2px" bg="rgba(247,244,238,0.12)">
            <Box data-line position="absolute" inset={0} bg="linear-gradient(90deg, #D9B627 0%, #C41E2A 100%)" />
          </Box>
          {career.map((item, i) => (
            <Stop key={`${item.club}-${item.years}`} item={item} current={i === 0} />
          ))}
        </Flex>
        <Box display={{ base: 'none', md: 'block' }} position="relative" mt="34px" h="44px" w={rowW ? `${rowW}px` : 'auto'}>
          {ticks.map((t, i) => (
            <Flex key={i} position="absolute" top={0} left={`${t.left}px`} transform="translateX(-50%)" direction="column" align="center" fontFamily="mono" fontWeight={700} fontSize="12px" letterSpacing="0.14em" color="brand.gray">
              <Box w="1px" h="10px" bg="rgba(247,244,238,0.2)" mb="6px" />
              {t.year}
            </Flex>
          ))}
        </Box>
      </Box>

      {/* Avance del carril */}
      <Box h="2px" borderRadius="2px" bg="rgba(247,244,238,0.1)" mt="6px" overflow="hidden">
        <Box h="100%" w={`${bar.w}%`} bg="brand.bone" transform={`translateX(${bar.x}%)`} transition="transform .15s linear" />
      </Box>
    </Box>
  )
}
