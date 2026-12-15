import { Box, Flex } from '@chakra-ui/react'

// Regla bajo el carril: un año debajo de cada parada (solo escritorio).
export function YearRuler({ ticks, width }) {
  return (
    <Box display={{ base: 'none', md: 'block' }} position="relative" mt="clamp(0.625rem, 1.8vh, 1.5rem)" h={10} w={width ? `${width}px` : 'auto'}>
      {ticks.map(({ left, year }) => (
        <Flex key={`${year}-${left}`} position="absolute" top={0} left={`${left}px`} transform="translateX(-50%)" direction="column" align="center" fontWeight={700} fontSize="xs" letterSpacing="0.14em" color="brand.gray">
          <Box w="1px" h={2.5} bg="rgba(247,244,238,0.2)" mb={1.5} />
          {year}
        </Flex>
      ))}
    </Box>
  )
}
