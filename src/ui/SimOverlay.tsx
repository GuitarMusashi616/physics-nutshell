import { Suspense } from 'react'
import { useStore } from '../lib/store'
import { simById, simView } from '../sims'

export function SimOverlay({ id }: { id: string }) {
  const meta = simById.get(id)
  const Sim = simView(id)
  if (!meta || !Sim) return null
  return (
    <div className="sim-overlay" role="dialog" aria-modal="true" aria-label={meta.title}>
      <header><div><h1>{meta.title}</h1><p>{meta.tagline}</p></div><button autoFocus onClick={() => useStore.getState().setOpenSim(null)}>Close</button></header>
      <div className="sim-body"><Suspense fallback={<p>Loading…</p>}><Sim /></Suspense></div>
    </div>
  )
}
