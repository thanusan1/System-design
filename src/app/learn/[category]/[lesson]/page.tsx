import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, CheckCircle2, XCircle } from 'lucide-react'
import { allLessons, categories, getLesson, lessonHref } from '@/lib/curriculum'
import { lessonContent } from '@/lib/content'
import { CurriculumSidebar, TableOfContents } from '@/components/CurriculumSidebar'
import { MermaidDiagram } from '@/components/MermaidDiagram'
import { CodeBlock, Quiz, ReadingProgress } from '@/components/LearningTools'
import { LessonCompletion, LessonCompletionMark } from '@/components/LessonCompletion'
import { getLocale } from '@/lib/locale'
import { translate as t } from '@/lib/translations'

type Props = { params: Promise<{ category: string; lesson: string }> }
export function generateStaticParams() { return allLessons.map(({ categorySlug: category, slug: lesson }) => ({ category, lesson })) }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category, lesson } = await params
  const found = getLesson(category, lesson)
  return found ? { title: found.topic.title, description: `Learn ${found.topic.title} in easy English with diagrams, examples, trade-offs, and interview questions.`, alternates: { canonical: `/learn/${category}/${lesson}` } } : {}
}

const sampleCode = `// Protect a downstream call with a timeout and one safe retry.
async function requestWithPolicy(url: string) {
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      return await fetch(url, {
        signal: AbortSignal.timeout(800),
        headers: { "Idempotency-Key": crypto.randomUUID() }
      });
    } catch (error) {
      if (attempt === 1) throw error;
    }
  }
}`

