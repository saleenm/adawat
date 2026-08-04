'use client'
import { useState } from 'react'

export default function VatTool({ locale }: { locale: string }) {
  const isRTL = locale === 'ar'
  const [price, setPrice] = useState('')
  const [mode, setMode] = useState<'add' | 'extract'>('add')
  const [vatRate, setVatRate] = useState('15')
  const [result, setResult] = useState<{ vatAmount: number; total: number; original: number } | null>(null)

  const calculate = () => {
    const p = parseFloat(price) || 0
    const rate = parseFloat(vatRate) / 100
    if (mode === 'add') {
      const vatAmount = p * rate
      setResult({ vatAmount, total: p + vatAmount, original: p })
    } else {
      const original = p / (1 + rate)
      const vatAmount = p - original
      setResult({ vatAmount, total: p, original })
    }
  }

  return (
    <div>
      <div className="space-y-4 mb-5">
        <div>
          <label className="tool-label">{isRTL ? 'نسبة الضريبة %' : 'VAT Rate %'}</label>
          <div className="flex gap-2">
            {['5', '15', '20'].map(r => (
              <button
                key={r}
                onClick={() => setVatRate(r)}
                className="px-4 py-2 rounded-xl text-sm font-bold transition-all"
                style={{
                  background: vatRate === r ? 'linear-gradient(135deg, #06b6d4, #3b82f6)' : 'rgba(255,255,255,0.04)',
                  border: vatRate === r ? 'none' : '1px solid rgba(6,182,212,0.2)',
                  color: vatRate === r ? 'white' : '#9ca3af',
                }}
              >
                {r}%
              </button>
            ))}
            <input
              className="tool-input"
              type="number"
              value={vatRate}
              onChange={e => setVatRate(e.target.value)}
              placeholder="15"
              style={{ maxWidth: 100 }}
            />
          </div>
        </div>
        <div>
          <label className="tool-label">{isRTL ? 'السعر (ريال)' : 'Price (SAR)'}</label>
          <input className="tool-input" type="number" value={price} onChange={e => setPrice(e.target.value)} placeholder="100" />
        </div>
        <div>
          <label className="tool-label">{isRTL ? 'الوضع' : 'Mode'}</label>
          <div className="flex gap-2">
            {[
              { val: 'add' as const, label: isRTL ? 'إضافة الضريبة' : 'Add VAT' },
              { val: 'extract' as const, label: isRTL ? 'استخراج الضريبة' : 'Extract VAT' },
            ].map(m => (
              <button
                key={m.val}
                onClick={() => setMode(m.val)}
                className="flex-1 py-2 rounded-xl text-sm font-bold transition-all"
                style={{
                  background: mode === m.val ? 'linear-gradient(135deg, #06b6d4, #3b82f6)' : 'rgba(255,255,255,0.04)',
                  border: mode === m.val ? 'none' : '1px solid rgba(6,182,212,0.2)',
                  color: mode === m.val ? 'white' : '#9ca3af',
                }}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>
      </div>
      <button className="btn-primary w-full mb-5" onClick={calculate}>{isRTL ? 'احسب' : 'Calculate'}</button>
      {result && (
        <div className="result-box space-y-3">
          <Row label={isRTL ? 'السعر الأصلي' : 'Original price'} value={`${result.original.toFixed(2)} ${isRTL ? 'ريال' : 'SAR'}`} />
          <Row label={isRTL ? `مقدار الضريبة (${vatRate}%)` : `VAT amount (${vatRate}%)`} value={`${result.vatAmount.toFixed(2)} ${isRTL ? 'ريال' : 'SAR'}`} />
          <div className="pt-2 border-t border-cyan-900/30">
            <div className="text-center">
              <div className="text-gray-400 text-sm mb-1">{isRTL ? 'الإجمالي شامل الضريبة' : 'Total including VAT'}</div>
              <div className="text-3xl font-black text-cyan-400">{result.total.toFixed(2)} {isRTL ? 'ريال' : 'SAR'}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-center">
      <span className="text-gray-400 text-sm">{label}</span>
      <span className="font-bold text-white">{value}</span>
    </div>
  )
}
