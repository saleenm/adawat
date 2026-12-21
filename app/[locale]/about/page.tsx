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
        <div
          className="inline-flex items-center justify-center w-20 h-20 rounded-2xl text-4xl mb-6"
          style={{ background: 'linear-gradient(135deg, rgba(6,182,212,0.2), rgba(59,130,246,0.15))', border: '1px solid rgba(6,182,212,0.3)' }}
        >
          🔧
        </div>
        <h1
          className="text-4xl md:text-5xl font-black mb-4"
          style={{ background: 'linear-gradient(135deg, #fff 0%, #67e8f9 50%, #818cf8 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
        >
          {isRTL ? 'عن أدوات' : 'About Adawat'}
        </h1>
        <p className="text-lg max-w-2xl mx-auto" style={{ color: 'rgba(148,163,184,0.85)', lineHeight: 1.8 }}>
          {isRTL
            ? 'منصة أدوات مجانية على الإنترنت، مصممة للمستخدم العربي، تضم أكثر من 40 أداة عملية لمهامك اليومية — بدون إعلانات مزعجة، بدون تسجيل، بدون أي رسوم.'
            : 'A free online tools platform designed for Arabic users, featuring 40+ practical tools for your daily tasks — no intrusive ads, no sign-up, no fees.'}
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
        {[
          { val: `${totalTools}+`, label: { ar: 'أداة مجانية', en: 'Free Tools' } },
          { val: `${totalCats}`, label: { ar: 'تصنيف', en: 'Categories' } },
          { val: '2', label: { ar: 'لغة', en: 'Languages' } },
          { val: '0', label: { ar: 'تسجيل مطلوب', en: 'Sign-up Required' } },
        ].map(s => (
          <div
            key={s.label.ar}
            className="text-center p-5 rounded-2xl"
            style={{ background: 'rgba(6,182,212,0.05)', border: '1px solid rgba(6,182,212,0.12)' }}
          >
            <div
              className="text-3xl font-black mb-1"
              style={{ background: 'linear-gradient(135deg, #fff, #06b6d4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
            >
              {s.val}
            </div>
            <div className="text-sm" style={{ color: 'rgba(148,163,184,0.7)' }}>{isRTL ? s.label.ar : s.label.en}</div>
          </div>
        ))}
      </div>

      {/* Features */}
      <div className="mb-16">
        <h2 className="text-2xl font-black text-white mb-8 text-center">
          {isRTL ? 'لماذا أدوات؟' : 'Why Adawat?'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {features.map(f => (
            <div
              key={f.title.en}
              className="flex gap-4 p-5 rounded-2xl"
              style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.06)' }}
            >
              <span className="text-2xl flex-shrink-0 mt-0.5">{f.icon}</span>
              <div>
                <h3 className="font-black text-white mb-1">{isRTL ? f.title.ar : f.title.en}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'rgba(148,163,184,0.7)' }}>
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
        style={{ background: 'linear-gradient(135deg, rgba(6,182,212,0.08), rgba(59,130,246,0.06))', border: '1px solid rgba(6,182,212,0.18)' }}
      >
        <h2 className="text-2xl font-black text-white mb-3">
          {isRTL ? 'ابدأ الآن — مجاناً' : 'Start Now — For Free'}
        </h2>
        <p className="mb-6" style={{ color: 'rgba(148,163,184,0.7)' }}>
          {isRTL ? 'اكتشف جميع الأدوات المتاحة' : 'Discover all available tools'}
        </p>
        <Link href={`/${locale}`} className="btn-primary px-10 py-3.5 text-base inline-block">
          {isRTL ? '🚀 تصفح الأدوات' : '🚀 Browse Tools'}
        </Link>
      </div>
    </div>
  )
}
