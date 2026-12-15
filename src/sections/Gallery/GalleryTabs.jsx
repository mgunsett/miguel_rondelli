import { Tab, TabList, Tabs, Text } from '@chakra-ui/react'

// Una pestaña por club (más "Todas"), cada una con la cantidad de fotos.
export function GalleryTabs({ categories, counts, active, onPick }) {
  return (
    <Tabs index={categories.findIndex((c) => c.key === active)} onChange={(i) => onPick(categories[i].key)} variant="unstyled">
      <TabList aria-label="Filtrar fotos por club" flexWrap="wrap" gap={1.5}>
        {categories.map((c) => (
          <Tab
            key={c.key}
            px={3.5}
            py={2.5}
            borderRadius="full"
            border="1px solid"
            borderColor="brand.line"
            color="brand.gray"
            fontSize="xs"
            fontWeight={700}
            letterSpacing="0.16em"
            textTransform="uppercase"
            transition="background 0.25s, color 0.25s"
            _selected={{ bg: 'brand.dorado', color: 'brand.negro', borderColor: 'brand.dorado' }}
            _focusVisible={{ outline: '2px solid', outlineColor: 'brand.rojo', outlineOffset: '2px' }}
          >
            {c.label}
            <Text as="span" opacity={0.6} ml={1.5}>{counts[c.key]}</Text>
          </Tab>
        ))}
      </TabList>
    </Tabs>
  )
}
