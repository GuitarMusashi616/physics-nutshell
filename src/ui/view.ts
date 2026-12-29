import { useEffect, useRef } from 'react'
import { create } from 'zustand'
import type { Route } from '../lib/route'

/** Dialogs over the map. At most one is open. */
export type View = 'welcome' | 'my-map' | 'search' | 'settings'

function hasWebGL() {
  try { return !!document.createElement('canvas').getContext('webgl2') } catch { return false }
}

interface ViewState {
  view: View | null
  /** Stay in the outline while following links, instead of flying the 3D map */
  flat: boolean
  /** False when WebGL is missing or the scene crashed */
  canFly: boolean
  /** Small screens: the topic panel fills the screen instead of the bottom half */
  tall: boolean
}

export const useView = create<ViewState>()(() => ({ view: null, flat: false, canFly: hasWebGL(), tall: false }))
export const setView = (view: View | null) => useView.setState({ view })
export const useFlat = (route: Route) => useView((s) => s.flat || !s.canFly) || route.level === 'outline'

const firstHash = location.hash
let moved = false

/**
 * Put on the heading of a place, so keyboard and screen reader users land there after moving.
 * The first page load does not grab focus.
 */
export function usePlaceHeading(place: string) {
  const ref = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    // The hash is already new here, though hashchange may not have fired yet
    moved ||= location.hash !== firstHash
    if (moved) ref.current?.focus({ preventScroll: true })
  }, [place])
  return ref
}
