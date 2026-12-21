'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Baby, Grid2x2, House, Search } from 'lucide-react'
import SearchDialog, { openSearch } from './SearchDialog'

export function Logo() {
  return (
    <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden>
      <rect width="34" height="34" rx="9" fill="#0E6B45" />
      <rect x="7" y="7" width="20" height="8" rx="2.5" fill="#CFE6D5" />
      <rect x="7" y="18" width="5.5" height="9" rx="2" fill="#fff" /><rect x="14.25" y="18" width="5.5" height="9" rx="2" fill="#fff" /><rect x="21.5" y="18" width="5.5" height="9" rx="2" fill="#FF7A1A" />
    </svg>
  )
}

export default function Header({ locale }: { locale: string }) {
  const pathname = usePathname()
  const ar = locale === 'ar'
  const base = `/${locale}`
  const other = ar ? 'en' : 'ar'
  const links = [
    { href: base, label: ar ? 'الرئيسية' : 'Home', icon: House, on: pathname === base },
    { href: `${base}/categories`, label: ar ? 'التصنيفات' : 'Categories', icon: Grid2x2, on: pathname.startsWith(`${base}/categories`) || pathname.startsWith(`${base}/tools`) },
    { href: `${base}/kids`, label: ar ? 'أوراق الأطفال' : 'Kids sheets', icon: Baby, on: pathname.startsWith(`${base}/kids`) },
  ]
  const [home, cats, kids] = links
  return (
    <>
      <a href="#main" className="skip">{ar ? 'انتقل إلى المحتوى' : 'Skip to content'}</a>
      <header className="sticky top-0 z-40 border-b border-line bg-paper" style={{ viewTransitionName: "site-header" }}>
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4">
          <Link href={base} className="flex items-center gap-2.5 text-xl font-extrabold"><Logo />{ar ? 'أدوات' : 'Adawat'}</Link>
          <nav aria-label={ar ? 'القائمة' : 'Main'} className="ms-6 hidden gap-1 md:flex">
            {links.map((l) => <Link key={l.href} href={l.href} aria-current={l.on ? 'page' : undefined} className="nav-link">{l.label}</Link>)}
          </nav>
          <button onClick={openSearch} className="ms-auto hidden min-h-11 w-56 items-center gap-2.5 rounded-xl bg-white px-4 text-sm text-mute ring-1 ring-line transition-shadow hover:ring-brand md:flex">
            <Search size={17} aria-hidden />{ar ? 'ابحث عن أداة' : 'Find a tool'}<kbd className="ms-auto rounded-md bg-ink/5 px-2 py-0.5 font-sans text-xs">/</kbd>
          </button>
          <Link href={pathname.replace(base, `/${other}`)} lang={other} hrefLang={other} className="ms-auto grid min-h-11 min-w-11 place-items-center rounded-xl px-3 text-sm font-bold hover:bg-ink/5 md:ms-0">{ar ? 'English' : 'عربي'}</Link>
        </div>
      </header>
      <nav aria-label={ar ? 'التنقل السريع' : 'Quick navigation'} className="tabbar md:hidden">
        {[home, cats].map((l) => <Tab key={l.href} {...l} />)}
        <button onClick={openSearch} className="tab"><span className="tab-icon"><Search size={22} aria-hidden /></span>{ar ? 'بحث' : 'Search'}</button>
        <Tab {...kids} label={ar ? 'الأطفال' : 'Kids'} />
      </nav>
      <SearchDialog locale={locale} />
    </>
  )
}

function Tab({ href, label, icon: Icon, on }: { href: string; label: string; icon: typeof House; on: boolean }) {
  return <Link href={href} aria-current={on ? 'page' : undefined} className="tab"><span className="tab-icon"><Icon size={22} aria-hidden /></span>{label}</Link>
}
