import { SITE_URL } from '@/lib/site'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Metadata } from 'next'
import { getToolBySlug, getRelatedTools, TOOLS } from '@/lib/tools'
import ToolCard from '@/components/ToolCard'
import ShareButton from '@/components/ShareButton'

const BASE = SITE_URL

// Tool UIs — all client components
import ZakatTool from './tools/ZakatTool'
import VatTool from './tools/VatTool'
import LoanTool from './tools/LoanTool'
import SalaryTool from './tools/SalaryTool'
import DiscountTool from './tools/DiscountTool'
import PercentageTool from './tools/PercentageTool'
import CompoundInterestTool from './tools/CompoundInterestTool'
import TipTool from './tools/TipTool'
import BmiTool from './tools/BmiTool'
import CaloriesTool from './tools/CaloriesTool'
import AgeTool from './tools/AgeTool'
import WaterTool from './tools/WaterTool'
import ZakatGoldTool from './tools/ZakatGoldTool'
import HijriTool from './tools/HijriTool'
import CurrencyTool from './tools/CurrencyTool'
import UnitTool from './tools/UnitTool'
import NumberTool from './tools/NumberTool'
import SizeTool from './tools/SizeTool'
import WordCountTool from './tools/WordCountTool'
import TextCaseTool from './tools/TextCaseTool'
import LoremTool from './tools/LoremTool'
import Base64Tool from './tools/Base64Tool'
import PasswordTool from './tools/PasswordTool'
import QrCodeTool from './tools/QrCodeTool'
import ColorTool from './tools/ColorTool'
import RandomTool from './tools/RandomTool'
import StopwatchTool from './tools/StopwatchTool'
import DateDiffTool from './tools/DateDiffTool'
import SocialSizesTool from './tools/SocialSizesTool'
import UuidTool from './tools/UuidTool'
import RomanTool from './tools/RomanTool'
import HashtagTool from './tools/HashtagTool'
import PromptBuilderTool from './tools/PromptBuilderTool'
import HeadlineTool from './tools/HeadlineTool'
import FreelancerRateTool from './tools/FreelancerRateTool'
import EcommerceFeesTool from './tools/EcommerceFeesTool'
import MacrosTool from './tools/MacrosTool'
import DueDateTool from './tools/DueDateTool'
import DeduplicateTool from './tools/DeduplicateTool'
import NumToWordsTool from './tools/NumToWordsTool'
import WhatsappTool from './tools/WhatsappTool'
import GratuityTool from './tools/GratuityTool'
import SavingsGoalTool from './tools/SavingsGoalTool'
import IdealWeightTool from './tools/IdealWeightTool'
import SleepCalculatorTool from './tools/SleepCalculatorTool'
import HeartRateZonesTool from './tools/HeartRateZonesTool'
import GPACalculatorTool from './tools/GPACalculatorTool'
import ReadingTimeTool from './tools/ReadingTimeTool'
import TaxBracketTool from './tools/TaxBracketTool'
import CurrencyProfitTool from './tools/CurrencyProfitTool'
import AspectRatioTool from './tools/AspectRatioTool'

interface Props {
  params: Promise<{ locale: string; slug: string }>
}

