import Link from 'next/link'
import { getLocale } from '@/lib/locale'
import { translate as t } from '@/lib/translations'
export default async function NotFound() { const locale = await getLocale(); return <main className="container-shell grid min-h-[65vh] place-items-center py-20 text-center"><div><span className="font-mono text-sm font-bold text-[var(--blue)]">404</span><h1 className="mt-3 text-4xl font-extrabold">{t('This route is not in the architecture.', locale)}</h1><p className="mt-4 text-[var(--muted)]">{t('The lesson may have moved, or the URL may be incorrect.', locale)}</p><Link href="/learn" className="mt-7 inline-block rounded-md bg-[#155eef] px-5 py-3 font-bold text-white">{t('Browse curriculum', locale)}</Link></div></main> }
