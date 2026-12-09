import type { MetadataRoute } from 'next'
import { allLessons, caseStudies, categories } from '@/lib/curriculum'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://systemdesign.academy'
  return [
    ...['','/learn','/case-studies','/interview','/glossary','/search','/methodology'].map(path => ({ url: `${base}${path}`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: path === '' ? 1 : .8 })),
    ...categories.map(item => ({ url: `${base}/learn/${item.slug}`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: .8 })),
    ...allLessons.map(item => ({ url: `${base}${lessonHref(item.categorySlug,item.slug)}`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: .7 })),
    ...caseStudies.map(item => ({ url: `${base}/case-studies/${item.slug}`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: .8 })),
  ]
}

function lessonHref(category: string, lesson: string) { return `/learn/${category}/${lesson}` }
