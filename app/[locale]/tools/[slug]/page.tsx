import { SITE_URL } from '@/lib/site'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Metadata } from 'next'
import { getToolBySlug, getRelatedTools, TOOLS } from '@/lib/tools'
import { ViewTransition } from 'react'
import ToolIcon from '@/components/ToolIcon'
import RememberTool from '@/components/RememberTool'
import { CATEGORY_INFO } from '@/lib/categories'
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
    <div className="mx-auto max-w-6xl px-4 py-6 md:py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <RememberTool slug={slug} />

      <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div>
          <nav aria-label={isRTL ? 'المسار' : 'Breadcrumb'} className="mb-3 flex items-center gap-2 text-sm text-mute">
            <Link href={`/${locale}`} className="flex min-h-11 items-center hover:text-brand">{isRTL ? 'الرئيسية' : 'Home'}</Link>
            <span aria-hidden>/</span>
            <Link href={`/${locale}#${tool.category}`} className="flex min-h-11 items-center hover:text-brand">{CATEGORY_INFO[tool.category][isRTL ? 'ar' : 'en']}</Link>
          </nav>
          <header className="mb-6 flex flex-wrap items-start gap-4">
            <ViewTransition name={`tool-${slug}`} share="morph" default="none">
              <span className="grid size-16 shrink-0 place-items-center rounded-2xl bg-brand text-white"><ToolIcon slug={slug} size={32} /></span>
            </ViewTransition>
            <div className="min-w-0 flex-1 basis-56">
              <h1 className="text-3xl font-extrabold leading-snug md:text-4xl">{name}</h1>
              <p className="mt-1 leading-relaxed text-mute">{description}</p>
            </div>
            <ShareButton title={name} locale={locale} />
          </header>
          <div className="panel">{ToolComponent && <ToolComponent locale={locale} />}</div>
        </div>
        {related.length > 0 && (
          <aside className="lg:pt-14">
            <h2 className="mb-2 px-3 text-lg font-extrabold">{isRTL ? 'أدوات قريبة منها' : 'Related tools'}</h2>
            {related.map((t) => <ToolCard key={t.slug} tool={t} locale={locale} />)}
          </aside>
        )}
      </div>
    </div>
  )
}
