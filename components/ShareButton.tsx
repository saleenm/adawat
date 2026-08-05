'use client'
import { useState } from 'react'

export default function ShareButton({ title, locale }: { title: string; locale: string }) {
  const isRTL = locale === 'ar'
  const [state, setState] = useState<'idle' | 'copied' | 'shared'>('idle')

  const share = async () => {
    const url = window.location.href
    if (navigator.share) {
      try {
        await navigator.share({ title, url })
        setState('shared')
        setTimeout(() => setState('idle'), 2000)
      } catch {}
    } else {
      await navigator.clipboard.writeText(url)
      setState('copied')
      setTimeout(() => setState('idle'), 2000)
    }
  }

  return (
    <button
      onClick={share}
      className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg font-bold transition-all duration-200"
      style={{
        background: state !== 'idle' ? 'rgba(34,197,94,0.12)' : 'rgba(255,255,255,0.05)',
        color: state !== 'idle' ? '#4ade80' : 'rgba(148,163,184,0.7)',
        border: `1px solid ${state !== 'idle' ? 'rgba(34,197,94,0.25)' : 'rgba(255,255,255,0.08)'}`,
      }}
    >
      {state === 'copied' ? (
        <>
          <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5" /></svg>
          {isRTL ? 'تم النسخ' : 'Copied!'}
        </>
      ) : state === 'shared' ? (
        <>
          <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5" /></svg>
          {isRTL ? 'تمت المشاركة' : 'Shared!'}
        </>
      ) : (
        <>
          <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" />
            <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" /><line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
          </svg>
          {isRTL ? 'مشاركة' : 'Share'}
        </>
      )}
    </button>
  )
}
