'use client'

import Link from 'next/link'
import { Check } from 'lucide-react'
import { useEffect, useState } from 'react'
import { lessonHref, type Topic } from '@/lib/curriculum'
import type { Locale } from '@/lib/translations'
import { translate as t } from '@/lib/translations'
import { COMPLETED_LESSONS_KEY, LESSON_PROGRESS_EVENT, readCompletedLessons } from '@/lib/lesson-progress'

export function CurriculumLessonLinks({ topics, categorySlug, activeLesson, locale }: {
  topics: Topic[]
  categorySlug: string
  activeLesson?: string
  locale: Locale
}) {
  const [completedLessons, setCompletedLessons] = useState<Set<string>>(new Set())
  const [loadError, setLoadError] = useState(false)

  useEffect(() => {
    const refreshProgress = () => {
      try {
        setCompletedLessons(new Set(readCompletedLessons()))
        setLoadError(false)
      } catch {
        setLoadError(true)
      }
    }

    const refreshFromStorage = (event: StorageEvent) => {
      if (event.key === COMPLETED_LESSONS_KEY) refreshProgress()
    }

    refreshProgress()
    window.addEventListener(LESSON_PROGRESS_EVENT, refreshProgress)
    window.addEventListener('storage', refreshFromStorage)
    return () => {
      window.removeEventListener(LESSON_PROGRESS_EVENT, refreshProgress)
      window.removeEventListener('storage', refreshFromStorage)
    }
  }, [])

  return <>
    {topics.map((topic) => {
      const lessonId = `${categorySlug}/${topic.slug}`
      const completed = completedLessons.has(lessonId)
      return <Link key={topic.slug} href={lessonHref(categorySlug, topic.slug)} className={`flex items-center justify-between gap-2 rounded px-2 py-1.5 text-[13px] leading-5 ${activeLesson === topic.slug ? 'bg-blue-500/10 font-semibold text-[var(--blue)]' : 'text-[var(--muted)] hover:text-[var(--text)]'}`}>
        <span className="min-w-0">{t(topic.title, locale)}</span>
        {completed && <Check size={14} strokeWidth={3} className="shrink-0 text-emerald-600" aria-label={t('Completed', locale)} />}
      </Link>
    })}
    {loadError && <p role="alert" className="px-2 py-1 text-xs text-red-600">{t('Could not load saved lesson progress.', locale)}</p>}
  </>
}
