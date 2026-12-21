import {
  Activity, AlarmClock, ArrowLeftRight, Baby, BadgePercent, Banknote, Binary, BriefcaseBusiness, CalendarDays, CalendarRange, CaseSensitive,
  ChartNoAxesCombined, CircleDollarSign, Clock3, Coins, Dices, Droplets, Dumbbell, Eraser, FileText, Fingerprint, Gem, GraduationCap, HandCoins, Hash, HeartPulse,
  Images, KeyRound, Landmark, Layers, LetterText, MessageCircle, Moon, Palette, PenLine, Percent, PiggyBank, Pilcrow, QrCode, Ratio, ReceiptText, Ruler, Salad, Scale,
  Shirt, ShoppingCart, Sparkles, SpellCheck, Timer, Utensils, Wallet, Weight, Wrench, type LucideIcon,
} from 'lucide-react'

const ICONS: Record<string, LucideIcon> = {
  zakat: HandCoins, vat: ReceiptText, loan: Landmark, salary: Wallet, discount: BadgePercent, 'compound-interest': ChartNoAxesCombined, tip: Utensils,
  gratuity: Banknote, 'savings-goal': PiggyBank, 'tax-bracket': Layers, 'currency-profit': CircleDollarSign, percentage: Percent, roman: Pilcrow,
  'gpa-calculator': GraduationCap, 'aspect-ratio': Ratio, bmi: Scale, calories: Salad, age: CalendarDays, water: Droplets, 'ideal-weight': Weight,
  'sleep-calculator': Moon, 'heart-rate-zones': HeartPulse, 'zakat-gold': Gem, hijri: CalendarRange, currency: Coins, unit: Ruler, number: Binary, size: Shirt,
  'word-count': FileText, 'text-case': CaseSensitive, lorem: LetterText, base64: Binary, password: KeyRound, 'qr-code': QrCode, random: Dices, stopwatch: Timer,
  'date-diff': ArrowLeftRight, uuid: Fingerprint, color: Palette, 'social-sizes': Images, hashtag: Hash, 'prompt-builder': Sparkles, headline: PenLine,
  'reading-time': Clock3, 'freelancer-rate': BriefcaseBusiness, 'ecommerce-fees': ShoppingCart, macros: Dumbbell, 'due-date': Baby, deduplicate: Eraser,
  'num-to-words': SpellCheck, whatsapp: MessageCircle, finance: Wallet, health: Activity, islamic: Moon, conversion: ArrowLeftRight, text: FileText, general: AlarmClock,
  design: Palette, math: Percent,
}

export default function ToolIcon({ slug, size = 22, className }: { slug: string; size?: number; className?: string }) {
  const Icon = ICONS[slug] ?? Wrench
  return <Icon size={size} strokeWidth={1.9} className={className} aria-hidden />
}
