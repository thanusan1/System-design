'use client'

import { Search } from 'lucide-react'
import { useState } from 'react'
import { glossary } from '@/lib/curriculum'
import { useLanguage } from './LanguageProvider'
import { translate as t } from '@/lib/translations'

export function GlossarySearch() {
  const { locale } = useLanguage()
  const [query, setQuery] = useState('')
  const terms = glossary.filter(item => `${item.term} ${item.definition} ${item.example} ${t(item.definition, locale)} ${t(item.example, locale)}`.toLowerCase().includes(query.toLowerCase()))
  return <><label className="mt-8 flex max-w-xl items-center gap-3 rounded-lg border bg-[var(--surface)] px-4"><Search size={19} className="text-[var(--muted)]"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={t('Search terms and examples…', locale)} className="h-12 min-w-0 flex-1 bg-transparent outline-none"/></label><p className="mt-3 text-sm text-[var(--muted)]">{terms.length} {t('terms', locale)}</p><div className="mt-8 grid gap-3 md:grid-cols-2">{terms.map(item=><article key={item.term} id={item.slug} className="surface rounded-lg p-5"><h2 className="text-lg font-bold">{item.term}</h2><p className="mt-2 text-sm text-[var(--muted)]">{t(item.definition, locale)}</p><div className="mt-4 border-l-2 border-blue-500 pl-3 text-sm"><strong>{t('Example:', locale)}</strong> <span className="text-[var(--muted)]">{t(item.example, locale)}</span></div></article>)}</div></>
}
