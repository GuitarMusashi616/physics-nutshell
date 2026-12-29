import { useEffect, useRef, useState } from 'react'
import { parseBackup, toBackup, type Backup } from '../lib/backup'
import type { Marks } from '../lib/knowledge'
import { useStore, type Quality } from '../lib/store'
import { Dialog } from './Dialog'
import { CloseButton } from './MyMap'
import { setView } from './view'

const QUALITIES: { value: Quality; label: string; note: string }[] = [
  { value: 'high', label: 'High', note: 'Sharper, with every effect' },
  { value: 'low', label: 'Low', note: 'Smoother on phones and older computers' },
]

const count = (marks: Marks) => {
  const all = Object.values(marks)
  const solid = all.filter((m) => m === 'solid').length
  return `${all.length - solid} rusty and ${solid} solid topics`
}

export function Settings() {
  const { marks, goal, quality, setQuality, replaceMarks, setGoal } = useStore()
  const [pending, setPending] = useState<{ kind: 'import'; backup: Backup } | { kind: 'reset' } | null>(null)
  const [message, setMessage] = useState('')
  const progress = useRef<HTMLHeadingElement>(null)
  const empty = !goal && !Object.keys(marks).length

  const save = () => {
    const url = URL.createObjectURL(new Blob([toBackup({ marks, goal })], { type: 'application/json' }))
    const a = document.createElement('a')
    a.href = url
    a.download = `physics-nutshell-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    // Revoking at once can cancel the download
    setTimeout(() => URL.revokeObjectURL(url), 10_000)
    setMessage('Progress file saved to your downloads.')
  }
  const apply = (b: Backup, done: string) => {
    replaceMarks(b.marks)
    setGoal(b.goal)
    setPending(null)
    setMessage(done)
    // Reset disables itself once there is nothing left, which would drop focus
    progress.current!.focus()
  }
  const read = async (input: HTMLInputElement) => {
    const file = input.files?.[0]
    input.value = '' // so that choosing the same file again fires a change
    if (!file) return
    const backup = parseBackup(await file.text())
    setMessage(backup ? '' : `“${file.name}” is not a Physics Nutshell progress file. Nothing was changed.`)
    if (backup && empty) apply(backup, `Imported ${count(backup.marks)}.`)
    else setPending(backup && { kind: 'import', backup })
  }

  return (
    <Dialog label="Settings" className="settings" onClose={() => setView(null)}>
      <header className="dialog-head"><h1 tabIndex={-1} data-autofocus>Settings</h1><CloseButton /></header>
      <div className="dialog-body">
        <fieldset>
          <legend>3D map quality</legend>
          {QUALITIES.map((q) => (
            <label key={q.value} className="course">
              <input type="radio" name="quality" checked={quality === q.value} onChange={() => setQuality(q.value)} />
              <span>{q.label}<small>{q.note}</small></span>
            </label>
          ))}
        </fieldset>
        <section>
          <h2 ref={progress} tabIndex={-1}>Your progress</h2>
          <p>{empty ? 'Nothing marked yet.' : `${count(marks)}.`} It is saved only in this browser. Save a file to keep a copy or move it to another device.</p>
          <div className="actions">
            <button className="button" onClick={save} disabled={empty}>Export</button>
            <label className="button file">Import<input type="file" accept="application/json,.json" onChange={(e) => void read(e.target)} /></label>
            <button className="button" onClick={() => { setMessage(''); setPending({ kind: 'reset' }) }} disabled={empty}>Reset</button>
          </div>
          {pending?.kind === 'import' && (
            <Confirm text={`Replace your ${count(marks)} with ${count(pending.backup.marks)} from the file?`} action="Replace" onCancel={() => setPending(null)}
              onConfirm={() => apply(pending.backup, `Imported ${count(pending.backup.marks)}.`)} />
          )}
          {pending?.kind === 'reset' && (
            <Confirm text={`Erase your ${count(marks)}${goal ? ', and your goal' : ''}? Without an export this cannot be undone.`} action="Erase" onCancel={() => setPending(null)}
              onConfirm={() => apply({ marks: {}, goal: null }, 'Progress erased.')} />
          )}
          <p role="status">{message}</p>
        </section>
        <section>
          <h2>About</h2>
          <div className="actions">
            <button className="button" onClick={() => setView('welcome')}>Pick courses again</button>
            <a className="button" href="https://github.com/GuitarMusashi616/physics-nutshell" target="_blank" rel="noreferrer">Source code on GitHub</a>
          </div>
        </section>
      </div>
    </Dialog>
  )
}

function Confirm({ text, action, onConfirm, onCancel }: { text: string; action: string; onConfirm: () => void; onCancel: () => void }) {
  const cancel = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null
    cancel.current!.focus()
    return () => opener?.focus()
  }, [])
  return (
    <div className="confirm" role="alertdialog" aria-label={text}
      onKeyDown={(e) => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); onCancel() } }}>
      <p>{text}</p>
      <div className="actions">
        <button className="button danger" onClick={onConfirm}>{action}</button>
        <button className="button" ref={cancel} onClick={onCancel}>Cancel</button>
      </div>
    </div>
  )
}
