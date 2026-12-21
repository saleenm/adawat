import type { Category } from './tools'

export const CATEGORY_INFO: Record<Category, { ar: string; en: string; desc: { ar: string; en: string } }> = {
  finance: { ar: 'المال والأعمال', en: 'Finance & business', desc: { ar: 'زكاة، ضريبة، قروض، رواتب، ومكافأة نهاية الخدمة', en: 'Zakat, VAT, loans, salaries and end of service' } },
  health: { ar: 'الصحة واللياقة', en: 'Health & fitness', desc: { ar: 'كتلة الجسم، السعرات، النوم، والماء', en: 'BMI, calories, sleep and water' } },
  islamic: { ar: 'أدوات إسلامية', en: 'Islamic tools', desc: { ar: 'زكاة الذهب والفضة والتاريخ الهجري', en: 'Gold and silver zakat, Hijri dates' } },
  conversion: { ar: 'التحويل', en: 'Conversion', desc: { ar: 'عملات، وحدات، أرقام، ومقاسات', en: 'Currencies, units, numbers and sizes' } },
  text: { ar: 'النصوص', en: 'Text', desc: { ar: 'عدّ الكلمات، التفقيط، وتنظيف القوائم', en: 'Word count, amounts in words, list cleaning' } },
  general: { ar: 'أدوات عامة', en: 'General', desc: { ar: 'كلمات مرور، رمز QR، ورابط واتساب', en: 'Passwords, QR codes and WhatsApp links' } },
  design: { ar: 'التصميم', en: 'Design', desc: { ar: 'الألوان وأبعاد صور المنصات', en: 'Colors and social image sizes' } },
  math: { ar: 'الرياضيات', en: 'Math', desc: { ar: 'النسبة المئوية، المعدل، ونسبة الأبعاد', en: 'Percentages, GPA and aspect ratio' } },
}
