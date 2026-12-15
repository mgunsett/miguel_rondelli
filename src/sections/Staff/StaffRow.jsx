import { Avatar, Grid, Heading, Text } from '@chakra-ui/react'
import { Reveal } from '../../components/UI/Reveal'

// Un integrante: retrato chico (para ubicarlo en la foto), rol, nombre y tarea.
export function StaffRow({ member, index }) {
  return (
    <Reveal x={20} y={0} delay={0.2 + index * 0.08} role="group" borderBottom="1px solid" borderColor="brand.line" transition="background 0.3s" _hover={{ bg: 'linear-gradient(90deg, rgba(196,30,42,0.12), transparent)' }}>
      <Grid templateColumns={{ base: '46px 1fr', md: '50px 1fr' }} columnGap={4} rowGap={0.5} alignItems="center" py={{ base: 2.5, md: 'clamp(0.5rem, 1.3vh, 0.875rem)' }}>
        <Avatar
          src={member.avatar || member.photo}
          name={member.name}
          alt={`${member.name}, ${member.role.toLowerCase()}`}
          boxSize={{ base: '46px', md: '50px' }}
          gridRow="1 / 4"
          alignSelf="start"
          bg="brand.surf"
          border="2px solid"
          borderColor="rgba(196,30,42,0.6)"
          transition="border-color 0.3s"
          _groupHover={{ borderColor: 'brand.dorado' }}
        />
        <Text textStyle="kicker" fontSize="2xs" letterSpacing="caps">{member.role}</Text>
        <Heading as="h3" textStyle="display" fontSize={{ base: '22px', md: '24px' }} transition="color 0.3s" _groupHover={{ color: 'brand.dorado' }}>{member.name}</Heading>
        <Text fontFamily="body" fontSize={{ base: 'xs', md: '13px' }} lineHeight={1.5} color="brand.gray">{member.detail}</Text>
      </Grid>
    </Reveal>
  )
}
