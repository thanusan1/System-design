'use client'

import Link from 'next/link'
import { Search, SlidersHorizontal } from 'lucide-react'
import { useState } from 'react'
import { allLessons, caseStudies, categories, lessonHref } from '@/lib/curriculum'
import { useLanguage } from './LanguageProvider'
import { translate as t } from '@/lib/translations'

export function SearchPageClient() {
  const { locale } = useLanguage()
  const [query,setQuery] = useState('')
  const [filter,setFilter] = useState('all')
  const lessons = allLessons.filter(item => (filter === 'all' || item.categorySlug === filter) && `${item.title} ${item.category} ${t(item.title, locale)} ${t(item.category, locale)}`.toLowerCase().includes(query.toLowerCase()))
  const cases = filter === 'all' ? caseStudies.filter(item => `${item.title} ${item.summary} ${t(item.title, locale)} ${t(item.summary, locale)}`.toLowerCase().includes(query.toLowerCase())) : []
  return <><div className="mt-8 flex flex-col gap-3 sm:flex-row"><label className="flex flex-1 items-center gap-3 rounded-lg border bg-[var(--surface)] px-4"><Search size={19}/><input value={query} onChange={e=>setQuery(e.target.value)} className="h-12 min-w-0 flex-1 bg-transparent outline-none" placeholder={t('Search the full academy…', locale)}/></label><label className="flex items-center gap-2 rounded-lg border bg-[var(--surface)] px-3"><SlidersHorizontal size={17}/><select value={filter} onChange={e=>setFilter(e.target.value)} className="h-12 bg-transparent text-sm outline-none"><option value="all">{t('All categories', locale)}</option>{categories.map(c=><option key={c.slug} value={c.slug}>{t(c.title, locale)}</option>)}</select></label></div><p className="mt-4 text-sm text-[var(--muted)]">{lessons.length + cases.length} {t('results', locale)}</p><div className="mt-6 space-y-2">{lessons.map(item=><Link key={`${item.categorySlug}-${item.slug}`} href={lessonHref(item.categorySlug,item.slug)} className="surface block rounded-lg p-4 hover:border-blue-400"><span className="text-xs font-bold text-[var(--blue)]">{t(item.category, locale)}</span><h2 className="mt-1 font-bold">{t(item.title, locale)}</h2><p className="text-sm text-[var(--muted)]">{t(item.level, locale)} {t('lesson with architecture diagram, trade-offs, and interview practice.', locale)}</p></Link>)}{cases.map(item=><Link key={item.slug} href={`/case-studies/${item.slug}`} className="surface block rounded-lg p-4 hover:border-blue-400"><span className="text-xs font-bold text-[var(--blue)]">{t('CASE STUDY', locale)}</span><h2 className="mt-1 font-bold">{t(item.title, locale)}</h2><p className="text-sm text-[var(--muted)]">{t(item.summary, locale)}</p></Link>)}</div></>
}
