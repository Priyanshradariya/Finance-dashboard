'use client'

import { 
  TrendingUp, TrendingDown, ShieldCheck, Tag, 
  Home, Utensils, Zap, ShoppingBag, Car, Heart, Play, 
  Banknote, Award, Coins, Laptop 
} from 'lucide-react'

interface BadgeProps {
  variant: 'income' | 'expense' | 'role' | 'category'
  children: React.ReactNode
}

const categoryConfig: Record<string, { icon: any, styles: string }> = {
  Rent: { icon: Home, styles: 'bg-orange-500/10 text-orange-500 border-orange-500/20' },
  Food: { icon: Utensils, styles: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' },
  Utilities: { icon: Zap, styles: 'bg-cyan-500/10 text-cyan-500 border-cyan-500/20' },
  Shopping: { icon: ShoppingBag, styles: 'bg-purple-500/10 text-purple-500 border-purple-500/20' },
  Transport: { icon: Car, styles: 'bg-blue-500/10 text-blue-500 border-blue-500/20' },
  Health: { icon: Heart, styles: 'bg-rose-500/10 text-rose-500 border-rose-500/20' },
  Entertainment: { icon: Play, styles: 'bg-indigo-500/10 text-indigo-500 border-indigo-500/20' },
  Income: { icon: Banknote, styles: 'bg-green-500/10 text-green-500 border-green-500/20' },
  Bonus: { icon: Award, styles: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20' },
  Dividends: { icon: Coins, styles: 'bg-amber-500/10 text-amber-500 border-amber-500/20' },
  Freelance: { icon: Laptop, styles: 'bg-slate-500/10 text-slate-500 border-slate-500/20' },
}

export default function Badge({ variant, children }: BadgeProps) {
  const isCategory = variant === 'category'
  const categoryName = typeof children === 'string' ? children : ''
  const config = isCategory ? categoryConfig[categoryName] : null

  const styles: Record<string, string> = {
    income:
      'bg-secondary/10 text-secondary border border-secondary/20 transition-colors',
    expense:
      'bg-tertiary/10 text-tertiary border border-tertiary/20 transition-colors',
    role: 'bg-primary/10 text-primary border border-primary/20 transition-colors uppercase tracking-widest font-black',
    category: config?.styles || 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700 transition-colors font-bold uppercase tracking-tighter',
  }

  const IconMap = {
    income: TrendingUp,
    expense: TrendingDown,
    role: ShieldCheck,
    category: config?.icon || Tag
  }

  const Icon = IconMap[variant]

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 text-[10px] font-bold rounded-full border ${styles[variant]}`}
    >
      <Icon className="w-3 h-3 flex-shrink-0" />
      {children}
    </span>
  )
}
