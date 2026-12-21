'use client'
import { useState } from 'react'

const ones = ['', 'واحد', 'اثنان', 'ثلاثة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'ثمانية', 'تسعة', 'عشرة', 'أحد عشر', 'اثنا عشر', 'ثلاثة عشر', 'أربعة عشر', 'خمسة عشر', 'ستة عشر', 'سبعة عشر', 'ثمانية عشر', 'تسعة عشر']
const tens = ['', '', 'عشرون', 'ثلاثون', 'أربعون', 'خمسون', 'ستون', 'سبعون', 'ثمانون', 'تسعون']
const hundreds = ['', 'مئة', 'مئتان', 'ثلاثمئة', 'أربعمئة', 'خمسمئة', 'ستمئة', 'سبعمئة', 'ثمانمئة', 'تسعمئة']

function convertGroup(n: number): string {
  if (n === 0) return ''
  if (n < 20) return ones[n]
  if (n < 100) {
    const t = tens[Math.floor(n / 10)]
    const o = ones[n % 10]
    return o ? `${o} و${t}` : t
  }
  const h = hundreds[Math.floor(n / 100)]
  const rest = convertGroup(n % 100)
  return rest ? `${h} و${rest}` : h
}

function numberToArabicWords(n: number, currency = 'ريال'): string {
  if (n === 0) return `صفر ${currency}`
  if (n < 0) return `سالب ${numberToArabicWords(-n, currency)}`

  // Kuwaiti dinars have 1,000 fils; the other currencies have 100 subunits
  const units = currency === 'دينار كويتي' ? 1000 : 100
  const total = Math.round(n * units)
  const intPart = Math.floor(total / units)
  const decPart = total % units

  const billions = Math.floor(intPart / 1_000_000_000)
  const millions = Math.floor((intPart % 1_000_000_000) / 1_000_000)
  const thousands = Math.floor((intPart % 1_000_000) / 1_000)
  const remainder = intPart % 1_000

  const parts: string[] = []
  // Right before the currency the number is in construct form: ألفا ريال، أحد عشر ألف ريال
  const word = (n: number, last: boolean, one: string, few: string) =>
    scale(n, one, last ? `${one}ا` : `${one}ان`, few, last ? one : `${one}اً`)
  if (billions) parts.push(word(billions, !millions && !thousands && !remainder, 'مليار', 'مليارات'))
  if (millions) parts.push(word(millions, !thousands && !remainder, 'مليون', 'ملايين'))
  if (thousands) parts.push(word(thousands, !remainder, 'ألف', 'آلاف'))
  if (remainder) parts.push(convertGroup(remainder))

  let result = `${parts.join(' و') || 'صفر'} ${currency}`
  if (decPart) result += ` و${convertGroup(decPart)} ${SUBUNITS[currency] ?? 'جزء من مئة'}`
  return result
}

/** ألف، ألفان، ثلاثة آلاف، أحد عشر ألفاً، مئة ألف */
function scale(n: number, one: string, two: string, few: string, many: string): string {
  if (n === 1) return one
  if (n === 2) return two
  const r = n % 100
  if (r >= 3 && r <= 10) return `${convertGroup(n)} ${few}`
  if (r >= 11) return `${convertGroup(n)} ${many}`
  return `${convertGroup(n)} ${one}`
}

const SUBUNITS: Record<string, string> = {
  'ريال سعودي': 'هللة', 'درهم إماراتي': 'فلس', 'دينار كويتي': 'فلس', 'جنيه مصري': 'قرش', 'دولار أمريكي': 'سنت', 'يورو': 'سنت',
}

const CURRENCIES = [
  { val: 'ريال سعودي', label: 'ريال سعودي 🇸🇦' },
  { val: 'درهم إماراتي', label: 'درهم إماراتي 🇦🇪' },
  { val: 'دينار كويتي', label: 'دينار كويتي 🇰🇼' },
  { val: 'جنيه مصري', label: 'جنيه مصري 🇪🇬' },
  { val: 'دولار أمريكي', label: 'دولار 🇺🇸' },
  { val: 'يورو', label: 'يورو 🇪🇺' },
]

export default function NumToWordsTool({ locale }: { locale: string }) {
  const isAr = locale === 'ar'
  const [num, setNum] = useState('')
  const [currency, setCurrency] = useState('ريال سعودي')
  const [result, setResult] = useState('')
  const [copied, setCopied] = useState(false)

  const convert = () => {
    const n = parseFloat(num.replace(/,/g, ''))
    if (isNaN(n) || n < 0 || n > 999_999_999_999) return
    setResult(numberToArabicWords(n, currency))
    setCopied(false)
  }

  const copy = () => {
    navigator.clipboard.writeText(result)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="space-y-5">
      <div>
        <label className="block text-sm text-gray-400 mb-2">{isAr ? 'أدخل الرقم' : 'Enter Number'}</label>
        <input className="tool-input text-xl font-bold" type="number" value={num}
          onChange={e => setNum(e.target.value)} placeholder="1540.50" />
      </div>

      <div>
        <label className="block text-sm text-gray-400 mb-2">{isAr ? 'العملة' : 'Currency'}</label>
        <div className="flex flex-wrap gap-2">
          {CURRENCIES.map(c => (
            <button key={c.val} onClick={() => setCurrency(c.val)}
              className="text-xs px-3 py-1.5 rounded-lg font-medium transition-all"
              style={{ background: currency === c.val ? 'linear-gradient(135deg,#06b6d4,#3b82f6)' : 'rgba(255,255,255,0.04)', color: currency === c.val ? '#fff' : '#9ca3af', border: `1px solid ${currency === c.val ? 'transparent' : 'rgba(255,255,255,0.08)'}` }}>
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <button className="btn-primary w-full" onClick={convert}>
        {isAr ? '🔡 حوّل إلى حروف' : '🔡 Convert to Words'}
      </button>

      {result && (
        <div className="result-box">
          <div className="flex items-center justify-between mb-3">
            <span className="text-cyan-400 font-bold text-sm">{isAr ? 'النتيجة (التفقيط)' : 'Result'}</span>
            <button onClick={copy} className="text-xs px-3 py-1.5 rounded-lg font-bold"
              style={{ background: copied ? 'rgba(34,197,94,0.15)' : 'rgba(6,182,212,0.1)', color: copied ? '#4ade80' : '#06b6d4', border: `1px solid ${copied ? 'rgba(34,197,94,0.3)' : 'rgba(6,182,212,0.2)'}` }}>
              {copied ? '✓' : (isAr ? 'نسخ' : 'Copy')}
            </button>
          </div>
          <p className="text-white text-lg font-bold leading-relaxed text-right" dir="rtl">{result}</p>
          <p className="text-xs text-gray-600 mt-3">{isAr ? '💡 انسخ النص واستخدمه مباشرة في الشيكات والفواتير الرسمية' : '💡 Copy and use directly in official checks and invoices'}</p>
        </div>
      )}
    </div>
  )
}
