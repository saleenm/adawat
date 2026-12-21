import '@fontsource/scheherazade-new/700.css'
import '@fontsource/andika/400.css'
import Link from 'next/link'
import BustanBox from '@/components/BustanBox'
import { kidsMetadata } from '@/lib/kids'
import NameTracing from './NameTracing'

interface Props { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  return locale === 'ar'
    ? kidsMetadata(locale, '/kids/name-tracing', 'ورقة تتبّع الاسم بالعربي للطباعة مجاناً', 'اكتب اسم الطفل واحصل على ورقة تتبّع بخط النسخ جاهزة للطباعة بمقاس A4، مجاناً وبدون تسجيل. تدعم العربية والإنجليزية.')
    : kidsMetadata(locale, '/kids/name-tracing', 'Free Name Tracing Worksheet Maker (Arabic & English)', 'Type a name and print an A4 tracing sheet right away. Works in Arabic and English, free and with no sign-up.')
}

export default async function NameTracingPage({ params }: Props) {
  const { locale } = await params
  const isRTL = locale === 'ar'
  const steps = isRTL
    ? ['اكتب الاسم، ويمكنك إضافة التشكيل.', 'اختر عدد الأسطر ودرجة اللون الرمادي.', 'اضغط «اطبع»، أو اختر «حفظ PDF» من نافذة الطباعة.']
    : ['Type the name. Arabic vowel marks work too.', 'Choose the number of lines and how light the letters are.', 'Press Print, or choose “Save as PDF” in the print window.']
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <nav className="mb-6 text-sm text-gray-500">
        <Link href={`/${locale}/kids`} className="hover:text-cyan-400">{isRTL ? 'أوراق الأطفال' : 'Kids worksheets'}</Link>
      </nav>
      <h1 className="mb-3 text-3xl font-black text-white">{isRTL ? 'ورقة تتبّع الاسم' : 'Name tracing sheet'}</h1>
      <p className="mb-8 max-w-2xl leading-relaxed text-gray-400">
        {isRTL ? 'يتعلّم الأطفال كتابة أسمائهم بالمرور على الحروف، ثم بالكتابة وحدهم في آخر الورقة.' : 'Children learn to write their name by tracing it, then by writing it alone at the bottom of the sheet.'}
      </p>
      <NameTracing locale={locale} />
      <section className="my-12">
        <h2 className="mb-3 text-xl font-black text-white">{isRTL ? 'الطريقة' : 'How to use it'}</h2>
        <ol className="list-decimal space-y-2 ps-5 text-gray-300">{steps.map((s) => <li key={s}>{s}</li>)}</ol>
      </section>
      <BustanBox locale={locale} />
    </div>
  )
}
