'use client'
import { useState } from 'react'

export default function GratuityTool({ locale }: { locale: string }) {
  const isRTL = locale === 'ar'
  const [salary, setSalary] = useState('')
  const [years, setYears] = useState('')
  const [result, setResult] = useState<{ amount: number; details: string[] } | null>(null)

  const calculate = () => {
    const s = parseFloat(salary)
    const y = parseFloat(years)
    if (!s || !y || s <= 0 || y <= 0) return

    const details: string[] = []
    let total = 0

    if (y <= 2) {
      // Less than 2 years: no gratuity in KSA
      total = 0
      details.push(isRTL ? 'أقل من سنتين: لا تستحق مكافأة وفق نظام العمل السعودي' : 'Less than 2 years: no gratuity per Saudi labor law')
    } else if (y <= 5) {
      // 2-5 years: half salary per year
      total = (s / 2) * y
      details.push(isRTL ? `${y} سنة × نصف الراتب الشهري` : `${y} years × half monthly salary`)
    } else if (y <= 10) {
      // 5-10 years: first 5 at half, rest at full
      const first5 = (s / 2) * 5
      const rest = s * (y - 5)
      total = first5 + rest
      details.push(isRTL ? `أول 5 سنوات: ${first5.toFixed(0)} ريال` : `First 5 years: ${first5.toFixed(0)} SAR`)
      details.push(isRTL ? `باقي السنوات: ${rest.toFixed(0)} ريال` : `Remaining years: ${rest.toFixed(0)} SAR`)
    } else {
      // 10+ years: first 5 at half, next 5 at full, rest at full
      const first5 = (s / 2) * 5
      const next5 = s * 5
      const rest = s * (y - 10)
      total = first5 + next5 + rest
      details.push(isRTL ? `أول 5 سنوات: ${first5.toFixed(0)} ريال` : `First 5 years: ${first5.toFixed(0)} SAR`)
      details.push(isRTL ? `السنوات 6-10: ${next5.toFixed(0)} ريال` : `Years 6-10: ${next5.toFixed(0)} SAR`)
      if (rest > 0) details.push(isRTL ? `بعد 10 سنوات: ${rest.toFixed(0)} ريال` : `After 10 years: ${rest.toFixed(0)} SAR`)
    }

    setResult({ amount: total, details })
  }

  return (
    <div className="space-y-5" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm text-gray-400 mb-1">{isRTL ? 'الراتب الأساسي (ريال)' : 'Basic Salary (SAR)'}</label>
          <input type="number" value={salary} onChange={e => setSalary(e.target.value)} placeholder="5000"
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white outline-none focus:border-cyan-500/50" />
        </div>
        <div>
          <label className="block text-sm text-gray-400 mb-1">{isRTL ? 'سنوات الخدمة' : 'Years of Service'}</label>
          <input type="number" value={years} onChange={e => setYears(e.target.value)} placeholder="7"
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white outline-none focus:border-cyan-500/50" />
        </div>
      </div>
      <button onClick={calculate} className="btn-primary w-full py-3 rounded-xl font-bold">
        {isRTL ? 'احسب المكافأة' : 'Calculate Gratuity'}
      </button>
      {result !== null && (
        <div className="rounded-xl p-5 text-center space-y-3" style={{ background: 'rgba(6,182,212,0.08)', border: '1px solid rgba(6,182,212,0.2)' }}>
          <div className="text-sm text-gray-400">{isRTL ? 'إجمالي المكافأة' : 'Total Gratuity'}</div>
          <div className="text-4xl font-black text-cyan-400">{result.amount.toLocaleString()} <span className="text-lg">{isRTL ? 'ريال' : 'SAR'}</span></div>
          <div className="space-y-1 pt-2 border-t border-white/10">
            {result.details.map((d, i) => <div key={i} className="text-sm text-gray-300">{d}</div>)}
          </div>
        </div>
      )}
    </div>
  )
}
