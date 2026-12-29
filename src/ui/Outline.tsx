import { GALAXIES } from '../data/curriculum'
import { topicHref } from '../lib/route'

export function Outline({ notice }: { notice?: string }) {
  return (
    <main className="outline">
      {notice && <p role="status">{notice}</p>}
      {GALAXIES.map((g) => (
        <section key={g.id}>
          <h2>{g.title}</h2><p>{g.subtitle}</p>
          <ol>{g.topics.map((t) => <li key={t.id}><a href={topicHref(t.id)}>{t.title}</a></li>)}</ol>
        </section>
      ))}
    </main>
  )
}
