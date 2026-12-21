'use client'
import { useState } from 'react'

export default function ZakatGoldTool({ locale }: { locale: string }) {
  const isRTL = locale === 'ar'
  const [type, setType] = useState<'gold' | 'silver'>('gold')
  const [karat, setKarat] = useState('24')
  const [weight, setWeight] = useState('')
  const [pricePerGram, setPricePerGram] = useState('')
  const [result, setResult] = useState<{ value: number; zakat: number; eligible: boolean } | null>(null)

  // Nisab: 85g gold or 595g silver
  const NISAB_GOLD_G = 85
  const NISAB_SILVER_G = 595

  const calculate = () => {
    const w = parseFloat(weight) || 0
    const p = parseFloat(pricePerGram) || 0
    const value = w * p
    const nisabGrams = type === 'gold' ? NISAB_GOLD_G : NISAB_SILVER_G
    // Lower karats count by their pure gold content
    const pure = type === 'gold' ? (w * parseInt(karat)) / 24 : w
    const eligible = pure >= nisabGrams
    const zakat = eligible ? value * 0.025 : 0
    setResult({ value, zakat, eligible })
  }

  const handleTypeChange = (t: 'gold' | 'silver') => {
    setType(t)
    setPricePerGram('')
    setResult(null)
  }

  return (
    <div>
      <div className="space-y-4 mb-5">
        <div>
          <label className="tool-label">{isRTL ? 'نوع المعدن' : 'Metal type'}</label>
          <div className="flex gap-2">
            {[
              { val: 'gold' as const, label: isRTL ? '✨ ذهب' : '✨ Gold' },
              { val: 'silver' as const, label: isRTL ? '🥈 فضة' : '🥈 Silver' },
            ].map(t => (
              <button
                key={t.val}
                onClick={() => handleTypeChange(t.val)}
                className="flex-1 py-2 rounded-xl text-sm font-bold transition-all"
                style={{
                  background: type === t.val ? 'linear-gradient(135deg, #06b6d4, #3b82f6)' : 'rgba(255,255,255,0.04)',
                  border: type === t.val ? 'none' : '1px solid rgba(6,182,212,0.2)',
                  color: type === t.val ? 'white' : '#9ca3af',
                }}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
        {type === 'gold' && (
          <div>
            <label className="tool-label">{isRTL ? 'العيار' : 'Karat'}</label>
            <select className="tool-select" value={karat} onChange={e => { setKarat(e.target.value); setResult(null) }}>
              {['24', '22', '21', '18'].map(k => <option key={k} value={k}>{k}</option>)}
            </select>
          </div>
        )}
        <div>
          <label className="tool-label">{isRTL ? 'الوزن (جرام)' : 'Weight (grams)'}</label>
          <input className="tool-input" type="number" value={weight} onChange={e => setWeight(e.target.value)} placeholder={type === 'gold' ? '85' : '595'} />
          <p className="text-xs text-gray-500 mt-1">
            {isRTL
              ? `النصاب: ${type === 'gold' ? NISAB_GOLD_G : NISAB_SILVER_G} جرام${type === 'gold' ? ' من الذهب الخالص' : ''}`
              : `Nisab: ${type === 'gold' ? NISAB_GOLD_G : NISAB_SILVER_G} grams${type === 'gold' ? ' of pure gold' : ''}`}
          </p>
        </div>
        <div>
          <label className="tool-label">{isRTL ? 'سعر الجرام اليوم حسب عيارك (ريال)' : 'Price per gram today, for your karat (SAR)'}</label>
          <input className="tool-input" type="number" value={pricePerGram} onChange={e => setPricePerGram(e.target.value)} />
        </div>
      </div>
      <button className="btn-primary w-full mb-5" onClick={calculate} disabled={!(parseFloat(weight) > 0 && parseFloat(pricePerGram) > 0)}>{isRTL ? 'احسب الزكاة' : 'Calculate Zakat'}</button>
      {result && (
        <div className="result-box space-y-3">
          <div className="flex justify-between border-b border-cyan-900/20 pb-2">
            <span className="text-gray-400 text-sm">{isRTL ? 'القيمة الإجمالية' : 'Total value'}</span>
            <span className="text-white font-bold">{result.value.toFixed(2)} {isRTL ? 'ريال' : 'SAR'}</span>
          </div>
          <div className="flex justify-between border-b border-cyan-900/20 pb-2">
            <span className="text-gray-400 text-sm">{isRTL ? 'هل بلغ النصاب؟' : 'Above nisab?'}</span>
            <span className={result.eligible ? 'text-green-400 font-bold' : 'text-red-400 font-bold'}>
              {result.eligible ? (isRTL ? 'نعم ✓' : 'Yes ✓') : (isRTL ? 'لا ✗' : 'No ✗')}
            </span>
          </div>
          {result.eligible && (
            <div className="text-center pt-2">
              <div className="text-gray-400 text-sm mb-1">{isRTL ? 'مقدار الزكاة (2.5%)' : 'Zakat due (2.5%)'}</div>
              <div className="text-3xl font-black text-cyan-400">{result.zakat.toFixed(2)} {isRTL ? 'ريال' : 'SAR'}</div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
