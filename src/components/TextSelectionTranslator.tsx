'use client'

import { Highlighter, Languages, X } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import type { Locale } from '@/lib/translations'
import { translate as t, translateSelectionToTamil } from '@/lib/translations'
import { useLanguage } from './LanguageProvider'

const STORAGE_KEY = 'sda-text-highlights-v1'
const HIGHLIGHT_NAME = 'sda-user-highlights'
const BLOCK_SELECTOR = 'p, li, blockquote, h1, h2, h3'
const MAIN_BLOCK_SELECTOR = `main :is(${BLOCK_SELECTOR})`

type TextPosition = {
  blockIndex: number
  blockText: string
  offset: number
}

type SavedHighlight = {
  pathname: string
  locale: Locale
  start: TextPosition
  end: TextPosition
}

type LegacySavedHighlight = {
  pathname: string
  locale: Locale
  blockIndex: number
  blockText: string
  start: number
  end: number
}

type SelectionPart = {
  text: string
  fullBlock: boolean
  tamil?: string
}

type SelectionState = SavedHighlight & {
  text: string
  parts: SelectionPart[]
  left: number
  top: number
}

type HighlightError = 'load' | 'save' | 'unsupported' | null

function isTextPosition(value: unknown): value is TextPosition {
  if (!value || typeof value !== 'object') return false
  const record = value as Record<string, unknown>
  return Number.isInteger(record.blockIndex) && (record.blockIndex as number) >= 0
    && typeof record.blockText === 'string'
    && Number.isInteger(record.offset) && (record.offset as number) >= 0
}

function isSavedHighlight(value: unknown): value is SavedHighlight {
  if (!value || typeof value !== 'object') return false
  const record = value as Record<string, unknown>
  return typeof record.pathname === 'string'
    && (record.locale === 'en' || record.locale === 'ta')
    && isTextPosition(record.start)
    && isTextPosition(record.end)
    && (
      (record.start as TextPosition).blockIndex < (record.end as TextPosition).blockIndex
      || (
        (record.start as TextPosition).blockIndex === (record.end as TextPosition).blockIndex
        && (record.start as TextPosition).offset < (record.end as TextPosition).offset
      )
    )
}

function isLegacySavedHighlight(value: unknown): value is LegacySavedHighlight {
  if (!value || typeof value !== 'object') return false
  const record = value as Record<string, unknown>
  return typeof record.pathname === 'string'
    && (record.locale === 'en' || record.locale === 'ta')
    && Number.isInteger(record.blockIndex) && (record.blockIndex as number) >= 0
    && typeof record.blockText === 'string'
    && Number.isInteger(record.start) && (record.start as number) >= 0
    && Number.isInteger(record.end) && (record.end as number) > (record.start as number)
    && (record.end as number) <= record.blockText.length
}

function readSavedHighlights(): SavedHighlight[] {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return []

  const value: unknown = JSON.parse(raw)
  if (!Array.isArray(value)) {
    throw new Error('Invalid saved highlights')
  }
  return value.map((record) => {
    if (isSavedHighlight(record)) return record
    if (isLegacySavedHighlight(record)) {
      const position = { blockIndex: record.blockIndex, blockText: record.blockText }
      return {
        pathname: record.pathname,
        locale: record.locale,
        start: { ...position, offset: record.start },
        end: { ...position, offset: record.end },
      }
    }
    throw new Error('Invalid saved highlight')
  })
}

function getTextOffset(root: HTMLElement, container: Node, offset: number) {
  const range = document.createRange()
  range.selectNodeContents(root)
  range.setEnd(container, offset)
  return range.toString().length
}

function pointAtOffset(root: HTMLElement, offset: number) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  let node = walker.nextNode() as Text | null
  let remaining = offset

  while (node) {
    if (remaining <= node.data.length) return { node, offset: remaining }
    remaining -= node.data.length
    node = walker.nextNode() as Text | null
  }
  return null
}

