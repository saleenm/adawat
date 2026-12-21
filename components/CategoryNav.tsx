'use client'
import { useEffect, useRef, useState } from 'react'
import ToolIcon from './ToolIcon'

/** Sticky category strip. The marker follows the section being read. */
export default function CategoryNav({ items, label }: { items: { id: string; name: string }[]; label: string }) {
  const [active, setActive] = useState(items[0].id)
  const list = useRef<HTMLDivElement>(null)
  const [mark, setMark] = useState({ x: 0, w: 0 })

  useEffect(() => {
    const onScroll = () => {
      const line = 180
      let now = items[0].id
      for (const { id } of items) if ((document.getElementById(id)?.getBoundingClientRect().top ?? 1e9) <= line) now = id
      setActive(now)
    }
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [items])

  useEffect(() => {
    const el = list.current?.querySelector<HTMLElement>(`[data-id="${active}"]`)
    if (!el || !list.current) return
    const measure = () => setMark({ x: el.offsetLeft, w: el.offsetWidth })
    measure()
    // Labels change width when the web font arrives
    const watch = new ResizeObserver(measure)
    watch.observe(list.current)
    const box = list.current.parentElement!
    const a = el.getBoundingClientRect(), b = box.getBoundingClientRect()
    if (a.left < b.left + 16 || a.right > b.right - 16) box.scrollBy({ left: a.left - b.left - b.width / 2 + a.width / 2, behavior: 'smooth' })
    return () => watch.disconnect()
  }, [active])

  return (
    <nav aria-label={label} className="cat-nav">
      <div ref={list} className="relative flex w-max gap-1 p-1">
        <span aria-hidden className="cat-mark" style={{ width: mark.w, transform: `translateX(${mark.x}px)` }} />
        {items.map(({ id, name }) => (
          <a key={id} href={`#${id}`} data-id={id} aria-current={active === id || undefined} className="relative flex min-h-11 items-center gap-2 whitespace-nowrap rounded-xl px-4 text-sm font-bold text-mute transition-colors aria-[current]:text-white">
            <ToolIcon slug={id} size={17} />{name}
          </a>
        ))}
      </div>
    </nav>
  )
}
