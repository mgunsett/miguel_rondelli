import { Box, Flex, IconButton, Text } from '@chakra-ui/react'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa6'
import { SectionHeader } from '../../components/UI/Section'
import { firstYear } from './useCareerRail'

const splitName = (club) => club.split(/\s+—\s+/)[0]

function Total({ value, label, gold }) {
  return (
    <Box>
      <Text textStyle="display" lineHeight={0.9} mb={1} fontSize={{ base: '28px', md: '34px' }} color={gold ? 'brand.dorado' : 'brand.bone'}>{value}</Text>
      <Text textStyle="label" fontSize={{ base: '2xs', md: 'xs' }}>{label}</Text>
    </Box>
  )
}

function ArrowButton({ icon: Icon, label, enabled, onClick }) {
  return (
    <IconButton
      aria-label={label}
      icon={<Icon size={12} />}
      onClick={onClick}
      isDisabled={!enabled}
      isRound
      variant="outline"
      boxSize="2.75rem"
      color="brand.bone"
      borderColor="rgba(247,244,238,0.2)"
      _hover={{ bg: 'brand.rojo', borderColor: 'brand.rojo', _disabled: { bg: 'transparent' } }}
      _active={{ transform: 'scale(0.94)' }}
    />
  )
}

// Título de la sección con los totales de la carrera y las flechas del carril.
export function CareerHeader({ career, edges, onStep }) {
  const since = Math.min(...career.map((c) => firstYear(c.years)).filter(Number.isFinite))
  const totals = [
    { value: new Set(career.map((c) => splitName(c.club))).size, label: 'Clubes' },
    { value: career.filter((c) => c.stage === 'primera').length, label: 'Como DT' },
    { value: new Set(career.map((c) => c.country)).size, label: 'Países' },
    ...(Number.isFinite(since) ? [{ value: since, label: 'Desde', gold: true }] : []),
  ]

  return (
    <SectionHeader kicker={`Recorrido · ${career.length} etapas`} title="Trayectoria">
      <Flex w={{ base: '100%', md: 'auto' }} justify="space-between" align="flex-end" gap={{ base: 4, md: 8 }}>
        <Flex gap={{ base: 4, md: 6 }}>
          {totals.map((t) => <Total key={t.label} {...t} />)}
        </Flex>
        <Flex gap={2}>
          <ArrowButton icon={FaChevronLeft} label="Etapas más recientes" enabled={edges.left} onClick={() => onStep(-1)} />
          <ArrowButton icon={FaChevronRight} label="Etapas anteriores" enabled={edges.right} onClick={() => onStep(1)} />
        </Flex>
      </Flex>
    </SectionHeader>
  )
}
