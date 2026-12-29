import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { getDoc } from 'firebase/firestore'
import { coachData, totalsOf } from '../data/coachData'
import { isFirebaseConfigured, playerStatsDoc } from '../lib/firebase'
import { buildCareerStats } from '../sections/Management/careerStats'

// Números de la carrera. La etapa actual sale de stats/coach, que carga el panel con los
// partidos del equipo desde que asumió (API-Football); las anteriores, de coachData.
// Sin ese dato, o si es de otro club, queda el récord fijo de coachData.

const toRecord = (s) => ({ pj: s.pj, pg: s.g, pe: s.e, pp: s.p, ppm: s.ppp })

function build(live) {
  const current = live && live.pj > 0 && live.equipo === coachData.career[0].club ? live : null
  const career = current
    ? coachData.career.map((c, i) => (i === 0 ? { ...c, record: toRecord(current) } : c))
    : coachData.career
  return { career, current, ...buildCareerStats(career, totalsOf(career)) }
}

const CareerContext = createContext(build(null))

export function CareerProvider({ children }) {
  const [live, setLive] = useState(null)

  useEffect(() => {
    if (!isFirebaseConfigured) return
    getDoc(playerStatsDoc('coach'))
      .then((snap) => { if (snap.exists()) setLive(snap.data()) })
      .catch(() => {}) // queda el récord fijo
  }, [])

  const value = useMemo(() => build(live), [live])
  return <CareerContext.Provider value={value}>{children}</CareerContext.Provider>
}

export const useCareer = () => useContext(CareerContext)
