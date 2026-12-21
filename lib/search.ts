import { TOOLS, type Tool } from './tools'

const fold = (s: string) => s.toLowerCase().replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/[\u064B-\u0652]/g, '')

/** Every word must match; names count more than descriptions. */
export function searchTools(query: string, limit = 7): Tool[] {
  const words = fold(query).split(/\s+/).filter(Boolean)
  if (!words.length || words.join('').length < 2) return []
  return TOOLS.map((t) => {
    const name = fold(`${t.name.ar} ${t.name.en}`)
    const rest = fold(`${t.keywords.join(' ')} ${t.description.ar} ${t.description.en}`)
    let score = 0
    for (const w of words) {
      if (name.includes(w)) score += 3
      else if (rest.includes(w)) score += 1
      else return { t, score: 0 }
    }
    return { t, score: score + (t.popular ? 0.5 : 0) }
  }).filter((x) => x.score > 0).sort((a, b) => b.score - a.score).slice(0, limit).map((x) => x.t)
}
