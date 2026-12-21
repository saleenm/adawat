import { SITE_URL } from '@/lib/site'
import Link from 'next/link'
import { Metadata } from 'next'
import { CATEGORIES, getToolsByCategory } from '@/lib/tools'

const BASE = SITE_URL

interface Props {
  params: Promise<{ locale: string }>
}

const catData: Record<string, { ar: string; en: string; icon: string; desc: { ar: string; en: string } }> = {
  finance: {
    ar: 'المال والأعمال',
    en: 'Finance & Business',
    icon: '💰',
    desc: { ar: 'حاسبات الزكاة والقروض والضرائب والمزيد', en: 'Zakat, loans, taxes calculators and more' },
  },
  health: {
    ar: 'الصحة واللياقة',
    en: 'Health & Fitness',
    icon: '🏥',
    desc: { ar: 'مؤشر الجسم، السعرات، العمر، وشرب الماء', en: 'BMI, calories, age and water intake calculators' },
  },
  islamic: {
    ar: 'أدوات إسلامية',
    en: 'Islamic Tools',
    icon: '🕌',
    desc: { ar: 'زكاة الذهب والفضة، محول التاريخ الهجري', en: 'Gold zakat and Hijri date converter' },
  },
  conversion: {
    ar: 'تحويل الوحدات',
    en: 'Unit Conversion',
    icon: '📏',
    desc: { ar: 'عملات، وحدات، أرقام، مقاسات', en: 'Currencies, units, numbers, sizes' },
  },
  text: {
    ar: 'أدوات النصوص',
    en: 'Text Tools',
    icon: '📝',
    desc: { ar: 'عداد كلمات، محول حالة، lorem ipsum، Base64', en: 'Word counter, case converter, lorem ipsum, Base64' },
  },
  general: {
    ar: 'أدوات عامة',
    en: 'General Tools',
    icon: '🔧',
    desc: { ar: 'مولد كلمات مرور، QR، UUID، ساعة إيقاف', en: 'Password generator, QR, UUID, stopwatch' },
  },
  design: {
    ar: 'التصميم',
    en: 'Design',
    icon: '🎨',
    desc: { ar: 'محول ألوان، أبعاد السوشيال ميديا', en: 'Color converter, social media image sizes' },
  },
  math: {
    ar: 'الرياضيات',
    en: 'Math',
    icon: '📊',
    desc: { ar: 'نسبة مئوية، أرقام رومانية', en: 'Percentages, Roman numerals' },
  },
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const isAr = locale === 'ar'
  const title = isAr ? 'جميع التصنيفات — أدوات' : 'All Categories — Adawat'
  const description = isAr
    ? 'تصفح أكثر من 54 أداة مجانية مرتبة حسب الفئة — مالية، صحة، إسلامية، تحويل، نصوص، وأكثر'
    : 'Browse 54+ free tools organized by category — finance, health, Islamic, conversion, text and more'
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

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="mb-10">
        <h1
          className="text-3xl font-black mb-2"
          style={{
            background: 'linear-gradient(135deg, #fff, #06b6d4)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          {isRTL ? 'جميع التصنيفات' : 'All Categories'}
        </h1>
        <p className="text-gray-500">
          {isRTL ? 'تصفح أدواتنا حسب الفئة' : 'Browse our tools by category'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {CATEGORIES.map(cat => {
          const data = catData[cat]
          const tools = getToolsByCategory(cat)
          return (
            <Link
              key={cat}
              href={`/${locale}?cat=${cat}#${cat}`}
              className="group glass glass-hover rounded-2xl p-6 transition-all duration-300"
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-200">
                {data.icon}
              </div>
              <h2 className="font-black text-white text-lg mb-1">
                {isRTL ? data.ar : data.en}
              </h2>
              <p className="text-gray-500 text-sm mb-3">
                {isRTL ? data.desc.ar : data.desc.en}
              </p>
              <span
                className="text-xs font-bold px-2 py-1 rounded-full"
                style={{
                  background: 'rgba(6,182,212,0.1)',
                  color: '#06b6d4',
                  border: '1px solid rgba(6,182,212,0.2)',
                }}
              >
                {tools.length} {isRTL ? 'أداة' : 'tools'}
              </span>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
