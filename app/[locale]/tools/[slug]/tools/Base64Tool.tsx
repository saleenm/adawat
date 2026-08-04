'use client'
import { useState } from 'react'

export default function Base64Tool({ locale }: { locale: string }) {
  const isRTL = locale === 'ar'
  const [input, setInput] = useState('')
  const [result, setResult] = useState('')
  const [mode, setMode] = useState<'encode' | 'decode'>('encode')
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)

  const convert = () => {
    setError('')
    try {
      if (mode === 'encode') {
        setResult(btoa(unescape(encodeURIComponent(input))))
      } else {
        setResult(decodeURIComponent(escape(atob(input.trim()))))
      }
    } catch {
      setError(isRTL ? 'نص غير صالح لفك التشفير' : 'Invalid Base64 input')
    }
  }

  const copy = async () => {
    await navigator.clipboard.writeText(result)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div>
      <div className="flex gap-2 mb-5">
        {[
          { val: 'encode' as const, label: isRTL ? 'تشفير (Encode)' : 'Encode' },
          { val: 'decode' as const, label: isRTL ? 'فك تشفير (Decode)' : 'Decode' },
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
          {mode === 'encode' ? (isRTL ? 'النص العادي' : 'Plain text') : (isRTL ? 'نص Base64' : 'Base64 text')}
        </label>
        <textarea
          className="tool-textarea font-mono"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder={mode === 'encode' ? (isRTL ? 'أدخل النص هنا...' : 'Enter text here...') : 'SGVsbG8gV29ybGQ='}
          dir="ltr"
        />
      </div>
      <button className="btn-primary w-full mb-5" onClick={convert}>
        {mode === 'encode' ? (isRTL ? 'شفّر' : 'Encode') : (isRTL ? 'فك التشفير' : 'Decode')}
      </button>
      {error && <p className="text-red-400 text-sm mb-3">{error}</p>}
      {result && (
        <div className="result-box">
          <div className="flex justify-between items-center mb-2">
            <span className="text-gray-400 text-sm">{isRTL ? 'النتيجة' : 'Result'}</span>
            <button
              className="text-xs px-3 py-1 rounded-lg font-bold"
              style={{ background: 'rgba(6,182,212,0.1)', color: '#06b6d4', border: '1px solid rgba(6,182,212,0.2)' }}
              onClick={copy}
            >
              {copied ? (isRTL ? '✓ تم!' : '✓ Copied!') : (isRTL ? 'نسخ' : 'Copy')}
            </button>
          </div>
          <p className="text-cyan-400 font-mono text-sm break-all">{result}</p>
        </div>
      )}
    </div>
  )
}
