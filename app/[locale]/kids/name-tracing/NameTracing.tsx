'use client'
import { useEffect, useMemo, useState } from 'react'

const THEMES = [
  { id: 'coral', main: '#FF6B5B', soft: '#FFF4D6', ar: 'مرجاني', en: 'Coral' },
  { id: 'teal', main: '#1FA598', soft: '#E9FAF7', ar: 'فيروزي', en: 'Teal' },
  { id: 'indigo', main: '#5B6EE1', soft: '#EEF0FF', ar: 'أزرق', en: 'Blue' },
  { id: 'purple', main: '#9B59B6', soft: '#F6EEFA', ar: 'بنفسجي', en: 'Purple' },
]
const SHADES = [
  { id: 'light', color: '#d3d3d3', ar: 'فاتح', en: 'Light' },
  { id: 'medium', color: '#aeaeae', ar: 'متوسط', en: 'Medium' },
]
// The sheet is drawn in millimetres on an A4 page
const LEFT = 16
const RIGHT = 194
const WIDTH = RIGHT - LEFT

export default function NameTracing({ locale }: { locale: string }) {
  const isRTL = locale === 'ar'
  const [name, setName] = useState(isRTL ? 'سارة' : 'Sara')
  const [rows, setRows] = useState(5)
  const [shade, setShade] = useState(SHADES[0])
  const [theme, setTheme] = useState(THEMES[0])
  const [fontsReady, setFontsReady] = useState(false)

  const text = name.trim() || (isRTL ? 'الاسم' : 'Name')
  const arabic = /[\u0600-\u06FF]/.test(text)
  const family = arabic ? 'Scheherazade New' : 'Andika'
  const weight = arabic ? 700 : 400

  useEffect(() => {
    let alive = true
    Promise.all([document.fonts.load(`700 40px "Scheherazade New"`, 'سارة'), document.fonts.load('400 40px "Andika"', 'Sara')])
      .then(() => alive && setFontsReady(true))
    return () => { alive = false }
  }, [])

  // Width of the name at a font size of 1 mm
  const unit = useMemo(() => {
    if (!fontsReady) return text.length * 0.5
    const ctx = document.createElement('canvas').getContext('2d')!
    ctx.font = `${weight} 100px "${family}"`
    return ctx.measureText(text).width / 100
  }, [text, family, weight, fontsReady])

  const blank = 2
  const top = 92
  const gap = (270 - top) / (rows + blank)
  const size = Math.min(gap * (arabic ? 0.84 : 0.8), WIDTH / unit)
  const copies = Math.max(1, Math.min(4, Math.floor((WIDTH + 14) / (unit * size + 14))))
  const titleSize = Math.min(34, 104 / unit)
  const direction = arabic ? 'rtl' : 'ltr'
  const digits = (n: number) => (isRTL ? n.toLocaleString('ar-EG') : String(n))

  const pill = (active: boolean) =>
    `rounded-xl border px-4 py-2 text-sm font-bold transition-colors ${active ? 'border-cyan-400 bg-cyan-500/20 text-white' : 'border-white/10 bg-white/5 text-gray-400 hover:text-white'}`

  return (
    <div className="grid gap-8 md:grid-cols-[300px_1fr]">
      <div className="space-y-6">
        <label className="block">
          <span className="tool-label">{isRTL ? 'الاسم' : 'Name'}</span>
          <input className="tool-input" value={name} maxLength={24} onChange={(e) => setName(e.target.value)} />
        </label>
        <fieldset>
          <legend className="tool-label">{isRTL ? 'أسطر التتبّع' : 'Tracing lines'}</legend>
          <div className="flex flex-wrap gap-2">
            {[3, 4, 5, 6].map((n) => <button key={n} type="button" aria-pressed={rows === n} onClick={() => setRows(n)} className={pill(rows === n)}>{digits(n)}</button>)}
          </div>
        </fieldset>
        <fieldset>
          <legend className="tool-label">{isRTL ? 'لون حروف التتبّع' : 'Letter shade'}</legend>
          <div className="flex flex-wrap gap-2">
            {SHADES.map((s) => <button key={s.id} type="button" aria-pressed={shade.id === s.id} onClick={() => setShade(s)} className={pill(shade.id === s.id)}>{isRTL ? s.ar : s.en}</button>)}
          </div>
        </fieldset>
        <fieldset>
          <legend className="tool-label">{isRTL ? 'لون الورقة' : 'Sheet color'}</legend>
          <div className="flex gap-3">
            {THEMES.map((t) => (
              <button key={t.id} type="button" aria-label={isRTL ? t.ar : t.en} aria-pressed={theme.id === t.id} onClick={() => setTheme(t)}
                className={`h-10 w-10 rounded-full border-4 ${theme.id === t.id ? 'border-white' : 'border-transparent'}`} style={{ background: t.main }} />
            ))}
          </div>
        </fieldset>
        <button type="button" onClick={() => window.print()} className="btn-primary w-full py-3.5 text-base font-black">{isRTL ? 'اطبع الورقة' : 'Print the sheet'}</button>
      </div>

      <svg className="print-sheet w-full rounded-lg bg-white" viewBox="0 0 210 297" role="img" aria-label={isRTL ? `ورقة تتبّع اسم ${text}` : `Tracing sheet for ${text}`}>
        <rect width="210" height="297" fill="#fff" />
        <rect x="6" y="6" width="198" height="285" rx="8" fill="none" stroke={theme.main} strokeWidth="0.8" strokeDasharray="3 2.4" />
        <rect x="12" y="12" width="186" height="58" rx="7" fill={theme.soft} />
        <image href="/kids/owl.webp" x={isRTL ? 20 : 154} y="17" width="36" height="48" />
        <text x={isRTL ? 190 : 20} y="25" direction={isRTL ? 'rtl' : 'ltr'} textAnchor="start" fontSize="6" fontWeight="800" fill="#555" fontFamily="'Cairo Variable', sans-serif">
          {isRTL ? 'أتتبّع اسمي وأكتبه' : 'I trace and write my name'}
        </text>
        <text x={isRTL ? 126 : 84} y="56" direction={direction} textAnchor="middle" fontSize={titleSize} fontWeight={weight} fill={theme.main} fontFamily={`"${family}"`}>{text}</text>

        {Array.from({ length: rows + blank }, (_, i) => {
          const base = top + gap * i + gap * (arabic ? 0.56 : 0.62)
          return (
            <g key={i}>
              <line x1={LEFT} x2={RIGHT} y1={base} y2={base} stroke="#8a8a8a" strokeWidth="0.35" />
              <line x1={LEFT} x2={RIGHT} y1={base - size * (arabic ? 0.42 : 0.72)} y2={base - size * (arabic ? 0.42 : 0.72)} stroke="#c9c9c9" strokeWidth="0.25" strokeDasharray="1.6 1.6" />
              {i < rows && Array.from({ length: copies }, (_, c) => (
                <text key={c} x={LEFT + (WIDTH / copies) * (c + 0.5)} y={base} direction={direction} textAnchor="middle" fontSize={size} fontWeight={weight} fill={shade.color} fontFamily={`"${family}"`}>{text}</text>
              ))}
            </g>
          )
        })}
        <text x="105" y="284" textAnchor="middle" fontSize="3.6" fill="#999" fontFamily="'Cairo Variable', sans-serif">{isRTL ? 'بستان المعرفة · adawat.saleenm.workers.dev' : 'Bustan Al-Maarifa · adawat.saleenm.workers.dev'}</text>
      </svg>
    </div>
  )
}
