// Variables de color y tipografía que usan las secciones del rediseño (kit DT).
// Apuntan a los tokens del theme, así un cambio en theme.js las re-tiñe.
export const EASE = 'cubic-bezier(0.23,1,0.32,1)'

export const dtVars = {
  '--bg': 'var(--chakra-colors-brand-negro)',
  '--bg2': 'var(--chakra-colors-brand-carbon)',
  '--surf': '#1C181A',
  '--ink': 'var(--chakra-colors-brand-bone)',
  '--gray': 'var(--chakra-colors-brand-gray)',
  '--line': 'rgba(247,244,238,0.12)',
  '--acc': 'var(--chakra-colors-brand-rojo)',
  '--acc-l': 'rgba(196,30,42,0.18)',
  '--acc2': 'var(--chakra-colors-brand-dorado)',
  '--disp': 'var(--chakra-fonts-heading)',
  '--cond': 'var(--chakra-fonts-mono)',
  '--body': 'var(--chakra-fonts-body)',
  '--ease': EASE,
  fontFamily: 'var(--cond)',
}

// Sección estándar del kit: padding, rótulo chico y título grande
export const secSx = {
  ...dtVars,
  position: 'relative',
  px: { base: '20px', md: '60px' },
  py: { base: '64px', md: '96px' },
  bg: 'var(--bg)',
  overflow: 'hidden',
  '.sh': { mb: { base: '28px', md: '44px' } },
  '.sh .k': { fontSize: '11px', fontWeight: 700, letterSpacing: '.28em', textTransform: 'uppercase', color: 'var(--acc2)' },
  '.sh h2': { fontFamily: 'var(--disp)', fontWeight: 400, fontSize: 'clamp(44px,5.4vw,84px)', lineHeight: 0.9, color: 'var(--ink)', textTransform: 'uppercase', mt: '8px', letterSpacing: '.02em' },
}

export const reduceMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
