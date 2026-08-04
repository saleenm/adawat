'use client'
import { useState } from 'react'

const ROMAN_VALS: [number, string][] = [
  [1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],
  [100,'C'],[90,'XC'],[50,'L'],[40,'XL'],
  [10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']
]

function toRoman(num: number): string {
  if (num < 1 || num > 3999) return 'غير صالح / Invalid'
  let result = ''
  for (const [val, sym] of ROMAN_VALS) {
    while (num >= val) { result += sym; num -= val }
  }
  return result
}

function fromRoman(str: string): number {
  const map: Record<string, number> = { I:1, V:5, X:10, L:50, C:100, D:500, M:1000 }
  let result = 0
  const upper = str.toUpperCase()
  for (let i = 0; i < upper.length; i++) {
    const curr = map[upper[i]]
    const next = map[upper[i + 1]]
    if (!curr) return NaN
    if (next && curr < next) result -= curr
    else result += curr
  }
  return result
}

export default function RomanTool({ locale }: { locale: string }) {
  const isRTL = locale === 'ar'
  const [mode, setMode] = useState<'toRoman' | 'fromRoman'>('toRoman')
  const [input, setInput] = useState('')
  const [result, setResult] = useState('')
  const [error, setError] = useState('')

  const convert = () => {
    setError('')
    if (mode === 'toRoman') {
      const n = parseInt(input)
      if (isNaN(n) || n < 1 || n > 3999) {
        setError(isRTL ? 'أدخل رقماً من 1 إلى 3999' : 'Enter a number from 1 to 3999')
        return
      }
      setResult(toRoman(n))
    } else {
      const n = fromRoman(input)
      if (isNaN(n) || n <= 0) {
        setError(isRTL ? 'رمز روماني غير صالح' : 'Invalid Roman numeral')
        return
      }
      setResult(String(n))
    }
  }

  const [copied, setCopied] = useState(false)
  const copy = async () => {
    await navigator.clipboard.writeText(result)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div>
      <div className="flex gap-2 mb-5">
        {[
          { val: 'toRoman' as const, label: isRTL ? 'عربي ← روماني' : 'Number → Roman' },
          { val: 'fromRoman' as const, label: isRTL ? 'روماني ← عربي' : 'Roman → Number' },
        ].map(m => (
          <button
            key={m.val}
            onClick={() => { setMode(m.val); setResult(''); setError('') }}
            className="flex-1 py-2 rounded-xl text-sm font-bold transition-all"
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
      <div className="mb-5">
        <label className="tool-label">
          {mode === 'toRoman' ? (isRTL ? 'الرقم (1-3999)' : 'Number (1-3999)') : (isRTL ? 'الرقم الروماني' : 'Roman numeral')}
        </label>
        <input
          className="tool-input font-mono text-xl text-center"
          type={mode === 'toRoman' ? 'number' : 'text'}
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder={mode === 'toRoman' ? '2024' : 'MMXXIV'}
          dir="ltr"
        />
        {error && <p className="text-red-400 text-sm mt-1">{error}</p>}
      </div>
      <button className="btn-primary w-full mb-5" onClick={convert}>{isRTL ? 'حوّل' : 'Convert'}</button>
      {result && (
        <div className="result-box text-center">
          <div className="flex justify-end mb-2">
            <button
              className="text-xs px-3 py-1 rounded-lg font-bold"
              style={{ background: 'rgba(6,182,212,0.1)', color: '#06b6d4', border: '1px solid rgba(6,182,212,0.2)' }}
              onClick={copy}
            >
              {copied ? '✓' : (isRTL ? 'نسخ' : 'Copy')}
            </button>
          </div>
          <div className="text-4xl font-black text-cyan-400 font-mono">{result}</div>
        </div>
      )}

      <div className="mt-6 p-4 rounded-xl" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="text-gray-500 text-xs mb-2 font-bold">{isRTL ? 'مرجع سريع' : 'Quick reference'}</div>
        <div className="grid grid-cols-4 gap-1 text-xs">
          {[['I','1'],['V','5'],['X','10'],['L','50'],['C','100'],['D','500'],['M','1000'],['IV','4'],['IX','9'],['XL','40'],['XC','90'],['CD','400'],['CM','900']].map(([sym, val]) => (
            <div key={sym} className="flex justify-between px-2 py-1 rounded" style={{ background: 'rgba(6,182,212,0.05)' }}>
              <span className="text-cyan-400 font-mono font-bold">{sym}</span>
              <span className="text-gray-500">{val}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