function rangeFromHighlight(root: HTMLElement, record: SavedHighlight): Range | null {
  const blocks = [...root.querySelectorAll<HTMLElement>(BLOCK_SELECTOR)]
  const startBlock = blocks[record.start.blockIndex]
  const endBlock = blocks[record.end.blockIndex]
  if (
    !startBlock
    || !endBlock
    || startBlock.textContent !== record.start.blockText
    || endBlock.textContent !== record.end.blockText
  ) return null

  const start = pointAtOffset(startBlock, record.start.offset)
  const end = pointAtOffset(endBlock, record.end.offset)
  if (!start || !end) return null

  const range = document.createRange()
  range.setStart(start.node, start.offset)
  range.setEnd(end.node, end.offset)
  return range
}

function supportsHighlights() {
  return typeof CSS !== 'undefined' && typeof CSS.highlights !== 'undefined' && typeof Highlight !== 'undefined'
}

function clearRenderedHighlights() {
  if (supportsHighlights()) CSS.highlights.delete(HIGHLIGHT_NAME)
}

function renderSavedHighlights(root: HTMLElement, records: SavedHighlight[]) {
  if (!supportsHighlights()) return false

  const ranges = records.flatMap((record) => {
    const range = rangeFromHighlight(root, record)
    return range ? [range] : []
  })

  if (ranges.length) CSS.highlights.set(HIGHLIGHT_NAME, new Highlight(...ranges))
  else CSS.highlights.delete(HIGHLIGHT_NAME)
  return true
}

function comparePositions(a: TextPosition, b: TextPosition) {
  return a.blockIndex === b.blockIndex ? a.offset - b.offset : a.blockIndex - b.blockIndex
}

function overlaps(a: SavedHighlight, b: SavedHighlight) {
  return a.pathname === b.pathname
    && a.locale === b.locale
    && comparePositions(a.start, b.end) < 0
    && comparePositions(b.start, a.end) < 0
}

function selectionParts(blocks: HTMLElement[], first: number, last: number, range: Range): SelectionPart[] {
  const parts: SelectionPart[] = []
  for (let index = first; index <= last; index++) {
    const block = blocks[index]
    const partRange = document.createRange()
    partRange.selectNodeContents(block)
    if (index === first) partRange.setStart(range.startContainer, range.startOffset)
    if (index === last) partRange.setEnd(range.endContainer, range.endOffset)
    const text = partRange.toString().trim()
    if (!text) continue
    parts.push({
      text,
      fullBlock: text === (block.textContent ?? '').trim(),
      tamil: block.dataset.tamil,
    })
  }
  return parts
}

