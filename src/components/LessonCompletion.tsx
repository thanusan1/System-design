'use client'

import { CheckCircle2, Circle } from 'lucide-react'
import { useEffect, useState } from 'react'
import type { Locale } from '@/lib/translations'
import { translate as t } from '@/lib/translations'
import { COMPLETED_LESSONS_KEY, LESSON_PROGRESS_EVENT, readCompletedLessons, saveCompletedLessons } from '@/lib/lesson-progress'

export function LessonCompletionMark({ lessonId, locale }: { lessonId: string; locale: Locale }) {
  const [completed, setCompleted] = useState(false)

  useEffect(() => {
    const refreshProgress = () => {
      try {
        setCompleted(readCompletedLessons().includes(lessonId))
      } catch {
        setCompleted(false)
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
  }, [lessonId])

  return completed
    ? <CheckCircle2 size={18} className="shrink-0 text-emerald-600" aria-label={t('Completed', locale)} />
    : null
}

export function LessonCompletion({ lessonId, locale }: { lessonId: string; locale: Locale }) {
  const [completed, setCompleted] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [saveError, setSaveError] = useState(false)

  useEffect(() => {
    try {
      setCompleted(readCompletedLessons().includes(lessonId))
      setSaveError(false)
    } catch {
      setSaveError(true)
    } finally {
      setLoaded(true)
    }
  }, [lessonId])

  const toggleCompletion = () => {
    let completedLessons: string[]
    try {
      completedLessons = readCompletedLessons()
    } catch {
      setSaveError(true)
      return
    }

    const nextCompleted = !completedLessons.includes(lessonId)
    const nextLessons = nextCompleted
      ? [...completedLessons, lessonId]
      : completedLessons.filter((id) => id !== lessonId)

    try {
      saveCompletedLessons(nextLessons)
      setCompleted(nextCompleted)
      setSaveError(false)
    } catch {
      setSaveError(true)
    }
  }

  return <section className="no-print mt-8 rounded-xl border bg-[var(--surface)] p-5 sm:p-6">
    <button
      type="button"
      onClick={toggleCompletion}
      disabled={!loaded}
      aria-pressed={completed}
      className={`flex w-full items-center justify-center gap-2 rounded-lg px-5 py-3 text-center font-semibold transition-colors disabled:cursor-wait disabled:opacity-60 ${completed ? 'border border-emerald-600 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300' : 'bg-[#155eef] text-white hover:bg-blue-700'}`}
    >
      {completed ? <CheckCircle2 size={19} /> : <Circle size={19} />}
      {t(completed ? 'Mark lesson incomplete' : 'Mark lesson complete', locale)}
    </button>
    {saveError && <p role="alert" className="mt-3 text-center text-sm text-red-600">{t('Could not save lesson progress in this browser.', locale)}</p>}
  </section>
}
