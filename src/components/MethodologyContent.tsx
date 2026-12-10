'use client'

import { useLanguage } from './LanguageProvider'
import { translate as t } from '@/lib/translations'

export function MethodologyContent() {
  const { locale } = useLanguage()
  return <main className="container-shell max-w-3xl py-14 prose-copy">
    <p className="eyebrow">{t('Learning methodology', locale)}</p>
    <h1 className="mt-4 text-4xl font-extrabold sm:text-5xl">{t('Learn by tracing real behavior', locale)}</h1>
    <p className="mt-5 text-lg text-[var(--muted)]">{t('System design is not a collection of product names. It is the practice of turning requirements into explicit boundaries, data flows, guarantees, and operational decisions.', locale)}</p>
    <h2>{t('The lesson pattern', locale)}</h2>
    <p>{t('Every lesson starts with a plain-English definition. It then follows one request through the architecture, names the important guarantees, and shows where the design can fail. Advantages are always paired with costs.', locale)}</p>
    <h2>{t('The case study pattern', locale)}</h2>
    <p>{t('Case studies begin with requirements and clearly labeled capacity assumptions. Only then do they introduce APIs, data models, components, scaling strategies, security controls, and recovery plans.', locale)}</p>
    <h2>{t('How to practice', locale)}</h2>
    <ol>{[
      'Explain the concept without using a vendor name.',
      'Draw one normal request and one failure path.',
      'State the consistency and latency expectations.',
      'Name the simplest viable design.',
      'Identify the evidence that would justify additional complexity.',
    ].map((item) => <li key={item}>{t(item, locale)}</li>)}</ol>
    <h2>{t('Accuracy and scope', locale)}</h2>
    <p>{t('The academy distinguishes durable principles from vendor-specific behavior. Capacity figures in design exercises are assumptions, not claims about private production systems. Technology-specific behavior should be validated against current official documentation before implementation.', locale)}</p>
  </main>
}
