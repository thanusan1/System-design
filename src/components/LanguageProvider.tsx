'use client'

import { createContext, useContext, useState } from 'react'
import type { Locale } from '@/lib/translations'

const LanguageContext = createContext<{ locale: Locale; setLocale: (locale: Locale) => void }>({
  locale: 'en',
  setLocale: () => {},
})

export function LanguageProvider({ children, initialLocale }: { children: React.ReactNode; initialLocale: Locale }) {
  const [locale, setCurrentLocale] = useState(initialLocale)
  const setLocale = (next: Locale) => {
    document.cookie = `sda-locale=${next}; path=/; max-age=31536000; samesite=lax`
    document.documentElement.lang = next
    setCurrentLocale(next)
    window.location.reload()
  }

  return <LanguageContext.Provider value={{ locale, setLocale }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  return useContext(LanguageContext)
}
