'use client'
import Link from 'next/link'
import { useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { TOOLS } from '@/lib/tools'

export default function Header({ locale }: { locale: string }) {
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const pathname = usePathname()
  const router = useRouter()
  const isRTL = locale === 'ar'
  const base = `/${locale}`
  const otherLocale = locale === 'ar' ? 'en' : 'ar'
  const switchPath = pathname.replace(`/${locale}`, `/${otherLocale}`)

  const searchResults = search.trim().length > 1
    ? TOOLS.filter(t => {
        const q = search.toLowerCase()
        return t.name.ar.includes(search) || t.name.en.toLowerCase().includes(q) || t.keywords.some(k => k.toLowerCase().includes(q))
      }).slice(0, 5)
    : []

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
        <div className="flex items-center gap-2 ms-auto">
          <nav className="hidden md:flex items-center gap-1 text-sm">
            <Link href={base} className="px-3 py-1.5 text-gray-400 hover:text-cyan-400 transition-colors rounded-lg hover:bg-cyan-500/10">
              {isRTL ? 'الرئيسية' : 'Home'}
            </Link>
            <Link href={`${base}/categories`} className="px-3 py-1.5 text-gray-400 hover:text-cyan-400 transition-colors rounded-lg hover:bg-cyan-500/10">
              {isRTL ? 'التصنيفات' : 'Categories'}
            </Link>
            <Link href={`${base}/kids`} className="px-3 py-1.5 text-gray-400 hover:text-cyan-400 transition-colors rounded-lg hover:bg-cyan-500/10">
              {isRTL ? 'أوراق الأطفال' : 'Kids'}
            </Link>
          </nav>

          {/* Header search */}
          <div className="relative hidden md:block">
            <div
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl cursor-pointer transition-all duration-200"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}
              onClick={() => setSearchOpen(true)}
            >
              <svg width="14" height="14" fill="none" stroke="rgba(148,163,184,0.6)" strokeWidth="2" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
              </svg>
              {!searchOpen ? (
                <span className="text-xs" style={{ color: 'rgba(148,163,184,0.5)' }}>{isRTL ? 'بحث...' : 'Search...'}</span>
              ) : (
                <input
                  autoFocus
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  onBlur={() => setTimeout(() => { setSearchOpen(false); setSearch('') }, 150)}
                  className="bg-transparent outline-none text-xs w-32"
                  style={{ color: '#e2e8f0', fontFamily: 'var(--font-cairo)' }}
                  placeholder={isRTL ? 'ابحث...' : 'Search...'}
                  dir={isRTL ? 'rtl' : 'ltr'}
                />
              )}
            </div>
            {searchOpen && searchResults.length > 0 && (
              <div
                className="absolute top-full mt-1 w-64 rounded-xl overflow-hidden z-50"
                style={{ background: 'rgba(8,12,28,0.98)', border: '1px solid rgba(6,182,212,0.2)', boxShadow: '0 16px 48px rgba(0,0,0,0.6)' }}
              >
                {searchResults.map((t, i) => (
                  <button
                    key={t.slug}
                    onMouseDown={() => { router.push(`/${locale}/tools/${t.slug}`); setSearchOpen(false); setSearch('') }}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-start hover:bg-white/5 transition-colors"
                    style={{ borderBottom: i < searchResults.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none' }}
                  >
                    <span className="text-lg">{t.icon}</span>
                    <span className="text-xs font-bold text-white">{isRTL ? t.name.ar : t.name.en}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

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
            href={`${base}/kids`}
            onClick={() => setOpen(false)}
            className="block py-2 text-gray-400 hover:text-cyan-400"
          >
            {isRTL ? 'أوراق الأطفال' : 'Kids'}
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
