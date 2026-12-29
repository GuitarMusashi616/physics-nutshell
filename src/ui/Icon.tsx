const PATHS = {
  search: 'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13ZM15.5 15.5 20 20',
  map: 'M6 16l3-5M11.5 10l2.5 3M16.5 12.5l2-5M5 16a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3ZM10 7a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3ZM15 13a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3ZM19.5 4a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Z',
  outline: 'M5 6h.01M5 12h.01M5 18h.01M9.5 6H20M9.5 12H20M9.5 18H16',
  orbit: 'M12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5ZM4.2 16.5C2.6 13.7 6 8.8 11 6s9.9-2.7 10.5.2-2.3 7.1-7.3 9.9S5.8 19.3 4.2 16.5Z',
  settings: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 4.8v4.4M9 14.8v4.4',
  close: 'M6 6l12 12M18 6 6 18',
  left: 'M14.5 5.5 8 12l6.5 6.5',
  right: 'M9.5 5.5 16 12l-6.5 6.5',
  up: 'M5.5 14.5 12 8l6.5 6.5',
  down: 'M5.5 9.5 12 16l6.5-6.5',
  check: 'M5 12.5 10 17.5 19.5 7',
  flag: 'M6 21V4M6 4.5c4-2 7 2 12 0v8.5c-5 2-8-2-12 0',
  play: 'M8 5.5v13l10.5-6.5Z',
} as const
export type IconName = keyof typeof PATHS

/** Decorative. The control around it carries the name. */
export function Icon({ name }: { name: IconName }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true" fill={name === 'play' ? 'currentColor' : 'none'} stroke="currentColor"
      strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d={PATHS[name]} /></svg>
  )
}

/** Three planets on a string. */
export function Logo() {
  return (
    <svg className="logo" viewBox="0 0 32 32" aria-hidden="true">
      <path d="M5 23C11 5 17 29 27 8" fill="none" stroke="currentColor" strokeWidth="1.6" opacity=".6" />
      <circle cx="5.5" cy="22.5" r="3" fill="#ffdf7e" /><circle cx="15.5" cy="17" r="5" fill="var(--g1)" /><circle cx="26.5" cy="8.5" r="3.8" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  )
}
