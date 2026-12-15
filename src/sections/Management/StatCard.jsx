import { Reveal } from '../../components/UI/Reveal'

// Tarjeta oscura del tablero: entra con fade al aparecer en pantalla.
export function StatCard({ delay = 0, ...props }) {
  return (
    <Reveal
      y={20}
      delay={delay}
      position="relative"
      overflow="hidden"
      borderRadius="xl"
      border="1px solid"
      borderColor="brand.line"
      bg="linear-gradient(180deg, #1a1618, #121012)"
      {...props}
    />
  )
}
