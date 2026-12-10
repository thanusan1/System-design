export const COMPLETED_LESSONS_KEY = 'sda-completed-lessons'
export const LESSON_PROGRESS_EVENT = 'sda-lesson-progress'

export function readCompletedLessons(): string[] {
  const raw = localStorage.getItem(COMPLETED_LESSONS_KEY)
  if (!raw) return []

  const value: unknown = JSON.parse(raw)
  if (!Array.isArray(value) || !value.every((item) => typeof item === 'string')) {
    throw new Error('Invalid saved lesson progress')
  }
  return value
}

export function saveCompletedLessons(lessonIds: string[]) {
  localStorage.setItem(COMPLETED_LESSONS_KEY, JSON.stringify(lessonIds))
  window.dispatchEvent(new Event(LESSON_PROGRESS_EVENT))
}
