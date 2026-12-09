import Link from 'next/link'
import { ArrowRight, BookOpen, Boxes, Braces, CheckCircle2, Database, GitBranch, Globe2, GraduationCap, Network, ShieldCheck } from 'lucide-react'
import { caseStudies, categories, lessonHref } from '@/lib/curriculum'
import { SystemMap } from '@/components/SystemMap'

const roadmap = [
  ['01', 'Foundations', 'Learn requirements, requests, APIs, and core architecture language.'],
  ['02', 'Scale & data', 'Design caches, databases, load balancers, and asynchronous work.'],
  ['03', 'Distributed systems', 'Reason about consistency, faults, retries, consensus, and observability.'],
  ['04', 'Production design', 'Combine the pieces in realistic, interview-ready case studies.'],
]

export default function HomePage() {
  const courseSchema = { '@context': 'https://schema.org', '@type': 'Course', name: 'System Design Academy', description: 'A complete system design curriculum from beginner fundamentals to advanced production architecture.', provider: { '@type': 'Organization', name: 'System Design Academy' }, educationalLevel: ['Beginner', 'Intermediate', 'Advanced'], isAccessibleForFree: true }
  return <main><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(courseSchema).replace(/</g, '\\u003c') }} />
    <section className="border-b bg-[var(--surface)]">
      <div className="container-shell grid items-center gap-12 py-16 lg:grid-cols-[1.02fr_.98fr] lg:py-24">
        <div>
          <p className="eyebrow">The complete engineering curriculum</p>
          <h1 className="mt-5 max-w-3xl text-[clamp(2.55rem,6vw,4.75rem)] font-extrabold leading-[1.03]">Learn how real systems work.</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--muted)]">Master system design from the first request to multi-region architecture. Clear lessons, editable diagrams, realistic trade-offs, and interview practice—all in one structured path.</p>
          <div className="mt-8 flex flex-wrap gap-3"><Link href={lessonHref('fundamentals','what-is-system-design')} className="flex items-center gap-2 rounded-md bg-[#155eef] px-5 py-3 font-bold text-white shadow-lg shadow-blue-600/20">Start learning <ArrowRight size={17} /></Link><Link href="/learn" className="rounded-md border bg-[var(--surface)] px-5 py-3 font-bold">Explore curriculum</Link></div>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[var(--muted)]">{['No account required','Beginner to advanced','Practical and vendor-neutral'].map(item=><span key={item} className="flex items-center gap-2"><CheckCircle2 size={16} className="text-emerald-600" />{item}</span>)}</div>
        </div>
        <SystemMap />
      </div>
    </section>

    <section className="container-shell py-20">
      <div className="max-w-2xl"><p className="eyebrow">A deliberate learning path</p><h2 className="mt-4 text-3xl font-bold sm:text-4xl">From a single server to global architecture</h2><p className="mt-4 text-[var(--muted)]">Each stage builds on the previous one. Learn the principle, see the request flow, then make the trade-off yourself.</p></div>
      <div className="mt-10 grid gap-px overflow-hidden rounded-lg border bg-[var(--line)] md:grid-cols-2 lg:grid-cols-4">{roadmap.map(([number,title,description])=><div key={number} className="bg-[var(--surface)] p-6"><span className="font-mono text-sm font-bold text-[var(--blue)]">{number}</span><h3 className="mt-8 text-lg font-bold">{title}</h3><p className="mt-2 text-sm text-[var(--muted)]">{description}</p></div>)}</div>
    </section>

    <section className="border-y bg-[var(--surface)] py-20">
      <div className="container-shell">
        <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="eyebrow">Core curriculum</p><h2 className="mt-4 text-3xl font-bold sm:text-4xl">Build your engineering foundation</h2></div><Link className="link-arrow flex items-center gap-2" href="/learn">View all topics <ArrowRight size={16}/></Link></div>
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{categories.slice(0,9).map((category,index)=>{const Icon=[BookOpen,Boxes,Globe2,Database,GitBranch,Network,Braces,ShieldCheck,GraduationCap][index];return <Link key={category.slug} href={`/learn/${category.slug}`} className="card-hover rounded-lg border bg-[var(--bg)] p-5"><div className="flex items-start justify-between"><span className="grid size-10 place-items-center rounded-md bg-blue-500/10 text-[var(--blue)]"><Icon size={20}/></span><span className="text-xs font-semibold text-[var(--muted)]">{category.topics.length} lessons</span></div><h3 className="mt-5 text-lg font-bold">{category.title}</h3><p className="mt-2 text-sm text-[var(--muted)]">{category.description}</p></Link>})}</div>
      </div>
    </section>

    <section className="container-shell py-20">
      <div className="grid gap-10 lg:grid-cols-[.7fr_1.3fr]"><div><p className="eyebrow">Production thinking</p><h2 className="mt-4 text-3xl font-bold">Real systems.<br/>Real trade-offs.</h2><p className="mt-4 text-[var(--muted)]">Move beyond component lists. Every case study covers capacity assumptions, APIs, data models, scaling, security, failures, and alternatives.</p><Link href="/case-studies" className="link-arrow mt-6 inline-flex items-center gap-2">Browse all case studies <ArrowRight size={16}/></Link></div><div className="grid gap-3 sm:grid-cols-2">{caseStudies.slice(0,6).map((study,index)=><Link key={study.slug} href={`/case-studies/${study.slug}`} className="card-hover flex min-h-36 flex-col justify-between rounded-lg border bg-[var(--surface)] p-5"><span className="text-xs font-bold text-[var(--blue)]">CASE STUDY {String(index+1).padStart(2,'0')}</span><div><h3 className="font-bold">{study.title}</h3><p className="mt-1 text-xs text-[var(--muted)]">{study.level} · Capacity, data, failure modes</p></div></Link>)}</div></div>
    </section>

    <section className="bg-[#0c1a30] py-16 text-white"><div className="container-shell flex flex-col items-start justify-between gap-8 md:flex-row md:items-center"><div><p className="text-sm font-bold uppercase tracking-wider text-blue-300">Interview preparation</p><h2 className="mt-3 !text-white text-3xl font-bold">Practice communicating your design.</h2><p className="mt-3 max-w-2xl text-slate-300">Structured prompts for junior, mid-level, and senior engineers—with evaluation criteria and clear answer frameworks.</p></div><Link href="/interview" className="shrink-0 rounded-md bg-white px-5 py-3 font-bold text-[#102a56]">Open practice room</Link></div></section>
  </main>
}
