import ToolCard from '@/components/ToolCard'
import { TOOLS, CATEGORIES, getPopularTools, getToolsByCategory } from '@/lib/tools'

interface Props {
  params: Promise<{ locale: string }>
}

const catLabels: Record<string, { ar: string; en: string; icon: string }> = {
  finance: { ar: 'المال والأعمال', en: 'Finance & Business', icon: '💰' },
  health: { ar: 'الصحة واللياقة', en: 'Health & Fitness', icon: '🏥' },
  islamic: { ar: 'أدوات إسلامية', en: 'Islamic Tools', icon: '🕌' },
  conversion: { ar: 'تحويل الوحدات', en: 'Unit Conversion', icon: '📏' },
  text: { ar: 'أدوات النصوص', en: 'Text Tools', icon: '📝' },
  general: { ar: 'أدوات عامة', en: 'General Tools', icon: '🔧' },
  design: { ar: 'التصميم', en: 'Design', icon: '🎨' },
  math: { ar: 'الرياضيات', en: 'Math', icon: '📊' },
}

export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  const isRTL = locale === 'ar'
  return {
    title: isRTL ? 'أدوات — أكثر من 30 أداة مجانية' : 'Adawat — 30+ Free Tools',
    description: isRTL
      ? 'موقع أدوات مجانية — حاسبات، محولات، ومولدات تساعدك في مهامك اليومية'
      : 'Free tools website — calculators, converters, generators for daily tasks',
  }
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params
  const isRTL = locale === 'ar'
  const popular = getPopularTools()

  return (
    <div className="relative overflow-hidden">
      {/* Animated background blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div
          style={{
            position: 'absolute',
            top: '-20%',
            left: '50%',
            transform: 'translateX(-50%)',
            width: 800,
            height: 800,
            background: 'radial-gradient(circle, rgba(6,182,212,0.06) 0%, transparent 70%)',
            borderRadius: '50%',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: '40%',
            left: '-10%',
            width: 500,
            height: 500,
            background: 'radial-gradient(circle, rgba(59,130,246,0.05) 0%, transparent 70%)',
            borderRadius: '50%',
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12 relative">
        {/* Hero */}
        <div className="text-center mb-14">
          <div
            className="inline-flex items-center gap-2 text-xs px-4 py-1.5 rounded-full mb-6 font-medium"
            style={{
              background: 'rgba(6,182,212,0.08)',
              border: '1px solid rgba(6,182,212,0.2)',
              color: '#06b6d4',
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse inline-block" />
            {isRTL ? `${TOOLS.length}+ أداة مجانية` : `${TOOLS.length}+ Free Tools`}
          </div>

          <h1
            className="text-5xl md:text-7xl font-black mb-4"
            style={{
              background: 'linear-gradient(135deg, #fff 0%, #06b6d4 50%, #3b82f6 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              lineHeight: 1.2,
            }}
          >
            {isRTL ? 'أدوات' : 'Tools'}
          </h1>
          <p className="text-gray-400 text-lg mb-8 max-w-xl mx-auto">
            {isRTL
              ? 'أكثر من 30 أداة مجانية لمهامك اليومية — حاسبات، محولات، ومولدات'
              : 'Over 30 free tools for your daily tasks — calculators, converters, generators'}
          </p>

          {/* Stats */}
          <div className="flex items-center justify-center gap-8 mb-10">
            {[
              { val: `${TOOLS.length}+`, label: isRTL ? 'أداة' : 'Tools' },
              { val: '100%', label: isRTL ? 'مجاناً' : 'Free' },
              { val: '2', label: isRTL ? 'لغة' : 'Languages' },
            ].map(({ val, label }) => (
              <div key={label} className="text-center">
                <div className="text-2xl font-black text-white">{val}</div>
                <div className="text-xs text-gray-500">{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Popular Tools */}
        <section className="mb-14">
          <div className="flex items-center gap-3 mb-6">
            <div
              className="w-1 h-6 rounded-full"
              style={{ background: 'linear-gradient(to bottom, #06b6d4, #3b82f6)' }}
            />
            <h2 className="text-xl font-black text-white">
              {isRTL ? 'الأكثر استخداماً' : 'Most Popular'}
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
            {popular.map(tool => (
              <ToolCard key={tool.slug} tool={tool} locale={locale} />
            ))}
          </div>
        </section>

        {/* All Categories */}
        {CATEGORIES.map(cat => {
          const tools = getToolsByCategory(cat)
          if (!tools.length) return null
          const label = catLabels[cat]
          return (
            <section key={cat} className="mb-12">
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="w-1 h-6 rounded-full"
                  style={{ background: 'linear-gradient(to bottom, #06b6d4, #3b82f6)' }}
                />
                <span className="text-lg">{label.icon}</span>
                <h2 className="text-lg font-black text-white">
                  {isRTL ? label.ar : label.en}
                </h2>
                <span className="text-xs text-gray-600 font-medium">({tools.length})</span>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
                {tools.map(tool => (
                  <ToolCard key={tool.slug} tool={tool} locale={locale} />
                ))}
              </div>
            </section>
          )
        })}
      </div>
    </div>
  )
}
