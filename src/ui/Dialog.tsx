import { useLayoutEffect, useRef, type ReactNode } from 'react'

/**
 * A native modal: the browser traps focus, makes the page behind it inert, and returns focus on close.
 * Hud closes it on Esc. Following any link inside closes it too.
 */
export function Dialog({ label, className, onClose, children }: { label: string; className: string; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const el = ref.current!
    el.showModal()
    el.querySelector<HTMLElement>('[data-autofocus]')?.focus()
    // Closing before React removes the element is what returns focus to the opener
    return () => el.close()
  }, [])
  return (
    <dialog ref={ref} className={`dialog ${className}`} aria-label={label}
      onCancel={(e) => { if (e.target === e.currentTarget) { e.preventDefault(); onClose() } }}
      onClick={(e) => { if (e.target === e.currentTarget || (e.target as Element).closest('a[href^="#/"]')) onClose() }}>
      {children}
    </dialog>
  )
}
