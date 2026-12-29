import { useSyncExternalStore } from 'react'

const query = typeof window === 'undefined' ? null : window.matchMedia('(prefers-reduced-motion: reduce)')

export const prefersReducedMotion = () => query?.matches ?? false

export const useReducedMotion = () =>
  useSyncExternalStore(
    (cb) => {
      query?.addEventListener('change', cb)
      return () => query?.removeEventListener('change', cb)
    },
    prefersReducedMotion,
    () => false,
  )
