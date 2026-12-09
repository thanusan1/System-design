import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { categories, lessonHref } from '@/lib/curriculum'

export function CurriculumSidebar({ activeCategory, activeLesson }: { activeCategory?: string; activeLesson?: string }) {
  return <aside className="hidden w-72 shrink-0 xl:block">
    <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pr-4">
      <p className="mb-3 text-xs font-bold uppercase tracking-wider text-[var(--muted)]">Curriculum</p>
      <nav className="space-y-1" aria-label="Curriculum">
        {categories.map((category) => <details key={category.slug} open={activeCategory === category.slug} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between rounded-md px-2 py-2 text-sm font-semibold hover:bg-[var(--surface-2)]">
            <span>{category.title}</span><ChevronRight size={15} className="transition group-open:rotate-90" />
          </summary>
          <div className="ml-2 border-l py-1 pl-2">
            {category.topics.map((topic) => <Link key={topic.slug} href={lessonHref(category.slug, topic.slug)} className={`block rounded px-2 py-1.5 text-[13px] leading-5 ${activeLesson === topic.slug ? 'bg-blue-500/10 font-semibold text-[var(--blue)]' : 'text-[var(--muted)] hover:text-[var(--text)]'}`}>{topic.title}</Link>)}
          </div>
        </details>)}
      </nav>
    </div>
  </aside>
}

export function TableOfContents() {
  const sections = [['overview','Overview'],['how-it-works','How it works'],['architecture','Architecture'],['example','Real-world example'],['trade-offs','Trade-offs'],['interview','Interview questions'],['quiz','Knowledge check']]
  return <aside className="hidden w-52 shrink-0 2xl:block"><div className="sticky top-24 border-l pl-5"><p className="mb-3 text-xs font-bold uppercase tracking-wider text-[var(--muted)]">On this page</p>{sections.map(([id,label]) => <a key={id} href={`#${id}`} className="block py-1.5 text-sm text-[var(--muted)] hover:text-[var(--blue)]">{label}</a>)}</div></aside>
}
