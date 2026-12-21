'use client'
import { useState } from 'react'

export default function SavingsGoalTool({ locale }: { locale: string }) {
  const isRTL = locale === 'ar'
  const [goal, setGoal] = useState('')
  const [current, setCurrent] = useState('')
  const [months, setMonths] = useState('')
  const [rate, setRate] = useState('3')
  const [result, setResult] = useState<{ monthly: number; total: number; interest: number } | null>(null)

  const calculate = () => {
    const g = parseFloat(goal)
    const c = parseFloat(current) || 0
    const m = parseFloat(months)
    const r = parseFloat(rate) / 100 / 12

    if (!g || !m) return
    // Current savings earn the same return until the goal date
    const needed = g - c * Math.pow(1 + r, m)
    if (needed <= 0) { setResult({ monthly: 0, total: 0, interest: 0 }); return }

    let monthly: number
    if (r === 0) {
      monthly = needed / m
    } else {
      monthly = (needed * r) / (Math.pow(1 + r, m) - 1)
    }
    const total = monthly * m
    setResult({ monthly, total, interest: g - c - total })
  }

  return (
    <div className="space-y-5" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm text-gray-400 mb-1">{isRTL ? 'الهدف المالي' : 'Savings Goal'}</label>
          <input type="number" value={goal} onChange={e => setGoal(e.target.value)} placeholder="50000"
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white outline-none focus:border-cyan-500/50" />
        </div>
        <div>
          <label className="block text-sm text-gray-400 mb-1">{isRTL ? 'المدخرات الحالية' : 'Current Savings'}</label>
          <input type="number" value={current} onChange={e => setCurrent(e.target.value)} placeholder="0"
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white outline-none focus:border-cyan-500/50" />
        </div>
        <div>
          <label className="block text-sm text-gray-400 mb-1">{isRTL ? 'المدة (شهر)' : 'Duration (months)'}</label>
          <input type="number" value={months} onChange={e => setMonths(e.target.value)} placeholder="24"
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white outline-none focus:border-cyan-500/50" />
        </div>
        <div>
          <label className="block text-sm text-gray-400 mb-1">{isRTL ? 'فائدة سنوية (%)' : 'Annual Rate (%)'}</label>
          <input type="number" value={rate} onChange={e => setRate(e.target.value)} placeholder="3"
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white outline-none focus:border-cyan-500/50" />
        </div>
      </div>
      <button onClick={calculate} className="btn-primary w-full py-3 rounded-xl font-bold">
        {isRTL ? 'احسب الادخار الشهري' : 'Calculate Monthly Savings'}
      </button>
      {result !== null && (
        <div className="rounded-xl p-5 text-center space-y-4" style={{ background: 'rgba(6,182,212,0.08)', border: '1px solid rgba(6,182,212,0.2)' }}>
          <div>
            <div className="text-sm text-gray-400 mb-1">{isRTL ? 'ادخر شهرياً' : 'Save Monthly'}</div>
            <div className="text-4xl font-black text-cyan-400">{result.monthly <= 0 ? (isRTL ? 'وصلت هدفك!' : 'Goal reached!') : `${result.monthly.toLocaleString('en', { maximumFractionDigits: 0 })}`} {result.monthly > 0 && <span className="text-lg">{isRTL ? 'ريال' : 'SAR'}</span>}</div>
          </div>
          {result.monthly > 0 && (
            <div className="grid grid-cols-2 gap-3 pt-3 border-t border-white/10 text-sm">
              <div><div className="text-gray-400">{isRTL ? 'إجمالي المدفوع' : 'Total Paid'}</div><div className="text-white font-bold">{result.total.toLocaleString('en', { maximumFractionDigits: 0 })}</div></div>
              <div><div className="text-gray-400">{isRTL ? 'الفائدة المكتسبة' : 'Interest Earned'}</div><div className="text-green-400 font-bold">{result.interest.toLocaleString('en', { maximumFractionDigits: 0 })}</div></div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
