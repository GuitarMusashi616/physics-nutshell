import { Suspense } from 'react'
import { useStore } from '../lib/store'
import { simById, simView } from '../sims'
import { Boundary } from './Boundary'
import { Dialog } from './Dialog'
import { Icon } from './Icon'

export function SimOverlay({ id }: { id: string }) {
  const meta = simById.get(id)
  const Sim = simView(id)
  if (!meta || !Sim) return null
  const close = () => useStore.getState().setOpenSim(null)
  return (
    <Dialog label={meta.title} className="sim-overlay" onClose={close}>
      <header>
        <div><h1>{meta.title}</h1><p>{meta.tagline}</p></div>
        <button className="button" data-autofocus onClick={close}><Icon name="close" />Close</button>
      </header>
      <div className="sim-body">
        <Boundary fallback={<p className="sim-message">This simulation could not start. Close it and try again.</p>}>
          <Suspense fallback={<p className="sim-message">Loading the simulation…</p>}><Sim /></Suspense>
        </Boundary>
      </div>
    </Dialog>
  )
}
