'use client'
import { useState } from 'react'

export default function DeduplicateTool({ locale }: { locale: string }) {
  const isAr = locale === 'ar'
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')
  const [stats, setStats] = useState<{ before: number; after: number; removed: number } | null>(null)
  const [copied, setCopied] = useState(false)

  const process = () => {
    const lines = input.split('\n')
    const before = lines.filter(l => l.trim()).length
    const unique = [...new Set(lines.map(l => l.trim()).filter(Boolean))]
    const after = unique.length
    setOutput(unique.join('\n'))
    setStats({ before, after, removed: before - after })
  }

  const copy = () => {
    navigator.clipboard.writeText(output)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="space-y-5">
      <div>
        <label className="block text-sm text-gray-400 mb-2">{isAr ? 'الصق قائمتك هنا (كل عنصر في سطر منفصل)' : 'Paste your list here (one item per line)'}</label>
        <textarea className="tool-input" rows={8} value={input} onChange={e => setInput(e.target.value)}
          placeholder={isAr ? 'أحمد\nمحمد\nأحمد\nعلي\nمحمد\nسارة...' : 'apple\nbanana\napple\norange\nbanana...'} />
      </div>

      <button className="btn-primary w-full" onClick={process}>
        {isAr ? '🧹 أزل التكرار' : '🧹 Remove Duplicates'}
      </button>

      {stats && (
        <div className="grid grid-cols-3 gap-3 text-center">
          {[
            { label: isAr ? 'قبل' : 'Before', val: stats.before, color: '#6b7280' },
            { label: isAr ? 'بعد' : 'After', val: stats.after, color: '#06b6d4' },
            { label: isAr ? 'محذوف' : 'Removed', val: stats.removed, color: '#f87171' },
          ].map(({ label, val, color }) => (
            <div key={label} className="p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
              <p className="text-xs text-gray-500 mb-1">{label}</p>
              <p className="text-xl font-black" style={{ color }}>{val}</p>
            </div>
          ))}
        </div>
      )}

      {output && (
        <div className="result-box">
          <div className="flex items-center justify-between mb-3">
            <span className="text-cyan-400 font-bold text-sm">{isAr ? 'النتيجة' : 'Result'}</span>
            <button onClick={copy} className="text-xs px-3 py-1.5 rounded-lg font-bold transition-colors"
              style={{ background: copied ? 'rgba(34,197,94,0.15)' : 'rgba(6,182,212,0.1)', color: copied ? '#4ade80' : '#06b6d4', border: `1px solid ${copied ? 'rgba(34,197,94,0.3)' : 'rgba(6,182,212,0.2)'}` }}>
              {copied ? (isAr ? '✓ تم' : '✓ Done') : (isAr ? 'نسخ' : 'Copy')}
            </button>
          </div>
          <pre className="text-sm text-gray-300 whitespace-pre-wrap max-h-48 overflow-y-auto">{output}</pre>
        </div>
      )}
    </div>
  )
}
