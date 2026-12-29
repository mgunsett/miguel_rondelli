import { FaInstagram } from 'react-icons/fa'
import { IoMdStats } from 'react-icons/io'

// Hero
import coachHero from '@assets/polaco1.webp'
import argentina from '@assets/argentina.webp'
// Escudos clubes
import escudoUcatolica from '@assets/escudos/escudo_ucatolica.webp'
import escudoMelgar from '@assets/escudo_melgar.webp'
import escudoCusco from '@assets/escudos/escudo_cusco.webp'
import escudoEmelec from '@assets/escudos/escudo_emelec.webp'
import escudoVelez from '@assets/escudos/escudo_velez.webp'
// Gallery
import image1 from '@assets/gallery/image1.webp'
import image2 from '@assets/gallery/image2.webp'
import image3 from '@assets/gallery/image3.webp'
import image4 from '@assets/gallery/image4.webp'
import image5 from '@assets/gallery/image5.webp'
import image6 from '@assets/gallery/image6.webp'
import image9 from '@assets/gallery/image9.webp'
// Foto de la nota destacada de Prensa
import nominadosDt from '@assets/nominados_dt_2025.webp'
// Logos de medios 
import logo2 from '@assets/logos/logo2.webp'
import logo3 from '@assets/logos/logo3.webp'

// Redes / contacto
import transfermkt from '@assets/contact2.svg'
import ledsports from '@assets/contact3.webp'
import moon from '@assets/contact4.webp'
// Ayudantes
import asistente1 from '@assets/ayudantes/luciano_precone.webp'
import asistente2 from '@assets/ayudantes/gustavo_cordoba.webp'
import asistente3 from '@assets/ayudantes/guido_thompson.webp'
import asistente4 from '@assets/ayudantes/juan_esterilla.webp' 
import asistente5 from '@assets/ayudantes/miguel_cevallos.webp'
// Retratos cuadrados con la cara centrada (lista de Staff)
import av1 from '@assets/ayudantes/av_luciano_precone.webp'
import av2 from '@assets/ayudantes/av_gustavo_cordoba.webp'
import av3 from '@assets/ayudantes/av_guido_thompson.webp'
import av4 from '@assets/ayudantes/av_juan_esterilla.webp'
import av5 from '@assets/ayudantes/av_miguel_cevallos.webp'
// Foto grupal del cuerpo técnico (recorte)
import staffGroup from '@assets/polaco2.webp'

const name = 'MIGUEL'
const fullName = 'RONDELLI'

