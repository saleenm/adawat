'use client'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Search, X } from 'lucide-react'
import { evaluate, format } from '@/lib/calc'
import { searchTools } from '@/lib/search'
import { getToolBySlug, type Tool } from '@/lib/tools'
import ToolIcon from './ToolIcon'

const KEY = 'adawat-recent'
export function rememberTool(slug: string) {
  try { localStorage.setItem(KEY, JSON.stringify([slug, ...recent().filter((s) => s !== slug)].slice(0, 5))) } catch {}
}
function recent(): string[] {
  try { return JSON.parse(localStorage.getItem(KEY) || '[]') } catch { return [] }
}
export const openSearch = () => dispatchEvent(new Event('open-search'))

export default function SearchDialog({ locale }: { locale: string }) {
  const lang = locale === 'ar' ? 'ar' : 'en'
  const ar = lang === 'ar'
  const router = useRouter()
  const dialog = useRef<HTMLDialogElement>(null)
  const [q, setQ] = useState('')
  const [at, setAt] = useState(0)
  const [last, setLast] = useState<Tool[]>([])

  useEffect(() => {
    const open = () => {
      setQ(''); setAt(0)
      const seen = recent().map(getToolBySlug).filter(Boolean) as Tool[]
      setLast(seen.length ? seen : (['vat', 'zakat', 'gratuity', 'currency', 'percentage'].map(getToolBySlug) as Tool[]))
      if (!dialog.current?.open) dialog.current?.showModal()
    }
    const key = (e: KeyboardEvent) => {
      const typing = /INPUT|TEXTAREA|SELECT/.test((e.target as HTMLElement).tagName)
      if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing)) { e.preventDefault(); open() }
    }
    addEventListener('open-search', open); addEventListener('keydown', key)
    return () => { removeEventListener('open-search', open); removeEventListener('keydown', key) }
  }, [])

  const sum = useMemo(() => evaluate(q), [q])
  const rows = q.trim() ? searchTools(q) : last
  const go = (t?: Tool) => { if (!t) return; dialog.current?.close(); router.push(`/${locale}/tools/${t.slug}`) }

  return (
    <dialog ref={dialog} className="search-dialog" aria-label={ar ? 'بحث' : 'Search'} onClick={(e) => { if (e.target === dialog.current) dialog.current?.close() }}>
      <div className="p-3">
        <div className="flex items-center gap-3 rounded-xl bg-ink/5 px-4 focus-within:ring-2 focus-within:ring-brand">
          <Search size={20} className="text-mute" aria-hidden />
          <input autoFocus value={q} dir={q ? 'auto' : ar ? 'rtl' : 'ltr'} onChange={(e) => { setQ(e.target.value); setAt(0) }} aria-label={ar ? 'ابحث عن أداة' : 'Find a tool'} placeholder={ar ? 'ابحث عن أداة أو اكتب عملية' : 'Find a tool or type a sum'}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') { e.preventDefault(); setAt((a) => Math.min(a + 1, rows.length - 1)) }
              if (e.key === 'ArrowUp') { e.preventDefault(); setAt((a) => Math.max(a - 1, 0)) }
              if (e.key === 'Enter') { e.preventDefault(); go(rows[at]) }
            }}
            className="h-14 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-mute" />
          <button aria-label={ar ? 'إغلاق' : 'Close'} onClick={() => dialog.current?.close()} className="grid size-11 place-items-center rounded-lg text-mute hover:text-ink"><X size={20} /></button>
        </div>
        {sum !== null && <p dir="ltr" className="mt-3 rounded-xl bg-brand px-5 py-4 text-end text-3xl font-extrabold tabular-nums text-white">= {format(sum)}</p>}
        {!q.trim() && <p className="px-3 pb-1 pt-4 text-sm font-bold text-mute">{ar ? 'وصول سريع' : 'Quick access'}</p>}
        <ul className="mt-1 max-h-[50vh] overflow-y-auto">
          {rows.map((t, i) => (
            <li key={t.slug}>
              <button onClick={() => go(t)} onMouseMove={() => setAt(i)} className={`flex min-h-14 w-full items-center gap-3 rounded-xl px-3 text-start font-bold ${i === at ? 'bg-brand/10' : ''}`}>
                <span className="tool-icon"><ToolIcon slug={t.slug} size={20} /></span>{t.name[lang]}
              </button>
            </li>
          ))}
        </ul>
        {q.trim().length > 1 && !rows.length && sum === null && <p className="px-3 py-8 text-center text-mute">{ar ? 'لا توجد أداة بهذا الاسم. جرّب كلمة أخرى مثل «ضريبة».' : 'No tool matches. Try another word, such as “tax”.'}</p>}
      </div>
    </dialog>
  )
}
