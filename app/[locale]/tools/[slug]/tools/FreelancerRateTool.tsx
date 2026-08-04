'use client'
import { useState } from 'react'

export default function FreelancerRateTool({ locale }: { locale: string }) {
  const isAr = locale === 'ar'
  const [expenses, setExpenses] = useState('')
  const [hours, setHours] = useState('160')
  const [profit, setProfit] = useState('30')
  const [result, setResult] = useState<{ min: number; recommended: number; annual: number } | null>(null)

  const calculate = () => {
    const exp = parseFloat(expenses) || 0
    const h = parseFloat(hours) || 160
    const p = parseFloat(profit) || 30
    if (exp <= 0 || h <= 0) return

    const base = exp / h
    const recommended = base * (1 + p / 100)
    setResult({ min: base, recommended, annual: recommended * h * 12 })
  }

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm text-gray-400 mb-2">{isAr ? 'مصاريفك الشهرية (ريال/دولار)' : 'Monthly Expenses'}</label>
          <input className="tool-input" type="number" value={expenses} onChange={e => setExpenses(e.target.value)}
            placeholder={isAr ? 'مثال: 3000' : 'e.g. 3000'} />
        </div>
        <div>
          <label className="block text-sm text-gray-400 mb-2">{isAr ? 'ساعات العمل شهرياً' : 'Working Hours / Month'}</label>
          <input className="tool-input" type="number" value={hours} onChange={e => setHours(e.target.value)} />
        </div>
        <div>
          <label className="block text-sm text-gray-400 mb-2">{isAr ? 'هامش الربح المستهدف (%)' : 'Target Profit Margin (%)'}</label>
          <input className="tool-input" type="number" value={profit} onChange={e => setProfit(e.target.value)} />
        </div>
      </div>

      <button className="btn-primary w-full" onClick={calculate}>{isAr ? 'احسب سعر ساعتي' : 'Calculate My Rate'}</button>

      {result && (
        <div className="result-box space-y-4">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-xs text-gray-500 mb-1">{isAr ? 'الحد الأدنى' : 'Minimum'}</p>
              <p className="text-xl font-black text-white">{result.min.toFixed(1)}</p>
              <p className="text-xs text-gray-500">{isAr ? '/ساعة' : '/hr'}</p>
            </div>
            <div className="border-x border-cyan-500/20">
              <p className="text-xs text-gray-500 mb-1">{isAr ? 'الموصى به' : 'Recommended'}</p>
              <p className="text-2xl font-black text-cyan-400">{result.recommended.toFixed(1)}</p>
              <p className="text-xs text-gray-500">{isAr ? '/ساعة' : '/hr'}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">{isAr ? 'الدخل السنوي' : 'Annual Income'}</p>
              <p className="text-xl font-black text-white">{result.annual.toLocaleString()}</p>
              <p className="text-xs text-gray-500">{isAr ? '/سنة' : '/year'}</p>
            </div>
          </div>
          <p className="text-xs text-gray-500 text-center">{isAr ? '💡 هذا سعر ساعتك بدون احتساب الضرائب وعمولات المنصات' : '💡 This rate excludes platform fees and taxes'}</p>
        </div>
      )}
    </div>
  )
}
