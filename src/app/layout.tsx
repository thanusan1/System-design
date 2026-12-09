import type { Metadata } from 'next'
import { Inter, Manrope } from 'next/font/google'
import './globals.css'
import { Header } from '@/components/Header'

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' })
const manrope = Manrope({ subsets: ['latin'], variable: '--font-display' })

export const metadata: Metadata = {
  metadataBase: new URL('https://systemdesign.academy'),
  title: { default: 'System Design Academy — Learn to Design Scalable Systems', template: '%s | System Design Academy' },
  description: 'A complete, beginner-friendly curriculum for system design, distributed systems, databases, scalability, cloud architecture, and technical interviews.',
  alternates: { canonical: '/' },
  openGraph: { title: 'System Design Academy', description: 'From first principles to production architecture.', type: 'website', url: '/' },
  twitter: { card: 'summary_large_image', title: 'System Design Academy', description: 'From first principles to production architecture.' },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning className={`${inter.variable} ${manrope.variable}`}><body><Header />{children}<footer className="mt-24 border-t bg-[var(--surface)]"><div className="container-shell grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-4"><div className="sm:col-span-2"><p className="font-bold text-[var(--navy)]">System Design Academy</p><p className="mt-2 max-w-md text-sm text-[var(--muted)]">A practical, vendor-neutral guide to designing reliable software systems. Learn the principles, then understand the trade-offs.</p></div><div><p className="text-sm font-bold">Learn</p><a className="mt-2 block text-sm text-[var(--muted)]" href="/learn">Curriculum</a><a className="mt-1 block text-sm text-[var(--muted)]" href="/case-studies">Case studies</a><a className="mt-1 block text-sm text-[var(--muted)]" href="/methodology">Methodology</a></div><div><p className="text-sm font-bold">Practice</p><a className="mt-2 block text-sm text-[var(--muted)]" href="/interview">Interview prep</a><a className="mt-1 block text-sm text-[var(--muted)]" href="/glossary">Glossary</a><a className="mt-1 block text-sm text-[var(--muted)]" href="/search">Full-site search</a></div></div></footer></body></html>
}
