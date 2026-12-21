'use client'
import { useState } from 'react'

export default function SalaryTool({ locale }: { locale: string }) {
  const isRTL = locale === 'ar'
  const [gross, setGross] = useState('')
  const [gosiRate, setGosiRate] = useState('9.75')
  const [base, setBase] = useState('')
  const [otherDeductions, setOtherDeductions] = useState('')
  const [result, setResult] = useState<{ gosi: number; other: number; net: number } | null>(null)

  const calculate = () => {
    const g = parseFloat(gross) || 0
    // Contributions apply to basic salary plus housing, up to 45,000 SAR
    const wage = Math.min(parseFloat(base) || g, 45000)
    const gosi = wage * (parseFloat(gosiRate) / 100)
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
          <label className="tool-label">{isRTL ? 'الأساسي + بدل السكن (ريال)' : 'Basic salary + housing (SAR)'}</label>
          <input className="tool-input" type="number" value={base} onChange={e => setBase(e.target.value)} placeholder={gross || '8,000'} />
          <p className="text-xs text-gray-500 mt-1">{isRTL ? 'التأمينات تُحسب على هذا المبلغ فقط. إذا تركته فارغاً حسبناها على الراتب كاملاً.' : 'GOSI applies to this amount only. Leave it empty to use the full salary.'}</p>
        </div>
        <div>
          <label className="tool-label">{isRTL ? 'التأمينات الاجتماعية' : 'Social insurance (GOSI)'}</label>
          <select className="tool-select" value={gosiRate} onChange={e => { setGosiRate(e.target.value); setResult(null) }}>
            <option value="9.75">{isRTL ? 'سعودي، مشترك قبل 3 يوليو 2024 (9.75%)' : 'Saudi, joined before 3 July 2024 (9.75%)'}</option>
            <option value="10.75">{isRTL ? 'سعودي، النظام الجديد (10.75%)' : 'Saudi, new system (10.75%)'}</option>
            <option value="0">{isRTL ? 'غير سعودي (0%)' : 'Non-Saudi (0%)'}</option>
          </select>
          <p className="text-xs text-gray-500 mt-1">{isRTL ? 'نسب ديسمبر 2026. نسبة النظام الجديد تزيد كل يوليو حتى 2028.' : 'Rates as of December 2026. The new-system rate rises every July until 2028.'}</p>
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
