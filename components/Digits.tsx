'use client'

/** Digits roll to their new value like a counter, so a changed result reads as a change. */
export default function Digits({ value }: { value: string }) {
  const chars = value.split('')
  return (
    <span dir="ltr" className="digits" aria-label={value}>
      {chars.map((c, i) => {
        const key = chars.length - i
        return /\d/.test(c)
          ? <span key={key} className="digit" aria-hidden><span className="digit-reel" style={{ transform: `translateY(${-10 * +c}%)`, transitionDelay: `${Math.min(i, 6) * 28}ms` }}>{'0123456789'.split('').map((d) => <span key={d}>{d}</span>)}</span></span>
          : <span key={`${key}${c}`} aria-hidden>{c}</span>
      })}
    </span>
  )
}
