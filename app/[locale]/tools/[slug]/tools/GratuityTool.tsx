'use client'
import { useState } from 'react'

export default function GratuityTool({ locale }: { locale: string }) {
  const isRTL = locale === 'ar'
  const [salary, setSalary] = useState('')
  const [years, setYears] = useState('')
  const [reason, setReason] = useState<'end' | 'resign'>('end')
  const [result, setResult] = useState<{ amount: number; details: string[] } | null>(null)

  const calculate = () => {
    const s = parseFloat(salary)
    const y = parseFloat(years)
    if (!s || !y || s <= 0 || y <= 0) return

    // Labour Law article 84: half a month per year for the first five years, then
    // a full month per year. Article 85 reduces it when the worker resigns.
    const details: string[] = []
    const cur = isRTL ? 'ريال' : 'SAR'
    const fmt = (v: number) => v.toLocaleString('en', { maximumFractionDigits: 2 })
    const first5 = (s / 2) * Math.min(y, 5)
    const rest = s * Math.max(0, y - 5)
    const full = first5 + rest
    details.push(isRTL ? `أول 5 سنوات (نصف راتب لكل سنة): ${fmt(first5)} ${cur}` : `First 5 years (half a month each): ${fmt(first5)} ${cur}`)
    if (rest > 0) details.push(isRTL ? `ما بعدها (راتب كامل لكل سنة): ${fmt(rest)} ${cur}` : `Later years (a full month each): ${fmt(rest)} ${cur}`)

    let share = 1
    if (reason === 'resign') {
      share = y < 2 ? 0 : y <= 5 ? 1 / 3 : y < 10 ? 2 / 3 : 1
      const label = share === 0
        ? (isRTL ? 'استقالة قبل سنتين: لا تستحق مكافأة' : 'Resigned before 2 years: nothing is due')
        : share === 1
        ? (isRTL ? 'استقالة بعد 10 سنوات أو أكثر: المكافأة كاملة' : 'Resigned after 10 years or more: full amount')
        : (isRTL ? `استقالة: تستحق ${share < 0.5 ? 'ثلث' : 'ثلثي'} المكافأة` : `Resigned: ${share < 0.5 ? 'one third' : 'two thirds'} is due`)
      details.push(label)
    }
    const total = full * share

    setResult({ amount: total, details })
  }

  return (
    <div className="space-y-5" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm text-gray-400 mb-1">{isRTL ? 'آخر أجر شهري فعلي (ريال)' : 'Last monthly wage (SAR)'}</label>
          <input type="number" value={salary} onChange={e => setSalary(e.target.value)} placeholder="5000"
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white outline-none focus:border-cyan-500/50" />
        </div>
        <div>
          <label className="block text-sm text-gray-400 mb-1">{isRTL ? 'سنوات الخدمة' : 'Years of Service'}</label>
          <input type="number" value={years} onChange={e => setYears(e.target.value)} placeholder="7"
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white outline-none focus:border-cyan-500/50" />
        </div>
      </div>
      <div>
        <label className="tool-label">{isRTL ? 'سبب انتهاء العمل' : 'Why the job ended'}</label>
        <select className="tool-select" value={reason} onChange={e => { setReason(e.target.value as 'end' | 'resign'); setResult(null) }}>
          <option value="end">{isRTL ? 'انتهاء العقد أو إنهاء من صاحب العمل' : 'Contract ended or employer ended it'}</option>
          <option value="resign">{isRTL ? 'استقالة' : 'Resignation'}</option>
        </select>
      </div>
      <button onClick={calculate} className="btn-primary w-full py-3 rounded-xl font-bold">
        {isRTL ? 'احسب المكافأة' : 'Calculate Gratuity'}
      </button>
      <p className="text-xs text-gray-500">{isRTL ? 'حسب المادتين 84 و85 من نظام العمل. توجد استثناءات (المادتان 80 و87)، فراجع الموارد البشرية قبل الاعتماد على الرقم.' : 'Based on articles 84 and 85 of the Saudi Labour Law. Exceptions exist (articles 80 and 87), so check with HR before relying on this figure.'}</p>
      {result !== null && (
        <div className="rounded-xl p-5 text-center space-y-3" style={{ background: 'rgba(6,182,212,0.08)', border: '1px solid rgba(6,182,212,0.2)' }}>
          <div className="text-sm text-gray-400">{isRTL ? 'إجمالي المكافأة' : 'Total Gratuity'}</div>
          <div className="text-4xl font-black text-cyan-400">{result.amount.toLocaleString('en', { maximumFractionDigits: 2 })} <span className="text-lg">{isRTL ? 'ريال' : 'SAR'}</span></div>
          <div className="space-y-1 pt-2 border-t border-white/10">
            {result.details.map((d, i) => <div key={i} className="text-sm text-gray-300">{d}</div>)}
          </div>
        </div>
      )}
    </div>
  )
}
