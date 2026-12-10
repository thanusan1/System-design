import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { categories } from '@/lib/curriculum'
import { CurriculumSidebar } from '@/components/CurriculumSidebar'
import { getLocale } from '@/lib/locale'
import { translate as t } from '@/lib/translations'

export const metadata: Metadata = { title: 'System Design Curriculum', description: 'Explore the complete system design curriculum, from fundamentals to advanced multi-region architecture.', alternates: { canonical: '/learn' } }

export default async function CurriculumPage() {
  const locale = await getLocale()
  const count = categories.reduce((sum, item) => sum + item.topics.length, 0)
  return <main className="container-shell py-8 sm:py-12"><div className="flex flex-col gap-6 2xl:flex-row 2xl:gap-10"><CurriculumSidebar locale={locale}/><div className="min-w-0 flex-1"><p className="eyebrow">{t('Complete curriculum', locale)}</p><h1 className="mt-4 text-3xl font-extrabold sm:text-5xl">{t('A structured path to production architecture', locale)}</h1><p className="mt-5 max-w-3xl text-base text-[var(--muted)] sm:text-lg">{count} {t('focused lessons across', locale)} {categories.length} {t('subject areas. Start with the foundations, or jump directly to the problem you need to solve.', locale)}</p><div className="mt-8 grid gap-4 sm:mt-10 md:grid-cols-2">{categories.map((category,index)=><Link key={category.slug} href={`/learn/${category.slug}`} className="card-hover surface rounded-lg p-5 sm:p-6"><div className="flex items-center justify-between"><span className="text-xs font-bold text-[var(--blue)]">{t('MODULE', locale)} {String(index+1).padStart(2,'0')}</span><span className="text-xs text-[var(--muted)]">{category.topics.length} {t('lessons', locale)}</span></div><h2 className="mt-5 text-lg font-bold sm:mt-6 sm:text-xl">{t(category.title, locale)}</h2><p className="mt-2 text-sm text-[var(--muted)]">{t(category.description, locale)}</p><span className="mt-5 flex items-center gap-2 text-sm font-bold text-[var(--blue)]">{t('Open module', locale)} <ArrowRight size={15}/></span></Link>)}</div></div></div></main>
}
