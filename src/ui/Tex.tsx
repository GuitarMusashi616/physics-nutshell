import katex from 'katex'
import { useMemo } from 'react'

export function Tex({ tex, block = false }: { tex: string; block?: boolean }) {
  const html = useMemo(() => katex.renderToString(tex, { displayMode: block, throwOnError: false }), [tex, block])
  return <span dangerouslySetInnerHTML={{ __html: html }} />
}

/** Text with inline TeX between single dollar signs. */
export function Rich({ text }: { text: string }) {
  return <>{text.split('$').map((part, i) => (i % 2 ? <Tex key={i} tex={part} /> : part))}</>
}
