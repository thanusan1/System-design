import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight } from 'lucide-react'
import { categories, getCategory, lessonHref } from '@/lib/curriculum'
import { CurriculumSidebar } from '@/components/CurriculumSidebar'
import { getLocale } from '@/lib/locale'
import { translate as t } from '@/lib/translations'

type Props = { params: Promise<{ category: string }> }
export function generateStaticParams() { return categories.map(({ slug: category }) => ({ category })) }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = getCategory((await params).category)
  return item ? { title: item.title, description: item.description, alternates: { canonical: `/learn/${item.slug}` } } : {}
}

export default async function CategoryPage({ params }: Props) {
  const locale = await getLocale()
  const item = getCategory((await params).category)
  if (!item) notFound()
  return <main className="container-shell py-8 sm:py-12"><div className="flex flex-col gap-6 2xl:flex-row 2xl:gap-10"><CurriculumSidebar activeCategory={item.slug} locale={locale}/><div className="min-w-0 flex-1"><nav className="text-sm text-[var(--muted)]"><Link href="/learn">{t('Curriculum', locale)}</Link> / {t(item.title, locale)}</nav><div className="mt-6 border-b pb-7 sm:mt-8 sm:pb-9"><span className="eyebrow">{t('Learning module', locale)} · {item.topics.length} {t('lessons', locale)}</span><h1 className="mt-4 text-3xl font-extrabold sm:text-5xl">{t(item.title, locale)}</h1><p className="mt-5 max-w-3xl text-base text-[var(--muted)] sm:text-lg">{t(item.description, locale)}</p></div><div className="mt-6 space-y-3 sm:mt-8">{item.topics.map((topic,index)=><Link key={topic.slug} href={lessonHref(item.slug,topic.slug)} className="card-hover surface flex items-center gap-3 rounded-lg p-3 sm:gap-4 sm:p-5"><span className="grid size-9 shrink-0 place-items-center rounded-md bg-[var(--surface-2)] font-mono text-xs font-bold text-[var(--muted)]">{String(index+1).padStart(2,'0')}</span><div className="min-w-0 flex-1"><h2 className="font-bold">{t(topic.title, locale)}</h2><p className="text-xs text-[var(--muted)]">{t(topic.level, locale)} · {t('Concepts, diagram, examples, and practice', locale)}</p></div><ArrowRight size={17} className="shrink-0 text-[var(--blue)]"/></Link>)}</div></div></div></main>
}
