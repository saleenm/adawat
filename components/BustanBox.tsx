import { STORE_URL, YOUTUBE_URL } from '@/lib/kids'

/** Leads from the free sheets to the full بستان المعرفة workbooks. */
export default function BustanBox({ locale }: { locale: string }) {
  const isRTL = locale === 'ar'
  return (
    <aside className="flex flex-col items-center gap-5 rounded-2xl bg-[#FFF4D6] p-6 text-center text-[#262640] sm:flex-row sm:text-start">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/kids/owl.webp" alt="" width={80} height={110} className="h-28 w-auto" />
      <div className="flex-1">
        <h2 className="mb-1 text-lg font-black">{isRTL ? 'بستان المعرفة' : 'Bustan Al-Maarifa'}</h2>
        <p className="text-sm leading-relaxed">
          {isRTL
            ? 'كتب أوراق عمل كاملة للروضة والبيت: الحروف، الأرقام، التلوين، صِل النقاط، وتتبّع الخطوط.'
            : 'Full printable workbooks for kindergarten and home: letters, numbers, coloring, connect the dots and line tracing.'}
        </p>
      </div>
      <a href={STORE_URL || YOUTUBE_URL} target="_blank" rel="noopener"
        className="rounded-xl bg-[#FF6B5B] px-6 py-3 font-black text-white transition-colors hover:bg-[#e85747]">
        {STORE_URL ? (isRTL ? 'تصفّح الكتب' : 'See the books') : (isRTL ? 'تابعنا على يوتيوب' : 'Follow on YouTube')}
      </a>
    </aside>
  )
}
