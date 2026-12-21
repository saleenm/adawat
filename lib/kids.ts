import { SITE_URL } from './site'

/** Store address. Set NEXT_PUBLIC_STORE_URL at build time once the store opens. */
export const STORE_URL = process.env.NEXT_PUBLIC_STORE_URL || ''
export const YOUTUBE_URL = 'https://www.youtube.com/@bostaani'

export const SHEETS = [
  { file: 'connect-dots-star', ar: 'صِل النقاط: نجمة', en: 'Connect the dots: star' },
  { file: 'color-by-number-butterfly', ar: 'لوّن حسب الرقم: فراشة', en: 'Color by number: butterfly' },
  { file: 'connect-dots-heart', ar: 'صِل النقاط: قلب', en: 'Connect the dots: heart' },
  { file: 'color-by-number-rocket', ar: 'لوّن حسب الرقم: صاروخ', en: 'Color by number: rocket' },
  { file: 'connect-dots-car', ar: 'صِل النقاط: سيارة', en: 'Connect the dots: car' },
  { file: 'color-by-number-frog', ar: 'لوّن حسب الرقم: ضفدع', en: 'Color by number: frog' },
]

export function kidsMetadata(locale: string, path: string, title: string, description: string) {
  const url = `${SITE_URL}/${locale}${path}`
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: { ar: `${SITE_URL}/ar${path}`, en: `${SITE_URL}/en${path}`, 'x-default': `${SITE_URL}/ar${path}` },
    },
    openGraph: { title, description, url, type: 'website' as const, images: [{ url: '/og.png', width: 1200, height: 630 }] },
  }
}
