'use client'

import { Check, Clipboard } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useLanguage } from './LanguageProvider'
import { translate as t } from '@/lib/translations'

export function ReadingProgress() {
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    const update = () => {
      const height = document.documentElement.scrollHeight - innerHeight
      setProgress(height > 0 ? (scrollY / height) * 100 : 0)
    }
    update(); addEventListener('scroll', update, { passive: true })
    return () => removeEventListener('scroll', update)
  }, [])
  return <div className="fixed inset-x-0 top-[68px] z-30 h-0.5 bg-transparent"><div className="reading-bar h-full bg-[var(--blue)]" style={{ transform: `scaleX(${progress / 100})` }} /></div>
}

export function CodeBlock({ code, language = 'typescript' }: { code: string; language?: string }) {
  const { locale } = useLanguage()
  const [copied, setCopied] = useState(false)
  const copy = async () => { await navigator.clipboard.writeText(code); setCopied(true); setTimeout(() => setCopied(false), 1500) }
  return <div className="mt-5 overflow-hidden rounded-lg bg-[var(--code)] text-slate-200">
    <div className="flex items-center justify-between border-b border-white/10 px-4 py-2 text-xs text-slate-400"><span>{language}</span><button onClick={copy} className="flex items-center gap-1.5">{copied ? <Check size={14} /> : <Clipboard size={14} />}{copied ? t('Copied', locale) : t('Copy', locale)}</button></div>
    <pre className="overflow-x-auto p-5 text-sm leading-7"><code>{code}</code></pre>
  </div>
}

export function Quiz({ topic }: { topic: string }) {
  const { locale } = useLanguage()
  const [choice, setChoice] = useState<number | null>(null)
  const options = [`It removes every possible trade-off`, `It provides a reasoned way to address a specific system requirement`, `It guarantees zero downtime`, `It replaces monitoring and testing`]
  return <section id="quiz" className="mt-12 rounded-lg border bg-[var(--surface)] p-5 sm:p-7">
    <span className="eyebrow">{t('Knowledge check · Beginner', locale)}</span>
    <h2 className="!mt-3 !text-xl">{t('What is the best reason to apply', locale)} {t(topic, locale)}?</h2>
    <div className="mt-5 grid gap-2">{options.map((option, index) => <button key={option} onClick={() => setChoice(index)} className={`rounded-md border p-3 text-left text-sm ${choice === index ? index === 1 ? 'border-emerald-500 bg-emerald-500/10' : 'border-red-500 bg-red-500/10' : 'bg-[var(--surface-2)]'}`}>{String.fromCharCode(65 + index)}. {t(option, locale)}</button>)}</div>
    {choice !== null && <p className="mt-4 text-sm"><strong>{choice === 1 ? t('Correct.', locale) : t('Not quite.', locale)}</strong> {t('Architecture patterns solve defined constraints; they do not remove trade-offs or replace operational discipline.', locale)}</p>}
  </section>
}
