'use client'

import { Download, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { translate as t } from '@/lib/translations'
import { useLanguage } from './LanguageProvider'

type InstallPromptEvent = Event & {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>
}

type InstallPlatform = 'ios' | 'android' | 'desktop'

function isStandalone() {
  const navigatorWithStandalone = navigator as Navigator & { standalone?: boolean }
  return window.matchMedia('(display-mode: standalone)').matches || navigatorWithStandalone.standalone === true
}

function getInstallPlatform(): InstallPlatform {
  const userAgent = navigator.userAgent
  const isAppleMobile = /iPad|iPhone|iPod/.test(userAgent)
    || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)

  if (isAppleMobile) return 'ios'
  if (/Android/i.test(userAgent)) return 'android'
  return 'desktop'
}

export function PwaInstallButton() {
  const { locale } = useLanguage()
  const [installPrompt, setInstallPrompt] = useState<InstallPromptEvent | null>(null)
  const [installed, setInstalled] = useState(false)
  const [showInstructions, setShowInstructions] = useState(false)
  const [platform, setPlatform] = useState<InstallPlatform>('desktop')

  useEffect(() => {
    setInstalled(isStandalone())
    setPlatform(getInstallPlatform())

    const handleInstallPrompt = (event: Event) => {
      event.preventDefault()
      setInstallPrompt(event as InstallPromptEvent)
    }
    const handleAppInstalled = () => {
      setInstalled(true)
      setInstallPrompt(null)
      setShowInstructions(false)
    }

    window.addEventListener('beforeinstallprompt', handleInstallPrompt)
    window.addEventListener('appinstalled', handleAppInstalled)
    return () => {
      window.removeEventListener('beforeinstallprompt', handleInstallPrompt)
      window.removeEventListener('appinstalled', handleAppInstalled)
    }
  }, [])

  const handleInstall = async () => {
    if (!installPrompt) {
      setShowInstructions(true)
      return
    }

    const prompt = installPrompt
    setInstallPrompt(null)
    try {
      await prompt.prompt()
      const choice = await prompt.userChoice
      if (choice.outcome === 'accepted') setInstalled(true)
    } catch (error) {
      console.error('Unable to show the PWA installation prompt:', error)
      setShowInstructions(true)
    }
  }

  if (installed) return null

  const instructions = platform === 'ios'
    ? 'In Safari, tap Share, then choose Add to Home Screen.'
    : platform === 'android'
      ? 'Open your browser menu, then tap Install app or Add to Home screen.'
      : 'In Chrome or Edge, use the install icon in the address bar or choose Install app from the browser menu.'

  return <>
    <button
      type="button"
      onClick={handleInstall}
      className="flex h-10 shrink-0 items-center gap-1.5 rounded-md bg-[#155eef] px-2.5 text-xs font-bold text-white hover:bg-blue-700 sm:px-3 sm:text-sm"
      aria-label={t('Download App', locale)}
      title={t('Download App', locale)}
    >
      <Download size={16} />
      <span className="hidden md:inline">{t('Download App', locale)}</span>
    </button>
    {showInstructions && <div
      className="fixed inset-0 z-[70] grid place-items-center bg-[#081222aa] p-4 backdrop-blur-sm"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) setShowInstructions(false)
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="pwa-install-title"
        className="w-full max-w-md rounded-xl border bg-[var(--surface)] p-5 text-[var(--text)] shadow-2xl sm:p-6"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="pwa-install-title" className="text-xl font-bold">{t('Install System Design Academy', locale)}</h2>
            <p className="mt-2 text-sm text-[var(--muted)]">{t('Add the app to your device for quick access from your home screen or desktop.', locale)}</p>
          </div>
          <button
            type="button"
            onClick={() => setShowInstructions(false)}
            className="grid size-9 shrink-0 place-items-center rounded-md hover:bg-[var(--surface-2)]"
            aria-label={t('Close install instructions', locale)}
          >
            <X size={18} />
          </button>
        </div>
        <p className="mt-4 rounded-lg bg-[var(--surface-2)] p-4 text-sm leading-6">{t(instructions, locale)}</p>
        <button
          type="button"
          onClick={() => setShowInstructions(false)}
          className="mt-5 w-full rounded-md bg-[#155eef] px-4 py-2.5 font-semibold text-white hover:bg-blue-700"
        >
          {t('Got it', locale)}
        </button>
      </section>
    </div>}
  </>
}
