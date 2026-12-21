'use client'
import { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ViewTransition } from 'react'
import { Delete, Search } from 'lucide-react'
import { evaluate, format } from '@/lib/calc'
import { searchTools } from '@/lib/search'
import { getToolBySlug, KEY_TOOLS } from '@/lib/tools'
import Digits from './Digits'
import ToolIcon from './ToolIcon'

const DEMOS = {
  ar: ['15% من 230', '4500 + 15%', 'خصم 30% من 249', '12000 / 12'],
  en: ['15% of 230', '4500 + 15%', 'off 30% of 249', '12000 / 12'],
}
const SHORT: Record<string, { ar: string; en: string }> = {
  vat: { ar: 'الضريبة', en: 'VAT' }, zakat: { ar: 'الزكاة', en: 'Zakat' }, gratuity: { ar: 'نهاية الخدمة', en: 'End of service' }, loan: { ar: 'الأقساط', en: 'Loan' },
  percentage: { ar: 'النسبة', en: 'Percent' }, currency: { ar: 'العملات', en: 'Currency' }, hijri: { ar: 'الهجري', en: 'Hijri' }, 'qr-code': { ar: 'رمز QR', en: 'QR code' },
}

export default function SmartCalculator({ locale }: { locale: string }) {
  const lang = locale === 'ar' ? 'ar' : 'en'
  const ar = lang === 'ar'
  const router = useRouter()
  const box = useRef<HTMLDivElement>(null)
  const [text, setText] = useState('')
  const [touched, setTouched] = useState(false)
  const [demo, setDemo] = useState(0)

  // The examples run only while nobody is typing and the calculator is on screen.
  useEffect(() => {
    if (touched || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let seen = true
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting })
    if (box.current) io.observe(box.current)
    const timer = setInterval(() => { if (seen && !document.hidden) setDemo((d) => (d + 1) % DEMOS[lang].length) }, 3200)
    return () => { clearInterval(timer); io.disconnect() }
  }, [touched, lang])

  const shown = touched ? text : DEMOS[lang][demo]
  const result = useMemo(() => evaluate(shown), [shown])
  const found = useMemo(() => (touched && result === null ? searchTools(text, 4) : []), [touched, text, result])
  const nothing = touched && text.trim().length > 1 && result === null && !found.length

  return (
    <div ref={box} className="calc">
      <form className="calc-screen" onSubmit={(e) => { e.preventDefault(); if (found[0]) router.push(`/${locale}/tools/${found[0].slug}`) }}>
        <label htmlFor="smart" className="sr-only">{ar ? 'اكتب عملية حسابية أو اسم أداة' : 'Type a sum or a tool name'}</label>
        <div className="flex items-center gap-3">
          <Search size={20} className="shrink-0 opacity-70" aria-hidden />
          <input id="smart" dir={text ? 'auto' : ar ? 'rtl' : 'ltr'} autoComplete="off" value={text} onFocus={() => setTouched(true)} onChange={(e) => { setTouched(true); setText(e.target.value) }}
            placeholder={touched ? (ar ? 'عملية حسابية أو اسم أداة' : 'A sum or a tool name') : shown}
            className="min-w-0 flex-1 bg-transparent py-1 text-lg outline-none sm:text-xl" />
          {text && <button type="button" aria-label={ar ? 'مسح' : 'Clear'} onClick={() => setText('')} className="grid size-11 shrink-0 place-items-center rounded-lg hover:bg-white/10"><Delete size={20} /></button>}
        </div>
        <div className="calc-out" aria-live="polite">
          {result !== null && <><span className="opacity-60">=</span><Digits value={format(result)} /></>}
          {result === null && !found.length && !nothing && <span className="text-2xl opacity-45 sm:text-3xl">0</span>}
          {nothing && <span className="text-base">{ar ? 'لم نجد أداة بهذا الاسم. جرّب كلمة أقصر.' : 'No tool matches. Try a shorter word.'}</span>}
          {found.length > 0 && (
            <ul className="w-full">
              {found.map((t) => (
                <li key={t.slug}><Link href={`/${locale}/tools/${t.slug}`} className="flex min-h-11 items-center gap-3 rounded-lg px-2 text-base hover:bg-white/10"><ToolIcon slug={t.slug} size={18} />{t.name[lang]}</Link></li>
              ))}
            </ul>
          )}
        </div>
      </form>
      <nav aria-label={ar ? 'أدوات سريعة' : 'Quick tools'} className="grid grid-cols-4 gap-2.5 sm:gap-3">
        {KEY_TOOLS.filter((s) => getToolBySlug(s)).map((s) => (
          <Link key={s} href={`/${locale}/tools/${s}`} className="key">
            <ViewTransition name={`tool-${s}`} share="morph" default="none"><span className="grid"><ToolIcon slug={s} size={24} /></span></ViewTransition>
            <span className="text-center text-[13px] font-bold leading-tight sm:text-sm">{SHORT[s][lang]}</span>
          </Link>
        ))}
      </nav>
    </div>
  )
}
