import { cookies } from 'next/headers'
import type { Locale } from './translations'

export async function getLocale(): Promise<Locale> {
  const value = (await cookies()).get('sda-locale')?.value
  return value === 'ta' ? 'ta' : 'en'
}
