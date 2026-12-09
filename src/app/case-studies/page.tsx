import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { caseStudies } from '@/lib/curriculum'

export const metadata: Metadata = { title: 'System Design Case Studies', description: 'Practice twenty complete, production-focused system design case studies.', alternates: { canonical: '/case-studies' } }

export default function CaseStudiesPage() {
  return <main className="container-shell py-14"><p className="eyebrow">Architecture in context</p><h1 className="mt-4 max-w-4xl text-4xl font-extrabold sm:text-5xl">Production-focused system design case studies</h1><p className="mt-5 max-w-3xl text-lg text-[var(--muted)]">Each study follows the same interview-ready method: clarify the problem, estimate capacity, design APIs and data, map the architecture, then challenge it with failures and trade-offs.</p><div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{caseStudies.map((study,index)=><Link key={study.slug} href={`/case-studies/${study.slug}`} className="card-hover surface group flex min-h-64 flex-col rounded-lg p-6"><div className="flex justify-between"><span className="font-mono text-xs font-bold text-[var(--blue)]">{String(index+1).padStart(2,'0')}</span><ArrowUpRight size={18} className="text-[var(--muted)] group-hover:text-[var(--blue)]"/></div><h2 className="mt-10 text-xl font-bold">{study.title}</h2><p className="mt-3 text-sm text-[var(--muted)]">{study.summary}</p><span className="mt-auto pt-6 text-xs font-semibold text-[var(--muted)]">{study.level} · 20–25 min</span></Link>)}</div></main>
}
