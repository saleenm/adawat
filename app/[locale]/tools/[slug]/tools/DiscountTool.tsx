'use client'
import { useState } from 'react'

export default function DiscountTool({ locale }: { locale: string }) {
  const isRTL = locale === 'ar'
  const [original, setOriginal] = useState('')
  const [discount, setDiscount] = useState('')
  const [result, setResult] = useState<{ saved: number; final: number; discountAmount: number } | null>(null)

  const calculate = () => {
    const p = parseFloat(original) || 0
    const d = parseFloat(discount) || 0
    const discountAmount = p * (d / 100)
    const final = p - discountAmount
    setResult({ saved: discountAmount, final, discountAmount })
  }

  const quickDiscounts = [10, 15, 20, 25, 30, 50]

  return (
    <div>
      <div className="space-y-4 mb-5">
        <div>
          <label className="tool-label">{isRTL ? 'السعر الأصلي (ريال)' : 'Original price (SAR)'}</label>
          <input className="tool-input" type="number" value={original} onChange={e => setOriginal(e.target.value)} placeholder="200" />
        </div>
        <div>
          <label className="tool-label">{isRTL ? 'نسبة الخصم %' : 'Discount %'}</label>
          <input className="tool-input" type="number" value={discount} onChange={e => setDiscount(e.target.value)} placeholder="20" />
          <div className="flex gap-2 flex-wrap mt-2">
            {quickDiscounts.map(d => (
              <button
                key={d}
                onClick={() => setDiscount(String(d))}
                className="text-xs px-3 py-1 rounded-full transition-all"
                style={{
                  background: discount === String(d) ? 'rgba(6,182,212,0.2)' : 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(6,182,212,0.2)',
                  color: discount === String(d) ? '#06b6d4' : '#6b7280',
                }}
              >
                {d}%
              </button>
            ))}
          </div>
        </div>
      </div>
      <button className="btn-primary w-full mb-5" onClick={calculate}>{isRTL ? 'احسب السعر' : 'Calculate Price'}</button>
      {result && (
        <div className="result-box space-y-3">
          <div className="flex justify-between">
            <span className="text-gray-400 text-sm">{isRTL ? 'السعر الأصلي' : 'Original price'}</span>
            <span className="text-gray-400 line-through">{parseFloat(original).toFixed(2)} {isRTL ? 'ريال' : 'SAR'}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400 text-sm">{isRTL ? 'وفّرت' : 'You save'}</span>
            <span className="text-green-400 font-bold">{result.saved.toFixed(2)} {isRTL ? 'ريال' : 'SAR'}</span>
          </div>
          <div className="pt-3 border-t border-cyan-900/30 text-center">
            <div className="text-gray-400 text-sm mb-1">{isRTL ? 'السعر بعد الخصم' : 'Price after discount'}</div>
            <div className="text-3xl font-black text-cyan-400">{result.final.toFixed(2)} {isRTL ? 'ريال' : 'SAR'}</div>
          </div>
        </div>
      )}
    </div>
  )
}
