import { GALAXIES } from '../data/curriculum'
import type { Marks } from './knowledge'

export interface Course {
  id: string
  title: string
  /** What sets this course apart from a similar one */
  note?: string
  topics: string[]
}

const from = (galaxy: string, ...slugs: string[]) => slugs.map((s) => `${galaxy}/${s}`)
const all = (galaxy: string, except: string[] = []) =>
  GALAXIES.find((g) => g.id === galaxy)!.topics.map((t) => t.id).filter((id) => !except.includes(id.split('/')[1]))

const CALCULUS = from('math-tools', 'derivatives', 'integrals')
const VECTORS = from('math-tools', 'vectors')

/**
 * What each course teaches, not what it assumes: AP Physics 1 leaves out calculus, so derivatives
 * then show up as a gap beneath kinematics. A topic is listed only if a typical syllabus covers its core.
 * AP entries follow the unit lists in use since autumn 2024.
 */
export const COURSE_GROUPS: { title: string; courses: Course[] }[] = [
  {
    title: 'AP science',
    courses: [
      { id: 'ap-physics-1', title: 'AP Physics 1', note: 'Mechanics and fluids, no calculus', topics: [...all('mechanics'), ...VECTORS] },
      {
        id: 'ap-physics-2', title: 'AP Physics 2', note: 'Heat, circuits, optics, no calculus',
        topics: [
          ...all('heat-waves-light'),
          // Algebra-based: no Gauss's law, Ampère's law, inductor circuits or Maxwell's equations
          ...from('electricity-magnetism', 'electric-charge', 'electric-field', 'electric-potential', 'capacitors', 'dc-circuits', 'magnetic-force', 'induction'),
          ...from('modern-physics', 'blackbody', 'photons', 'matter-waves', 'bohr-atom', 'nuclear-intro'),
        ],
      },
      { id: 'ap-physics-c-mech', title: 'AP Physics C: Mechanics', note: 'With calculus, no fluids', topics: [...all('mechanics', ['fluids']), ...VECTORS, ...CALCULUS] },
      { id: 'ap-physics-c-em', title: 'AP Physics C: E&M', note: 'With calculus', topics: [...all('electricity-magnetism', ['em-waves']), ...VECTORS, ...CALCULUS] },
      { id: 'ap-chemistry', title: 'AP Chemistry', note: 'Or a year of general chemistry', topics: all('chemistry') },
    ],
  },
  {
    title: 'Math',
    courses: [
      { id: 'precalculus', title: 'Precalculus', topics: from('math-tools', 'functions', 'trigonometry', 'vectors', 'exponentials') },
      { id: 'calculus-1', title: 'Calculus 1', note: 'Or AP Calculus AB', topics: [...from('math-tools', 'functions'), ...CALCULUS] },
      { id: 'calculus-2', title: 'Calculus 2', note: 'Or AP Calculus BC', topics: [...from('math-tools', 'functions'), ...CALCULUS, ...from('math-tools', 'taylor-series')] },
      { id: 'statistics', title: 'Statistics', note: 'Or AP Statistics', topics: from('math-tools', 'probability') },
      { id: 'multivariable', title: 'Multivariable calculus', note: 'Calculus 3', topics: [...VECTORS, ...from('math-methods', 'multivariable', 'vector-calculus')] },
      { id: 'linear-algebra', title: 'Linear algebra', topics: [...VECTORS, ...from('math-methods', 'linear-algebra')] },
      { id: 'odes', title: 'Differential equations', note: 'Ordinary (ODEs)', topics: from('math-methods', 'differential-equations') },
      { id: 'math-methods', title: 'Mathematical methods', note: 'For physicists', topics: all('math-methods', ['tensors']) },
    ],
  },
  {
    title: 'College physics and astronomy',
    courses: [
      { id: 'college-physics-1', title: 'College Physics 1', note: 'Mechanics', topics: [...all('mechanics'), ...VECTORS] },
      { id: 'college-physics-2', title: 'College Physics 2', note: 'Electricity and magnetism', topics: all('electricity-magnetism') },
      { id: 'college-physics-waves', title: 'Heat, waves and optics', note: 'Often split between Physics 1, 2 and 3', topics: all('heat-waves-light') },
      { id: 'modern-physics', title: 'Modern Physics', note: 'Relativity and first quantum', topics: all('modern-physics') },
      { id: 'intro-astronomy', title: 'Introductory astronomy', topics: all('solar-system', ['spaceflight']) },
    ],
  },
  {
    title: 'Upper division',
    courses: [
      { id: 'classical-mechanics', title: 'Classical mechanics', topics: all('classical-mechanics') },
      { id: 'electrodynamics-1', title: 'Electrodynamics 1', topics: from('electrodynamics', 'electrostatics', 'boundary-value', 'multipoles', 'dielectrics', 'magnetostatics', 'magnetic-matter', 'maxwell-equations') },
      { id: 'electrodynamics-2', title: 'Electrodynamics 2', topics: from('electrodynamics', 'field-energy', 'waves-in-matter', 'radiation', 'relativistic-electrodynamics') },
      { id: 'quantum-1', title: 'Quantum mechanics 1', topics: from('quantum-mechanics', 'wave-function', 'stationary-states', 'harmonic-oscillator', 'formalism', 'hydrogen-atom', 'spin', 'identical-particles') },
      { id: 'quantum-2', title: 'Quantum mechanics 2', topics: from('quantum-mechanics', 'symmetries', 'perturbation-theory', 'variational-wkb', 'time-dependent', 'scattering', 'entanglement') },
      { id: 'thermal', title: 'Thermal and statistical physics', topics: all('thermal-statistical', ['ising']) },
      { id: 'optics', title: 'Optics', topics: all('optics', ['quantum-light']) },
      { id: 'lab', title: 'Advanced lab', topics: from('lab-computation', 'uncertainty', 'data-fitting') },
      { id: 'electronics', title: 'Electronics', topics: from('lab-computation', 'electronics') },
      { id: 'computational', title: 'Computational physics', topics: from('lab-computation', 'numerical-odes', 'monte-carlo', 'simulating-fields') },
      { id: 'chaos', title: 'Nonlinear dynamics', topics: all('chaos') },
      {
        id: 'physical-chemistry', title: 'Physical chemistry', note: 'A year',
        topics: [
          ...from('quantum-chemistry', 'molecular-orbitals', 'molecular-spectroscopy', 'statistical-chemistry', 'reaction-dynamics'),
          ...from('quantum-mechanics', 'wave-function', 'stationary-states', 'harmonic-oscillator', 'hydrogen-atom'),
          ...from('thermal-statistical', 'thermal-energy', 'free-energy', 'boltzmann', 'partition-function'),
        ],
      },
      { id: 'astrophysics', title: 'Astrophysics', topics: all('astrophysics') },
      { id: 'solid-state', title: 'Solid state physics', topics: all('condensed-matter', ['topological-matter']) },
      { id: 'particle', title: 'Nuclear and particle physics', topics: all('nuclear-particle') },
      { id: 'relativity', title: 'General relativity', topics: all('general-relativity') },
      { id: 'quantum-information', title: 'Quantum information', topics: all('quantum-information', ['hardware', 'quantum-sensing']) },
      { id: 'field-theory', title: 'Quantum field theory', note: 'First semester', topics: from('quantum-fields', 'dirac-equation', 'classical-fields', 'quantizing-fields', 'feynman-diagrams') },
    ],
  },
]

const courseById = new Map(COURSE_GROUPS.flatMap((g) => g.courses).map((c) => [c.id, c]))

/** Marks every topic of the given courses rusty. Existing marks, solid ones above all, stay as they are. */
export function withCourses(marks: Marks, courseIds: Iterable<string>): Marks {
  const next = { ...marks }
  for (const c of courseIds) for (const id of courseById.get(c)?.topics ?? []) next[id] ??= 'rusty'
  return next
}
