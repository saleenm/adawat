'use client'
import { useState } from 'react'

export default function RandomTool({ locale }: { locale: string }) {
  const isRTL = locale === 'ar'
  const [min, setMin] = useState('1')
  const [max, setMax] = useState('100')
  const [count, setCount] = useState('1')
  const [isDecimal, setIsDecimal] = useState(false)
  const [results, setResults] = useState<number[]>([])
  const [copied, setCopied] = useState(false)

  const generate = () => {
    const minVal = parseFloat(min)
    const maxVal = parseFloat(max)
    const countVal = Math.min(parseInt(count) || 1, 100)
    const nums: number[] = []
    for (let i = 0; i < countVal; i++) {
      const rand = Math.random() * (maxVal - minVal) + minVal
      nums.push(isDecimal ? Math.round(rand * 1000) / 1000 : Math.floor(rand))
    }
    setResults(nums)
  }

  const copy = async () => {
    await navigator.clipboard.writeText(results.join(', '))
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div>
      <div className="space-y-4 mb-5">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="tool-label">{isRTL ? 'الحد الأدنى' : 'Minimum'}</label>
            <input className="tool-input" type="number" value={min} onChange={e => setMin(e.target.value)} />
          </div>
          <div>
            <label className="tool-label">{isRTL ? 'الحد الأقصى' : 'Maximum'}</label>
            <input className="tool-input" type="number" value={max} onChange={e => setMax(e.target.value)} />
          </div>
        </div>
        <div>
          <label className="tool-label">{isRTL ? 'عدد الأرقام (بحد أقصى 100)' : 'Count (max 100)'}</label>
          <input className="tool-input" type="number" value={count} onChange={e => setCount(e.target.value)} min="1" max="100" />
        </div>
        <label className="flex items-center gap-3 cursor-pointer">
          <input type="checkbox" checked={isDecimal} onChange={e => setIsDecimal(e.target.checked)} />
          <span className="text-gray-300 text-sm">{isRTL ? 'أرقام عشرية' : 'Decimal numbers'}</span>
        </label>
      </div>
      <button className="btn-primary w-full mb-5" onClick={generate}>{isRTL ? 'أنشئ أرقاماً عشوائية' : 'Generate Random Numbers'}</button>
      {results.length > 0 && (
        <div className="result-box">
          <div className="flex justify-between items-center mb-3">
            <span className="text-gray-400 text-sm">{results.length} {isRTL ? 'رقم' : 'numbers'}</span>
            <button
              className="text-xs px-3 py-1 rounded-lg font-bold"
              style={{ background: 'rgba(6,182,212,0.1)', color: '#06b6d4', border: '1px solid rgba(6,182,212,0.2)' }}
              onClick={copy}
            >
              {copied ? '✓' : (isRTL ? 'نسخ الكل' : 'Copy all')}
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {results.map((n, i) => (
              <span
                key={i}
                className="px-3 py-1.5 rounded-xl font-mono font-bold text-cyan-400"
                style={{ background: 'rgba(6,182,212,0.1)', border: '1px solid rgba(6,182,212,0.2)' }}
              >
                {n}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