// Fuentes de los datos de gestión (a jul 2026):
// Transfermarkt (perfil trainer/97916) y BeSoccer (coach 47890).
export const coachData = {
  name,
  fullName,
  initials: `${name[0]}${fullName[0]}`, // MR — para logos
  displayName: 'Miguel Ángel Rondelli',
  role: 'Director Técnico',
  roleShort: 'DT',
  nationality: 'Argentina',
  nationalityFlag: argentina,
  age: 48,
  birthDate: '24 / 01 / 1978',
  birthPlace: 'Buenos Aires, Argentina',
  currentClub: 'FBC Melgar',
  logoCurrentClub: escudoMelgar,
  formation: '4-2-3-1',
  image: coachHero,
  image2: image9,
  staffImage: staffGroup,
  pressImage: nominadosDt, // foto de fondo de la nota destacada

  // Datos de impacto para el Hero
  impact: [
    { value: '+150', label: 'Partidos dirigidos' },
    { value: '75', label: 'Ganados' },
    { value: '4',    label: 'Clubes · 2 países' },
  ],

  // Tácticas
  philosophy: [
    {
      id: 'posesion',
      board: 'posesion',
      title: 'Protagonismo con la pelota',
      text: 'Equipos que toman iniciativa: salida limpia desde el fondo, circulación rápida y ataque posicional. Generando un 70% de posesión promedio en cada llegada.',
      tag: 'Posesión con propósito',
      kpi: '70%',
      kpiLabel: 'de posesión promedio',
    },
    {
      id: 'presion',
      board: 'presion',
      title: 'Presión alta coordinada',
      text: 'Recuperación inmediata tras pérdida y bloque adelantado. La defensa se apoya lejos del arco propio: promedio de menos de un gol en contra por partido.',
      tag: 'Recuperar arriba',
      kpi: '<1',
      kpiLabel: 'gol en contra por partido',
    },
    {
      id: 'estructura',
      board: 'estructura',
      title: '4-2-3-1 flexible',
      text: 'Estructura base con doble pivote y un enganche libre entre líneas. El sistema muta en ataque a 3-2-5 con laterales interiores, y en defensa a un bloque medio compacto.',
      tag: 'Sistema adaptable',
      kpi: '4-2-3-1',
      kpiLabel: 'sistema base',
    },
    {
      id: 'linea343',
      board: 'linea343',
      formation: '3-4-3',
      title: '3-4-3 en línea',
      text: 'Variante de apoyo: línea de tres centrales, mediocampo plano de cuatro con carrileros y tridente ofensivo. Un plan alternativo para ganar amplitud y presencia en campo rival.',
      tag: 'Variante de partido',
      kpi: '3-4-3',
      kpiLabel: 'plan alternativo',
    },
  ],

  // ── Trayectoria como DT ──
  // `record` es el respaldo fijo (Transfermarkt / BeSoccer, jul 2026). Con `statsId`, los
  // números salen de esa etapa en stats/coachHistory: el panel los trae de API-Football
  // una sola vez. Los del club actual salen de stats/coach, siempre al día.

  career: [
    {
      club: 'FBC Melgar',
      country: 'Perú',
      years: '2026 — Actualidad',
      role: 'Director Técnico',
      stage: 'primera',
      logo: escudoMelgar,
      shortName: 'MEL',
      record: { pj: 11, ppm: 1.64, pg: 5, pp: 3, pe: 3 },
      highlights: ['Clasificación a Copa Libertadores 2027', 'Proyecto 2026 – 2027', '5 triunfos en los primeros 9 partidos'],
    },
    {
      club: 'Cusco FC',
      country: 'Perú',
      years: '2023 — 2026',
      role: 'Director Técnico',
      stage: 'primera',
      statsId: 'cusco_fc',
      logo: escudoCusco,
      shortName: 'CUS',
      record: { pj: 80, ppm: 1.79, pg: 41, pp: 19, pe: 20 },
      highlights: [
        'Subcampeón Liga 1 2025',
        'Clasificación a Copa Libertadores 2026',
        'Clasificación a Copa Sudamericana 2025',
      ],
    },
    {
      club: 'Emelec',
      country: 'Ecuador',
      years: '2023',
      role: 'Director Técnico',
      stage: 'primera',
      statsId: 'emelec',
      logo: escudoEmelec,
      shortName: 'EME',
      record: { pj: 19, ppm: 1.16, pg: 6, pp: 9, pe: 4 },
      highlights: [],
    },
    {
      club: 'Universidad Católica',
      country: 'Ecuador',
      years: '2021 — 2022',
      role: 'Director Técnico',
      stage: 'primera',
      statsId: 'u_catolica_ecu',
      logo: escudoUcatolica,
      shortName: 'UCA',
      record: { pj: 45, ppm: 1.69, pg: 22, pp: 13, pe: 10 },
      highlights: [
        'Clasificación a Copa Libertadores 2023',
        'Clasificación a Copa Libertadores 2022',
        'Debut como DT en primera división',
      ],
    },
    {
      club: 'U. Católica — Formativas',
      country: 'Ecuador',
      years: '2018 — 2021',
      role: 'Formador',
      stage: 'formativas',
      logo: escudoUcatolica,
      shortName: 'UCA',
      record: null,
      highlights: ['Coordinación de divisiones juveniles'],
    },
    {
      club: 'Vélez Sarsfield — Inferiores',
      country: 'Argentina',
      years: '2006 — 2017',
      role: 'Formador',
      stage: 'formativas',
      logo: escudoVelez,
      shortName: 'VEL',
      record: null,
      highlights: ['Más de una década en el semillero de Vélez'],
    },
  ],

  // ── Palmarés / Logros a nivel club ──
  // Orden cronológico: del más actual al más antiguo, sin importar el peso del logro.
  // El primero de la lista se destaca solo en dorado y rojo.
  honors: [
    {
      icon: 'ticket',
      title: 'Copa Libertadores',
      club: 'FBC Melgar',
      year: '2027',
      detail: 'Clasificación a la fase 1 con la campaña 2026. Primer rival: Real Potosí, de Bolivia.',
    },
    {
      icon: 'ticket',
      title: 'Copa Libertadores',
      club: 'Cusco FC',
      year: '2026',
      detail: 'Clasificación directa a fase de grupos como subcampeón del acumulado.',
    },
    {
      icon: 'trophy',
      title: 'Subcampeón Liga 1',
      club: 'Cusco FC',
      year: '2025',
      detail: 'Mejor campaña en la historia del club: venció a Sporting Cristal en la final de playoffs.',
    },
    {
      icon: 'ticket',
      title: 'Copa Sudamericana',
      club: 'Cusco FC',
      year: '2025',
      detail: 'Primer torneo internacional del club en 5 años: 5º del acumulado 2024 con 60 puntos.',
    },
    {
      icon: 'ticket',
      title: 'Copa Libertadores',
      club: 'Universidad Católica',
      year: '2023',
      detail: 'Clasificación a la fase 2 con la campaña 2022: segundo en las dos etapas de la LigaPro.',
    },
    {
      icon: 'ticket',
      title: 'Copa Libertadores',
      club: 'Universidad Católica',
      year: '2022',
      detail: 'Clasificación a la fase 2: tercero del acumulado 2021 con 54 puntos.',
    },
    {
      icon: 'academy',
      title: 'Formador de futbolistas',
      club: 'Vélez Sarsfield',
      year: '2006 – 2017',
      detail: 'Desarrollo de futbolistas en las divisiones juveniles con énfasis en formación integral.',
    },
  ],

  // ── Estadísticas de gestión (Transfermarkt / BeSoccer, jul 2026) ──
  managementStats: {
    kpis: [
      { label: 'Partidos dirigidos', value: 155 },
      { label: 'Victorias',          value: 75 },
      { label: 'Puntos por partido', value: 1.7, decimals: 1 },
      { label: 'Goles a favor / PJ', value: 1.8, decimals: 1 },
    ],
    winRate: 55.7, // % de victorias en toda la carrera
    record: { wins: 75, draws: 34, losses: 46 }, // victorias, empates y derrotas
    ppmByClub: [
      { club: 'U. Católica', short: 'UCA', years: '2021–22', ppm: 1.69, logo: escudoUcatolica },
      { club: 'Emelec',      short: 'EME', years: '2023',    ppm: 1.16, logo: escudoEmelec },
      { club: 'Cusco FC',    short: 'CUS', years: '2023–26', ppm: 1.79, logo: escudoCusco },
      { club: 'FBC Melgar',  short: 'MEL', years: '2026–',   ppm: 1.64, logo: escudoMelgar },
    ],
    ppmMax: 3, // techo teórico (todas victorias) para escalar el gráfico
  },

  // ── Cuerpo técnico ── ⚠️ PLACEHOLDER — completar con nombres reales y fotos
  staff: [
    {
      role: 'Asistente Técnico',
      name: 'Luciano Precone',
      photo: asistente1,
      avatar: av1,
      detail: 'Ayuda directa en dirigir tareas tácticas y sistema de juego.',
    },
    {
      role: 'Segundo Asistente',
      name: 'Gustavo Córdoba',
      photo: asistente2,
      avatar: av2,
      detail: 'Apoyo en entrenamientos y coordinación de logística del plantel.',
    },
    {
      role: 'Preparador Físico',
      name: 'Guido Thompson',
      photo: asistente3,
      avatar: av3,
      detail: 'Cargas, prevención de lesiones y puesta a punto del plantel.',
    },
    {
      role: 'Preparador de Arqueros',
      name: 'Juan Esterilla',
      photo: asistente4,
      avatar: av4,
      detail: 'Entrenador físico y técnico de arqueros.',
    },
    {
      role: 'Analista de Video',
      name: 'Miguel Cevallos',
      photo: asistente5,
      avatar: av5,
      detail: 'Análisis de tácticas y preparación de informes de video.',
    },
  ],

  // ── Prensa / Testimonios (artículos reales) ──
  press: [
    {
      media: 'Infobae',
      logo: logo2,
      title: 'Miguel Rondelli, nominado a mejor técnico de la Liga 1 2025',
      summary: 'Su gran campaña con Cusco FC le valió la nominación junto a Jorge Fossati, Néstor Gorosito y Gerardo Ameli. Infobae lo ubicó, para muchos, como el favorito.',
      date: 'Diciembre 2025',
      url: 'https://www.infobae.com/peru/deportes/2025/12/26/premiacion-de-la-liga-1-2025-los-nominados-a-mejor-futbolista-y-tecnico-de-la-temporada-y-como-votar/',
    },
    {
      media: 'Infobae',
      logo: logo2, // ⚠️ reemplazar por logo de Infobae
      title: 'Miguel Rondelli reivindica a Cusco FC tras gran 2025 pese al título de Universitario: “Fuimos el equipo que mejor jugó”',
      date: 'Diciembre 2025',
      url: 'https://www.infobae.com/peru/deportes/2025/12/15/miguel-rondelli-reivindica-a-cusco-fc-tras-gran-2025-pese-al-titulo-de-universitario-fuimos-el-equipo-que-mejor-jugo/',
    },
    {
      media: 'Fútbol Peruano',
      logo: logo3, // ⚠️ reemplazar por logo de Fútbol Peruano
      title: '“El campeón fue Universitario, pero el que mejor jugó fue Cusco”: el subcampeonato con sello de Rondelli',
      date: 'Diciembre 2025',
      url: 'https://www.futbolperuano.com/liga-1/noticias/miguel-rondelli-estalla-tras-el-subcampeonato-de-cusco-fc-el-campeon-fue-universitario-pero-el-que-mejor-jugo-fue-cusco-555257',
    },
  ],

  // ── Galería ── ⚠️ PLACEHOLDER — ver nota en los imports
  // club: clave de galleryCats (las pestañas de la galería)
  galleryCats: [
    { key: 'mel', label: 'FBC Melgar' },
    { key: 'cus', label: 'Cusco FC' },
  ],
  gallery: [
    { id: 1, src: image4, club: 'mel', alt: 'Miguel Rondelli marca una jugada en el entrenamiento de Melgar' },
    { id: 2, src: image5, club: 'mel', alt: 'Miguel Rondelli da indicaciones a los jugadores de Melgar' },
    { id: 3, src: image6, club: 'mel', alt: 'Miguel Rondelli observa el entrenamiento en cuclillas' },
    { id: 4, src: image1, club: 'cus', alt: 'Miguel Rondelli sonríe en un entrenamiento de Cusco FC' },
    { id: 5, src: image2, club: 'cus', alt: 'Miguel Rondelli con la pizarra y la pelota en Cusco FC' },
    { id: 6, src: image3, club: 'cus', alt: 'Miguel Rondelli camina por la cancha antes de un partido' },
    { id: 7, src: image9, club: 'cus', alt: 'Miguel Rondelli da indicaciones desde la línea' },
  ],

  socialMedia: [
    {
      label: 'Instagram',
      icon: FaInstagram,
      iconBg: FaInstagram,
      handle: '@miguelrondelli', // ⚠️ confirmar handle real
      url: 'https://www.instagram.com/',
      hoverColor: '#E1306C',
      hoverGradient: 'insta-gradient',
    },
    {
      label: 'TransferMarkt',
      image: transfermkt,
      iconBg: IoMdStats,
      handle: '/miguel-rondelli',
      url: 'https://www.transfermarkt.com.ar/miguel-rondelli/profil/trainer/97916',
      hoverColor: '#4899e5',
    },
  ],

  // ⚠️ PLACEHOLDER — reemplazar por la representación real del DT
  contact: [
    {
      title:      'Representante Deportivo',
      label:      'Moon Sports Group',
      image:      moon,
      handle:     '@moonsportsgroup_',
      url:        'https://www.instagram.com/moonsportsgroup_/',
      hoverColor: 'rgba(196,30,42,0.18)',
    },
    {
      title:      'Marketing Deportivo',
      label:      'led sports marketing',
      image:      ledsports,
      handle:     '@_ledsports',
      url:        'https://www.instagram.com/_ledsports/',
      hoverColor: 'rgba(217,182,39,0.18)',
    },
  ],
}

// Totales de primera división calculados desde el récord de cada club (career[].record).
// Es la fuente que usa el rediseño (hero, gestión), así los números cierran con la suma por club.
export function totalsOf(career) {
  const recs = career.map((c) => c.record).filter(Boolean)
  const sum = (k) => recs.reduce((a, r) => a + r[k], 0)
  const pj = sum('pj'), pg = sum('pg'), pe = sum('pe'), pp = sum('pp')
  // Goles sólo si están los de todos los clubes: si no, el promedio mentiría
  const gf = recs.every((r) => Number.isFinite(r.gf)) ? sum('gf') : null
  return { pj, pg, pe, pp, gf, ppm: +((pg * 3 + pe) / pj).toFixed(2), winPct: +((pg / pj) * 100).toFixed(1), clubs: recs.length }
}
