'use client'

import Link from 'next/link'
import { Search, SlidersHorizontal } from 'lucide-react'
import { useState } from 'react'
import { allLessons, caseStudies, categories, lessonHref } from '@/lib/curriculum'

export function SearchPageClient() {
  const [query,setQuery] = useState('')
  const [filter,setFilter] = useState('all')
  const lessons = allLessons.filter(item => (filter === 'all' || item.categorySlug === filter) && `${item.title} ${item.category}`.toLowerCase().includes(query.toLowerCase()))
  const cases = filter === 'all' ? caseStudies.filter(item => `${item.title} ${item.summary}`.toLowerCase().includes(query.toLowerCase())) : []
  return <><div className="mt-8 flex flex-col gap-3 sm:flex-row"><label className="flex flex-1 items-center gap-3 rounded-lg border bg-[var(--surface)] px-4"><Search size={19}/><input value={query} onChange={e=>setQuery(e.target.value)} className="h-12 min-w-0 flex-1 bg-transparent outline-none" placeholder="Search the full academy…"/></label><label className="flex items-center gap-2 rounded-lg border bg-[var(--surface)] px-3"><SlidersHorizontal size={17}/><select value={filter} onChange={e=>setFilter(e.target.value)} className="h-12 bg-transparent text-sm outline-none"><option value="all">All categories</option>{categories.map(c=><option key={c.slug} value={c.slug}>{c.title}</option>)}</select></label></div><p className="mt-4 text-sm text-[var(--muted)]">{lessons.length + cases.length} results</p><div className="mt-6 space-y-2">{lessons.map(item=><Link key={`${item.categorySlug}-${item.slug}`} href={lessonHref(item.categorySlug,item.slug)} className="surface block rounded-lg p-4 hover:border-blue-400"><span className="text-xs font-bold text-[var(--blue)]">{item.category}</span><h2 className="mt-1 font-bold">{item.title}</h2><p className="text-sm text-[var(--muted)]">{item.level} lesson with architecture diagram, trade-offs, and interview practice.</p></Link>)}{cases.map(item=><Link key={item.slug} href={`/case-studies/${item.slug}`} className="surface block rounded-lg p-4 hover:border-blue-400"><span className="text-xs font-bold text-[var(--blue)]">CASE STUDY</span><h2 className="mt-1 font-bold">{item.title}</h2><p className="text-sm text-[var(--muted)]">{item.summary}</p></Link>)}</div></>
}
