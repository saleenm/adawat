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

  const intPart = Math.floor(n)
  const decPart = Math.round((n - intPart) * 100)

  const billions = Math.floor(intPart / 1_000_000_000)
  const millions = Math.floor((intPart % 1_000_000_000) / 1_000_000)
  const thousands = Math.floor((intPart % 1_000_000) / 1_000)
  const remainder = intPart % 1_000

  const parts: string[] = []
  if (billions) parts.push(`${convertGroup(billions)} مليار`)
  if (millions) parts.push(`${convertGroup(millions)} مليون`)
  if (thousands) parts.push(`${convertGroup(thousands)} ألف`)
  if (remainder) parts.push(convertGroup(remainder))

  let result = parts.join(' و') + ` ${currency}`
  if (decPart) result += ` و${convertGroup(decPart)} هللة`
  return result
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
