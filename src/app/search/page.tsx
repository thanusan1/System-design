import type { Metadata } from 'next'
import { SearchPageClient } from '@/components/SearchPageClient'

export const metadata: Metadata = { title: 'Search', description: 'Search every lesson, topic, technical term, and system design case study.', alternates: { canonical: '/search' } }
export default function SearchPage() { return <main className="container-shell max-w-4xl py-14"><p className="eyebrow">Academy search</p><h1 className="mt-4 text-4xl font-extrabold sm:text-5xl">Find a concept or architecture</h1><p className="mt-4 text-[var(--muted)]">Search all lessons and case studies, then narrow by category.</p><SearchPageClient/></main> }
