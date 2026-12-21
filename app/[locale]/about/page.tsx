import { TOOLS, CATEGORIES, getToolsByCategory } from '@/lib/tools'
import Link from 'next/link'

interface Props {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  const isRTL = locale === 'ar'
  return {
    title: isRTL ? 'من نحن' : 'About',
    description: isRTL
      ? 'تعرف على موقع أدوات — أدوات مجانية لمهامك اليومية بدون تسجيل'
      : 'Learn about Adawat — free tools for your daily tasks with no sign-up required',
  }
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params
  const isRTL = locale === 'ar'
  const totalTools = TOOLS.length
  const totalCats = CATEGORIES.length

  const features = [
    {
      icon: '⚡',
      title: { ar: 'سريع بدون انتظار', en: 'Instant & Fast' },
      body: {
        ar: 'جميع الأدوات تعمل مباشرة في متصفحك — لا انتظار، لا تحميل، لا خوادم.',
        en: 'All tools run directly in your browser — no waiting, no loading, no servers.',
      },
    },
    {
      icon: '🔒',
      title: { ar: 'خصوصيتك محمية', en: 'Your Privacy Protected' },
      body: {
        ar: 'لا نحفظ أي بيانات تدخلها. الحسابات تتم في جهازك، ومحول العملات وحده يجلب الأسعار من الإنترنت.',
        en: 'We never store what you enter. Calculations run on your device, and only the currency converter loads rates from the internet.',
      },
    },
    {
      icon: '🆓',
      title: { ar: 'مجاني 100%', en: '100% Free' },
      body: {
        ar: 'لا اشتراكات، لا بطاقات ائتمانية، لا تسجيل. كل الأدوات مجانية.',
        en: 'No subscriptions, no credit cards, no sign-up. Every tool is free.',
      },
    },
    {
      icon: '🌐',
      title: { ar: 'عربي وإنجليزي', en: 'Arabic & English' },
      body: {
        ar: 'واجهة كاملة باللغتين مع دعم RTL، مبنية خصيصاً للمستخدم العربي.',
        en: 'Full bilingual interface with RTL support, built especially for Arabic users.',
      },
    },
    {
      icon: '📱',
      title: { ar: 'متوافق مع الجوال', en: 'Mobile Friendly' },
      body: {
        ar: 'تصميم متجاوب يعمل بشكل مثالي على الهاتف، التابلت، والحاسب.',
        en: 'Responsive design that works perfectly on phone, tablet, and desktop.',
      },
    },
    {
      icon: '🔄',
      title: { ar: 'تحديث مستمر', en: 'Continuously Updated' },
      body: {
        ar: 'نضيف أدوات جديدة باستمرار بناءً على احتياجات المستخدمين.',
        en: 'We continuously add new tools based on user needs.',
      },
    },
  ]

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">

      {/* Hero */}
      <div className="text-center mb-16">
        <h1
          className="text-4xl md:text-5xl font-black mb-4"
        >
          {isRTL ? 'عن أدوات' : 'About Adawat'}
        </h1>
        <p className="text-lg max-w-2xl mx-auto" style={{ color: '#4F5D55', lineHeight: 1.8 }}>
          {isRTL
            ? 'منصة أدوات مجانية على الإنترنت، مصممة للمستخدم العربي، تضم أكثر من 50 أداة عملية لمهامك اليومية — بدون إعلانات مزعجة، بدون تسجيل، بدون أي رسوم.'
            : 'A free online tools platform designed for Arabic users, featuring 50+ practical tools for your daily tasks — no intrusive ads, no sign-up, no fees.'}
        </p>
      </div>

      {/* Features */}
      <div className="mb-16">
        <h2 className="text-2xl font-black text-ink mb-8 text-center">
          {isRTL ? 'لماذا أدوات؟' : 'Why Adawat?'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10">
          {features.map(f => (
            <div
              key={f.title.en}
              className="border-t border-line py-5"
            >
              <div>
                <h3 className="font-black text-ink mb-1">{isRTL ? f.title.ar : f.title.en}</h3>
                <p className="text-sm leading-relaxed" style={{ color: '#4F5D55' }}>
                  {isRTL ? f.body.ar : f.body.en}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div
        className="text-center p-10 rounded-3xl"
        style={{ background: '#DCEBDF' }}
      >
        <h2 className="text-2xl font-black text-ink mb-3">
          {isRTL ? 'ابدأ الآن — مجاناً' : 'Start Now — For Free'}
        </h2>
        <p className="mb-6" style={{ color: '#4F5D55' }}>
          {isRTL ? 'اكتشف جميع الأدوات المتاحة' : 'Discover all available tools'}
        </p>
        <Link href={`/${locale}`} className="btn-primary px-10 py-3.5 text-base inline-block">
          {isRTL ? 'تصفح الأدوات' : 'Browse Tools'}
        </Link>
      </div>
    </div>
  )
}
