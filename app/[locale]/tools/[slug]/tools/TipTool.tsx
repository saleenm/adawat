'use client'
import { useState } from 'react'

export default function TipTool({ locale }: { locale: string }) {
  const isRTL = locale === 'ar'
  const [bill, setBill] = useState('')
  const [tipPct, setTipPct] = useState('15')
  const [people, setPeople] = useState('1')
  const [result, setResult] = useState<{ tip: number; total: number; perPerson: number; tipPerPerson: number } | null>(null)

  const calculate = () => {
    const b = parseFloat(bill) || 0
    const t = parseFloat(tipPct) / 100
    const p = parseInt(people) || 1
    const tip = b * t
    const total = b + tip
    setResult({ tip, total, perPerson: total / p, tipPerPerson: tip / p })
  }

  const quickTips = [10, 15, 18, 20, 25]

  return (
    <div>
      <div className="space-y-4 mb-5">
        <div>
          <label className="tool-label">{isRTL ? 'قيمة الفاتورة' : 'Bill amount'}</label>
          <input className="tool-input" type="number" value={bill} onChange={e => setBill(e.target.value)} placeholder="100" />
        </div>
        <div>
          <label className="tool-label">{isRTL ? 'نسبة البقشيش %' : 'Tip percentage %'}</label>
          <input className="tool-input" type="number" value={tipPct} onChange={e => setTipPct(e.target.value)} placeholder="15" />
          <div className="flex gap-2 mt-2">
            {quickTips.map(t => (
              <button
                key={t}
                onClick={() => setTipPct(String(t))}
                className="flex-1 py-1.5 rounded-xl text-xs font-bold transition-all"
                style={{
                  background: tipPct === String(t) ? 'rgba(14,107,69,0.2)' : 'rgba(24,35,28,0.04)',
                  border: '1px solid rgba(14,107,69,0.2)',
                  color: tipPct === String(t) ? '#0E6B45' : '#4F5D55',
                }}
              >
                {t}%
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="tool-label">{isRTL ? 'عدد الأشخاص' : 'Number of people'}</label>
          <input className="tool-input" type="number" value={people} onChange={e => setPeople(e.target.value)} placeholder="1" min="1" />
        </div>
      </div>
      <button className="btn-primary w-full mb-5" onClick={calculate}>{isRTL ? 'احسب البقشيش' : 'Calculate Tip'}</button>
      {result && (
        <div className="result-box space-y-3">
          <Row label={isRTL ? 'البقشيش' : 'Tip amount'} value={result.tip.toFixed(2)} />
          <Row label={isRTL ? 'الإجمالي' : 'Total'} value={result.total.toFixed(2)} />
          {parseInt(people) > 1 && (
            <>
              <Row label={isRTL ? 'البقشيش للفرد' : 'Tip per person'} value={result.tipPerPerson.toFixed(2)} />
              <div className="pt-2 border-t border-line text-center">
                <div className="text-mute text-sm mb-1">{isRTL ? 'المبلغ للفرد' : 'Per person total'}</div>
                <div className="text-3xl font-black text-brand">{result.perPerson.toFixed(2)}</div>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between border-b border-line pb-2">
      <span className="text-mute text-sm">{label}</span>
      <span className="text-ink font-bold">{value}</span>
    </div>
  )
}
