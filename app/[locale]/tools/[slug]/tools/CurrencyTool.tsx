'use client'
import { useState } from 'react'

// Static approximate exchange rates relative to USD
const RATES: Record<string, { rate: number; symbol: string; nameAr: string; nameEn: string }> = {
  USD: { rate: 1, symbol: '$', nameAr: 'دولار أمريكي', nameEn: 'US Dollar' },
  SAR: { rate: 3.75, symbol: 'ر.س', nameAr: 'ريال سعودي', nameEn: 'Saudi Riyal' },
  AED: { rate: 3.67, symbol: 'د.إ', nameAr: 'درهم إماراتي', nameEn: 'UAE Dirham' },
  EUR: { rate: 0.92, symbol: '€', nameAr: 'يورو', nameEn: 'Euro' },
  GBP: { rate: 0.79, symbol: '£', nameAr: 'جنيه إسترليني', nameEn: 'British Pound' },
  KWD: { rate: 0.31, symbol: 'د.ك', nameAr: 'دينار كويتي', nameEn: 'Kuwaiti Dinar' },
  EGP: { rate: 48.5, symbol: 'ج.م', nameAr: 'جنيه مصري', nameEn: 'Egyptian Pound' },
  JPY: { rate: 149, symbol: '¥', nameAr: 'ين ياباني', nameEn: 'Japanese Yen' },
  CAD: { rate: 1.36, symbol: 'C$', nameAr: 'دولار كندي', nameEn: 'Canadian Dollar' },
  CHF: { rate: 0.88, symbol: 'Fr', nameAr: 'فرنك سويسري', nameEn: 'Swiss Franc' },
  QAR: { rate: 3.64, symbol: 'ر.ق', nameAr: 'ريال قطري', nameEn: 'Qatari Riyal' },
  TRY: { rate: 32.5, symbol: '₺', nameAr: 'ليرة تركية', nameEn: 'Turkish Lira' },
}

export default function CurrencyTool({ locale }: { locale: string }) {
  const isRTL = locale === 'ar'
  const [amount, setAmount] = useState('')
  const [from, setFrom] = useState('USD')
  const [to, setTo] = useState('SAR')
  const [result, setResult] = useState<number | null>(null)

  const convert = () => {
    const a = parseFloat(amount) || 0
    const usd = a / RATES[from].rate
    setResult(usd * RATES[to].rate)
  }

  const swap = () => {
    const temp = from
    setFrom(to)
    setTo(temp)
    setResult(null)
  }

  const currencies = Object.keys(RATES)

  return (
    <div>
      <div className="space-y-4 mb-5">
        <div>
          <label className="tool-label">{isRTL ? 'المبلغ' : 'Amount'}</label>
          <input className="tool-input" type="number" value={amount} onChange={e => setAmount(e.target.value)} placeholder="100" />
        </div>
        <div className="flex gap-3 items-end">
          <div className="flex-1">
            <label className="tool-label">{isRTL ? 'من' : 'From'}</label>
            <select className="tool-select" value={from} onChange={e => setFrom(e.target.value)}>
              {currencies.map(c => (
                <option key={c} value={c}>{c} — {isRTL ? RATES[c].nameAr : RATES[c].nameEn}</option>
              ))}
            </select>
          </div>
          <button
            onClick={swap}
            className="mb-0 px-3 py-3 rounded-xl transition-all"
            style={{ background: 'rgba(6,182,212,0.1)', border: '1px solid rgba(6,182,212,0.2)', color: '#06b6d4' }}
          >
            ⇌
          </button>
          <div className="flex-1">
            <label className="tool-label">{isRTL ? 'إلى' : 'To'}</label>
            <select className="tool-select" value={to} onChange={e => setTo(e.target.value)}>
              {currencies.map(c => (
                <option key={c} value={c}>{c} — {isRTL ? RATES[c].nameAr : RATES[c].nameEn}</option>
              ))}
            </select>
          </div>
        </div>
      </div>
      <button className="btn-primary w-full mb-5" onClick={convert}>{isRTL ? 'حوّل' : 'Convert'}</button>
      {result !== null && (
        <div className="result-box text-center">
          <div className="text-gray-400 text-sm mb-2">
            {amount} {RATES[from].symbol} {from} =
          </div>
          <div className="text-3xl font-black text-cyan-400">
            {result.toFixed(4)} {RATES[to].symbol} {to}
          </div>
          <p className="text-xs text-gray-600 mt-3">{isRTL ? '* أسعار تقريبية، غير مباشرة' : '* Approximate static rates'}</p>
        </div>
      )}
    </div>
  )
}
