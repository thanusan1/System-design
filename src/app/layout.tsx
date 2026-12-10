import type { Metadata } from 'next'
import { Inter, Manrope } from 'next/font/google'
import Script from 'next/script'
import './globals.css'
import { Header } from '@/components/Header'
import { LanguageProvider } from '@/components/LanguageProvider'
import { TextSelectionTranslator } from '@/components/TextSelectionTranslator'
import { ServiceWorkerRegistration } from '@/components/ServiceWorkerRegistration'
import { getLocale } from '@/lib/locale'
import { translate as t } from '@/lib/translations'

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' })
const manrope = Manrope({ subsets: ['latin'], variable: '--font-display' })

export const metadata: Metadata = {
  metadataBase: new URL('https://systemdesign.academy'),
  title: { default: 'System Design Academy — Learn to Design Scalable Systems', template: '%s | System Design Academy' },
  description: 'A complete, beginner-friendly curriculum for system design, distributed systems, databases, scalability, cloud architecture, and technical interviews.',
  alternates: { canonical: '/' },
  icons: { icon: '/favicon.png', apple: '/pwa-icon-192.png' },
  appleWebApp: { capable: true, statusBarStyle: 'default', title: 'System Design Academy' },
  openGraph: { title: 'System Design Academy', description: 'From first principles to production architecture.', type: 'website', url: '/' },
  twitter: { card: 'summary_large_image', title: 'System Design Academy', description: 'From first principles to production architecture.' },
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const locale = await getLocale()
  return <html lang={locale} suppressHydrationWarning className={`${inter.variable} ${manrope.variable}`}><body><Script id="pwa-install-prompt-capture" strategy="beforeInteractive" dangerouslySetInnerHTML={{ __html: `window.__sdaPwaInstallPrompt = null; window.addEventListener('beforeinstallprompt', function(event) { event.preventDefault(); window.__sdaPwaInstallPrompt = event; window.dispatchEvent(new Event('sda-pwa-install-prompt')); }); window.addEventListener('appinstalled', function() { window.__sdaPwaInstallPrompt = null; });` }} /><LanguageProvider initialLocale={locale}><ServiceWorkerRegistration/><Header />{children}<TextSelectionTranslator/><footer className="mt-24 border-t bg-[var(--surface)]"><div className="container-shell grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-4"><div className="sm:col-span-2"><p className="font-bold text-[var(--navy)]">System Design Academy</p><p className="mt-2 max-w-md text-sm text-[var(--muted)]">{t('A practical, vendor-neutral guide to designing reliable software systems. Learn the principles, then understand the trade-offs.', locale)}</p></div><div><p className="text-sm font-bold">{t('Learn', locale)}</p><a className="mt-2 block text-sm text-[var(--muted)]" href="/learn">{t('Curriculum', locale)}</a><a className="mt-1 block text-sm text-[var(--muted)]" href="/case-studies">{t('Case studies', locale)}</a><a className="mt-1 block text-sm text-[var(--muted)]" href="/methodology">{t('Methodology', locale)}</a></div><div><p className="text-sm font-bold">{t('Practice', locale)}</p><a className="mt-2 block text-sm text-[var(--muted)]" href="/interview">{t('Interview prep', locale)}</a><a className="mt-1 block text-sm text-[var(--muted)]" href="/glossary">{t('Glossary', locale)}</a><a className="mt-1 block text-sm text-[var(--muted)]" href="/search">{t('Full-site search', locale)}</a></div></div></footer></LanguageProvider></body></html>
}
