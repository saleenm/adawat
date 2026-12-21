import Link from 'next/link'

export default function Footer({ locale }: { locale: string }) {
  const isRTL = locale === 'ar'
  const base = `/${locale}`
  return (
    <footer
      className="mt-20 border-t"
      style={{ borderColor: 'rgba(6,182,212,0.1)', background: '#010208' }}
    >
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xl">🔧</span>
            <span
              className="font-black"
              style={{
                background: 'linear-gradient(135deg, #06b6d4, #93c5fd)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              أدوات
            </span>
            <span className="text-gray-600 text-sm">
              — {isRTL ? 'أدوات مجانية لمهامك اليومية' : 'Free tools for your daily tasks'}
            </span>
          </div>
          <div className="flex items-center gap-4 text-xs text-gray-600">
            <Link href={`${base}/kids`} className="hover:text-cyan-400 transition-colors">
              {isRTL ? 'أوراق الأطفال' : 'Kids worksheets'}
            </Link>
            <Link href={`${base}/about`} className="hover:text-cyan-400 transition-colors">
              {isRTL ? 'من نحن' : 'About'}
            </Link>
            <Link href={`${base}/privacy`} className="hover:text-cyan-400 transition-colors">
              {isRTL ? 'الخصوصية' : 'Privacy'}
            </Link>
            <span>© {new Date().getFullYear()} أدوات</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
