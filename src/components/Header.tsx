'use client'

import Link from 'next/link'
import { BookOpen, Menu, Search, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { allLessons, caseStudies, categories, lessonHref } from '@/lib/curriculum'
import { ThemeToggle } from './ThemeToggle'
import { PwaInstallButton } from './PwaInstallButton'
import { useLanguage } from './LanguageProvider'
import { translate as t } from '@/lib/translations'

export function Header() {
  const { locale, setLocale } = useLanguage()
  const [menu, setMenu] = useState(false)
  const [search, setSearch] = useState(false)
  const [query, setQuery] = useState('')
  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key === 'k') { event.preventDefault(); setSearch(true) }
      if (event.key === 'Escape') { setSearch(false); setMenu(false) }
    }
    addEventListener('keydown', handler)
    return () => removeEventListener('keydown', handler)
  }, [])
  const q = query.toLowerCase()
  const results = q ? [
    ...allLessons.filter((item) => `${item.title} ${item.category} ${t(item.title, locale)} ${t(item.category, locale)}`.toLowerCase().includes(q)).slice(0, 7).map((item) => ({ title: t(item.title, locale), detail: t(item.category, locale), href: lessonHref(item.categorySlug, item.slug) })),
    ...caseStudies.filter((item) => `${item.title} ${t(item.title, locale)}`.toLowerCase().includes(q)).slice(0, 3).map((item) => ({ title: t(item.title, locale), detail: t('Case study', locale), href: `/case-studies/${item.slug}` })),
  ] : []
  return (
    <>
      <header className="sticky top-0 z-40 border-b bg-[color-mix(in_srgb,var(--surface)_94%,transparent)] backdrop-blur">
        <div className="container-shell flex h-[68px] items-center gap-2 sm:gap-5">
          <Link href="/" className="flex shrink-0 items-center gap-2.5 font-bold text-[var(--navy)]">
            <span className="grid size-9 place-items-center rounded-md bg-[#155eef] text-white"><BookOpen size={19} /></span>
            <span className="hidden sm:inline">System Design <span className="font-medium text-[var(--muted)]">Academy</span></span>
            <span className="sm:hidden">SDA</span>
          </Link>
          <nav className="ml-auto hidden items-center gap-6 text-sm font-semibold text-[var(--muted)] lg:flex" aria-label="Main navigation">
            <Link href="/learn" className="hover:text-[var(--blue)]">{t('Curriculum', locale)}</Link>
            <Link href="/case-studies" className="hover:text-[var(--blue)]">{t('Case studies', locale)}</Link>
            <Link href="/interview" className="hover:text-[var(--blue)]">{t('Interview prep', locale)}</Link>
            <Link href="/glossary" className="hover:text-[var(--blue)]">{t('Glossary', locale)}</Link>
          </nav>
          <button onClick={() => setSearch(true)} className="ml-auto flex h-10 shrink-0 items-center gap-2 rounded-md border bg-[var(--surface)] px-2.5 text-sm text-[var(--muted)] sm:px-3 lg:ml-4" aria-label={t('Search lessons', locale)}>
            <Search size={16} /><span className="hidden sm:inline">{t('Search', locale)}</span><kbd className="hidden rounded border px-1.5 text-[11px] md:inline">⌘ K</kbd>
          </button>
          <PwaInstallButton />
          <button onClick={() => setLocale(locale === 'en' ? 'ta' : 'en')} className="h-10 shrink-0 rounded-md border bg-[var(--surface)] px-2 text-xs font-bold text-[var(--blue)] sm:px-3 sm:text-sm" aria-label={locale === 'en' ? 'தமிழில் படிக்கவும்' : 'Read in English'}>{locale === 'en' ? 'தமிழ்' : 'English'}</button>
          <ThemeToggle />
          <button onClick={() => setMenu(!menu)} className="grid size-10 place-items-center rounded-md border lg:hidden" aria-label={t('Toggle navigation', locale)}>{menu ? <X size={19} /> : <Menu size={19} />}</button>
        </div>
        {menu && <nav className="container-shell grid gap-1 border-t py-3 text-sm font-semibold lg:hidden">
          {[['Curriculum','/learn'],['Case studies','/case-studies'],['Interview prep','/interview'],['Glossary','/glossary']].map(([label, href]) => <Link key={href} href={href} onClick={() => setMenu(false)} className="rounded px-3 py-2.5 hover:bg-[var(--surface-2)]">{t(label, locale)}</Link>)}
        </nav>}
      </header>
      {search && <div className="fixed inset-0 z-50 bg-[#081222aa] p-3 pt-[10vh] backdrop-blur-sm" role="dialog" aria-modal="true" aria-label={t('Search curriculum', locale)} onMouseDown={(e) => e.target === e.currentTarget && setSearch(false)}>
        <div className="mx-auto max-w-2xl overflow-hidden rounded-xl border bg-[var(--surface)] shadow-2xl">
          <div className="flex items-center gap-3 border-b px-4"><Search size={20} className="text-[var(--muted)]" /><input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t('Search lessons, concepts, case studies…', locale)} className="h-14 min-w-0 flex-1 bg-transparent outline-none" /><button onClick={() => setSearch(false)} aria-label={t('Close search', locale)}><X size={18} /></button></div>
          <div className="max-h-[55vh] overflow-y-auto p-2">
            {!query && <div className="p-8 text-center text-sm text-[var(--muted)]">{t('Try “load balancing”, “Kafka”, or “payment system”.', locale)}</div>}
            {query && !results.length && <div className="p-8 text-center text-sm text-[var(--muted)]">{t('No matching lessons. Try a broader term.', locale)}</div>}
            {results.map((result) => <Link key={result.href} href={result.href} onClick={() => {setSearch(false); setQuery('')}} className="flex items-center justify-between rounded-lg px-3 py-3 hover:bg-[var(--surface-2)]"><span className="font-semibold">{result.title}</span><span className="text-xs text-[var(--muted)]">{result.detail}</span></Link>)}
          </div>
        </div>
      </div>}
    </>
  )
}
