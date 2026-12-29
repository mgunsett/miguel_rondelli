import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { getDoc } from 'firebase/firestore'
import { coachData, totalsOf } from '../data/coachData'
import { isFirebaseConfigured, playerStatsDoc } from '../lib/firebase'
import { buildCareerStats } from '../sections/Management/careerStats'

// Números de la carrera, por club. Los carga el panel desde API-Football:
//   stats/coach         etapa actual, actualizada después de cada partido
//   stats/coachHistory  ex clubes, cargados una sola vez (números fijos)
// La etapa que no tenga datos conserva el récord fijo de coachData.

const toRecord = (s) => ({
  pj: s.pj, pg: s.g, pe: s.e, pp: s.p, ppm: s.ppp,
  gf: s.gf, gc: s.gc, pctPuntos: s.pctPuntos,
})

function build({ live, history }) {
  const current = live && live.pj > 0 && live.equipo === coachData.career[0].club ? live : null
  const career = coachData.career.map((c, i) => {
    const stats = i === 0 ? current : history?.clubes?.[c.statsId]
    return stats?.pj > 0 ? { ...c, record: { ...toRecord(stats), fromApi: true } } : c
  })
  const records = career.map((c) => c.record).filter(Boolean)
  const allFromApi = records.every((r) => r.fromApi)
  return { career, current, allFromApi, ...buildCareerStats(career, totalsOf(career)) }
}

const NO_DATA = { live: null, history: null }
const CareerContext = createContext(build(NO_DATA))

const read = (id) => getDoc(playerStatsDoc(id))
  .then((snap) => (snap.exists() ? snap.data() : null))
  .catch(() => null) // queda el récord fijo

export function CareerProvider({ children }) {
  const [data, setData] = useState(NO_DATA)

  useEffect(() => {
    if (!isFirebaseConfigured) return
    // Juntos, para que los totales no cambien dos veces
    Promise.all([read('coach'), read('coachHistory')]).then(([live, history]) => setData({ live, history }))
  }, [])

  const value = useMemo(() => build(data), [data])
  return <CareerContext.Provider value={value}>{children}</CareerContext.Provider>
}

export const useCareer = () => useContext(CareerContext)
