import { SITE_URL } from '@/lib/site'
import Link from 'next/link'
import ToolIcon from '@/components/ToolIcon'
import { CATEGORY_INFO } from '@/lib/categories'
import { Metadata } from 'next'
import { CATEGORIES, TOOLS, getToolsByCategory } from '@/lib/tools'

const BASE = SITE_URL

interface Props {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const isAr = locale === 'ar'
  const title = isAr ? 'جميع التصنيفات — أدوات' : 'All Categories — Adawat'
  const description = isAr
    ? `تصفح ${TOOLS.length} أداة مجانية مرتبة حسب الفئة — مالية، صحة، إسلامية، تحويل، نصوص، وأكثر`
    : `Browse ${TOOLS.length} free tools organized by category — finance, health, Islamic, conversion, text and more`
  const canonical = `${BASE}/${locale}/categories`
  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        ar: `${BASE}/ar/categories`,
        en: `${BASE}/en/categories`,
        'x-default': `${BASE}/ar/categories`,
      },
    },
    openGraph: {
      title,
      description,
      url: canonical,
      type: 'website',
    },
  }
}

export default async function CategoriesPage({ params }: Props) {
  const { locale } = await params
  const isRTL = locale === 'ar'

  const lang = isRTL ? 'ar' : 'en'
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 md:py-14">
      <h1 className="text-4xl font-extrabold md:text-5xl">{isRTL ? 'جميع التصنيفات' : 'All categories'}</h1>
      <p className="mt-3 text-lg text-mute">{isRTL ? `${TOOLS.length} أداة مرتبة حسب ما تحتاجه` : `${TOOLS.length} tools, sorted by what you need`}</p>
      <div className="mt-8 divide-y divide-line border-y border-line">
        {CATEGORIES.map((cat) => {
          const tools = getToolsByCategory(cat)
          return (
            <section key={cat} className="grid gap-4 py-7 md:grid-cols-[17rem_1fr]">
              <h2><Link href={`/${locale}#${cat}`} className="flex items-center gap-3 text-xl font-extrabold hover:text-brand"><span className="tool-icon"><ToolIcon slug={cat} /></span>{CATEGORY_INFO[cat][lang]}</Link></h2>
              <ul className="flex flex-wrap gap-2">
                {tools.map((t) => <li key={t.slug}><Link href={`/${locale}/tools/${t.slug}`} className="flex min-h-11 items-center rounded-xl bg-white px-4 text-sm font-semibold ring-1 ring-line transition-colors hover:bg-brand hover:text-white hover:ring-brand">{t.name[lang]}</Link></li>)}
              </ul>
            </section>
          )
        })}
      </div>
    </div>
  )
}
