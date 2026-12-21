'use client'
import { useState } from 'react'

type Mode = 'of' | 'is' | 'change'

export default function PercentageTool({ locale }: { locale: string }) {
  const isRTL = locale === 'ar'
  const [mode, setMode] = useState<Mode>('of')
  const [a, setA] = useState('')
  const [b, setB] = useState('')
  const [result, setResult] = useState<string | null>(null)

  const modes = [
    { val: 'of' as Mode, label: isRTL ? 'X% من Y' : 'X% of Y' },
    { val: 'is' as Mode, label: isRTL ? 'X من Y = ؟%' : 'X is what % of Y' },
    { val: 'change' as Mode, label: isRTL ? 'تغيير من X إلى Y' : 'Change from X to Y' },
  ]

  const calculate = () => {
    const x = parseFloat(a) || 0
    const y = parseFloat(b) || 0
    if ((mode === 'is' && y === 0) || (mode === 'change' && x === 0)) {
      setResult(isRTL ? 'لا يمكن القسمة على صفر' : 'Cannot divide by zero')
      return
    }
    if (mode === 'of') setResult(`${((x / 100) * y).toFixed(4).replace(/\.?0+$/, '')}`)
    else if (mode === 'is') setResult(`${((x / y) * 100).toFixed(4).replace(/\.?0+$/, '')}%`)
    else {
      const change = ((y - x) / x) * 100
      setResult(`${change >= 0 ? '+' : ''}${change.toFixed(2)}%`)
    }
  }

  const labels: Record<Mode, { a: { ar: string; en: string }; b: { ar: string; en: string } }> = {
    of: { a: { ar: 'النسبة X', en: 'Percentage X' }, b: { ar: 'العدد Y', en: 'Number Y' } },
    is: { a: { ar: 'الجزء X', en: 'Part X' }, b: { ar: 'الكل Y', en: 'Whole Y' } },
    change: { a: { ar: 'القيمة القديمة X', en: 'Old value X' }, b: { ar: 'القيمة الجديدة Y', en: 'New value Y' } },
  }

  return (
    <div>
      <div className="flex gap-2 mb-5 flex-wrap">
        {modes.map(m => (
          <button
            key={m.val}
            onClick={() => { setMode(m.val); setResult(null) }}
            className="flex-1 py-2 px-3 rounded-xl text-xs font-bold transition-all min-w-[120px]"
            style={{
              background: mode === m.val ? 'linear-gradient(135deg, #06b6d4, #3b82f6)' : 'rgba(255,255,255,0.04)',
              border: mode === m.val ? 'none' : '1px solid rgba(6,182,212,0.2)',
              color: mode === m.val ? 'white' : '#9ca3af',
            }}
          >
            {m.label}
          </button>
        ))}
      </div>
      <div className="space-y-4 mb-5">
        <div>
          <label className="tool-label">{isRTL ? labels[mode].a.ar : labels[mode].a.en}</label>
          <input className="tool-input" type="number" value={a} onChange={e => setA(e.target.value)} placeholder="0" />
        </div>
        <div>
          <label className="tool-label">{isRTL ? labels[mode].b.ar : labels[mode].b.en}</label>
          <input className="tool-input" type="number" value={b} onChange={e => setB(e.target.value)} placeholder="0" />
        </div>
      </div>
      <button className="btn-primary w-full mb-5" onClick={calculate}>{isRTL ? 'احسب' : 'Calculate'}</button>
      {result !== null && (
        <div className="result-box text-center">
          <div className="text-gray-400 text-sm mb-2">{isRTL ? 'النتيجة' : 'Result'}</div>
          <div className="text-4xl font-black text-cyan-400">{result}</div>
        </div>
      )}
    </div>
  )
}
