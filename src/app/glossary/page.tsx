import type { Metadata } from 'next'
import { GlossarySearch } from '@/components/GlossarySearch'

export const metadata: Metadata = { title: 'System Design Glossary', description: 'Search simple definitions and practical examples for essential system design terms.', alternates: { canonical: '/glossary' } }
export default function GlossaryPage() { return <main className="container-shell max-w-5xl py-14"><p className="eyebrow">Technical glossary</p><h1 className="mt-4 text-4xl font-extrabold sm:text-5xl">Complex terms, explained simply</h1><p className="mt-5 max-w-2xl text-lg text-[var(--muted)]">Short, precise definitions with a concrete example. Use this as a reference while working through lessons and case studies.</p><GlossarySearch/></main> }
