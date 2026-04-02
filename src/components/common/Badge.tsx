'use client'

import { TrendingUp, TrendingDown, ShieldCheck, Tag } from 'lucide-react'

interface BadgeProps {
  variant: 'income' | 'expense' | 'role' | 'category'
  children: React.ReactNode
}

export default function Badge({ variant, children }: BadgeProps) {
  const styles: Record<string, string> = {
    income:
      'bg-secondary/10 text-secondary border border-secondary/20 transition-colors',
    expense:
      'bg-tertiary/10 text-tertiary border border-tertiary/20 transition-colors',
    role: 'bg-primary/10 text-primary border border-primary/20 transition-colors uppercase tracking-widest font-black',
    category:
      'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700 transition-colors font-bold uppercase tracking-tighter',
  }

  const IconMap = {
    income: TrendingUp,
    expense: TrendingDown,
    role: ShieldCheck,
    category: Tag
  }

  const Icon = IconMap[variant]

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 text-[10px] font-bold rounded-full ${styles[variant]}`}
    >
      <Icon className="w-3 h-3 flex-shrink-0" />
      {children}
    </span>
  )
}
