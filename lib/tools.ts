export type Tool = {
  slug: string
  category: 'finance' | 'health' | 'general' | 'conversion' | 'text' | 'design' | 'math' | 'islamic'
  icon: string
  popular?: boolean
  isNew?: boolean
  name: { ar: string; en: string }
  description: { ar: string; en: string }
  keywords: string[]
}

export const TOOLS: Tool[] = [
  // Finance
  { slug: 'zakat', category: 'finance', icon: '🕌', popular: true, name: { ar: 'حاسبة الزكاة', en: 'Zakat Calculator' }, description: { ar: 'احسب زكاة مالك حسب نصاب الذهب أو الفضة اليوم', en: 'Calculate your zakat using today\'s gold or silver nisab' }, keywords: ['زكاة', 'zakat', 'زكاة المال'] },
  { slug: 'vat', category: 'finance', icon: '🧾', popular: true, name: { ar: 'حاسبة ضريبة القيمة المضافة', en: 'VAT Calculator' }, description: { ar: 'احسب ضريبة القيمة المضافة 15% للسوق السعودي', en: 'Calculate 15% VAT for Saudi market' }, keywords: ['VAT', 'ضريبة', 'قيمة مضافة'] },
  { slug: 'loan', category: 'finance', icon: '🏦', popular: true, name: { ar: 'حاسبة القرض والأقساط', en: 'Loan Calculator' }, description: { ar: 'احسب أقساطك الشهرية وإجمالي الفائدة لأي قرض', en: 'Calculate monthly payments and total interest for any loan' }, keywords: ['قرض', 'loan', 'أقساط', 'تمويل'] },
  { slug: 'salary', category: 'finance', icon: '💰', name: { ar: 'حاسبة الراتب الصافي', en: 'Net Salary Calculator' }, description: { ar: 'احسب راتبك الصافي بعد خصم التأمينات', en: 'Calculate your net salary after deductions' }, keywords: ['راتب', 'salary', 'تأمينات'] },
  { slug: 'discount', category: 'finance', icon: '🏷️', popular: true, name: { ar: 'حاسبة الخصم والسعر', en: 'Discount Calculator' }, description: { ar: 'احسب السعر النهائي بعد الخصم وفر وقتك في التسوق', en: 'Calculate final price after discount while shopping' }, keywords: ['خصم', 'discount', 'sale', 'تخفيض'] },
  { slug: 'compound-interest', category: 'finance', icon: '📈', name: { ar: 'حاسبة الفائدة المركبة', en: 'Compound Interest Calculator' }, description: { ar: 'احسب نمو استثمارك مع الفائدة المركبة عبر السنوات', en: 'Calculate your investment growth with compound interest' }, keywords: ['فائدة', 'investment', 'استثمار'] },
  { slug: 'tip', category: 'finance', icon: '🍽️', name: { ar: 'حاسبة البقشيش', en: 'Tip Calculator' }, description: { ar: 'احسب البقشيش المناسب وقسّمه على المجموعة', en: 'Calculate the right tip and split it among your group' }, keywords: ['بقشيش', 'tip', 'مطعم'] },
  { slug: 'gratuity', category: 'finance', icon: '📋', popular: true, isNew: true, name: { ar: 'مكافأة نهاية الخدمة', en: 'End of Service Calculator' }, description: { ar: 'احسب مكافأة نهاية خدمتك وفق نظام العمل السعودي', en: 'Calculate your end-of-service gratuity per Saudi labor law' }, keywords: ['مكافأة نهاية الخدمة', 'gratuity', 'end of service', 'نظام العمل'] },
  { slug: 'savings-goal', category: 'finance', icon: '🎯', isNew: true, name: { ar: 'حاسبة هدف الادخار', en: 'Savings Goal Calculator' }, description: { ar: 'حدد هدفك المالي وعرف كم تدخر شهرياً', en: 'Set your financial goal and find out how much to save monthly' }, keywords: ['ادخار', 'savings', 'هدف مالي', 'توفير'] },
  { slug: 'tax-bracket', category: 'finance', icon: '🗂️', isNew: true, name: { ar: 'حاسبة الشريحة الضريبية', en: 'Tax Bracket Calculator' }, description: { ar: 'اعرف شريحتك الضريبية في أمريكا أو بريطانيا', en: 'Find your US or UK income tax bracket' }, keywords: ['ضريبة الدخل', 'tax bracket', 'شريحة ضريبية', 'دخل'] },
  { slug: 'currency-profit', category: 'finance', icon: '💹', isNew: true, name: { ar: 'حاسبة ربح الصرافة', en: 'Currency Exchange Profit' }, description: { ar: 'احسب ربحك أو خسارتك من صرف العملات', en: 'Calculate your profit or loss from currency exchange' }, keywords: ['صرافة', 'ربح صرف', 'currency profit', 'exchange rate'] },

  // Math
  { slug: 'percentage', category: 'math', icon: '📊', popular: true, name: { ar: 'حاسبة النسبة المئوية', en: 'Percentage Calculator' }, description: { ar: 'احسب النسب المئوية والزيادات والنقصان بسهولة', en: 'Calculate percentages, increases and decreases easily' }, keywords: ['نسبة', 'percentage', '%'] },
  { slug: 'roman', category: 'math', icon: '🏛️', name: { ar: 'محول الأرقام الرومانية', en: 'Roman Numeral Converter' }, description: { ar: 'حوّل بين الأرقام العادية والرومانية', en: 'Convert between regular and Roman numerals' }, keywords: ['roman', 'رومانية', 'أرقام'] },
  { slug: 'gpa-calculator', category: 'math', icon: '🎓', popular: true, isNew: true, name: { ar: 'حاسبة المعدل التراكمي GPA', en: 'GPA Calculator' }, description: { ar: 'احسب معدلك التراكمي الجامعي بنظام 4 أو 5 نقاط', en: 'Calculate your university GPA on a 4 or 5-point scale' }, keywords: ['معدل تراكمي', 'GPA', 'جامعة', 'درجات'] },
  { slug: 'aspect-ratio', category: 'math', icon: '📐', isNew: true, name: { ar: 'حاسبة نسبة الأبعاد', en: 'Aspect Ratio Calculator' }, description: { ar: 'احسب أبعاد الصور والشاشات بنسب مختلفة', en: 'Calculate image and screen dimensions at different ratios' }, keywords: ['aspect ratio', 'نسبة أبعاد', 'أبعاد صورة', '16:9'] },

  // Health
  { slug: 'bmi', category: 'health', icon: '⚖️', popular: true, name: { ar: 'حاسبة مؤشر كتلة الجسم', en: 'BMI Calculator' }, description: { ar: 'احسب مؤشر كتلة جسمك واعرف وزنك المثالي', en: 'Calculate your BMI and find your ideal weight' }, keywords: ['BMI', 'وزن', 'كتلة الجسم'] },
  { slug: 'calories', category: 'health', icon: '🥗', name: { ar: 'حاسبة السعرات الحرارية', en: 'Calorie Calculator' }, description: { ar: 'احسب احتياجاتك اليومية من السعرات الحرارية', en: 'Calculate your daily calorie needs' }, keywords: ['سعرات', 'calories', 'حمية'] },
  { slug: 'age', category: 'health', icon: '🎂', popular: true, name: { ar: 'حاسبة العمر الدقيقة', en: 'Age Calculator' }, description: { ar: 'احسب عمرك بالسنوات والأشهر والأيام والساعات', en: 'Calculate your exact age in years, months, days and hours' }, keywords: ['عمر', 'age', 'تاريخ ميلاد'] },
  { slug: 'water', category: 'health', icon: '💧', isNew: true, name: { ar: 'حاسبة شرب الماء', en: 'Water Intake Calculator' }, description: { ar: 'احسب كمية الماء التي يحتاجها جسمك يومياً', en: 'Calculate how much water your body needs daily' }, keywords: ['ماء', 'water', 'ترطيب'] },
  { slug: 'ideal-weight', category: 'health', icon: '🏋️', isNew: true, name: { ar: 'حاسبة الوزن المثالي', en: 'Ideal Weight Calculator' }, description: { ar: 'احسب وزنك المثالي بناءً على طولك وجنسك', en: 'Calculate your ideal weight based on height and gender' }, keywords: ['وزن مثالي', 'ideal weight', 'طول'] },
  { slug: 'sleep-calculator', category: 'health', icon: '😴', isNew: true, name: { ar: 'حاسبة وقت النوم', en: 'Sleep Time Calculator' }, description: { ar: 'احسب أفضل وقت للنوم أو الاستيقاظ بناءً على دورات النوم', en: 'Calculate the best bedtime or wake-up time based on sleep cycles' }, keywords: ['نوم', 'sleep', 'استيقاظ', 'دورة نوم'] },
  { slug: 'heart-rate-zones', category: 'health', icon: '❤️', isNew: true, name: { ar: 'مناطق ضربات القلب', en: 'Heart Rate Zones Calculator' }, description: { ar: 'احسب مناطق معدل ضربات قلبك للحرق الدهني والتمارين', en: 'Calculate your target heart rate zones for fat burning and cardio' }, keywords: ['ضربات القلب', 'heart rate', 'تمارين', 'كارديو'] },

  // Islamic
  { slug: 'zakat-gold', category: 'islamic', icon: '✨', name: { ar: 'حاسبة زكاة الذهب والفضة', en: 'Gold & Silver Zakat' }, description: { ar: 'احسب زكاة الذهب والفضة حسب العيار وسعر الجرام', en: 'Calculate zakat on gold and silver by karat and gram price' }, keywords: ['زكاة ذهب', 'gold zakat', 'نصاب'] },
  { slug: 'hijri', category: 'islamic', icon: '🌙', popular: true, name: { ar: 'محول التاريخ الهجري والميلادي', en: 'Hijri/Gregorian Date Converter' }, description: { ar: 'حوّل بين التاريخ الهجري والميلادي حسب تقويم أم القرى', en: 'Convert between Hijri and Gregorian dates using the Umm al-Qura calendar' }, keywords: ['هجري', 'hijri', 'ميلادي', 'تاريخ'] },

  // Conversion
  { slug: 'currency', category: 'conversion', icon: '💱', popular: true, name: { ar: 'محول العملات', en: 'Currency Converter' }, description: { ar: 'حوّل بين العملات العالمية بأسعار اليوم', en: 'Convert between world currencies with today\'s rates' }, keywords: ['عملات', 'currency', 'ريال', 'دولار'] },
  { slug: 'unit', category: 'conversion', icon: '📏', popular: true, name: { ar: 'محول الوحدات', en: 'Unit Converter' }, description: { ar: 'حوّل بين وحدات الطول والوزن ودرجة الحرارة والمساحة', en: 'Convert between length, weight, temperature and area units' }, keywords: ['وحدات', 'unit', 'كيلو', 'متر'] },
  { slug: 'number', category: 'conversion', icon: '🔢', name: { ar: 'محول الأرقام', en: 'Number System Converter' }, description: { ar: 'حوّل بين الأرقام العشرية والثنائية والسداسي عشر', en: 'Convert between decimal, binary and hexadecimal' }, keywords: ['binary', 'hex', 'أرقام', 'ثنائي'] },
  { slug: 'size', category: 'conversion', icon: '👟', name: { ar: 'محول مقاسات الملابس والأحذية', en: 'Clothing & Shoe Size Converter' }, description: { ar: 'حوّل مقاسات الملابس والأحذية بين US/UK/EU/SA', en: 'Convert clothing and shoe sizes between US/UK/EU/SA' }, keywords: ['مقاسات', 'size', 'أحذية', 'ملابس'] },

  // Text
  { slug: 'word-count', category: 'text', icon: '📝', popular: true, name: { ar: 'عداد الكلمات والحروف', en: 'Word & Character Counter' }, description: { ar: 'عدّ الكلمات والحروف والجمل في نصك بسهولة', en: 'Count words, characters and sentences in your text' }, keywords: ['كلمات', 'word count', 'حروف'] },
  { slug: 'text-case', category: 'text', icon: '🔤', name: { ar: 'محول حالة النص', en: 'Text Case Converter' }, description: { ar: 'حوّل النص بين الحروف الكبيرة والصغيرة والعنوان', en: 'Convert text between UPPERCASE, lowercase and Title Case' }, keywords: ['text case', 'uppercase', 'lowercase'] },
  { slug: 'lorem', category: 'text', icon: '📄', name: { ar: 'مولد النص التجريبي', en: 'Lorem Ipsum Generator' }, description: { ar: 'أنشئ نصاً عربياً أو إنجليزياً تجريبياً للتصميم', en: 'Generate Arabic or English placeholder text for design' }, keywords: ['lorem ipsum', 'نص تجريبي', 'placeholder'] },
  { slug: 'base64', category: 'text', icon: '🔐', name: { ar: 'محول Base64', en: 'Base64 Encoder/Decoder' }, description: { ar: 'حوّل النصوص إلى Base64 وأعد تحويلها', en: 'Encode and decode text to/from Base64' }, keywords: ['base64', 'encode', 'decode'] },

  // General
  { slug: 'password', category: 'general', icon: '🔑', popular: true, name: { ar: 'مولد كلمات المرور', en: 'Password Generator' }, description: { ar: 'أنشئ كلمات مرور قوية وآمنة بنقرة واحدة', en: 'Generate strong, secure passwords with one click' }, keywords: ['password', 'كلمة مرور', 'أمان'] },
  { slug: 'qr-code', category: 'general', icon: '📱', popular: true, name: { ar: 'مولد رمز QR', en: 'QR Code Generator' }, description: { ar: 'أنشئ رمز QR لأي نص أو رابط أو رقم هاتف', en: 'Generate QR codes for any text, URL or phone number' }, keywords: ['QR code', 'رمز', 'باركود'] },
  { slug: 'random', category: 'general', icon: '🎲', name: { ar: 'مولد الأرقام العشوائية', en: 'Random Number Generator' }, description: { ar: 'أنشئ أرقاماً عشوائية في نطاق تحدده', en: 'Generate random numbers within a range you define' }, keywords: ['random', 'عشوائي', 'أرقام'] },
  { slug: 'stopwatch', category: 'general', icon: '⏱️', name: { ar: 'ساعة إيقاف ومؤقت', en: 'Stopwatch & Timer' }, description: { ar: 'ساعة إيقاف دقيقة ومؤقت عد تنازلي في متصفحك', en: 'Precise stopwatch and countdown timer in your browser' }, keywords: ['stopwatch', 'timer', 'ساعة', 'مؤقت'] },
  { slug: 'date-diff', category: 'general', icon: '📅', name: { ar: 'الفرق بين تاريخين', en: 'Date Difference Calculator' }, description: { ar: 'احسب الفرق بين أي تاريخين بالأيام والأشهر والسنوات', en: 'Calculate the difference between any two dates' }, keywords: ['تاريخ', 'date', 'فرق', 'أيام'] },
  { slug: 'uuid', category: 'general', icon: '🆔', name: { ar: 'مولد UUID', en: 'UUID Generator' }, description: { ar: 'أنشئ معرّفات UUID عشوائية للمطورين', en: 'Generate random UUIDs for developers' }, keywords: ['UUID', 'GUID', 'identifier'] },

  // Design
  { slug: 'color', category: 'design', icon: '🎨', popular: true, name: { ar: 'محول الألوان', en: 'Color Converter' }, description: { ar: 'حوّل بين HEX وRGB وHSL واستعرض الألوان فورياً', en: 'Convert between HEX, RGB and HSL color formats' }, keywords: ['color', 'لون', 'HEX', 'RGB'] },
  { slug: 'social-sizes', category: 'design', icon: '📐', isNew: true, name: { ar: 'أبعاد صور السوشيال ميديا', en: 'Social Media Image Sizes' }, description: { ar: 'أبعاد صور المنصات: انستقرام، تويتر، يوتيوب، سناب', en: 'Image dimensions for Instagram, Twitter, YouTube, Snap' }, keywords: ['social media', 'صور', 'أبعاد', 'انستقرام'] },

  // Content & AI Tools
  { slug: 'hashtag', category: 'general', icon: '#️⃣', popular: true, isNew: true, name: { ar: 'مولّد الهاشتاغات', en: 'Hashtag Generator' }, description: { ar: 'أنشئ أفضل 20 هاشتاغ لمنشوراتك على انستقرام وتيك توك', en: 'Generate the best 20 hashtags for your Instagram & TikTok posts' }, keywords: ['hashtag', 'هاشتاغ', 'انستقرام', 'تيك توك', 'instagram'] },
  { slug: 'prompt-builder', category: 'general', icon: '🖼️', isNew: true, name: { ar: 'مولّد برومبت الصور', en: 'AI Image Prompt Builder' }, description: { ar: 'أنشئ وصفاً احترافياً لتوليد صور بالذكاء الاصطناعي في Midjourney وDALL-E', en: 'Build professional prompts for AI image generation in Midjourney & DALL-E' }, keywords: ['prompt', 'برومبت', 'midjourney', 'dall-e', 'AI image'] },
  { slug: 'headline', category: 'text', icon: '✍️', isNew: true, name: { ar: 'مولّد عناوين المقالات', en: 'Headline Generator' }, description: { ar: 'أنشئ 15 عنواناً جذاباً لمقالاتك وفيديوهاتك من كلمة مفتاحية واحدة', en: 'Generate 15 catchy headlines for your articles and videos from one keyword' }, keywords: ['headline', 'عنوان', 'مقال', 'يوتيوب', 'blog'] },
  { slug: 'reading-time', category: 'text', icon: '⏳', isNew: true, name: { ar: 'حاسبة وقت القراءة', en: 'Reading Time Calculator' }, description: { ar: 'الصق نصك واعرف كم دقيقة يستغرق قراءته', en: 'Paste your text and find out how many minutes it takes to read' }, keywords: ['وقت القراءة', 'reading time', 'مقال', 'محتوى'] },

  // Finance (new)
  { slug: 'freelancer-rate', category: 'finance', icon: '💼', isNew: true, name: { ar: 'حاسبة سعر ساعة المستقل', en: 'Freelancer Rate Calculator' }, description: { ar: 'احسب الحد الأدنى لسعر ساعتك بناءً على مصاريفك وهدفك الربحي', en: 'Calculate your minimum hourly rate based on expenses and profit goal' }, keywords: ['freelancer', 'مستقل', 'سعر الساعة', 'hourly rate'] },
  { slug: 'ecommerce-fees', category: 'finance', icon: '🛒', isNew: true, name: { ar: 'حاسبة عمولات التجارة الإلكترونية', en: 'E-commerce Fees Calculator' }, description: { ar: 'احسب صافي أرباحك بعد خصم عمولات Stripe وPayPal وShopify وAmazon', en: 'Calculate net profit after Stripe, PayPal, Shopify, Amazon fees' }, keywords: ['stripe', 'paypal', 'shopify', 'amazon', 'ecommerce', 'عمولة'] },

  // Health (new)
  { slug: 'macros', category: 'health', icon: '🥩', isNew: true, popular: true, name: { ar: 'حاسبة الماكروز', en: 'Macros Calculator' }, description: { ar: 'احسب احتياجك اليومي من البروتين والكربوهيدرات والدهون حسب هدفك', en: 'Calculate your daily protein, carbs and fat needs based on your goal' }, keywords: ['macros', 'ماكروز', 'بروتين', 'protein', 'كارب', 'دهون'] },
  { slug: 'due-date', category: 'health', icon: '🤰', isNew: true, popular: true, name: { ar: 'حاسبة موعد الولادة', en: 'Due Date Calculator' }, description: { ar: 'احسبي موعد ولادتك المتوقع وأسبوع حملك الحالي من تاريخ آخر دورة', en: 'Calculate your expected due date and current pregnancy week' }, keywords: ['due date', 'موعد الولادة', 'حمل', 'pregnancy', 'أسبوع الحمل'] },

  // Text (new)
  { slug: 'deduplicate', category: 'text', icon: '🧹', isNew: true, name: { ar: 'مُزيل تكرار النصوص', en: 'Duplicate Text Remover' }, description: { ar: 'الصق قائمتك وأزل التكرار والأسطر الفارغة بنقرة واحدة', en: 'Paste your list and remove duplicates and empty lines with one click' }, keywords: ['duplicate', 'تكرار', 'إزالة', 'قائمة', 'نص'] },
  { slug: 'num-to-words', category: 'text', icon: '🔡', isNew: true, popular: true, name: { ar: 'تحويل الأرقام إلى حروف', en: 'Number to Arabic Words' }, description: { ar: 'حوّل المبالغ المالية من أرقام إلى كلمات عربية للشيكات والفواتير', en: 'Convert numbers to Arabic words for checks and invoices' }, keywords: ['أرقام إلى حروف', 'number to words', 'شيك', 'فاتورة', 'تفقيط'] },
  { slug: 'whatsapp', category: 'general', icon: '💬', isNew: true, popular: true, name: { ar: 'مولّد رابط واتساب', en: 'WhatsApp Link Generator' }, description: { ar: 'أنشئ رابطاً مباشراً لواتساب مع رسالة جاهزة لمشاركته مع عملائك', en: 'Generate a direct WhatsApp link with a pre-filled message for your customers' }, keywords: ['whatsapp', 'واتساب', 'رابط', 'متجر', 'زبائن'] },
]

export const CATEGORIES = ['finance', 'health', 'islamic', 'conversion', 'text', 'general', 'design', 'math'] as const
export type Category = typeof CATEGORIES[number]
export const getToolsByCategory = (cat: string) => TOOLS.filter(t => t.category === cat)
export const getPopularTools = () => TOOLS.filter(t => t.popular)
export const getToolBySlug = (slug: string) => TOOLS.find(t => t.slug === slug)
export const getRelatedTools = (slug: string, category: string, limit = 4) =>
  TOOLS.filter(t => t.slug !== slug && t.category === category).slice(0, limit)

/** Shown as keys on the home page calculator. */
export const KEY_TOOLS = ['vat', 'zakat', 'gratuity', 'loan', 'percentage', 'currency', 'hijri', 'qr-code']
