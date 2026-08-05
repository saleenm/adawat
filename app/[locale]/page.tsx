import ToolCard from '@/components/ToolCard'
import SearchBar from '@/components/SearchBar'
import { TOOLS, CATEGORIES, getPopularTools, getToolsByCategory } from '@/lib/tools'

interface Props {
  params: Promise<{ locale: string }>
}

const catLabels: Record<string, { ar: string; en: string; icon: string }> = {
  finance:    { ar: 'المال والأعمال',   en: 'Finance & Business', icon: '💰' },
  health:     { ar: 'الصحة واللياقة',  en: 'Health & Fitness',   icon: '🏥' },
  islamic:    { ar: 'أدوات إسلامية',   en: 'Islamic Tools',      icon: '🕌' },
  conversion: { ar: 'تحويل الوحدات',  en: 'Unit Conversion',    icon: '📏' },
  text:       { ar: 'أدوات النصوص',    en: 'Text Tools',         icon: '📝' },
  general:    { ar: 'أدوات عامة',      en: 'General Tools',      icon: '🔧' },
  design:     { ar: 'التصميم',         en: 'Design',             icon: '🎨' },
  math:       { ar: 'الرياضيات',       en: 'Math',               icon: '📊' },
}

export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  const isRTL = locale === 'ar'
  return {
    title: isRTL ? 'أدوات — أكثر من 40 أداة مجانية' : 'Adawat — 40+ Free Tools',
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
    <div className="relative">

      {/* ===== HERO ===== */}
      <section className="relative min-h-[88vh] flex items-center justify-center overflow-hidden hero-grid">

        {/* Deep background orbs */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {/* Main top glow */}
          <div
            className="absolute animate-float"
            style={{
              top: '-15%', left: '50%', transform: 'translateX(-50%)',
              width: 900, height: 900,
              background: 'radial-gradient(circle, rgba(6,182,212,0.13) 0%, rgba(59,130,246,0.07) 40%, transparent 70%)',
              borderRadius: '50%',
              filter: 'blur(1px)',
            }}
          />
          {/* Left blue orb */}
          <div
            className="absolute animate-float2"
            style={{
              top: '20%', left: '-5%',
              width: 500, height: 500,
              background: 'radial-gradient(circle, rgba(59,130,246,0.1) 0%, transparent 65%)',
              borderRadius: '50%',
            }}
          />
          {/* Right purple orb */}
          <div
            className="absolute animate-float"
            style={{
              top: '30%', right: '-5%',
              width: 400, height: 400,
              background: 'radial-gradient(circle, rgba(139,92,246,0.09) 0%, transparent 65%)',
              borderRadius: '50%',
              animationDelay: '2s',
            }}
          />
          {/* Bottom glow */}
          <div
            className="absolute"
            style={{
              bottom: '-10%', left: '30%',
              width: 600, height: 300,
              background: 'radial-gradient(ellipse, rgba(6,182,212,0.06) 0%, transparent 70%)',
            }}
          />
          {/* Decorative spinning ring */}
          <div
            className="absolute opacity-10"
            style={{
              top: '10%', right: '10%',
              width: 240, height: 240,
              border: '1px solid rgba(6,182,212,0.5)',
              borderRadius: '50%',
              animation: 'spin-slow 20s linear infinite',
            }}
          />
          <div
            className="absolute opacity-6"
            style={{
              top: '13%', right: '13%',
              width: 180, height: 180,
              border: '1px solid rgba(139,92,246,0.4)',
              borderRadius: '50%',
              animation: 'spin-slow 15s linear infinite reverse',
            }}
          />
        </div>

        {/* Hero content */}
        <div className="relative text-center px-4 max-w-4xl mx-auto">

          {/* Badge */}
          <div className="animate-badge flex justify-center mb-7">
            <div
              className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full text-sm font-bold"
              style={{
                background: 'rgba(6,182,212,0.08)',
                border: '1px solid rgba(6,182,212,0.22)',
                color: '#22d3ee',
                backdropFilter: 'blur(12px)',
              }}
            >
              <span
                className="w-2 h-2 rounded-full animate-pulse-glow"
                style={{ background: '#06b6d4', boxShadow: '0 0 8px #06b6d4' }}
              />
              {isRTL ? `${TOOLS.length}+ أداة مجانية • بدون تسجيل` : `${TOOLS.length}+ Free Tools • No Sign-up`}
            </div>
          </div>

          {/* Main title */}
          <h1
            className="animate-fade-up font-black mb-5 leading-none"
            style={{ fontSize: 'clamp(4rem, 12vw, 8rem)' }}
          >
            <span className="gradient-text-shimmer">
              {isRTL ? 'أدوات' : 'Adawat'}
            </span>
          </h1>

          {/* Subtitle */}
          <p
            className="animate-fade-up-1 text-lg md:text-xl mb-10 mx-auto max-w-lg"
            style={{ color: 'rgba(148,163,184,0.9)', lineHeight: 1.8 }}
          >
            {isRTL
              ? 'أكثر من 40 أداة مجانية لمهامك اليومية — حاسبات، محولات، ومولدات'
              : 'Over 40 free tools for your daily tasks — calculators, converters & generators'}
          </p>

          {/* Stats row */}
          <div className="animate-fade-up-2 flex items-center justify-center gap-6 md:gap-12 mb-10 flex-wrap">
            {[
              { val: `${TOOLS.length}+`, label: isRTL ? 'أداة' : 'Tools', icon: '🔧' },
              { val: '100%', label: isRTL ? 'مجاناً' : 'Free', icon: '✨' },
              { val: '2', label: isRTL ? 'لغة' : 'Languages', icon: '🌐' },
              { val: '0', label: isRTL ? 'تسجيل' : 'Sign-up', icon: '🚀' },
            ].map(({ val, label, icon }) => (
              <div key={label} className="text-center">
                <div className="text-2xl mb-1">{icon}</div>
                <div
                  className="text-2xl font-black"
                  style={{ background: 'linear-gradient(135deg, #fff, #67e8f9)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
                >
                  {val}
                </div>
                <div className="text-xs mt-0.5" style={{ color: 'rgba(148,163,184,0.6)' }}>{label}</div>
              </div>
            ))}
          </div>

          {/* Search bar */}
          <div className="animate-fade-up-3 w-full max-w-xl mx-auto mb-6">
            <SearchBar locale={locale} />
          </div>

          {/* CTA buttons */}
          <div className="animate-fade-up-3 flex flex-wrap items-center justify-center gap-3">
            <a href="#popular" className="btn-primary text-base px-8 py-3.5">
              {isRTL ? '🚀 ابدأ الآن' : '🚀 Get Started'}
            </a>
            <a href={`/${locale}/categories`} className="btn-secondary text-base px-8 py-3.5">
              {isRTL ? 'تصفح التصنيفات' : 'Browse Categories'}
            </a>
          </div>
        </div>

        {/* Bottom fade */}
        <div
          className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
          style={{ background: 'linear-gradient(to bottom, transparent, #02040f)' }}
        />
      </section>

      {/* ===== TOOLS SECTIONS ===== */}
      <div className="max-w-7xl mx-auto px-4 pb-20">

        {/* Popular */}
        <section id="popular" className="mb-16 scroll-mt-20">
          <div className="flex items-center gap-3 mb-7">
            <div className="section-bar" />
            <h2 className="text-xl font-black text-white">{isRTL ? '⚡ الأكثر استخداماً' : '⚡ Most Popular'}</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {popular.map(tool => (
              <ToolCard key={tool.slug} tool={tool} locale={locale} />
            ))}
          </div>
        </section>

        {/* Divider */}
        <div
          className="mb-16 h-px"
          style={{ background: 'linear-gradient(to right, transparent, rgba(6,182,212,0.2), transparent)' }}
        />

        {/* All Categories */}
        {CATEGORIES.map(cat => {
          const tools = getToolsByCategory(cat)
          if (!tools.length) return null
          const label = catLabels[cat]
          return (
            <section key={cat} className="mb-14">
              <div className="flex items-center gap-3 mb-6">
                <div className="section-bar" />
                <span className="text-xl">{label.icon}</span>
                <h2 className="text-lg font-black text-white">{isRTL ? label.ar : label.en}</h2>
                <span
                  className="text-xs font-bold px-2 py-0.5 rounded-full"
                  style={{ background: 'rgba(6,182,212,0.08)', color: 'rgba(6,182,212,0.7)', border: '1px solid rgba(6,182,212,0.15)' }}
                >
                  {tools.length}
                </span>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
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
