'use client'

import { Check, Clipboard, Maximize2 } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'

export function MermaidDiagram({ code, caption }: { code: string; caption: string }) {
  const id = useId().replace(/:/g, '')
  const ref = useRef<HTMLDivElement>(null)
  const [copied, setCopied] = useState(false)
  useEffect(() => {
    let active = true
    import('mermaid').then(async ({ default: mermaid }) => {
      mermaid.initialize({ startOnLoad: false, securityLevel: 'strict', theme: document.documentElement.classList.contains('dark') ? 'dark' : 'base', themeVariables: { primaryColor: '#eaf1ff', primaryTextColor: '#102a56', primaryBorderColor: '#7aa2e8', lineColor: '#68809f', fontFamily: 'Inter, sans-serif', fontSize: '15px' } })
      try {
        const { svg } = await mermaid.render(`diagram-${id}`, code)
        if (active && ref.current) ref.current.innerHTML = svg
      } catch {
        if (ref.current) ref.current.textContent = 'Diagram could not be rendered.'
      }
    })
    return () => { active = false }
  }, [code, id])
  const copy = async () => { await navigator.clipboard.writeText(code); setCopied(true); setTimeout(() => setCopied(false), 1500) }
  return <figure className="mt-5 overflow-hidden rounded-lg border bg-[var(--surface)]">
    <div className="flex items-center justify-between border-b bg-[var(--surface-2)] px-4 py-2 text-xs font-semibold text-[var(--muted)]"><span className="flex items-center gap-2"><Maximize2 size={14} /> Scroll to explore</span><button onClick={copy} className="flex items-center gap-1.5 hover:text-[var(--blue)]">{copied ? <Check size={14} /> : <Clipboard size={14} />}{copied ? 'Copied' : 'Copy Mermaid'}</button></div>
    <div className="diagram-shell overflow-x-auto p-5"><div ref={ref} className="flex min-h-52 items-center justify-center" aria-label={caption} /></div>
    <figcaption className="border-t px-4 py-3 text-sm text-[var(--muted)]">{caption}</figcaption>
  </figure>
}
