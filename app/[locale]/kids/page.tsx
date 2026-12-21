import Link from 'next/link'
import BustanBox from '@/components/BustanBox'
import { SHEETS, kidsMetadata } from '@/lib/kids'

interface Props { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  return locale === 'ar'
    ? kidsMetadata(locale, '/kids', 'أوراق عمل مجانية للأطفال جاهزة للطباعة', 'أوراق عمل مجانية لرياض الأطفال بصيغة PDF: تتبّع الاسم بالعربي، صِل النقاط، ولوّن حسب الرقم. حمّل واطبع بدون تسجيل.')
    : kidsMetadata(locale, '/kids', 'Free Printable Kids Worksheets', 'Free kindergarten worksheets in PDF: Arabic name tracing, connect the dots and color by number. Download and print, no sign-up.')
}

export default async function KidsPage({ params }: Props) {
  const { locale } = await params
  const isRTL = locale === 'ar'
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="mb-3 text-3xl font-black text-white">{isRTL ? 'أوراق عمل مجانية للأطفال' : 'Free worksheets for kids'}</h1>
      <p className="mb-8 max-w-2xl leading-relaxed text-gray-400">
        {isRTL
          ? 'للمعلمات والمعلمين والأمهات. كل ورقة بمقاس A4، حمّلها واطبعها كما تشاء للروضة أو البيت.'
          : 'For teachers and parents. Every sheet is A4. Download it and print as many copies as you like for class or home.'}
      </p>

      <Link href={`/${locale}/kids/name-tracing`}
        className="mb-10 flex flex-col gap-4 rounded-2xl bg-[#2EC4B6] p-7 text-[#06302c] transition-transform hover:-translate-y-0.5 sm:flex-row sm:items-center">
        <div className="flex-1">
          <h2 className="mb-1 text-2xl font-black">{isRTL ? 'اصنع ورقة تتبّع الاسم' : 'Make a name tracing sheet'}</h2>
          <p className="font-semibold">{isRTL ? 'اكتب أي اسم، وتظهر الورقة جاهزة للطباعة فوراً.' : 'Type any name in Arabic or English and print the sheet right away.'}</p>
        </div>
        <span className="rounded-xl bg-[#06302c] px-6 py-3 text-center font-black text-white">{isRTL ? 'ابدأ' : 'Start'}</span>
      </Link>

      <h2 className="mb-5 text-xl font-black text-white">{isRTL ? 'أوراق جاهزة' : 'Ready to print'}</h2>
      <ul className="mb-12 grid grid-cols-2 gap-4 md:grid-cols-3">
        {SHEETS.map((s) => (
          <li key={s.file}>
            <a href={`/kids/${s.file}-${locale}.pdf`} download className="group block rounded-2xl bg-white p-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/kids/${s.file}-${locale}.webp`} alt={isRTL ? s.ar : s.en} width={420} height={594} loading="lazy" className="w-full rounded-xl" />
              <span className="flex items-center justify-between gap-2 px-2 py-3 text-sm font-bold text-[#262640]">
                {isRTL ? s.ar : s.en}
                <span className="rounded-lg bg-[#5B6EE1] px-3 py-1 text-xs text-white group-hover:bg-[#4457cc]">PDF</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      <BustanBox locale={locale} />
    </div>
  )
}
