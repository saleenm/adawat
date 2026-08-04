'use client'
import { useState } from 'react'

export default function CompoundInterestTool({ locale }: { locale: string }) {
  const isRTL = locale === 'ar'
  const [principal, setPrincipal] = useState('')
  const [rate, setRate] = useState('')
  const [years, setYears] = useState('')
  const [n, setN] = useState('12')
  const [result, setResult] = useState<{ final: number; earned: number } | null>(null)

  const calculate = () => {
    const P = parseFloat(principal) || 0
    const r = parseFloat(rate) / 100
    const t = parseFloat(years) || 0
    const nVal = parseInt(n) || 1
    const A = P * Math.pow(1 + r / nVal, nVal * t)
    setResult({ final: A, earned: A - P })
  }

  const compoundOptions = [
    { val: '1', label: isRTL ? 'سنوياً' : 'Annually' },
    { val: '4', label: isRTL ? 'ربعياً' : 'Quarterly' },
    { val: '12', label: isRTL ? 'شهرياً' : 'Monthly' },
    { val: '365', label: isRTL ? 'يومياً' : 'Daily' },
  ]

  return (
    <div>
      <div className="space-y-4 mb-5">
        <div>
          <label className="tool-label">{isRTL ? 'رأس المال الأولي (ريال)' : 'Initial principal (SAR)'}</label>
          <input className="tool-input" type="number" value={principal} onChange={e => setPrincipal(e.target.value)} placeholder="10,000" />
        </div>
        <div>
          <label className="tool-label">{isRTL ? 'معدل الفائدة السنوي %' : 'Annual rate %'}</label>
          <input className="tool-input" type="number" value={rate} onChange={e => setRate(e.target.value)} placeholder="7" />
        </div>
        <div>
          <label className="tool-label">{isRTL ? 'عدد السنوات' : 'Number of years'}</label>
          <input className="tool-input" type="number" value={years} onChange={e => setYears(e.target.value)} placeholder="10" />
        </div>
        <div>
          <label className="tool-label">{isRTL ? 'تكرار التركيب' : 'Compounding frequency'}</label>
          <div className="flex gap-2 flex-wrap">
            {compoundOptions.map(opt => (
              <button
                key={opt.val}
                onClick={() => setN(opt.val)}
                className="flex-1 py-2 rounded-xl text-xs font-bold transition-all"
                style={{
                  background: n === opt.val ? 'linear-gradient(135deg, #06b6d4, #3b82f6)' : 'rgba(255,255,255,0.04)',
                  border: n === opt.val ? 'none' : '1px solid rgba(6,182,212,0.2)',
                  color: n === opt.val ? 'white' : '#9ca3af',
                }}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>
      <button className="btn-primary w-full mb-5" onClick={calculate}>{isRTL ? 'احسب النمو' : 'Calculate Growth'}</button>
      {result && (
        <div className="result-box space-y-3">
          <div className="flex justify-between border-b border-cyan-900/20 pb-2">
            <span className="text-gray-400 text-sm">{isRTL ? 'رأس المال الأولي' : 'Initial principal'}</span>
            <span className="text-white font-bold">{parseFloat(principal).toLocaleString()} {isRTL ? 'ريال' : 'SAR'}</span>
          </div>
          <div className="flex justify-between border-b border-cyan-900/20 pb-2">
            <span className="text-gray-400 text-sm">{isRTL ? 'الفائدة المكتسبة' : 'Interest earned'}</span>
            <span className="text-green-400 font-bold">+{result.earned.toFixed(2)} {isRTL ? 'ريال' : 'SAR'}</span>
          </div>
          <div className="text-center pt-2">
            <div className="text-gray-400 text-sm mb-1">{isRTL ? 'القيمة النهائية' : 'Final value'}</div>
            <div className="text-3xl font-black text-cyan-400">{result.final.toFixed(2)} {isRTL ? 'ريال' : 'SAR'}</div>
          </div>
        </div>
      )}
    </div>
  )
}
