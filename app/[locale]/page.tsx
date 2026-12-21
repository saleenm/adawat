import { SITE_URL } from '@/lib/site'
import { Metadata } from 'next'
import Link from 'next/link'
import ToolCard from '@/components/ToolCard'
import SmartCalculator from '@/components/SmartCalculator'
import CategoryNav from '@/components/CategoryNav'
import { CATEGORY_INFO } from '@/lib/categories'
import { KEY_TOOLS, TOOLS, CATEGORIES, getPopularTools, getToolsByCategory } from '@/lib/tools'

interface Props {
  params: Promise<{ locale: string }>
}

const BASE = SITE_URL

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const isAr = locale === 'ar'
  const title = isAr ? `أدوات — ${TOOLS.length} أداة مجانية بالعربي` : `Adawat — ${TOOLS.length} Free Arabic Tools`
  const description = isAr
    ? 'موقع أدوات مجانية — حاسبات، محولات، ومولدات تساعدك في مهامك اليومية بدون تسجيل'
    : 'Free Arabic tools — calculators, converters, and generators for daily tasks. No sign-up needed.'
  const canonical = `${BASE}/${locale}`
  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        ar: `${BASE}/ar`,
        en: `${BASE}/en`,
        'x-default': `${BASE}/ar`,
      },
    },
    openGraph: {
      title,
      description,
      url: canonical,
      type: 'website',
      images: [{ url: '/og.png', width: 1200, height: 630 }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  }
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params
  const isRTL = locale === 'ar'
  const popular = getPopularTools()

  const websiteLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: isRTL ? 'أدوات' : 'Adawat',
    alternateName: isRTL ? 'Adawat' : 'أدوات',
    url: BASE,
    description: isRTL
      ? 'موقع أدوات مجانية — حاسبات، محولات، ومولدات تساعدك في مهامك اليومية'
      : 'Free Arabic tools — calculators, converters, and generators for daily tasks',
    inLanguage: ['ar', 'en'],
    potentialAction: [
      {
        '@type': 'SearchAction',
        target: { '@type': 'EntryPoint', urlTemplate: `${BASE}/ar?q={search_term_string}` },
        'query-input': 'required name=search_term_string',
      },
      {
        '@type': 'SearchAction',
        target: { '@type': 'EntryPoint', urlTemplate: `${BASE}/en?q={search_term_string}` },
        'query-input': 'required name=search_term_string',
      },
    ],
  }

  const orgLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'أدوات',
    alternateName: 'Adawat',
    url: BASE,
    logo: { '@type': 'ImageObject', url: `${BASE}/icon-512.png`, width: 512, height: 512 },
    description: isRTL
      ? 'منصة أدوات مجانية على الإنترنت — حاسبات مالية، صحية، إسلامية، ومحولات للجميع'
      : 'Free online tools platform — financial, health, Islamic calculators and converters for everyone',
    sameAs: [BASE],
  }

  const itemListLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: isRTL ? 'أدوات مختارة' : 'Featured tools',
    url: `${BASE}/${locale}`,
    numberOfItems: popular.length,
    itemListElement: popular.map((tool, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'WebApplication',
        name: isRTL ? tool.name.ar : tool.name.en,
        url: `${BASE}/${locale}/tools/${tool.slug}`,
        applicationCategory: 'UtilitiesApplication',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      },
    })),
  }

  const lang = isRTL ? 'ar' : 'en'
  return (
    <div className="mx-auto max-w-6xl px-4">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListLd) }} />

      <section className="grid grid-cols-[minmax(0,1fr)] items-center gap-8 pb-14 pt-8 md:pb-20 md:pt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-14">
        <div>
          <h1 className="text-[clamp(2.4rem,7vw,4.4rem)] font-extrabold leading-[1.18]">{isRTL ? 'احسبها هنا مباشرة' : 'Work it out right here'}</h1>
          <p className="mt-4 max-w-md text-lg leading-loose text-mute">
            {isRTL ? `اكتب العملية كما تقولها، أو اختر من ${TOOLS.length} أداة مجانية تعمل في متصفحك بدون تسجيل.` : `Type a sum the way you say it, or pick one of ${TOOLS.length} free tools. No sign-up.`}
          </p>
        </div>
        <SmartCalculator locale={locale} />
      </section>

      <CategoryNav label={isRTL ? 'التصنيفات' : 'Categories'} items={CATEGORIES.map((c) => ({ id: c, name: CATEGORY_INFO[c][lang] }))} />

      {CATEGORIES.map((cat, i) => (
        <div key={cat}>
          <section id={cat} className="scroll-mt-32 pt-12">
            <h2 className="px-3 text-2xl font-extrabold md:text-3xl">{CATEGORY_INFO[cat][lang]}</h2>
            <p className="mb-4 mt-1 px-3 text-mute">{CATEGORY_INFO[cat].desc[lang]}</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3">
              {getToolsByCategory(cat).map((tool) => <ToolCard key={tool.slug} tool={tool} locale={locale} shared={!KEY_TOOLS.includes(tool.slug)} />)}
            </div>
          </section>
          {i === 1 && (
            <Link href={`/${locale}/kids`} className="mt-14 flex flex-col items-center gap-6 rounded-3xl bg-[#FFE9A8] p-7 text-center text-[#262640] sm:flex-row sm:text-start">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/kids/owl.webp" alt="" width={94} height={130} className="h-32 w-auto" />
              <span className="flex-1">
                <span className="mb-1 block text-2xl font-extrabold">{isRTL ? 'أوراق عمل مجانية للأطفال' : 'Free worksheets for kids'}</span>
                <span className="block leading-relaxed">{isRTL ? 'اصنع ورقة تتبّع بأي اسم، أو حمّل أوراق صِل النقاط ولوّن حسب الرقم واطبعها.' : 'Make a tracing sheet with any name, or print connect-the-dots and color-by-number pages.'}</span>
              </span>
              <span className="rounded-xl bg-[#262640] px-7 py-3 font-bold text-white">{isRTL ? 'افتح الأوراق' : 'Open worksheets'}</span>
            </Link>
          )}
        </div>
      ))}
    </div>
  )
}
