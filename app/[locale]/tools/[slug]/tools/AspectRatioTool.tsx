'use client'
import { useState } from 'react'

export default function AspectRatioTool({ locale }: { locale: string }) {
  const isRTL = locale === 'ar'
  const [width, setWidth] = useState('')
  const [height, setHeight] = useState('')
  const [targetW, setTargetW] = useState('')
  const [targetH, setTargetH] = useState('')
  const [result, setResult] = useState<{ w: number; h: number; ratio: string } | null>(null)

  const gcd = (a: number, b: number): number => b === 0 ? a : gcd(b, a % b)

  const calculate = () => {
    const w = parseFloat(width), h = parseFloat(height)
    if (!w || !h) return

    const g = gcd(Math.round(w), Math.round(h))
    const ratio = `${Math.round(w) / g}:${Math.round(h) / g}`

    if (targetW) {
      const tw = parseFloat(targetW)
      setResult({ w: tw, h: Math.round((tw * h) / w), ratio })
    } else if (targetH) {
      const th = parseFloat(targetH)
      setResult({ w: Math.round((th * w) / h), h: th, ratio })
    } else {
      setResult({ w, h, ratio })
    }
  }

  return (
    <div className="space-y-5" dir={isRTL ? 'rtl' : 'ltr'}>
      <div>
        <label className="block text-sm text-gray-400 mb-2">{isRTL ? 'الأبعاد الأصلية' : 'Original Dimensions'}</label>
        <div className="grid grid-cols-2 gap-3">
          <input type="number" value={width} onChange={e => setWidth(e.target.value)} placeholder={isRTL ? 'العرض' : 'Width'}
            className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white outline-none focus:border-cyan-500/50" />
          <input type="number" value={height} onChange={e => setHeight(e.target.value)} placeholder={isRTL ? 'الارتفاع' : 'Height'}
            className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white outline-none focus:border-cyan-500/50" />
        </div>
      </div>
      <div>
        <label className="block text-sm text-gray-400 mb-2">{isRTL ? 'البعد المطلوب (اختياري)' : 'Target Dimension (optional)'}</label>
        <div className="grid grid-cols-2 gap-3">
          <input type="number" value={targetW} onChange={e => { setTargetW(e.target.value); setTargetH('') }} placeholder={isRTL ? 'عرض مطلوب' : 'Target Width'}
            className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white outline-none focus:border-cyan-500/50" />
          <input type="number" value={targetH} onChange={e => { setTargetH(e.target.value); setTargetW('') }} placeholder={isRTL ? 'ارتفاع مطلوب' : 'Target Height'}
            className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white outline-none focus:border-cyan-500/50" />
        </div>
      </div>
      <button onClick={calculate} className="btn-primary w-full py-3 rounded-xl font-bold">
        {isRTL ? 'احسب النسبة' : 'Calculate Ratio'}
      </button>
      {result && (
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: isRTL ? 'النسبة' : 'Ratio', value: result.ratio },
            { label: isRTL ? 'العرض' : 'Width', value: result.w },
            { label: isRTL ? 'الارتفاع' : 'Height', value: result.h },
          ].map(item => (
            <div key={item.label} className="rounded-xl p-4 text-center" style={{ background: 'rgba(6,182,212,0.08)', border: '1px solid rgba(6,182,212,0.2)' }}>
              <div className="text-xl font-black text-cyan-400">{item.value}</div>
              <div className="text-xs text-gray-400 mt-1">{item.label}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
