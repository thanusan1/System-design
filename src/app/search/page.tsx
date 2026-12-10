import type { Metadata } from 'next'
import { SearchPageClient } from '@/components/SearchPageClient'
import { getLocale } from '@/lib/locale'
import { translate as t } from '@/lib/translations'

export const metadata: Metadata = { title: 'Search', description: 'Search every lesson, topic, technical term, and system design case study.', alternates: { canonical: '/search' } }
export default async function SearchPage() { const locale = await getLocale(); return <main className="container-shell max-w-4xl py-14"><p className="eyebrow">{t('Academy search', locale)}</p><h1 className="mt-4 text-4xl font-extrabold sm:text-5xl">{t('Find a concept or architecture', locale)}</h1><p className="mt-4 text-[var(--muted)]">{t('Search all lessons and case studies, then narrow by category.', locale)}</p><SearchPageClient/></main> }
