export type Tier = 'foundation' | 'core' | 'advanced' | 'frontier'
export type Field = 'physics' | 'chemistry' | 'math' | 'space'

/** Every 3D model. Each has a file `src/art/<kind>.tsx`. */
export const ART_KINDS = [
  'rocket', 'spaceship', 'satellite', 'telescope', 'asteroids', 'saturn', 'venus', 'earth-moon', 'sun',
  'galaxy', 'black-hole', 'pulsar', 'spacetime', 'big-bang',
  'axes', 'surface', 'wave', 'dice', 'chip',
  'pendulum', 'gyroscope', 'springs', 'billiards', 'ramp', 'attractor', 'fractal',
  'piston', 'gas', 'prism', 'lens', 'laser', 'charges', 'magnet', 'coil', 'circuit',
  'atom', 'orbital', 'molecule', 'flask', 'crystal', 'battery',
  'wave-packet', 'bloch', 'entangled', 'nucleus', 'collider', 'feynman',
] as const
export type ArtKind = (typeof ART_KINDS)[number]

export interface Galaxy {
  id: string
  title: string
  subtitle: string
  field: Field
  tier: Tier
  /** [core, arms] as hex */
  colors: [string, string]
  position: [number, number, number]
  /** Courses that teach this, e.g. "AP Physics C: Mechanics" */
  courses: string[]
  /** Standard textbooks, most recommended first */
  textbooks: string[]
  topics: Topic[]
}

export interface Topic {
  /** `<galaxy id>/<slug>`. Permanent: used in URLs and saved progress. */
  id: string
  galaxy: string
  title: string
  /** Full topic ids that should be learned first */
  prereqs: string[]
  art: ArtKind
}

/** Text fields may contain inline TeX between single dollar signs. */
export interface TopicContent {
  /** One sentence: why anyone should care */
  hook: string
  /** 2-4 sentence refresher for someone who may have seen this years ago */
  summary: string
  /** 3-6 key ideas. These are the planet's moons. */
  concepts: { title: string; body: string }[]
  equations: { tex: string; label: string; vars?: string }[]
  /** A common wrong idea and its correction */
  misconception: string
  /** 3 questions that test understanding, not recall */
  quiz: QuizQuestion[]
  /** What this opens up later */
  leadsTo: string
}

export interface QuizQuestion {
  q: string
  choices: string[]
  /** Index into choices */
  answer: number
  /** Why the answer is right */
  why: string
}

/** Keyed by topic slug (the part after the slash) */
export type GalaxyContent = Record<string, TopicContent>

export interface SimMeta {
  id: string
  title: string
  /** The "what if" the sim answers */
  tagline: string
  /** Topic ids that show this sim */
  topics: string[]
}
