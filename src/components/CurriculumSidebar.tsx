import { ChevronRight } from 'lucide-react'
import { categories } from '@/lib/curriculum'
import type { Locale } from '@/lib/translations'
import { translate as t } from '@/lib/translations'
import { CurriculumLessonLinks } from './CurriculumLessonLinks'

export function CurriculumSidebar({ activeCategory, activeLesson, locale = 'en' }: { activeCategory?: string; activeLesson?: string; locale?: Locale }) {
  return <aside className="w-full shrink-0 2xl:w-72">
    <details className="group mb-5 rounded-lg border bg-[var(--surface)] 2xl:hidden">
      <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 text-sm font-bold">
        {t('Browse curriculum', locale)}<ChevronRight size={16} className="transition group-open:rotate-90" />
      </summary>
      <nav className="max-h-[55vh] overflow-y-auto border-t p-2" aria-label={t('Curriculum', locale)}>
        {categories.map((category) => <details key={category.slug} open={activeCategory === category.slug} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between rounded-md px-2 py-2 text-sm font-semibold hover:bg-[var(--surface-2)]">
            <span>{t(category.title, locale)}</span><ChevronRight size={15} className="transition group-open:rotate-90" />
          </summary>
          <div className="ml-2 border-l py-1 pl-2">
            <CurriculumLessonLinks topics={category.topics} categorySlug={category.slug} activeLesson={activeLesson} locale={locale}/>
          </div>
        </details>)}
      </nav>
    </details>
    <div className="hidden 2xl:block">
    <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pr-4">
      <p className="mb-3 text-xs font-bold uppercase tracking-wider text-[var(--muted)]">{t('Curriculum', locale)}</p>
      <nav className="space-y-1" aria-label="Curriculum">
        {categories.map((category) => <details key={category.slug} open={activeCategory === category.slug} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between rounded-md px-2 py-2 text-sm font-semibold hover:bg-[var(--surface-2)]">
            <span>{t(category.title, locale)}</span><ChevronRight size={15} className="transition group-open:rotate-90" />
          </summary>
          <div className="ml-2 border-l py-1 pl-2">
            <CurriculumLessonLinks topics={category.topics} categorySlug={category.slug} activeLesson={activeLesson} locale={locale}/>
          </div>
        </details>)}
      </nav>
    </div>
    </div>
  </aside>
}

export function TableOfContents({ locale = 'en' }: { locale?: Locale }) {
  const sections = [['overview','Overview'],['how-it-works','How it works'],['architecture','Architecture'],['example','Real-world example'],['trade-offs','Trade-offs'],['interview','Interview questions'],['quiz','Knowledge check']]
  return <aside className="order-1 w-full shrink-0 2xl:order-2 2xl:w-52"><details className="rounded-lg border bg-[var(--surface)] 2xl:hidden"><summary className="cursor-pointer px-4 py-3 text-sm font-bold">{t('On this page', locale)}</summary><nav className="grid border-t p-2 sm:grid-cols-2">{sections.map(([id,label]) => <a key={id} href={`#${id}`} className="rounded px-2 py-2 text-sm text-[var(--muted)] hover:bg-[var(--surface-2)] hover:text-[var(--blue)]">{t(label, locale)}</a>)}</nav></details><div className="sticky top-24 hidden border-l pl-5 2xl:block"><p className="mb-3 text-xs font-bold uppercase tracking-wider text-[var(--muted)]">{t('On this page', locale)}</p>{sections.map(([id,label]) => <a key={id} href={`#${id}`} className="block py-1.5 text-sm text-[var(--muted)] hover:text-[var(--blue)]">{t(label, locale)}</a>)}</div></aside>
}