export function TextSelectionTranslator() {
  const { locale, setLocale } = useLanguage()
  const pathname = usePathname()
  const [selection, setSelection] = useState<SelectionState | null>(null)
  const [translation, setTranslation] = useState<string | null>(null)
  const [translationIncludesContext, setTranslationIncludesContext] = useState(false)
  const [savedHighlights, setSavedHighlights] = useState<SavedHighlight[]>([])
  const [highlightError, setHighlightError] = useState<HighlightError>(null)
  const translationVisible = useRef(false)

  useEffect(() => {
    const style = document.createElement('style')
    style.textContent = `::highlight(${HIGHLIGHT_NAME}) { background-color: var(--user-highlight-bg); color: var(--user-highlight-text); }`
    document.head.append(style)
    return () => style.remove()
  }, [])

  useEffect(() => {
    setSelection(null)
    translationVisible.current = false
    setTranslation(null)
    setTranslationIncludesContext(false)
    clearRenderedHighlights()

    let records: SavedHighlight[]
    try {
      records = readSavedHighlights()
      setSavedHighlights(records)
      setHighlightError(null)
    } catch {
      setSavedHighlights([])
      setHighlightError('load')
      return
    }

    const root = document.querySelector<HTMLElement>('main')
    const activeRecords = records.filter((record) => record.pathname === pathname && record.locale === locale)
    if (root && activeRecords.length && !renderSavedHighlights(root, activeRecords)) {
      setHighlightError('unsupported')
    }
  }, [pathname, locale])

  useEffect(() => {
    const updateSelection = (resetTranslation: boolean) => {
      const current = window.getSelection()
      const text = current?.toString().trim()
      if (!current || !text || current.isCollapsed || current.rangeCount === 0 || text.length > 2500) {
        if (resetTranslation && !translationVisible.current) setSelection(null)
        return
      }

      const root = document.querySelector<HTMLElement>('main')
      const range = current.getRangeAt(0)
      const start = range.startContainer.nodeType === Node.ELEMENT_NODE
        ? range.startContainer as HTMLElement
        : range.startContainer.parentElement
      const end = range.endContainer.nodeType === Node.ELEMENT_NODE
        ? range.endContainer as HTMLElement
        : range.endContainer.parentElement
      const startBlock = start?.closest<HTMLElement>(MAIN_BLOCK_SELECTOR)
      const endBlock = end?.closest<HTMLElement>(MAIN_BLOCK_SELECTOR)

      if (
        !root
        || !startBlock
        || !endBlock
        || start?.closest('pre, code, button, input, textarea, select')
        || end?.closest('pre, code, button, input, textarea, select')
      ) {
        if (resetTranslation && !translationVisible.current) setSelection(null)
        return
      }

      const blocks = [...root.querySelectorAll<HTMLElement>(BLOCK_SELECTOR)]
      const startIndex = blocks.indexOf(startBlock)
      const endIndex = blocks.indexOf(endBlock)
      const startOffset = getTextOffset(startBlock, range.startContainer, range.startOffset)
      const endOffset = getTextOffset(endBlock, range.endContainer, range.endOffset)
      if (startIndex < 0 || endIndex < startIndex || endOffset < 0) {
        if (resetTranslation && !translationVisible.current) setSelection(null)
        return
      }

      const rect = range.getBoundingClientRect()
      const width = Math.min(360, window.innerWidth - 24)
      const below = rect.bottom + 10
      const toolbarHeight = 150
      setSelection({
        text,
        parts: selectionParts(blocks, startIndex, endIndex, range),
        pathname,
        locale,
        start: { blockIndex: startIndex, blockText: startBlock.textContent ?? '', offset: startOffset },
        end: { blockIndex: endIndex, blockText: endBlock.textContent ?? '', offset: endOffset },
        left: Math.max(12, Math.min(rect.left, window.innerWidth - width - 12)),
        top: below + toolbarHeight <= window.innerHeight - 12
          ? Math.max(12, below)
          : Math.max(12, rect.top - toolbarHeight - 10),
      })
      if (resetTranslation) {
        translationVisible.current = false
        setTranslation(null)
        setTranslationIncludesContext(false)
      }
    }

    const onSelectionChange = () => updateSelection(true)
    const onScroll = () => {
      if (!translationVisible.current) updateSelection(false)
    }
    const onResize = () => updateSelection(false)
    document.addEventListener('selectionchange', onSelectionChange)
    window.addEventListener('scroll', onScroll, true)
    window.addEventListener('resize', onResize)
    return () => {
      document.removeEventListener('selectionchange', onSelectionChange)
      window.removeEventListener('scroll', onScroll, true)
      window.removeEventListener('resize', onResize)
    }
  }, [locale, pathname])

  if (!selection) return null

  const selectedRecord: SavedHighlight = {
    pathname: selection.pathname,
    locale: selection.locale,
    start: selection.start,
    end: selection.end,
  }
  const isHighlighted = savedHighlights.some((record) => overlaps(record, selectedRecord))
  const currentPageHighlights = savedHighlights.filter((record) => record.pathname === pathname && record.locale === locale)

  const translate = () => {
    const parts = selection.parts.map((part) => {
      const exact = translateSelectionToTamil(part.text)
      const value = exact ?? part.tamil
      return { value, includesContext: !exact && Boolean(part.tamil) && !part.fullBlock }
    })
    const result = parts.length && parts.every((part) => Boolean(part.value))
      ? parts.map((part) => part.value).join('\n')
      : undefined
    translationVisible.current = true
    setTranslationIncludesContext(parts.some((part) => part.includesContext))
    setTranslation(result ?? '')
  }

  const toggleHighlight = () => {
    if (!supportsHighlights()) {
      setHighlightError('unsupported')
      return
    }

    const updated = isHighlighted
      ? savedHighlights.filter((record) => !overlaps(record, selectedRecord))
      : [...savedHighlights, selectedRecord]

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
    } catch {
      setHighlightError('save')
      return
    }

    setSavedHighlights(updated)
    setHighlightError(null)
    const root = document.querySelector<HTMLElement>('main')
    if (root) renderSavedHighlights(root, updated.filter((record) => record.pathname === pathname && record.locale === locale))
  }

  const clearPageHighlights = () => {
    const updated = savedHighlights.filter((record) => record.pathname !== pathname || record.locale !== locale)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
    } catch {
      setHighlightError('save')
      return
    }
    setSavedHighlights(updated)
    setHighlightError(null)
    clearRenderedHighlights()
  }

  const errorMessage = highlightError === 'load'
    ? 'Could not load saved highlights.'
    : highlightError === 'save'
      ? 'Could not save highlight in this browser.'
      : highlightError === 'unsupported'
        ? 'This browser does not support persistent text highlights.'
        : null

  return <div
    className="fixed z-[60] w-[min(360px,calc(100vw-24px))] overflow-y-auto rounded-lg border bg-[var(--surface)] p-3 text-sm text-[var(--text)] shadow-xl"
    style={{ left: selection.left, top: selection.top, maxHeight: Math.max(120, Math.min(window.innerHeight * 0.6, 420, window.innerHeight - selection.top - 12)) }}
    role="region"
    aria-label={t('Selected text tools', locale)}
    onMouseDown={(event) => event.preventDefault()}
  >
    <div className="flex items-center justify-between gap-3">
      <span className="flex items-center gap-2 font-semibold"><Highlighter size={16} />{t('Selected text tools', locale)}</span>
      <button onClick={() => { setSelection(null); translationVisible.current = false; setTranslation(null); setTranslationIncludesContext(false) }} className="grid size-8 shrink-0 place-items-center rounded hover:bg-[var(--surface-2)]" aria-label={t('Close selection tools', locale)}>
        <X size={16} />
      </button>
    </div>
    <div className={`mt-3 grid gap-2 ${locale === 'en' ? 'grid-cols-2' : 'grid-cols-1'}`}>
      {locale === 'en' && <button onClick={translate} className="flex items-center justify-center gap-2 rounded-md bg-[#155eef] px-3 py-2 font-semibold text-white hover:bg-blue-700">
        <Languages size={16} />{t('Translate to Tamil', locale)}
      </button>}
      <button
        onClick={toggleHighlight}
        aria-pressed={isHighlighted}
        className={`flex items-center justify-center gap-2 rounded-md border px-3 py-2 font-semibold ${isHighlighted ? 'border-amber-500 bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-100' : 'hover:bg-[var(--surface-2)]'}`}
      >
        <Highlighter size={16} />{t(isHighlighted ? 'Remove highlight' : 'Highlight selected text', locale)}
      </button>
    </div>
    {currentPageHighlights.length > 0 && <button onClick={clearPageHighlights} className="mt-2 w-full rounded-md px-3 py-2 text-xs font-semibold text-[var(--muted)] hover:bg-[var(--surface-2)]">
      {t('Clear all highlights on this lesson', locale)}
    </button>}
    {translation !== null && (translation ? (
      <>
        {translationIncludesContext && <p className="mt-3 text-xs text-[var(--muted)]">{t('Includes full paragraphs containing the selected text.', locale)}</p>}
        <p className="mt-3 whitespace-pre-wrap text-[15px] leading-7" lang="ta">{translation}</p>
      </>
    ) : (
      <div className="mt-3">
        <p className="text-sm text-[var(--muted)]">{t('A direct translation is not available for this selection yet.', locale)}</p>
        <button onClick={() => setLocale('ta')} className="mt-3 rounded-md bg-[#155eef] px-3 py-2 font-semibold text-white hover:bg-blue-700">
          {t('Read the page in Tamil', locale)}
        </button>
      </div>
    ))}
    {errorMessage && <p role="alert" className="mt-3 text-xs text-red-600">{t(errorMessage, locale)}</p>}
  </div>
}
