import { TOOLS } from '@/lib/tools'

interface Props {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  return {
    title: locale === 'ar' ? 'من نحن' : 'About',
  }
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params
  const isRTL = locale === 'ar'

  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <div className="text-5xl mb-4">🔧</div>
        <h1
          className="text-4xl font-black mb-3"
          style={{
            background: 'linear-gradient(135deg, #fff, #06b6d4)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          {isRTL ? 'عن أدوات' : 'About Adawat'}
        </h1>
        <p className="text-gray-400 text-lg">
          {isRTL ? 'أدوات مجانية لكل مهامك اليومية' : 'Free tools for all your daily tasks'}
        </p>
      </div>

      <div className="space-y-6">
        {[
          {
            icon: '🎯',
            title: isRTL ? 'مهمتنا' : 'Our Mission',
            body: isRTL
              ? 'نهدف إلى توفير أدوات مجانية، سريعة، وسهلة الاستخدام تساعدك في مهامك اليومية — دون الحاجة إلى تسجيل أو اشتراك.'
              : 'We aim to provide free, fast, and easy-to-use tools for your daily tasks — no registration or subscription needed.',
          },
          {
            icon: '⚡',
            title: isRTL ? 'ماذا نقدم؟' : 'What We Offer',
            body: isRTL
              ? `أكثر من ${TOOLS.length} أداة مجانية تشمل: حاسبات مالية (زكاة، قروض، ضرائب)، أدوات صحية (BMI، سعرات، عمر)، محولات (عملات، وحدات، ألوان)، أدوات نصوص، ومولدات (كلمات مرور، QR، UUID).`
              : `Over ${TOOLS.length} free tools including: financial calculators (zakat, loans, taxes), health tools (BMI, calories, age), converters (currencies, units, colors), text tools, and generators (passwords, QR, UUID).`,
          },
          {
            icon: '🔒',
            title: isRTL ? 'الخصوصية أولاً' : 'Privacy First',
            body: isRTL
              ? 'جميع الحسابات تتم في متصفحك مباشرةً. لا نحفظ أي بيانات ولا نشاركها مع أي طرف ثالث.'
              : 'All calculations happen directly in your browser. We never store or share any of your data.',
          },
          {
            icon: '🌍',
            title: isRTL ? 'متعدد اللغات' : 'Multilingual',
            body: isRTL
              ? 'الموقع متاح باللغتين العربية والإنجليزية مع دعم كامل للاتجاه RTL.'
              : 'The website is available in Arabic and English with full RTL support.',
          },
        ].map(item => (
          <div key={item.title} className="glass rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-2xl">{item.icon}</span>
              <h2 className="text-lg font-black text-white">{item.title}</h2>
            </div>
            <p className="text-gray-400 leading-relaxed">{item.body}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
