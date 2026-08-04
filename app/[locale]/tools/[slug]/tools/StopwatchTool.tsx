'use client'
import { useState, useEffect, useRef } from 'react'

export default function StopwatchTool({ locale }: { locale: string }) {
  const isRTL = locale === 'ar'
  const [time, setTime] = useState(0)
  const [running, setRunning] = useState(false)
  const [laps, setLaps] = useState<number[]>([])
  const [mode, setMode] = useState<'stopwatch' | 'timer'>('stopwatch')
  const [timerInput, setTimerInput] = useState('60')
  const [timerTime, setTimerTime] = useState(0)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const format = (ms: number) => {
    const h = Math.floor(ms / 3600000)
    const m = Math.floor((ms % 3600000) / 60000)
    const s = Math.floor((ms % 60000) / 1000)
    const cs = Math.floor((ms % 1000) / 10)
    if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}.${String(cs).padStart(2, '0')}`
  }

  useEffect(() => {
    if (running) {
      const start = Date.now() - (mode === 'stopwatch' ? time : 0)
      const timerEnd = mode === 'timer' ? Date.now() + timerTime : 0
      intervalRef.current = setInterval(() => {
        if (mode === 'stopwatch') {
          setTime(Date.now() - start)
        } else {
          const remaining = timerEnd - Date.now()
          if (remaining <= 0) {
            setTimerTime(0)
            setRunning(false)
          } else {
            setTimerTime(remaining)
          }
        }
      }, 10)
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current) }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, mode])

  const startTimer = () => {
    const secs = parseInt(timerInput) || 60
    setTimerTime(secs * 1000)
    setRunning(true)
  }

  const reset = () => {
    setRunning(false)
    setTime(0)
    setLaps([])
    setTimerTime(0)
  }

  const lap = () => {
    setLaps(prev => [...prev, time])
  }

  return (
    <div>
      <div className="flex gap-2 mb-5">
        {[
          { val: 'stopwatch' as const, label: isRTL ? '⏱ ساعة إيقاف' : '⏱ Stopwatch' },
          { val: 'timer' as const, label: isRTL ? '⏳ مؤقت' : '⏳ Timer' },
        ].map(m => (
          <button
            key={m.val}
            onClick={() => { setMode(m.val); reset() }}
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

      {mode === 'timer' && !running && timerTime === 0 && (
        <div className="mb-5">
          <label className="tool-label">{isRTL ? 'المدة (ثانية)' : 'Duration (seconds)'}</label>
          <input className="tool-input text-center text-2xl font-mono" type="number" value={timerInput} onChange={e => setTimerInput(e.target.value)} />
        </div>
      )}

      <div
        className="text-center py-8 mb-5 rounded-2xl"
        style={{ background: 'rgba(6,182,212,0.04)', border: '1px solid rgba(6,182,212,0.12)' }}
      >
        <div
          className="text-6xl font-black tracking-wide"
          style={{
            fontFamily: 'monospace',
            color: mode === 'timer' && timerTime < 10000 && timerTime > 0 ? '#f87171' : '#06b6d4'
          }}
        >
          {mode === 'stopwatch' ? format(time) : format(timerTime)}
        </div>
      </div>

      <div className="flex gap-3 mb-5">
        <button
          className="btn-primary flex-1"
          onClick={() => {
            if (mode === 'timer' && !running && timerTime === 0) {
              startTimer()
            } else {
              setRunning(!running)
            }
          }}
        >
          {running ? (isRTL ? 'إيقاف مؤقت' : 'Pause') : (isRTL ? 'تشغيل' : 'Start')}
        </button>
        {mode === 'stopwatch' && running && (
          <button className="btn-secondary px-4" onClick={lap}>{isRTL ? 'لفة' : 'Lap'}</button>
        )}
        <button className="btn-secondary px-4" onClick={reset}>{isRTL ? 'إعادة' : 'Reset'}</button>
      </div>

      {laps.length > 0 && (
        <div className="space-y-2">
          <div className="text-gray-400 text-sm font-bold">{isRTL ? 'اللفات' : 'Laps'}</div>
          {laps.map((lap, i) => (
            <div key={i} className="flex justify-between px-3 py-2 rounded-lg" style={{ background: 'rgba(255,255,255,0.03)' }}>
              <span className="text-gray-500 text-sm">{isRTL ? `لفة ${laps.length - i}` : `Lap ${i + 1}`}</span>
              <span className="font-mono text-white">{format(lap)}</span>
            </div>
          )).reverse()}
        </div>
      )}
    </div>
  )
}
