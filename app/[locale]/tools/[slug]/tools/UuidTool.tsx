'use client'
import { useState } from 'react'

function generateUUID(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
    const r = (Math.random() * 16) | 0
    const v = c === 'x' ? r : (r & 0x3) | 0x8
    return v.toString(16)
  })
}

export default function UuidTool({ locale }: { locale: string }) {
  const isRTL = locale === 'ar'
  const [count, setCount] = useState(1)
  const [uuids, setUuids] = useState<string[]>([])
  const [copied, setCopied] = useState<number | 'all' | null>(null)

  const generate = () => {
    setUuids(Array.from({ length: count }, generateUUID))
  }

  const copy = async (text: string, idx: number | 'all') => {
    await navigator.clipboard.writeText(text)
    setCopied(idx)
    setTimeout(() => setCopied(null), 2000)
  }

  return (
    <div>
      <div className="space-y-4 mb-5">
        <div>
          <label className="tool-label">{isRTL ? `عدد المعرّفات: ${count}` : `Count: ${count}`}</label>
          <input type="range" min={1} max={10} value={count} onChange={e => setCount(parseInt(e.target.value))} />
          <div className="flex justify-between text-xs text-gray-600 mt-1">
            <span>1</span><span>10</span>
          </div>
        </div>
      </div>
      <button className="btn-primary w-full mb-5" onClick={generate}>{isRTL ? 'أنشئ UUID' : 'Generate UUID'}</button>
      {uuids.length > 0 && (
        <div className="space-y-2">
          {uuids.length > 1 && (
            <div className="flex justify-end mb-2">
              <button
                className="text-xs px-3 py-1 rounded-lg font-bold"
                style={{ background: 'rgba(6,182,212,0.1)', color: '#06b6d4', border: '1px solid rgba(6,182,212,0.2)' }}
                onClick={() => copy(uuids.join('\n'), 'all')}
              >
                {copied === 'all' ? '✓' : (isRTL ? 'نسخ الكل' : 'Copy all')}
              </button>
            </div>
          )}
          {uuids.map((uuid, i) => (
            <div
              key={i}
              className="flex items-center justify-between p-3 rounded-xl"
              style={{ background: 'rgba(6,182,212,0.05)', border: '1px solid rgba(6,182,212,0.12)' }}
            >
              <code className="text-cyan-400 text-sm font-mono flex-1">{uuid}</code>
              <button
                className="ms-3 text-xs px-2 py-1 rounded font-bold flex-shrink-0"
                style={{ background: 'rgba(6,182,212,0.1)', color: copied === i ? '#34d399' : '#06b6d4' }}
                onClick={() => copy(uuid, i)}
              >
                {copied === i ? '✓' : (isRTL ? 'نسخ' : 'Copy')}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
