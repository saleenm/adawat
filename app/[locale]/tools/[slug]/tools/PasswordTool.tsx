'use client'
import { useState } from 'react'

const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
const LOWER = 'abcdefghijklmnopqrstuvwxyz'
const NUMBERS = '0123456789'
const SYMBOLS = '!@#$%^&*()_+-=[]{}|;:,.<>?'

export default function PasswordTool({ locale }: { locale: string }) {
  const isRTL = locale === 'ar'
  const [length, setLength] = useState(16)
  const [useUpper, setUseUpper] = useState(true)
  const [useLower, setUseLower] = useState(true)
  const [useNumbers, setUseNumbers] = useState(true)
  const [useSymbols, setUseSymbols] = useState(false)
  const [password, setPassword] = useState('')
  const [copied, setCopied] = useState(false)

  const generate = () => {
    let chars = ''
    if (useUpper) chars += UPPER
    if (useLower) chars += LOWER
    if (useNumbers) chars += NUMBERS
    if (useSymbols) chars += SYMBOLS
    if (!chars) chars = LOWER + NUMBERS

    let pwd = ''
    const array = new Uint32Array(length)
    crypto.getRandomValues(array)
    for (let i = 0; i < length; i++) {
      pwd += chars[array[i] % chars.length]
    }
    setPassword(pwd)
    setCopied(false)
  }

  const copy = async () => {
    await navigator.clipboard.writeText(password)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const getStrength = () => {
    let score = 0
    if (length >= 12) score++
    if (length >= 16) score++
    if (useUpper && useLower) score++
    if (useNumbers) score++
    if (useSymbols) score++
    if (score <= 1) return { label: isRTL ? 'ضعيف' : 'Weak', color: '#f87171', width: '25%' }
    if (score <= 2) return { label: isRTL ? 'متوسط' : 'Fair', color: '#fbbf24', width: '50%' }
    if (score <= 3) return { label: isRTL ? 'جيد' : 'Good', color: '#34d399', width: '75%' }
    return { label: isRTL ? 'قوي جداً' : 'Very Strong', color: '#06b6d4', width: '100%' }
  }

  const strength = getStrength()

  return (
    <div>
      <div className="space-y-5 mb-5">
        <div>
          <label className="tool-label">{isRTL ? `طول كلمة المرور: ${length} حرف` : `Password length: ${length} characters`}</label>
          <input type="range" min={6} max={64} value={length} onChange={e => setLength(parseInt(e.target.value))} />
          <div className="flex justify-between text-xs text-gray-600 mt-1">
            <span>6</span><span>64</span>
          </div>
        </div>
        <div className="space-y-2">
          <label className="tool-label">{isRTL ? 'خيارات' : 'Options'}</label>
          {[
            { state: useUpper, setter: setUseUpper, label: isRTL ? 'أحرف كبيرة (A-Z)' : 'Uppercase (A-Z)' },
            { state: useLower, setter: setUseLower, label: isRTL ? 'أحرف صغيرة (a-z)' : 'Lowercase (a-z)' },
            { state: useNumbers, setter: setUseNumbers, label: isRTL ? 'أرقام (0-9)' : 'Numbers (0-9)' },
            { state: useSymbols, setter: setUseSymbols, label: isRTL ? 'رموز (!@#$...)' : 'Symbols (!@#$...)' },
          ].map(({ state, setter, label }) => (
            <label key={label} className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" checked={state} onChange={e => setter(e.target.checked)} />
              <span className="text-gray-300 text-sm">{label}</span>
            </label>
          ))}
        </div>
        <div>
          <label className="tool-label">{isRTL ? 'مستوى الأمان' : 'Strength'}</label>
          <div className="h-2 rounded-full" style={{ background: 'rgba(255,255,255,0.06)' }}>
            <div className="h-full rounded-full transition-all" style={{ width: strength.width, background: strength.color }} />
          </div>
          <span className="text-xs mt-1 inline-block font-bold" style={{ color: strength.color }}>{strength.label}</span>
        </div>
      </div>
      <button className="btn-primary w-full mb-4" onClick={generate}>{isRTL ? 'أنشئ كلمة المرور' : 'Generate Password'}</button>
      {password && (
        <div className="result-box">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-400 text-sm">{isRTL ? 'كلمة المرور' : 'Password'}</span>
            <button
              className="text-xs px-3 py-1 rounded-lg font-bold"
              style={{ background: 'rgba(6,182,212,0.1)', color: '#06b6d4', border: '1px solid rgba(6,182,212,0.2)' }}
              onClick={copy}
            >
              {copied ? '✓' : (isRTL ? 'نسخ' : 'Copy')}
            </button>
          </div>
          <p className="text-cyan-400 font-mono text-lg tracking-wider break-all text-center">{password}</p>
        </div>
      )}
    </div>
  )
}
