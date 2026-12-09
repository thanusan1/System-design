import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { categories } from '@/lib/curriculum'
import { CurriculumSidebar } from '@/components/CurriculumSidebar'

export const metadata: Metadata = { title: 'System Design Curriculum', description: 'Explore the complete system design curriculum, from fundamentals to advanced multi-region architecture.', alternates: { canonical: '/learn' } }

export default function CurriculumPage() {
  const count = categories.reduce((sum, item) => sum + item.topics.length, 0)
  return <main className="container-shell py-12"><div className="flex gap-10"><CurriculumSidebar/><div className="min-w-0 flex-1"><p className="eyebrow">Complete curriculum</p><h1 className="mt-4 text-4xl font-extrabold sm:text-5xl">A structured path to production architecture</h1><p className="mt-5 max-w-3xl text-lg text-[var(--muted)]">{count} focused lessons across {categories.length} subject areas. Start with the foundations, or jump directly to the problem you need to solve.</p><div className="mt-10 grid gap-4 md:grid-cols-2">{categories.map((category,index)=><Link key={category.slug} href={`/learn/${category.slug}`} className="card-hover surface rounded-lg p-6"><div className="flex items-center justify-between"><span className="text-xs font-bold text-[var(--blue)]">MODULE {String(index+1).padStart(2,'0')}</span><span className="text-xs text-[var(--muted)]">{category.topics.length} lessons</span></div><h2 className="mt-6 text-xl font-bold">{category.title}</h2><p className="mt-2 text-sm text-[var(--muted)]">{category.description}</p><span className="mt-5 flex items-center gap-2 text-sm font-bold text-[var(--blue)]">Open module <ArrowRight size={15}/></span></Link>)}</div></div></div></main>
}
