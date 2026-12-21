import Link from 'next/link'
import { CATEGORIES } from '@/lib/tools'
import { CATEGORY_INFO } from '@/lib/categories'

export default function Footer({ locale }: { locale: string }) {
  const ar = locale === 'ar'
  const base = `/${locale}`
  return (
    <footer className="mt-24 bg-brand-deep pb-28 text-[#CFE6D5] md:pb-10">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 pt-12 md:grid-cols-[1.2fr_2fr]">
        <div>
          <p className="text-2xl font-extrabold text-white">{ar ? 'أدوات' : 'Adawat'}</p>
          <p className="mt-2 max-w-xs leading-relaxed">{ar ? 'أدوات مجانية لمهامك اليومية، تعمل في متصفحك.' : 'Free tools for your daily tasks, right in your browser.'}</p>
        </div>
        <nav aria-label={ar ? 'التصنيفات' : 'Categories'} className="grid grid-cols-2 gap-x-6 sm:grid-cols-3">
          {CATEGORIES.map((c) => <Link key={c} href={`${base}#${c}`} className="foot-link">{CATEGORY_INFO[c][ar ? 'ar' : 'en']}</Link>)}
          <Link href={`${base}/kids`} className="foot-link">{ar ? 'أوراق الأطفال' : 'Kids worksheets'}</Link>
          <Link href={`${base}/about`} className="foot-link">{ar ? 'من نحن' : 'About'}</Link>
          <Link href={`${base}/privacy`} className="foot-link">{ar ? 'الخصوصية' : 'Privacy'}</Link>
        </nav>
      </div>
      <p className="mx-auto mt-8 max-w-6xl px-4 text-sm">© {new Date().getFullYear()} {ar ? 'أدوات' : 'Adawat'}</p>
    </footer>
  )
}
