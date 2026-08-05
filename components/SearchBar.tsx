'use client'
import { useState, useRef, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { TOOLS } from '@/lib/tools'

export default function SearchBar({ locale }: { locale: string }) {
  const isRTL = locale === 'ar'
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const router = useRouter()
  const ref = useRef<HTMLDivElement>(null)

  const results = query.trim().length > 1
    ? TOOLS.filter(t => {
        const q = query.toLowerCase()
        return (
          t.name.ar.includes(query) ||
          t.name.en.toLowerCase().includes(q) ||
          t.description.ar.includes(query) ||
          t.description.en.toLowerCase().includes(q) ||
          t.keywords.some(k => k.toLowerCase().includes(q))
        )
      }).slice(0, 6)
    : []

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const go = (slug: string) => {
    setQuery('')
    setOpen(false)
    router.push(`/${locale}/tools/${slug}`)
  }

  return (
    <div ref={ref} className="relative w-full max-w-xl mx-auto">
      {/* Input */}
      <div
        className="flex items-center gap-3 px-5 py-4 rounded-2xl transition-all duration-300"
        style={{
          background: 'rgba(255,255,255,0.05)',
          border: open || query ? '1px solid rgba(6,182,212,0.5)' : '1px solid rgba(255,255,255,0.1)',
          boxShadow: open || query ? '0 0 0 4px rgba(6,182,212,0.08), 0 8px 32px rgba(6,182,212,0.15)' : '0 4px 24px rgba(0,0,0,0.3)',
          backdropFilter: 'blur(20px)',
        }}
      >
        <svg width="18" height="18" fill="none" stroke="rgba(6,182,212,0.7)" strokeWidth="2" viewBox="0 0 24 24" style={{ flexShrink: 0 }}>
          <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
        </svg>
        <input
          value={query}
          onChange={e => { setQuery(e.target.value); setOpen(true) }}
          onFocus={() => setOpen(true)}
          placeholder={isRTL ? 'ابحث عن أداة... (زكاة، BMI، QR...)' : 'Search tools... (BMI, QR, password...)'}
          className="flex-1 bg-transparent outline-none text-sm"
          style={{ color: '#e2e8f0', fontFamily: 'var(--font-cairo)' }}
          dir={isRTL ? 'rtl' : 'ltr'}
        />
        {query && (
          <button onClick={() => { setQuery(''); setOpen(false) }} style={{ color: 'rgba(148,163,184,0.6)', flexShrink: 0 }}>
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {/* Dropdown */}
      {open && results.length > 0 && (
        <div
          className="absolute top-full mt-2 w-full rounded-2xl overflow-hidden z-50"
          style={{
            background: 'rgba(8,12,28,0.97)',
            border: '1px solid rgba(6,182,212,0.2)',
            boxShadow: '0 20px 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(6,182,212,0.1)',
            backdropFilter: 'blur(24px)',
          }}
        >
          {results.map((tool, i) => {
            const name = isRTL ? tool.name.ar : tool.name.en
            const desc = isRTL ? tool.description.ar : tool.description.en
            return (
              <button
                key={tool.slug}
                onClick={() => go(tool.slug)}
                className="w-full flex items-center gap-4 px-5 py-3.5 text-start transition-colors duration-150 hover:bg-white/5"
                style={{ borderBottom: i < results.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none' }}
              >
                <span className="text-2xl flex-shrink-0">{tool.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-bold text-white truncate">{name}</div>
                  <div className="text-xs truncate" style={{ color: 'rgba(148,163,184,0.6)' }}>{desc}</div>
                </div>
                <svg width="14" height="14" fill="none" stroke="rgba(6,182,212,0.5)" strokeWidth="2" viewBox="0 0 24 24" style={{ flexShrink: 0 }}>
                  <path d={isRTL ? 'M19 12H5M12 5l-7 7 7 7' : 'M5 12h14M12 5l7 7-7 7'} />
                </svg>
              </button>
            )
          })}
          <div className="px-5 py-2.5 text-center" style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }}>
            <span className="text-xs" style={{ color: 'rgba(148,163,184,0.4)' }}>
              {isRTL ? `${results.length} نتيجة` : `${results.length} result${results.length > 1 ? 's' : ''}`}
            </span>
          </div>
        </div>
      )}

      {open && query.trim().length > 1 && results.length === 0 && (
        <div
          className="absolute top-full mt-2 w-full rounded-2xl px-5 py-6 text-center z-50"
          style={{
            background: 'rgba(8,12,28,0.97)',
            border: '1px solid rgba(255,255,255,0.06)',
            boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
          }}
        >
          <div className="text-2xl mb-2">🔍</div>
          <p className="text-sm" style={{ color: 'rgba(148,163,184,0.6)' }}>
            {isRTL ? 'لا توجد نتائج لـ ' : 'No results for '}<strong className="text-white">"{query}"</strong>
          </p>
        </div>
      )}
    </div>
  )
}
