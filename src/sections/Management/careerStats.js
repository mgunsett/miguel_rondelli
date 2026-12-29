import { coachData } from '../../data/coachData'

export const GOALS_PER_GAME = coachData.managementStats.kpis.find((k) => /goles/i.test(k.label))?.value
export const shortName = (club) => club.split(/\s+—\s+/)[0].replace(/^Universidad\s/, 'U. ')

// Datos derivados de la carrera para el tablero de gestión.
export function buildCareerStats(career, totals) {
  // Etapas con récord, de la más vieja a la actual
  const clubs = career.filter((c) => c.record).reverse()
  const bestPpm = Math.max(...clubs.map((c) => c.record.ppm))
  const low = Math.floor((Math.min(...clubs.map((c) => c.record.ppm)) - 0.2) * 5) / 5
  const high = Math.ceil((bestPpm + 0.2) * 5) / 5

  // Posición (en %) de un valor de puntos por partido y de cada club en el gráfico
  const yOf = (v) => (1 - (v - low) / (high - low)) * 100
  const xOf = (i) => (clubs.length > 1 ? 6 + (i * 88) / (clubs.length - 1) : 50)
  const points = clubs.map((c, i) => [xOf(i), yOf(c.record.ppm)])

  const ticks = []
  for (let t = low; t <= high + 1e-9; t += 0.2) ticks.push(+t.toFixed(1))

  return {
    totals,
    clubs,
    bestPpm,
    points,
    linePath: points.map((p) => p.join(' ')).join(' L'),
    ticks,
    yOf,
    percent: (n) => Math.round((n / totals.pj) * 100),
  }
}
