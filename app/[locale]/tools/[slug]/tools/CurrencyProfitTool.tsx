'use client'
import { useState } from 'react'

export default function CurrencyProfitTool({ locale }: { locale: string }) {
  const isRTL = locale === 'ar'
  const [amount, setAmount] = useState('')
  const [buyRate, setBuyRate] = useState('')
  const [sellRate, setSellRate] = useState('')
  const [result, setResult] = useState<{ profit: number; pct: number } | null>(null)

  const calculate = () => {
    const a = parseFloat(amount)
    const b = parseFloat(buyRate)
    const s = parseFloat(sellRate)
    if (!a || !b || !s) return
    const bought = a / b
    const sold = bought * s
    const profit = sold - a
    setResult({ profit, pct: (profit / a) * 100 })
  }

  return (
    <div className="space-y-5" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="grid grid-cols-1 gap-4">
        <div>
          <label className="block text-sm text-mute mb-1">{isRTL ? 'المبلغ المستثمر (بالعملة الأصلية)' : 'Amount Invested (in base currency)'}</label>
          <input type="number" value={amount} onChange={e => setAmount(e.target.value)} placeholder="10000"
            className="w-full bg-ink/5 border border-line rounded-xl px-4 py-2.5 text-ink outline-none focus:border-brand" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm text-mute mb-1">{isRTL ? 'سعر الشراء' : 'Buy Rate'}</label>
            <input type="number" value={buyRate} onChange={e => setBuyRate(e.target.value)} placeholder="3.75"
              className="w-full bg-ink/5 border border-line rounded-xl px-4 py-2.5 text-ink outline-none focus:border-brand" />
          </div>
          <div>
            <label className="block text-sm text-mute mb-1">{isRTL ? 'سعر البيع' : 'Sell Rate'}</label>
            <input type="number" value={sellRate} onChange={e => setSellRate(e.target.value)} placeholder="3.80"
              className="w-full bg-ink/5 border border-line rounded-xl px-4 py-2.5 text-ink outline-none focus:border-brand" />
          </div>
        </div>
      </div>
      <button onClick={calculate} className="btn-primary w-full py-3 rounded-xl font-bold">
        {isRTL ? 'احسب الربح' : 'Calculate Profit'}
      </button>
      {result && (
        <div className="rounded-xl p-5 text-center" style={{ background: result.profit >= 0 ? 'rgba(14,107,69,0.08)' : 'rgba(239,68,68,0.08)', border: `1px solid ${result.profit >= 0 ? 'rgba(14,107,69,0.2)' : 'rgba(239,68,68,0.2)'}` }}>
          <div className="text-sm text-mute mb-1">{result.profit >= 0 ? (isRTL ? 'الربح' : 'Profit') : (isRTL ? 'الخسارة' : 'Loss')}</div>
          <div className="text-4xl font-black" style={{ color: result.profit >= 0 ? '#0E6B45' : '#B3261E' }}>
            {result.profit >= 0 ? '+' : ''}{result.profit.toLocaleString('en', { maximumFractionDigits: 2 })}
          </div>
          <div className="text-sm mt-1" style={{ color: result.profit >= 0 ? '#0E6B45' : '#B3261E' }}>
            {result.pct >= 0 ? '+' : ''}{result.pct.toFixed(2)}%
          </div>
        </div>
      )}
    </div>
  )
}