export async function generateStaticParams() {
  const locales = ['ar', 'en']
  return TOOLS.flatMap(tool =>
    locales.map(locale => ({ locale, slug: tool.slug }))
  )
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params
  const tool = getToolBySlug(slug)
  if (!tool) return { title: 'Not Found' }
  const isAr = locale === 'ar'
  const title = isAr ? tool.name.ar : tool.name.en
  const description = isAr ? tool.description.ar : tool.description.en
  const canonical = `${BASE}/${locale}/tools/${slug}`
  return {
    title,
    description,
    keywords: tool.keywords,
    alternates: {
      canonical,
      languages: {
        ar: `${BASE}/ar/tools/${slug}`,
        en: `${BASE}/en/tools/${slug}`,
        'x-default': `${BASE}/ar/tools/${slug}`,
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

const TOOL_COMPONENTS: Record<string, React.ComponentType<{ locale: string }>> = {
  zakat: ZakatTool,
  vat: VatTool,
  loan: LoanTool,
  salary: SalaryTool,
  discount: DiscountTool,
  percentage: PercentageTool,
  'compound-interest': CompoundInterestTool,
  tip: TipTool,
  bmi: BmiTool,
  calories: CaloriesTool,
  age: AgeTool,
  water: WaterTool,
  'zakat-gold': ZakatGoldTool,
  hijri: HijriTool,
  currency: CurrencyTool,
  unit: UnitTool,
  number: NumberTool,
  size: SizeTool,
  'word-count': WordCountTool,
  'text-case': TextCaseTool,
  lorem: LoremTool,
  base64: Base64Tool,
  password: PasswordTool,
  'qr-code': QrCodeTool,
  color: ColorTool,
  random: RandomTool,
  stopwatch: StopwatchTool,
  'date-diff': DateDiffTool,
  'social-sizes': SocialSizesTool,
  uuid: UuidTool,
  roman: RomanTool,
  hashtag: HashtagTool,
  'prompt-builder': PromptBuilderTool,
  headline: HeadlineTool,
  'freelancer-rate': FreelancerRateTool,
  'ecommerce-fees': EcommerceFeesTool,
  macros: MacrosTool,
  'due-date': DueDateTool,
  deduplicate: DeduplicateTool,
  'num-to-words': NumToWordsTool,
  whatsapp: WhatsappTool,
  gratuity: GratuityTool,
  'savings-goal': SavingsGoalTool,
  'ideal-weight': IdealWeightTool,
  'sleep-calculator': SleepCalculatorTool,
  'heart-rate-zones': HeartRateZonesTool,
  'gpa-calculator': GPACalculatorTool,
  'reading-time': ReadingTimeTool,
  'tax-bracket': TaxBracketTool,
  'currency-profit': CurrencyProfitTool,
  'aspect-ratio': AspectRatioTool,
}

export default async function ToolPage({ params }: Props) {
  const { locale, slug } = await params
  const tool = getToolBySlug(slug)
  if (!tool) notFound()

  const isRTL = locale === 'ar'
  const name = isRTL ? tool.name.ar : tool.name.en
  const description = isRTL ? tool.description.ar : tool.description.en
  const related = getRelatedTools(slug, tool.category, 4)

  const ToolComponent = TOOL_COMPONENTS[slug]

  const toolUrl = `${BASE}/${locale}/tools/${slug}`

  const appLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name,
    description,
    url: toolUrl,
    applicationCategory: 'UtilitiesApplication',
    inLanguage: isRTL ? 'ar' : 'en',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    operatingSystem: 'Web Browser',
  }

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: isRTL ? 'الرئيسية' : 'Home', item: `${BASE}/${locale}` },
      { '@type': 'ListItem', position: 2, name: isRTL ? 'التصنيفات' : 'Categories', item: `${BASE}/${locale}/categories` },
      { '@type': 'ListItem', position: 3, name, item: toolUrl },
    ],
  }

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: isRTL ? `ما هي ${name}؟` : `What is the ${name}?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: description,
        },
      },
      {
        '@type': 'Question',
        name: isRTL ? `هل ${name} مجانية؟` : `Is the ${name} free to use?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: isRTL
            ? `نعم، ${name} مجانية بالكامل ولا تحتاج إلى تسجيل أو إنشاء حساب.`
            : `Yes, the ${name} is completely free to use with no registration or account required.`,
        },
      },
      {
        '@type': 'Question',
        name: isRTL ? `كيف أستخدم ${name}؟` : `How do I use the ${name}?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: isRTL
            ? `أدخل البيانات المطلوبة في الحقول المخصصة وستحصل على النتيجة فوراً دون الحاجة إلى أي تحميل أو تثبيت.`
            : `Enter the required data in the designated fields and get instant results — no download or installation needed.`,
        },
      },
    ],
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
        <Link href={`/${locale}`} className="hover:text-cyan-400 transition-colors">
          {isRTL ? 'الرئيسية' : 'Home'}
        </Link>
        <span>/</span>
        <Link href={`/${locale}/categories`} className="hover:text-cyan-400 transition-colors">
          {isRTL ? 'التصنيفات' : 'Categories'}
        </Link>
        <span>/</span>
        <span className="text-gray-300">{name}</span>
      </nav>

      {/* Tool header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2 flex-wrap">
          <span className="text-4xl">{tool.icon}</span>
          <h1 className="text-2xl font-black text-white flex-1">{name}</h1>
          <ShareButton title={name} locale={locale} />
          {tool.popular && (
            <span
              className="text-[11px] px-2 py-0.5 rounded-full font-bold"
              style={{
                background: 'rgba(6,182,212,0.15)',
                color: '#06b6d4',
                border: '1px solid rgba(6,182,212,0.3)',
              }}
            >
              {isRTL ? 'مختارة' : 'Featured'}
            </span>
          )}
          {tool.isNew && (
            <span
              className="text-[11px] px-2 py-0.5 rounded-full font-bold"
              style={{
                background: 'rgba(59,130,246,0.15)',
                color: '#93c5fd',
                border: '1px solid rgba(59,130,246,0.3)',
              }}
            >
              {isRTL ? 'جديد' : 'New'}
            </span>
          )}
        </div>
        <p className="text-gray-400">{description}</p>
      </div>

      {/* Tool UI */}
      <div className="glass rounded-2xl p-6 glow-cyan mb-10">
        {ToolComponent ? (
          <ToolComponent locale={locale} />
        ) : (
          <p className="text-gray-500 text-center py-8">
            {isRTL ? 'الأداة قيد التطوير...' : 'Tool coming soon...'}
          </p>
        )}
      </div>

      {/* Related tools */}
      {related.length > 0 && (
        <section>
          <div className="flex items-center gap-3 mb-5">
            <div
              className="w-1 h-5 rounded-full"
              style={{ background: 'linear-gradient(to bottom, #06b6d4, #3b82f6)' }}
            />
            <h2 className="text-base font-black text-white">
              {isRTL ? 'أدوات مشابهة' : 'Related Tools'}
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {related.map(t => (
              <ToolCard key={t.slug} tool={t} locale={locale} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
