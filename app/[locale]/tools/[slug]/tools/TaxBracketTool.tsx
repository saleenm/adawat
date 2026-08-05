'use client'
import { useState } from 'react'

export default function TaxBracketTool({ locale }: { locale: string }) {
  const isRTL = locale === 'ar'
  const [income, setIncome] = useState('')
  const [country, setCountry] = useState<'us' | 'uk'>('us')
  const [result, setResult] = useState<{ bracket: string; effective: number; tax: number } | null>(null)

  const usBrackets2024 = [
    { min: 0, max: 11600, rate: 0.10 },
    { min: 11600, max: 47150, rate: 0.12 },
    { min: 47150, max: 100525, rate: 0.22 },
    { min: 100525, max: 191950, rate: 0.24 },
    { min: 191950, max: 243725, rate: 0.32 },
    { min: 243725, max: 609350, rate: 0.35 },
    { min: 609350, max: Infinity, rate: 0.37 },
  ]

  const ukBrackets = [
    { min: 0, max: 12570, rate: 0 },
    { min: 12570, max: 50270, rate: 0.20 },
    { min: 50270, max: 125140, rate: 0.40 },
    { min: 125140, max: Infinity, rate: 0.45 },
  ]

  const calculate = () => {
    const inc = parseFloat(income)
    if (!inc || inc <= 0) return

    const brackets = country === 'us' ? usBrackets2024 : ukBrackets
    let totalTax = 0
    let topBracket = ''

    for (const b of brackets) {
      if (inc > b.min) {
        const taxable = Math.min(inc, b.max) - b.min
        totalTax += taxable * b.rate
        if (inc <= b.max || b.max === Infinity) {
          topBracket = `${(b.rate * 100).toFixed(0)}%`
          break
        }
      }
    }

    setResult({ bracket: topBracket, effective: (totalTax / inc) * 100, tax: totalTax })
  }

  return (
    <div className="space-y-5" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="flex gap-2">
        {(['us', 'uk'] as const).map(c => (
          <button key={c} onClick={() => setCountry(c)}
            className="px-4 py-2 rounded-xl text-sm font-bold transition-all"
            style={{ background: country === c ? 'rgba(6,182,212,0.2)' : 'rgba(255,255,255,0.05)', border: `1px solid ${country === c ? 'rgba(6,182,212,0.4)' : 'rgba(255,255,255,0.1)'}`, color: country === c ? '#06b6d4' : '#94a3b8' }}>
            {c === 'us' ? '🇺🇸 US' : '🇬🇧 UK'}
          </button>
        ))}
      </div>
      <div>
        <label className="block text-sm text-gray-400 mb-1">{isRTL ? 'الدخل السنوي' : 'Annual Income'}</label>
        <input type="number" value={income} onChange={e => setIncome(e.target.value)} placeholder="60000"
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white outline-none focus:border-cyan-500/50" />
      </div>
      <button onClick={calculate} className="btn-primary w-full py-3 rounded-xl font-bold">
        {isRTL ? 'احسب الضريبة' : 'Calculate Tax'}
      </button>
      {result && (
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: isRTL ? 'الشريحة' : 'Bracket', value: result.bracket },
            { label: isRTL ? 'الضريبة الفعلية' : 'Effective Rate', value: `${result.effective.toFixed(1)}%` },
            { label: isRTL ? 'إجمالي الضريبة' : 'Total Tax', value: result.tax.toLocaleString('en', { maximumFractionDigits: 0 }) },
          ].map(item => (
            <div key={item.label} className="rounded-xl p-4 text-center" style={{ background: 'rgba(6,182,212,0.08)', border: '1px solid rgba(6,182,212,0.2)' }}>
              <div className="text-xl font-black text-cyan-400">{item.value}</div>
              <div className="text-xs text-gray-400 mt-1">{item.label}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
