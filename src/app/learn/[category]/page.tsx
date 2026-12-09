import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight } from 'lucide-react'
import { categories, getCategory, lessonHref } from '@/lib/curriculum'
import { CurriculumSidebar } from '@/components/CurriculumSidebar'

type Props = { params: Promise<{ category: string }> }
export function generateStaticParams() { return categories.map(({ slug: category }) => ({ category })) }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = getCategory((await params).category)
  return item ? { title: item.title, description: item.description, alternates: { canonical: `/learn/${item.slug}` } } : {}
}

export default async function CategoryPage({ params }: Props) {
  const item = getCategory((await params).category)
  if (!item) notFound()
  return <main className="container-shell py-12"><div className="flex gap-10"><CurriculumSidebar activeCategory={item.slug}/><div className="min-w-0 flex-1"><nav className="text-sm text-[var(--muted)]"><Link href="/learn">Curriculum</Link> / {item.title}</nav><div className="mt-8 border-b pb-9"><span className="eyebrow">Learning module · {item.topics.length} lessons</span><h1 className="mt-4 text-4xl font-extrabold sm:text-5xl">{item.title}</h1><p className="mt-5 max-w-3xl text-lg text-[var(--muted)]">{item.description}</p></div><div className="mt-8 space-y-3">{item.topics.map((topic,index)=><Link key={topic.slug} href={lessonHref(item.slug,topic.slug)} className="card-hover surface flex items-center gap-4 rounded-lg p-4 sm:p-5"><span className="grid size-9 shrink-0 place-items-center rounded-md bg-[var(--surface-2)] font-mono text-xs font-bold text-[var(--muted)]">{String(index+1).padStart(2,'0')}</span><div className="min-w-0 flex-1"><h2 className="font-bold">{topic.title}</h2><p className="text-xs text-[var(--muted)]">{topic.level} · Concepts, diagram, examples, and practice</p></div><ArrowRight size={17} className="shrink-0 text-[var(--blue)]"/></Link>)}</div></div></div></main>
}
