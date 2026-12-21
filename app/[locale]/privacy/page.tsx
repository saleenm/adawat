interface Props {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  return {
    title: locale === 'ar' ? 'سياسة الخصوصية' : 'Privacy Policy',
  }
}

export default async function PrivacyPage({ params }: Props) {
  const { locale } = await params
  const isRTL = locale === 'ar'

  const sections = isRTL
    ? [
        { title: 'جمع البيانات', body: 'لا نجمع أي بيانات شخصية من مستخدمينا. جميع العمليات الحسابية تتم في متصفحك ولا ترسل إلى خوادمنا.' },
        { title: 'ملفات تعريف الارتباط (Cookies)', body: 'قد نستخدم ملفات تعريف الارتباط الضرورية فقط لتذكر تفضيلاتك (مثل اللغة المختارة). لا نستخدم ملفات تتبع لأغراض تسويقية.' },
        { title: 'الإعلانات', body: 'يستخدم الموقع Google AdSense لعرض الإعلانات. قد تستخدم Google ملفات تعريف الارتباط لعرض إعلانات ملائمة بناءً على زياراتك السابقة.' },
        { title: 'التحليلات', body: 'لا نستخدم أداة تحليلات تتبع الزوار. تستضيف Cloudflare الموقع وقد تسجّل بيانات تقنية مثل عنوان IP لحمايته.' },
        { title: 'روابط خارجية', body: 'قد يحتوي الموقع على روابط لمواقع خارجية. لسنا مسؤولين عن سياسات الخصوصية لتلك المواقع.' },
        { title: 'التواصل', body: 'إذا كان لديك أي استفسار بشأن الخصوصية، يمكنك التواصل معنا عبر البريد الإلكتروني.' },
      ]
    : [
        { title: 'Data Collection', body: 'We do not collect any personal data from our users. All calculations happen in your browser and are never sent to our servers.' },
        { title: 'Cookies', body: 'We may use essential cookies only to remember your preferences (such as your chosen language). We do not use tracking cookies for marketing purposes.' },
        { title: 'Advertising', body: 'This website uses Google AdSense to display ads. Google may use cookies to show relevant ads based on your past visits.' },
        { title: 'Analytics', body: 'We do not use visitor tracking analytics. Cloudflare hosts the site and may log technical data such as IP addresses to protect it.' },
        { title: 'External Links', body: 'The website may contain links to external sites. We are not responsible for the privacy policies of those sites.' },
        { title: 'Contact', body: 'If you have any questions about our privacy policy, you can reach us via email.' },
      ]

  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1
        className="text-3xl font-black mb-2"
        style={{
          background: 'linear-gradient(135deg, #fff, #06b6d4)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}
      >
        {isRTL ? 'سياسة الخصوصية' : 'Privacy Policy'}
      </h1>
      <p className="text-gray-500 mb-10 text-sm">
        {isRTL ? 'آخر تحديث: يناير 2025' : 'Last updated: January 2025'}
      </p>

      <div className="space-y-5">
        {sections.map(sec => (
          <div key={sec.title} className="glass rounded-2xl p-6">
            <h2 className="font-black text-white mb-2">{sec.title}</h2>
            <p className="text-gray-400 leading-relaxed text-sm">{sec.body}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
