'use client'
import { useState } from 'react'

export default function TaxBracketTool({ locale }: { locale: string }) {
  const isRTL = locale === 'ar'
  const [income, setIncome] = useState('')
  const [country, setCountry] = useState<'us' | 'uk'>('us')
  const [result, setResult] = useState<{ bracket: string; effective: number; tax: number } | null>(null)

  // US: 2026 rates for a single filer (IRS Rev. Proc. 2025-32), applied after
  // the standard deduction. UK: England, Wales and Northern Ireland, 2026/27.
  const usBrackets = [
    { min: 0, max: 12400, rate: 0.10 },
    { min: 12400, max: 50400, rate: 0.12 },
    { min: 50400, max: 105700, rate: 0.22 },
    { min: 105700, max: 201775, rate: 0.24 },
    { min: 201775, max: 256225, rate: 0.32 },
    { min: 256225, max: 640600, rate: 0.35 },
    { min: 640600, max: Infinity, rate: 0.37 },
  ]
  const ukBrackets = [
    { min: 0, max: 37700, rate: 0.20 },
    { min: 37700, max: 125140, rate: 0.40 },
    { min: 125140, max: Infinity, rate: 0.45 },
  ]
  // The UK allowance shrinks by £1 for every £2 earned above £100,000
  const allowance = (inc: number) => country === 'us' ? 16100 : Math.max(0, 12570 - Math.max(0, inc - 100000) / 2)

  const calculate = () => {
    const inc = parseFloat(income)
    if (!inc || inc <= 0) return

    const taxable = Math.max(0, inc - allowance(inc))
    let totalTax = 0
    let topBracket = '0%'
    for (const b of country === 'us' ? usBrackets : ukBrackets) {
      if (taxable <= b.min) break
      totalTax += (Math.min(taxable, b.max) - b.min) * b.rate
      topBracket = `${(b.rate * 100).toFixed(0)}%`
    }

    setResult({ bracket: topBracket, effective: (totalTax / inc) * 100, tax: totalTax })
  }

  return (
    <div className="space-y-5" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="flex gap-2">
        {(['us', 'uk'] as const).map(c => (
          <button key={c} onClick={() => { setCountry(c); setResult(null) }}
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
      <p className="text-xs text-gray-500">
        {country === 'us'
          ? (isRTL ? 'ضريبة الدخل الفيدرالية لعام 2026 لشخص أعزب، بعد الخصم القياسي 16,100 دولار. لا تشمل ضرائب الولايات.' : '2026 federal income tax for a single filer after the $16,100 standard deduction. State taxes are not included.')
          : (isRTL ? 'إنجلترا وويلز وأيرلندا الشمالية، بعد الإعفاء الشخصي. لا تشمل التأمين الوطني.' : 'England, Wales and Northern Ireland, after the personal allowance. National Insurance is not included.')}
      </p>
      {result && (
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: isRTL ? 'الشريحة' : 'Bracket', value: result.bracket },
            { label: isRTL ? 'النسبة الفعلية' : 'Effective Rate', value: `${result.effective.toFixed(1)}%` },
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
