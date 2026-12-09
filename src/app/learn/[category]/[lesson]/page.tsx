import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, CheckCircle2, XCircle } from 'lucide-react'
import { allLessons, categories, getLesson, lessonHref } from '@/lib/curriculum'
import { lessonContent } from '@/lib/content'
import { CurriculumSidebar, TableOfContents } from '@/components/CurriculumSidebar'
import { MermaidDiagram } from '@/components/MermaidDiagram'
import { CodeBlock, Quiz, ReadingProgress } from '@/components/LearningTools'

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
  const found = getLesson(category, lesson)
  if (!found) notFound()
  const { topic, category: group } = found
  const content = lessonContent(topic, group)
  const index = allLessons.findIndex((item) => item.slug === topic.slug && item.categorySlug === group.slug)
  const prev = allLessons[index - 1], next = allLessons[index + 1]
  const jsonLd = { '@context': 'https://schema.org', '@type': 'LearningResource', name: topic.title, educationalLevel: topic.level, about: group.title, provider: { '@type': 'Organization', name: 'System Design Academy' } }
  return <main><ReadingProgress/><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} /><div className="container-shell flex gap-9 py-10"><CurriculumSidebar activeCategory={group.slug} activeLesson={topic.slug}/><article className="prose-copy min-w-0 max-w-3xl flex-1"><nav className="flex flex-wrap gap-2 text-sm text-[var(--muted)]"><Link href="/learn">Curriculum</Link><span>/</span><Link href={`/learn/${group.slug}`}>{group.title}</Link><span>/</span><span>{topic.title}</span></nav><header id="overview" className="mt-8 border-b pb-9"><div className="flex gap-2"><span className="rounded border px-2 py-1 text-xs font-bold text-[var(--blue)]">{topic.level}</span><span className="rounded border px-2 py-1 text-xs text-[var(--muted)]">8 min read</span></div><h1 className="mt-5 text-4xl font-extrabold leading-tight sm:text-5xl">{topic.title}</h1><p className="mt-5 !text-lg leading-8">{content.definition}</p></header>

  <section><h2>Explanation in easy English</h2><p>{content.easy}</p><h3>Why this concept is important</h3><p>{content.importance}</p></section>
  <section id="how-it-works"><h2>How it works</h2><p>Good system design begins with behavior, not product names. Follow the request from the user through each component, and state what every boundary guarantees.</p><ol>{content.workflow.map(item=><li key={item}>{item}</li>)}</ol></section>
  <section id="architecture"><h2>Architecture diagram</h2><MermaidDiagram code={content.diagram} caption={`A reference flow for ${topic.title}. Arrows show the primary direction of requests or data movement; production systems also need health checks, telemetry, and failure policies.`}/></section>
  <section id="example"><h2>Real-world example</h2><div className="mt-4 border-l-4 border-blue-500 bg-blue-500/5 p-5"><p className="!mt-0">{content.example}</p></div><h3>Industry use cases</h3><ul><li>Consumer applications that need predictable response times</li><li>Business systems with explicit correctness and audit requirements</li><li>Platforms that must grow without coupling every component</li></ul><h3>Practical code pattern</h3><p>The exact code depends on the topic. This example shows two broadly useful production rules: bound network time and make retried writes idempotent.</p><CodeBlock code={sampleCode}/></section>
  <section id="trade-offs"><h2>Advantages and disadvantages</h2><div className="mt-5 grid gap-4 sm:grid-cols-2"><div className="rounded-lg border bg-emerald-500/5 p-5"><h3 className="!mt-0 flex items-center gap-2"><CheckCircle2 size={18} className="text-emerald-600"/>Advantages</h3><ul>{content.advantages.map(item=><li key={item}>{item}</li>)}</ul></div><div className="rounded-lg border bg-red-500/5 p-5"><h3 className="!mt-0 flex items-center gap-2"><XCircle size={18} className="text-red-600"/>Disadvantages</h3><ul>{content.disadvantages.map(item=><li key={item}>{item}</li>)}</ul></div></div><h3>When to use</h3><ul>{content.useWhen.map(item=><li key={item}>{item}</li>)}</ul><h3>When not to use</h3><ul>{content.avoidWhen.map(item=><li key={item}>{item}</li>)}</ul><h3>Common mistakes</h3><ul>{content.mistakes.map(item=><li key={item}>{item}</li>)}</ul></section>
  <section id="interview"><h2>Interview questions and answers</h2><div className="mt-4 space-y-3"><details className="rounded-lg border bg-[var(--surface)] p-4"><summary className="cursor-pointer font-bold">How would you explain {topic.title} to a new engineer?</summary><p>Start with the requirement it solves, trace one request, name the guarantee, and finish with its main cost. A strong answer is concrete and does not claim that one design is always best.</p></details><details className="rounded-lg border bg-[var(--surface)] p-4"><summary className="cursor-pointer font-bold">What trade-off would you measure first?</summary><p>Measure the user-facing objective—often p95 or p99 latency, error rate, freshness, or recovery time—and connect it to cost and operational complexity.</p></details><details className="rounded-lg border bg-[var(--surface)] p-4"><summary className="cursor-pointer font-bold">How does this design fail?</summary><p>Discuss timeouts, partial failure, overload, stale data, and dependency loss. Then explain detection, containment, recovery, and what the user experiences.</p></details></div></section>
  <section><h2>Summary and key takeaways</h2><ul><li>{topic.title} is a tool for a defined requirement, not a goal by itself.</li><li>State normal flow, failure flow, and consistency expectations explicitly.</li><li>Prefer the simplest design that meets measurable requirements.</li><li>Validate architecture with production telemetry and revise it over time.</li></ul></section>
  <Quiz topic={topic.title}/>
  <nav className="no-print mt-10 grid gap-3 border-t pt-6 sm:grid-cols-2">{prev ? <Link href={lessonHref(prev.categorySlug,prev.slug)} className="surface rounded-lg p-4"><span className="flex items-center gap-2 text-xs text-[var(--muted)]"><ArrowLeft size={14}/>Previous</span><strong className="mt-1 block">{prev.title}</strong></Link>:<span/>}{next&&<Link href={lessonHref(next.categorySlug,next.slug)} className="surface rounded-lg p-4 text-right"><span className="flex items-center justify-end gap-2 text-xs text-[var(--muted)]">Next<ArrowRight size={14}/></span><strong className="mt-1 block">{next.title}</strong></Link>}</nav>
  </article><TableOfContents/></div></main>
}
