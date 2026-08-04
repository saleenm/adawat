'use client'
import { useState } from 'react'

export default function TextCaseTool({ locale }: { locale: string }) {
  const isRTL = locale === 'ar'
  const [input, setInput] = useState('')
  const [result, setResult] = useState('')
  const [copied, setCopied] = useState(false)

  const convert = (type: string) => {
    switch (type) {
      case 'upper': setResult(input.toUpperCase()); break
      case 'lower': setResult(input.toLowerCase()); break
      case 'title': setResult(input.replace(/\w\S*/g, w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())); break
      case 'sentence': setResult(input.charAt(0).toUpperCase() + input.slice(1).toLowerCase()); break
      case 'alternate': setResult(input.split('').map((c, i) => i % 2 === 0 ? c.toUpperCase() : c.toLowerCase()).join('')); break
      case 'reverse': setResult(input.split('').reverse().join('')); break
    }
  }

  const copy = async () => {
    await navigator.clipboard.writeText(result)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const buttons = [
    { key: 'upper', label: isRTL ? 'أحرف كبيرة (UPPER)' : 'UPPERCASE' },
    { key: 'lower', label: isRTL ? 'أحرف صغيرة (lower)' : 'lowercase' },
    { key: 'title', label: isRTL ? 'عنوان (Title Case)' : 'Title Case' },
    { key: 'sentence', label: isRTL ? 'جملة (Sentence case)' : 'Sentence case' },
    { key: 'alternate', label: isRTL ? 'متناوب (AlTeRnAtE)' : 'AlTeRnAtE' },
    { key: 'reverse', label: isRTL ? 'معكوس' : 'Reverse' },
  ]

  return (
    <div>
      <div className="mb-4">
        <label className="tool-label">{isRTL ? 'النص المدخل' : 'Input text'}</label>
        <textarea className="tool-textarea" value={input} onChange={e => setInput(e.target.value)} placeholder={isRTL ? 'أدخل النص هنا...' : 'Enter text here...'} />
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mb-4">
        {buttons.map(b => (
          <button
            key={b.key}
            onClick={() => convert(b.key)}
            className="py-2 px-3 rounded-xl text-sm font-bold transition-all"
            style={{ background: 'rgba(6,182,212,0.08)', border: '1px solid rgba(6,182,212,0.2)', color: '#06b6d4' }}
          >
            {b.label}
          </button>
        ))}
      </div>
      {result && (
        <div className="result-box">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-400 text-sm">{isRTL ? 'النتيجة' : 'Result'}</span>
            <button
              className="text-xs px-3 py-1 rounded-lg font-bold"
              style={{ background: 'rgba(6,182,212,0.1)', color: '#06b6d4', border: '1px solid rgba(6,182,212,0.2)' }}
              onClick={copy}
            >
              {copied ? (isRTL ? '✓ تم!' : '✓ Done!') : (isRTL ? 'نسخ' : 'Copy')}
            </button>
          </div>
          <p className="text-white font-mono whitespace-pre-wrap break-all">{result}</p>
        </div>
      )}
    </div>
  )
}
