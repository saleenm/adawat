// A small, safe evaluator for the smart field: "15% من 230", "خصم 20% من 350", "1200 / 4 + 50".
export function normalize(input: string) {
  return input
    .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))
    .replace(/٫/g, '.').replace(/[٬,](?=\d{3})/g, '').replace(/٪/g, '%')
    .replace(/[×xX✕](?=\s*[\d(.])/g, '*').replace(/÷/g, '/').replace(/[−–]/g, '-')
}

export function evaluate(raw: string): number | null {
  const s = normalize(raw).trim()
  const num = '(\\d+(?:\\.\\d+)?)'
  const off = s.match(new RegExp(`^(?:خصم|discount|off)\\s*${num}\\s*%?\\s*(?:من|على|of|from|on)?\\s*${num}$`, 'i'))
  if (off) return clean(+off[2] * (1 - +off[1] / 100))
  const of = s.match(new RegExp(`^${num}\\s*%\\s*(?:من|of)\\s*${num}$`, 'i'))
  if (of) return clean((+of[1] / 100) * +of[2])
  if (!/^[\d\s.+\-*/()%]+$/.test(s) || !/[+\-*/%]/.test(s)) return null

  const t = s.match(/\d+(?:\.\d+)?|[+\-*/()%]/g) ?? []
  let i = 0
  let bad = false
  // The percent sign after + or - means "percent of what came before", as on a pocket calculator.
  const factor = (): { v: number; pct: boolean } => {
    const k = t[i++]
    let v: number
    if (k === '-') { const f = factor(); return { v: -f.v, pct: f.pct } }
    if (k === '(') { v = sum(); if (t[i++] !== ')') bad = true }
    else if (k !== undefined && /\d/.test(k)) v = +k
    else { bad = true; return { v: 0, pct: false } }
    let pct = false
    while (t[i] === '%') { i++; pct = true }
    return { v, pct }
  }
  const product = (): { v: number; pct: boolean } => {
    const a = factor()
    if (t[i] !== '*' && t[i] !== '/') return a
    let v = a.pct ? a.v / 100 : a.v
    while (t[i] === '*' || t[i] === '/') {
      const op = t[i++]
      const b = factor()
      const n = b.pct ? b.v / 100 : b.v
      v = op === '*' ? v * n : v / n
    }
    return { v, pct: false }
  }
  function sum(): number {
    const a = product()
    let v = a.pct ? a.v / 100 : a.v
    while (t[i] === '+' || t[i] === '-') {
      const sign = t[i++] === '+' ? 1 : -1
      const b = product()
      v += sign * (b.pct ? (v * b.v) / 100 : b.v)
    }
    return v
  }
  const v = sum()
  if (bad || i < t.length) return null
  return clean(v)
}

function clean(v: number) {
  return Number.isFinite(v) ? Math.round(v * 1e6) / 1e6 : null
}

export const format = (v: number) => v.toLocaleString('en-US', { maximumFractionDigits: 6 })
