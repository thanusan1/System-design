import type { Metadata } from 'next'
import { GlossarySearch } from '@/components/GlossarySearch'
import { getLocale } from '@/lib/locale'
import { translate as t } from '@/lib/translations'

export const metadata: Metadata = { title: 'System Design Glossary', description: 'Search simple definitions and practical examples for essential system design terms.', alternates: { canonical: '/glossary' } }
export default async function GlossaryPage() { const locale = await getLocale(); return <main className="container-shell max-w-5xl py-14"><p className="eyebrow">{t('Technical glossary', locale)}</p><h1 className="mt-4 text-4xl font-extrabold sm:text-5xl">{t('Complex terms, explained simply', locale)}</h1><p className="mt-5 max-w-2xl text-lg text-[var(--muted)]">{t('Short, precise definitions with a concrete example. Use this as a reference while working through lessons and case studies.', locale)}</p><GlossarySearch/></main> }