export default async function LessonPage({ params }: Props) {
  const { category, lesson } = await params
  const locale = await getLocale()
  const found = getLesson(category, lesson)
  if (!found) notFound()
  const { topic, category: group } = found
  const content = lessonContent(topic, group, locale)
  const tamilContent = lessonContent(topic, group, 'ta')
  const index = allLessons.findIndex((item) => item.slug === topic.slug && item.categorySlug === group.slug)
  const prev = allLessons[index - 1], next = allLessons[index + 1]
  const jsonLd = { '@context': 'https://schema.org', '@type': 'LearningResource', name: topic.title, educationalLevel: topic.level, about: group.title, provider: { '@type': 'Organization', name: 'System Design Academy' } }
  return <main><ReadingProgress/><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} /><div className="container-shell flex flex-col gap-6 py-6 sm:py-10 2xl:flex-row 2xl:gap-9"><CurriculumSidebar activeCategory={group.slug} activeLesson={topic.slug} locale={locale}/><article className="prose-copy order-2 min-w-0 max-w-3xl flex-1 2xl:order-1"><nav className="flex flex-wrap gap-2 text-sm text-[var(--muted)]"><Link href="/learn">{t('Curriculum', locale)}</Link><span>/</span><Link href={`/learn/${group.slug}`}>{t(group.title, locale)}</Link><span>/</span><span>{t(topic.title, locale)}</span></nav><header id="overview" className="mt-6 border-b pb-7 sm:mt-8 sm:pb-9"><div className="flex gap-2"><span className="rounded border px-2 py-1 text-xs font-bold text-[var(--blue)]">{t(topic.level, locale)}</span><span className="rounded border px-2 py-1 text-xs text-[var(--muted)]">8 {t('min read', locale)}</span></div><h1 className="mt-5 flex flex-wrap items-center gap-3 text-3xl font-extrabold leading-tight sm:text-5xl"><span>{t(topic.title, locale)}</span><LessonCompletionMark lessonId={`${group.slug}/${topic.slug}`} locale={locale}/></h1><p data-tamil={tamilContent.definition} className="mt-5 !text-base leading-7 sm:!text-lg sm:leading-8">{content.definition}</p></header>

  <section><h2>{t('Concept Overview', locale)}</h2><p data-tamil={tamilContent.easy}>{content.easy}</p><h3>{t('Why this concept is important', locale)}</h3><p data-tamil={tamilContent.importance}>{content.importance}</p></section>
  <section id="how-it-works"><h2>{t('How it works', locale)}</h2><p>{t('Good system design begins with behavior, not product names. Follow the request from the user through each component, and state what every boundary guarantees.', locale)}</p><ol>{content.workflow.map((item, itemIndex)=><li data-tamil={tamilContent.workflow[itemIndex]} key={item}>{item}</li>)}</ol></section>
  <section id="architecture"><h2>{t('Architecture diagram', locale)}</h2><MermaidDiagram code={content.diagram} caption={locale === 'ta' ? `${t(topic.title, locale)}-க்கான மாதிரி ஓட்டம். அம்புகள் கோரிக்கை அல்லது தரவின் முக்கிய திசையைக் காட்டுகின்றன; உற்பத்தி அமைப்புகளில் health check, கண்காணிப்பு, கோளாறு கையாளும் கொள்கைகளும் தேவை.` : `A reference flow for ${topic.title}. Arrows show the primary direction of requests or data movement; production systems also need health checks, telemetry, and failure policies.`}/></section>
  <section id="example"><h2>{t('Real-world example', locale)}</h2><div className="mt-4 border-l-4 border-blue-500 bg-blue-500/5 p-5"><p data-tamil={tamilContent.example} className="!mt-0">{content.example}</p></div><h3>{t('Industry use cases', locale)}</h3><ul>{['Consumer applications that need predictable response times','Business systems with explicit correctness and audit requirements','Platforms that must grow without coupling every component'].map(item=><li key={item}>{t(item, locale)}</li>)}</ul><h3>{t('Practical code pattern', locale)}</h3><p>{t('The exact code depends on the topic. This example shows two broadly useful production rules: bound network time and make retried writes idempotent.', locale)}</p><CodeBlock code={sampleCode}/></section>
  <section id="trade-offs"><h2>{t('Advantages and disadvantages', locale)}</h2><div className="mt-5 grid gap-4 sm:grid-cols-2"><div className="rounded-lg border bg-emerald-500/5 p-5"><h3 className="!mt-0 flex items-center gap-2"><CheckCircle2 size={18} className="text-emerald-600"/>{t('Advantages', locale)}</h3><ul>{content.advantages.map((item, itemIndex)=><li data-tamil={tamilContent.advantages[itemIndex]} key={item}>{item}</li>)}</ul></div><div className="rounded-lg border bg-red-500/5 p-5"><h3 className="!mt-0 flex items-center gap-2"><XCircle size={18} className="text-red-600"/>{t('Disadvantages', locale)}</h3><ul>{content.disadvantages.map((item, itemIndex)=><li data-tamil={tamilContent.disadvantages[itemIndex]} key={item}>{item}</li>)}</ul></div></div><h3>{t('When to use', locale)}</h3><ul>{content.useWhen.map((item, itemIndex)=><li data-tamil={tamilContent.useWhen[itemIndex]} key={item}>{item}</li>)}</ul><h3>{t('When not to use', locale)}</h3><ul>{content.avoidWhen.map((item, itemIndex)=><li data-tamil={tamilContent.avoidWhen[itemIndex]} key={item}>{item}</li>)}</ul><h3>{t('Common mistakes', locale)}</h3><ul>{content.mistakes.map((item, itemIndex)=><li data-tamil={tamilContent.mistakes[itemIndex]} key={item}>{item}</li>)}</ul></section>
  <section id="interview"><h2>{t('Interview questions and answers', locale)}</h2><div className="mt-4 space-y-3"><details className="rounded-lg border bg-[var(--surface)] p-4"><summary className="cursor-pointer font-bold">{locale === 'ta' ? `${t(topic.title, locale)}-ஐ புதிய பொறியாளருக்கு எவ்வாறு விளக்குவீர்கள்?` : `How would you explain ${topic.title} to a new engineer?`}</summary><p>{t('Start with the requirement it solves, trace one request, name the guarantee, and finish with its main cost. A strong answer is concrete and does not claim that one design is always best.', locale)}</p></details><details className="rounded-lg border bg-[var(--surface)] p-4"><summary className="cursor-pointer font-bold">{t('What trade-off would you measure first?', locale)}</summary><p>{t('Measure the user-facing objective—often p95 or p99 latency, error rate, freshness, or recovery time—and connect it to cost and operational complexity.', locale)}</p></details><details className="rounded-lg border bg-[var(--surface)] p-4"><summary className="cursor-pointer font-bold">{t('How does this design fail?', locale)}</summary><p>{t('Discuss timeouts, partial failure, overload, stale data, and dependency loss. Then explain detection, containment, recovery, and what the user experiences.', locale)}</p></details></div></section>
  <section><h2>{t('Summary and key takeaways', locale)}</h2><ul><li>{locale === 'ta' ? `${t(topic.title, locale)} என்பது குறிப்பிட்ட தேவையைத் தீர்க்கும் கருவி; தனியே இலக்கு அல்ல.` : `${topic.title} is a tool for a defined requirement, not a goal by itself.`}</li>{['State normal flow, failure flow, and consistency expectations explicitly.','Prefer the simplest design that meets measurable requirements.','Validate architecture with production telemetry and revise it over time.'].map(item=><li key={item}>{t(item, locale)}</li>)}</ul></section>
  <Quiz topic={topic.title}/>
  <nav className="no-print mt-10 grid gap-3 border-t pt-6 sm:grid-cols-2">{prev ? <Link href={lessonHref(prev.categorySlug,prev.slug)} className="surface rounded-lg p-4"><span className="flex items-center gap-2 text-xs text-[var(--muted)]"><ArrowLeft size={14}/>{t('Previous', locale)}</span><strong className="mt-1 block">{t(prev.title, locale)}</strong></Link>:<span/>}{next&&<Link href={lessonHref(next.categorySlug,next.slug)} className="surface rounded-lg p-4 text-right"><span className="flex items-center justify-end gap-2 text-xs text-[var(--muted)]">{t('Next', locale)}<ArrowRight size={14}/></span><strong className="mt-1 block">{t(next.title, locale)}</strong></Link>}</nav>
  <LessonCompletion lessonId={`${group.slug}/${topic.slug}`} locale={locale}/>
  </article><TableOfContents locale={locale}/></div></main>
}
