'use client'
import { useState } from 'react'

export default function GPACalculatorTool({ locale }: { locale: string }) {
  const isRTL = locale === 'ar'
  const [scale, setScale] = useState<'4' | '5'>('4')
  const [courses, setCourses] = useState([
    { name: '', grade: '', hours: '' },
    { name: '', grade: '', hours: '' },
    { name: '', grade: '', hours: '' },
  ])
  const [gpa, setGpa] = useState<number | null>(null)

  const gradePoints4: Record<string, number> = { 'A+': 4, 'A': 4, 'A-': 3.75, 'B+': 3.5, 'B': 3, 'B-': 2.75, 'C+': 2.5, 'C': 2, 'C-': 1.75, 'D+': 1.5, 'D': 1, 'F': 0 }
  const gradePoints5: Record<string, number> = { 'A+': 5, 'A': 5, 'A-': 4.75, 'B+': 4.5, 'B': 4, 'B-': 3.75, 'C+': 3.5, 'C': 3, 'C-': 2.75, 'D+': 2.5, 'D': 2, 'F': 0 }

  const calculate = () => {
    const points = scale === '4' ? gradePoints4 : gradePoints5
    let totalPoints = 0, totalHours = 0
    for (const c of courses) {
      const h = parseFloat(c.hours)
      const p = points[c.grade]
      if (h > 0 && p !== undefined) { totalPoints += p * h; totalHours += h }
    }
    if (totalHours === 0) return
    setGpa(totalPoints / totalHours)
  }

  const addCourse = () => setCourses([...courses, { name: '', grade: '', hours: '' }])
  const updateCourse = (i: number, field: string, val: string) => {
    const updated = [...courses]
    updated[i] = { ...updated[i], [field]: val }
    setCourses(updated)
  }

  const grades = Object.keys(scale === '4' ? gradePoints4 : gradePoints5)

  return (
    <div className="space-y-4" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="flex gap-2">
        {(['4', '5'] as const).map(s => (
          <button key={s} onClick={() => setScale(s)}
            className="px-4 py-2 rounded-xl text-sm font-bold transition-all"
            style={{ background: scale === s ? 'rgba(6,182,212,0.2)' : 'rgba(255,255,255,0.05)', border: `1px solid ${scale === s ? 'rgba(6,182,212,0.4)' : 'rgba(255,255,255,0.1)'}`, color: scale === s ? '#06b6d4' : '#94a3b8' }}>
            {isRTL ? `نظام ${s} نقاط` : `${s}-point scale`}
          </button>
        ))}
      </div>
      <div className="space-y-2">
        {courses.map((c, i) => (
          <div key={i} className="grid grid-cols-5 gap-2">
            <input value={c.name} onChange={e => updateCourse(i, 'name', e.target.value)}
              placeholder={isRTL ? 'المادة' : 'Course'} className="col-span-2 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white text-sm outline-none focus:border-cyan-500/50" />
            <select value={c.grade} onChange={e => updateCourse(i, 'grade', e.target.value)}
              className="bg-white/5 border border-white/10 rounded-xl px-2 py-2 text-white text-sm outline-none focus:border-cyan-500/50">
              <option value="">{isRTL ? 'التقدير' : 'Grade'}</option>
              {grades.map(g => <option key={g} value={g}>{g}</option>)}
            </select>
            <input value={c.hours} onChange={e => updateCourse(i, 'hours', e.target.value)}
              type="number" placeholder={isRTL ? 'ساعات' : 'Hours'} className="col-span-2 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white text-sm outline-none focus:border-cyan-500/50" />
          </div>
        ))}
      </div>
      <button onClick={addCourse} className="text-sm text-cyan-400 hover:text-cyan-300 transition-colors">
        + {isRTL ? 'إضافة مادة' : 'Add Course'}
      </button>
      <button onClick={calculate} className="btn-primary w-full py-3 rounded-xl font-bold">
        {isRTL ? 'احسب المعدل' : 'Calculate GPA'}
      </button>
      {gpa !== null && (
        <div className="rounded-xl p-5 text-center" style={{ background: 'rgba(6,182,212,0.08)', border: '1px solid rgba(6,182,212,0.2)' }}>
          <div className="text-sm text-gray-400 mb-1">{isRTL ? 'معدلك التراكمي' : 'Your GPA'}</div>
          <div className="text-5xl font-black text-cyan-400">{gpa.toFixed(2)}</div>
          <div className="text-sm text-gray-400 mt-1">{isRTL ? `من ${scale} نقاط` : `out of ${scale}`}</div>
        </div>
      )}
    </div>
  )
}
