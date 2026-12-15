import { coachData, careerTotals } from '../../data/coachData'

// Datos derivados de la carrera para el tablero de gestión.
export const TOTALS = careerTotals
export const GOALS_PER_GAME = coachData.managementStats.kpis.find((k) => /goles/i.test(k.label))?.value

// Etapas con récord, de la más vieja a la actual
export const CLUBS = coachData.career.filter((c) => c.record).reverse()
export const BEST_PPM = Math.max(...CLUBS.map((c) => c.record.ppm))

const low = Math.floor((Math.min(...CLUBS.map((c) => c.record.ppm)) - 0.2) * 5) / 5
const high = Math.ceil((BEST_PPM + 0.2) * 5) / 5

// Posición (en %) de un valor de puntos por partido y de cada club en el gráfico
export const yOf = (v) => (1 - (v - low) / (high - low)) * 100
export const xOf = (i) => (CLUBS.length > 1 ? 6 + (i * 88) / (CLUBS.length - 1) : 50)
export const POINTS = CLUBS.map((c, i) => [xOf(i), yOf(c.record.ppm)])
export const LINE_PATH = POINTS.map((p) => p.join(' ')).join(' L')

export const TICKS = []
for (let t = low; t <= high + 1e-9; t += 0.2) TICKS.push(+t.toFixed(1))

export const percent = (n) => Math.round((n / TOTALS.pj) * 100)
export const shortName = (club) => club.split(/\s+—\s+/)[0].replace(/^Universidad\s/, 'U. ')
