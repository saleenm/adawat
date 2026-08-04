'use client'
import { useState } from 'react'

type Base = 'decimal' | 'binary' | 'hex' | 'octal'

export default function NumberTool({ locale }: { locale: string }) {
  const isRTL = locale === 'ar'
  const [input, setInput] = useState('')
  const [fromBase, setFromBase] = useState<Base>('decimal')
  const [result, setResult] = useState<{ decimal: number; binary: string; hex: string; octal: string } | null>(null)
  const [error, setError] = useState('')

  const convert = () => {
    setError('')
    if (!input.trim()) return
    let decimal: number
    try {
      switch (fromBase) {
        case 'decimal': decimal = parseInt(input, 10); break
        case 'binary': decimal = parseInt(input, 2); break
        case 'hex': decimal = parseInt(input, 16); break
        case 'octal': decimal = parseInt(input, 8); break
      }
      if (isNaN(decimal)) throw new Error('invalid')
      setResult({
        decimal,
        binary: decimal.toString(2),
        hex: decimal.toString(16).toUpperCase(),
        octal: decimal.toString(8),
      })
    } catch {
      setError(isRTL ? 'قيمة غير صالحة' : 'Invalid value')
    }
  }

  const bases = [
    { val: 'decimal' as Base, label: isRTL ? 'عشري (10)' : 'Decimal (10)' },
    { val: 'binary' as Base, label: isRTL ? 'ثنائي (2)' : 'Binary (2)' },
    { val: 'hex' as Base, label: isRTL ? 'سداسي عشر (16)' : 'Hex (16)' },
    { val: 'octal' as Base, label: isRTL ? 'ثماني (8)' : 'Octal (8)' },
  ]

  return (
    <div>
      <div className="mb-5">
        <label className="tool-label">{isRTL ? 'تحويل من' : 'Convert from'}</label>
        <div className="grid grid-cols-2 gap-2">
          {bases.map(b => (
            <button
              key={b.val}
              onClick={() => setFromBase(b.val)}
              className="py-2 rounded-xl text-sm font-bold transition-all"
              style={{
                background: fromBase === b.val ? 'linear-gradient(135deg, #06b6d4, #3b82f6)' : 'rgba(255,255,255,0.04)',
                border: fromBase === b.val ? 'none' : '1px solid rgba(6,182,212,0.2)',
                color: fromBase === b.val ? 'white' : '#9ca3af',
              }}
            >
              {b.label}
            </button>
          ))}
        </div>
      </div>
      <div className="mb-5">
        <label className="tool-label">{isRTL ? 'أدخل الرقم' : 'Enter number'}</label>
        <input className="tool-input font-mono" type="text" value={input} onChange={e => setInput(e.target.value)} placeholder={fromBase === 'binary' ? '1010' : fromBase === 'hex' ? 'FF' : '255'} />
        {error && <p className="text-red-400 text-sm mt-1">{error}</p>}
      </div>
      <button className="btn-primary w-full mb-5" onClick={convert}>{isRTL ? 'حوّل' : 'Convert'}</button>
      {result && (
        <div className="result-box space-y-3">
          {[
            { label: isRTL ? 'عشري (Decimal)' : 'Decimal', value: result.decimal.toString() },
            { label: isRTL ? 'ثنائي (Binary)' : 'Binary', value: result.binary },
            { label: isRTL ? 'سداسي عشر (Hex)' : 'Hexadecimal', value: result.hex },
            { label: isRTL ? 'ثماني (Octal)' : 'Octal', value: result.octal },
          ].map(({ label, value }) => (
            <div key={label} className="flex justify-between items-center border-b border-cyan-900/20 pb-2">
              <span className="text-gray-400 text-sm">{label}</span>
              <span className="font-mono text-cyan-400 font-bold text-lg">{value}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
