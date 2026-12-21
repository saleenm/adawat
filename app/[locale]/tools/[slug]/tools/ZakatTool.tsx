'use client'
import { useState } from 'react'

// Nisab for cash is the value of 85 g of gold or 595 g of silver, so it moves
// with the market. The visitor enters today's price instead of a stored one.
const NISAB_GRAMS = { gold: 85, silver: 595 }

export default function ZakatTool({ locale }: { locale: string }) {
  const isRTL = locale === 'ar'
  const [cash, setCash] = useState('')
  const [gold, setGold] = useState('')
  const [silver, setSilver] = useState('')
  const [basis, setBasis] = useState<'gold' | 'silver'>('gold')
  const [gramPrice, setGramPrice] = useState('')
  const [debts, setDebts] = useState('')
  const [result, setResult] = useState<{ total: number; nisab: number; zakat: number; eligible: boolean } | null>(null)

  const calculate = () => {
    const total = (parseFloat(cash) || 0) + (parseFloat(gold) || 0) + (parseFloat(silver) || 0) - (parseFloat(debts) || 0)
    const nisab = NISAB_GRAMS[basis] * (parseFloat(gramPrice) || 0)
    if (nisab <= 0) return
    const eligible = total >= nisab
    const zakat = eligible ? total * 0.025 : 0
    setResult({ total, nisab, zakat, eligible })
  }

  const reset = () => { setCash(''); setGold(''); setSilver(''); setDebts(''); setGramPrice(''); setResult(null) }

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
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="tool-label">{isRTL ? 'النصاب حسب' : 'Nisab based on'}</label>
            <select className="tool-select" value={basis} onChange={e => { setBasis(e.target.value as 'gold' | 'silver'); setGramPrice(''); setResult(null) }}>
              <option value="gold">{isRTL ? 'الذهب (85 جراماً)' : 'Gold (85 g)'}</option>
              <option value="silver">{isRTL ? 'الفضة (595 جراماً)' : 'Silver (595 g)'}</option>
            </select>
          </div>
          <div>
            <label className="tool-label">{isRTL ? 'سعر الجرام اليوم (ريال)' : 'Price per gram today (SAR)'}</label>
            <input className="tool-input" type="number" value={gramPrice} onChange={e => setGramPrice(e.target.value)} placeholder={isRTL ? 'عيار 24' : '24 karat'} />
          </div>
        </div>
        <p className="text-xs text-gray-500">{isRTL ? 'تجب الزكاة إذا بلغ المال النصاب ومرّ عليه عام هجري كامل.' : 'Zakat is due when the wealth reaches the nisab and a full Hijri year has passed.'}</p>
      </div>
      <div className="flex gap-3 mb-5">
        <button className="btn-primary flex-1" onClick={calculate} disabled={!(parseFloat(gramPrice) > 0)}>{isRTL ? 'احسب الزكاة' : 'Calculate Zakat'}</button>
        <button className="btn-secondary" onClick={reset}>{isRTL ? 'إعادة' : 'Reset'}</button>
      </div>
      {result && (
        <div className="result-box space-y-3">
          <div className="flex justify-between items-center border-b border-cyan-900/30 pb-2">
            <span className="text-gray-400 text-sm">{isRTL ? 'صافي الأصول الزكوية' : 'Net zakatable assets'}</span>
            <span className="font-bold text-white">{result.total.toLocaleString('en', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} {isRTL ? 'ريال' : 'SAR'}</span>
          </div>
          <div className="flex justify-between items-center border-b border-cyan-900/30 pb-2">
            <span className="text-gray-400 text-sm">{isRTL ? 'النصاب' : 'Nisab'}</span>
            <span className="text-gray-300">{result.nisab.toLocaleString('en', { maximumFractionDigits: 2 })} {isRTL ? 'ريال' : 'SAR'}</span>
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
              <div className="text-3xl font-black text-cyan-400">{result.zakat.toLocaleString('en', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} {isRTL ? 'ريال' : 'SAR'}</div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
