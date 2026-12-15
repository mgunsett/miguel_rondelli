import { Flex, Tab, TabList, TabPanel, TabPanels, Tabs, Text } from '@chakra-ui/react'
import { Reveal } from '../../components/UI/Reveal'

function IdeaTab({ idea, index, selected }) {
  return (
    <Tab
      display="grid"
      gridTemplateColumns="36px 1fr auto"
      alignItems="center"
      gap={3}
      w="100%"
      py={{ base: 4, md: 'clamp(0.625rem, 1.8vh, 1rem)' }}
      px={1}
      textAlign="left"
      borderBottom="1px solid"
      borderColor="brand.line"
      color="brand.gray"
      transition="color 0.3s"
      _selected={{ color: 'brand.bone' }}
      _hover={{ color: 'brand.bone' }}
      _focusVisible={{ outline: '2px solid', outlineColor: 'brand.dorado', outlineOffset: '2px' }}
    >
      <Text textStyle="display" fontSize="22px" color={selected ? 'brand.rojo' : 'inherit'}>{String(index + 1).padStart(2, '0')}</Text>
      <Text fontSize="sm" fontWeight={600} letterSpacing="0.14em" textTransform="uppercase">{idea.title}</Text>
      <Text display={{ base: 'none', md: 'block' }} fontSize="2xs" letterSpacing="caps" textTransform="uppercase" color="brand.dorado" opacity={selected ? 1 : 0} transform={selected ? 'none' : 'translateX(-8px)'} transition="opacity 0.3s, transform 0.3s">
        {idea.tag}
      </Text>
    </Tab>
  )
}

// Lista de ideas de juego como pestañas verticales, con el texto y el dato de la seleccionada.
export function IdeaTabs({ ideas, active, onChange }) {
  return (
    <Tabs index={active} onChange={onChange} orientation="vertical" variant="unstyled" display="block" isLazy lazyBehavior="unmount">
      <TabList flexDirection="column" alignItems="stretch" borderTop="1px solid" borderColor="brand.line">
        {ideas.map((idea, i) => <IdeaTab key={idea.id} idea={idea} index={i} selected={i === active} />)}
      </TabList>
      <TabPanels mt={{ base: 5, md: 'clamp(0.875rem, 2.8vh, 1.375rem)' }} minH={{ md: 28 }}>
        {ideas.map((idea) => (
          <TabPanel key={idea.id} p={0}>
            <Reveal onMount y={14}>
              <Text fontFamily="body" fontSize="md" lineHeight={1.6} color="brand.bone70" maxW="46ch">{idea.text}</Text>
              {idea.kpi && (
                <Flex align="baseline" gap={3} mt={{ base: 3, md: 'clamp(0.5rem, 2vh, 1rem)' }}>
                  <Text textStyle="display" fontSize={{ base: '4xl', md: 'clamp(2.125rem, 5.4vh, 2.75rem)' }} color="brand.dorado">{idea.kpi}</Text>
                  <Text textStyle="label" fontSize="xs">{idea.kpiLabel}</Text>
                </Flex>
              )}
            </Reveal>
          </TabPanel>
        ))}
      </TabPanels>
    </Tabs>
  )
}
