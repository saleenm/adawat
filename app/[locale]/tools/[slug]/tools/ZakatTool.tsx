'use client'
import { useState } from 'react'

const NISAB_SAR = 1785 // approximate nisab in SAR (595g silver × ~3 SAR/g)

export default function ZakatTool({ locale }: { locale: string }) {
  const isRTL = locale === 'ar'
  const [cash, setCash] = useState('')
  const [gold, setGold] = useState('')
  const [silver, setSilver] = useState('')
  const [debts, setDebts] = useState('')
  const [result, setResult] = useState<{ total: number; zakat: number; eligible: boolean } | null>(null)

  const calculate = () => {
    const total = (parseFloat(cash) || 0) + (parseFloat(gold) || 0) + (parseFloat(silver) || 0) - (parseFloat(debts) || 0)
    const eligible = total >= NISAB_SAR
    const zakat = eligible ? total * 0.025 : 0
    setResult({ total, zakat, eligible })
  }

  const reset = () => { setCash(''); setGold(''); setSilver(''); setDebts(''); setResult(null) }

  return (
    <div>
      <div className="space-y-4 mb-5">
        <div>
          <label className="tool-label">{isRTL ? 'النقد والأموال السائلة (ريال)' : 'Cash & liquid assets (SAR)'}</label>
          <input className="tool-input" type="number" value={cash} onChange={e => setCash(e.target.value)} placeholder="0" />
        </div>
        <div>
          <label className="tool-label">{isRTL ? 'قيمة الذهب (ريال)' : 'Gold value (SAR)'}</label>
          <input className="tool-input" type="number" value={gold} onChange={e => setGold(e.target.value)} placeholder="0" />
        </div>
        <div>
          <label className="tool-label">{isRTL ? 'قيمة الفضة (ريال)' : 'Silver value (SAR)'}</label>
          <input className="tool-input" type="number" value={silver} onChange={e => setSilver(e.target.value)} placeholder="0" />
        </div>
        <div>
          <label className="tool-label">{isRTL ? 'الديون المستحقة عليك (ريال)' : 'Debts owed (SAR)'}</label>
          <input className="tool-input" type="number" value={debts} onChange={e => setDebts(e.target.value)} placeholder="0" />
        </div>
      </div>
      <div className="flex gap-3 mb-5">
        <button className="btn-primary flex-1" onClick={calculate}>{isRTL ? 'احسب الزكاة' : 'Calculate Zakat'}</button>
        <button className="btn-secondary" onClick={reset}>{isRTL ? 'إعادة' : 'Reset'}</button>
      </div>
      {result && (
        <div className="result-box space-y-3">
          <div className="flex justify-between items-center border-b border-cyan-900/30 pb-2">
            <span className="text-gray-400 text-sm">{isRTL ? 'صافي الأصول الزكوية' : 'Net zakatable assets'}</span>
            <span className="font-bold text-white">{result.total.toLocaleString('ar-SA', { minimumFractionDigits: 2 })} {isRTL ? 'ريال' : 'SAR'}</span>
          </div>
          <div className="flex justify-between items-center border-b border-cyan-900/30 pb-2">
            <span className="text-gray-400 text-sm">{isRTL ? 'النصاب' : 'Nisab'}</span>
            <span className="text-gray-300">{NISAB_SAR.toLocaleString()} {isRTL ? 'ريال' : 'SAR'}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-400 text-sm">{isRTL ? 'هل تجب الزكاة؟' : 'Zakat required?'}</span>
            <span className={result.eligible ? 'text-green-400 font-bold' : 'text-red-400 font-bold'}>
              {result.eligible ? (isRTL ? 'نعم ✓' : 'Yes ✓') : (isRTL ? 'لا ✗' : 'No ✗')}
            </span>
          </div>
          {result.eligible && (
            <div className="mt-3 p-4 rounded-xl text-center" style={{ background: 'rgba(6,182,212,0.1)', border: '1px solid rgba(6,182,212,0.3)' }}>
              <div className="text-gray-400 text-sm mb-1">{isRTL ? 'مقدار الزكاة المستحقة (2.5%)' : 'Zakat due (2.5%)'}</div>
              <div className="text-3xl font-black text-cyan-400">{result.zakat.toLocaleString('ar-SA', { minimumFractionDigits: 2 })} {isRTL ? 'ريال' : 'SAR'}</div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
