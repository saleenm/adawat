'use client'
import { useState } from 'react'

export default function SalaryTool({ locale }: { locale: string }) {
  const isRTL = locale === 'ar'
  const [gross, setGross] = useState('')
  const [gosiRate, setGosiRate] = useState('10')
  const [otherDeductions, setOtherDeductions] = useState('')
  const [result, setResult] = useState<{ gosi: number; other: number; net: number } | null>(null)

  const calculate = () => {
    const g = parseFloat(gross) || 0
    const gosi = g * (parseFloat(gosiRate) / 100)
    const other = parseFloat(otherDeductions) || 0
    const net = g - gosi - other
    setResult({ gosi, other, net })
  }

  return (
    <div>
      <div className="space-y-4 mb-5">
        <div>
          <label className="tool-label">{isRTL ? 'الراتب الإجمالي (ريال)' : 'Gross salary (SAR)'}</label>
          <input className="tool-input" type="number" value={gross} onChange={e => setGross(e.target.value)} placeholder="10,000" />
        </div>
        <div>
          <label className="tool-label">{isRTL ? `نسبة التأمينات الاجتماعية (GOSI) %` : 'GOSI rate %'}</label>
          <div className="flex gap-2 items-center">
            <input className="tool-input" type="number" value={gosiRate} onChange={e => setGosiRate(e.target.value)} placeholder="10" style={{ maxWidth: 120 }} />
            <span className="text-gray-500 text-sm">{isRTL ? '(معيار: 10%)' : '(Default: 10%)'}</span>
          </div>
        </div>
        <div>
          <label className="tool-label">{isRTL ? 'خصومات أخرى (ريال)' : 'Other deductions (SAR)'}</label>
          <input className="tool-input" type="number" value={otherDeductions} onChange={e => setOtherDeductions(e.target.value)} placeholder="0" />
        </div>
      </div>
      <button className="btn-primary w-full mb-5" onClick={calculate}>{isRTL ? 'احسب الراتب الصافي' : 'Calculate Net Salary'}</button>
      {result && (
        <div className="result-box space-y-3">
          <Row label={isRTL ? 'الراتب الإجمالي' : 'Gross salary'} value={`${parseFloat(gross).toFixed(2)} ${isRTL ? 'ريال' : 'SAR'}`} />
          <Row label={isRTL ? `التأمينات الاجتماعية (${gosiRate}%)` : `GOSI (${gosiRate}%)`} value={`- ${result.gosi.toFixed(2)} ${isRTL ? 'ريال' : 'SAR'}`} color="#f87171" />
          {result.other > 0 && <Row label={isRTL ? 'خصومات أخرى' : 'Other deductions'} value={`- ${result.other.toFixed(2)} ${isRTL ? 'ريال' : 'SAR'}`} color="#f87171" />}
          <div className="pt-3 border-t border-cyan-900/30 text-center">
            <div className="text-gray-400 text-sm mb-1">{isRTL ? 'الراتب الصافي' : 'Net salary'}</div>
            <div className="text-3xl font-black text-cyan-400">{result.net.toFixed(2)} {isRTL ? 'ريال' : 'SAR'}</div>
          </div>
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
