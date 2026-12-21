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
      className={`flex min-h-11 items-center gap-2 rounded-xl px-4 text-sm font-bold ring-1 transition-colors ${state !== 'idle' ? 'bg-brand text-white ring-brand' : 'bg-white ring-line hover:ring-brand'}`}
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
