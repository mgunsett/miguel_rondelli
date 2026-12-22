import { Box, Flex, Grid, Text } from '@chakra-ui/react'
import { coachData } from '../../data/coachData'
import { Section, SectionHeader } from '../../components/UI/Section'
import { StaffPhoto } from './StaffPhoto'
import { StaffRow } from './StaffRow'

// Staff · Foto de equipo: el cuerpo técnico completo y, al lado, la lista de integrantes.
export function StaffSection() {
  const { name, fullName, displayName, role, currentClub, staffImage, staff } = coachData

  return (
    <Section id="cuerpo-tecnico" bg="brand.carbon">
      <SectionHeader kicker="staff" title="CUERPO TÉCNICO" />
      <Grid templateColumns={{ base: '1fr', md: 'minmax(0, 1.1fr) minmax(0, 1fr)' }} gap={{ base: 5, md: 10 }} alignItems={{ base: 'center', md: 'stretch' }}>
        <StaffPhoto src={staffImage} alt={`${name} ${fullName} junto a su cuerpo técnico`} />
        <Box>
          <Flex align="center" wrap="wrap" gap={3.5} mb={{ base: 3, md: 'clamp(0.5rem, 1.6vh, 0.875rem)' }} textStyle="label" fontSize="xs" fontWeight={400}>
            <Text as="b" color="brand.bone" fontWeight={700}>{displayName}</Text>
            <Text as="span">· {role} · {currentClub}</Text>
          </Flex>
          <Box borderTop="1px solid" borderColor="brand.line">
            {staff.map((member, i) => <StaffRow key={member.name} member={member} index={i} />)}
          </Box>
        </Box>
      </Grid>
    </Section>
  )
}
