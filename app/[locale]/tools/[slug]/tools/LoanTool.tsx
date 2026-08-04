'use client'
import { useState } from 'react'

export default function LoanTool({ locale }: { locale: string }) {
  const isRTL = locale === 'ar'
  const [principal, setPrincipal] = useState('')
  const [rate, setRate] = useState('')
  const [months, setMonths] = useState('')
  const [result, setResult] = useState<{ monthly: number; total: number; interest: number } | null>(null)

  const calculate = () => {
    const P = parseFloat(principal) || 0
    const annualRate = parseFloat(rate) || 0
    const n = parseInt(months) || 0
    if (P <= 0 || n <= 0) return
    if (annualRate === 0) {
      setResult({ monthly: P / n, total: P, interest: 0 })
      return
    }
    const r = annualRate / 100 / 12
    const monthly = P * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)
    const total = monthly * n
    setResult({ monthly, total, interest: total - P })
  }

  return (
    <div>
      <div className="space-y-4 mb-5">
        <div>
          <label className="tool-label">{isRTL ? 'مبلغ القرض (ريال)' : 'Loan amount (SAR)'}</label>
          <input className="tool-input" type="number" value={principal} onChange={e => setPrincipal(e.target.value)} placeholder="100,000" />
        </div>
        <div>
          <label className="tool-label">{isRTL ? 'معدل الفائدة السنوي %' : 'Annual interest rate %'}</label>
          <input className="tool-input" type="number" value={rate} onChange={e => setRate(e.target.value)} placeholder="5" />
        </div>
        <div>
          <label className="tool-label">{isRTL ? 'عدد الأشهر' : 'Number of months'}</label>
          <input className="tool-input" type="number" value={months} onChange={e => setMonths(e.target.value)} placeholder="60" />
        </div>
      </div>
      <button className="btn-primary w-full mb-5" onClick={calculate}>{isRTL ? 'احسب الأقساط' : 'Calculate Payments'}</button>
      {result && (
        <div className="result-box space-y-3">
          <div className="text-center mb-4 p-4 rounded-xl" style={{ background: 'rgba(6,182,212,0.1)' }}>
            <div className="text-gray-400 text-sm mb-1">{isRTL ? 'القسط الشهري' : 'Monthly payment'}</div>
            <div className="text-3xl font-black text-cyan-400">{result.monthly.toFixed(2)} {isRTL ? 'ريال' : 'SAR'}</div>
          </div>
          <Row label={isRTL ? 'إجمالي المبلغ المدفوع' : 'Total amount paid'} value={`${result.total.toFixed(2)} ${isRTL ? 'ريال' : 'SAR'}`} />
          <Row label={isRTL ? 'إجمالي الفائدة' : 'Total interest'} value={`${result.interest.toFixed(2)} ${isRTL ? 'ريال' : 'SAR'}`} color="#f87171" />
        </div>
      )}
    </div>
  )
}

function Row({ label, value, color }: { label: string; value: string; color?: string }) {
  return (
    <div className="flex justify-between items-center border-b border-cyan-900/20 pb-2">
      <span className="text-gray-400 text-sm">{label}</span>
      <span className="font-bold" style={{ color: color || 'white' }}>{value}</span>
    </div>
  )
}
