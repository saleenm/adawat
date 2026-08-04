'use client'
import Link from 'next/link'
import { useState } from 'react'
import { usePathname } from 'next/navigation'

export default function Header({ locale }: { locale: string }) {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const isRTL = locale === 'ar'
  const base = `/${locale}`
  const otherLocale = locale === 'ar' ? 'en' : 'ar'
  const switchPath = pathname.replace(`/${locale}`, `/${otherLocale}`)

  return (
    <header
      style={{
        background: 'rgba(2,4,15,0.85)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(6,182,212,0.1)',
      }}
      className="sticky top-0 z-50"
    >
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href={base} className="flex items-center gap-2 flex-shrink-0">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center text-lg"
            style={{ background: 'linear-gradient(135deg, #06b6d4, #3b82f6)' }}
          >
            🔧
          </div>
          <span
            className="font-black text-lg"
            style={{
              background: 'linear-gradient(135deg, #06b6d4, #93c5fd)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            أدوات
          </span>
        </Link>

        {/* Right actions */}
        <div className="flex items-center gap-3 ms-auto">
          <nav className="hidden md:flex items-center gap-1 text-sm">
            <Link
              href={base}
              className="px-3 py-1.5 text-gray-400 hover:text-cyan-400 transition-colors rounded-lg hover:bg-cyan-500/10"
            >
              {isRTL ? 'الرئيسية' : 'Home'}
            </Link>
            <Link
              href={`${base}/categories`}
              className="px-3 py-1.5 text-gray-400 hover:text-cyan-400 transition-colors rounded-lg hover:bg-cyan-500/10"
            >
              {isRTL ? 'التصنيفات' : 'Categories'}
            </Link>
          </nav>
          <Link
            href={switchPath}
            className="text-xs px-3 py-1.5 rounded-lg border font-bold transition-colors"
            style={{ borderColor: 'rgba(6,182,212,0.3)', color: '#06b6d4' }}
          >
            {otherLocale === 'ar' ? 'عربي' : 'EN'}
          </Link>
          <button className="md:hidden text-gray-400" onClick={() => setOpen(!open)}>
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              {open ? (
                <path d="M18 6L6 18M6 6l12 12" />
              ) : (
                <path d="M3 12h18M3 6h18M3 18h18" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div
          className="md:hidden px-4 pb-4 space-y-2"
          style={{ borderTop: '1px solid rgba(6,182,212,0.1)' }}
        >
          <Link
            href={base}
            onClick={() => setOpen(false)}
            className="block py-2 text-gray-400 hover:text-cyan-400"
          >
            {isRTL ? 'الرئيسية' : 'Home'}
          </Link>
          <Link
            href={`${base}/categories`}
            onClick={() => setOpen(false)}
            className="block py-2 text-gray-400 hover:text-cyan-400"
          >
            {isRTL ? 'التصنيفات' : 'Categories'}
          </Link>
          <Link
            href={switchPath}
            onClick={() => setOpen(false)}
            className="block py-2 text-cyan-400 font-bold"
          >
            {otherLocale === 'ar' ? 'عربي' : 'EN'}
          </Link>
        </div>
      )}
    </header>
  )
}
