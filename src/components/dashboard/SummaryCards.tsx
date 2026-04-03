'use client'

import { useRoleStore } from '@/store/useRoleStore'
import { useTransactionStore } from '@/store/useTransactionStore'
import {
  computeBalance,
  computeTotalIncome,
  computeTotalExpenses,
  computeSavingsRate,
  formatCurrency,
} from '@/lib/computeInsights'
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  PiggyBank,
} from 'lucide-react'

export default function SummaryCards() {
  const { role, adminUserFilter, theme } = useRoleStore()
  const { transactions: allTransactions } = useTransactionStore()
  const isAdmin = role === 'admin'
  const filterUserId = isAdmin ? adminUserFilter : role
  const transactions = filterUserId === 'all' ? allTransactions : allTransactions.filter(t => t.userId === filterUserId)

  const balance = computeBalance(transactions)
  const income = computeTotalIncome(transactions)
  const expenses = computeTotalExpenses(transactions)
  const savingsRate = computeSavingsRate(transactions)

  const isDark = theme === 'dark'
  
  // Theme-aware colors
  const primaryHex = isDark ? '#A3E635' : '#6366F1'
  const secondaryHex = isDark ? '#22D3EE' : '#10B981'
  const tertiaryHex = isDark ? '#FB923C' : '#F43F5E'

  const cards = [
    {
      label: 'Total Balance',
      value: formatCurrency(balance),
      change: '+12.5%',
      positive: true,
      icon: Wallet,
      iconBg: isDark ? 'bg-lime-500/10' : 'bg-indigo-50',
      iconColor: isDark ? 'text-lime-400' : 'text-indigo-500',
      hoverBg: isDark ? 'group-hover:bg-lime-500/20' : 'group-hover:bg-indigo-500',
      hoverIcon: isDark ? 'group-hover:text-lime-300' : 'group-hover:text-white',
    },
    {
      label: 'Total Income',
      value: formatCurrency(income),
      change: '+8.2%',
      positive: true,
      icon: TrendingUp,
      iconBg: isDark ? 'bg-cyan-500/10' : 'bg-emerald-50',
      iconColor: isDark ? 'text-cyan-400' : 'text-emerald-500',
      hoverBg: isDark ? 'group-hover:bg-cyan-500/20' : 'group-hover:bg-emerald-500',
      hoverIcon: isDark ? 'group-hover:text-cyan-300' : 'group-hover:text-white',
    },
    {
      label: 'Total Expenses',
      value: formatCurrency(expenses),
      change: '-3.1%',
      positive: false,
      icon: TrendingDown,
      iconBg: isDark ? 'bg-orange-500/10' : 'bg-rose-50',
      iconColor: isDark ? 'text-orange-400' : 'text-rose-500',
      hoverBg: isDark ? 'group-hover:bg-orange-500/20' : 'group-hover:bg-rose-500',
      hoverIcon: isDark ? 'group-hover:text-orange-300' : 'group-hover:text-white',
    },
    {
      label: 'Savings Rate',
      value: `${savingsRate}%`,
      change: '+2.3%',
      positive: true,
      icon: PiggyBank,
      iconBg: isDark ? 'bg-rose-500/10' : 'bg-sky-50',
      iconColor: isDark ? 'text-rose-400' : 'text-sky-500',
      hoverBg: isDark ? 'group-hover:bg-rose-500/20' : 'group-hover:bg-sky-500',
      hoverIcon: isDark ? 'group-hover:text-rose-300' : 'group-hover:text-white',
    },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => {
        const Icon = card.icon
        return (
          <div
            key={card.label}
            className="relative overflow-hidden rounded-3xl p-6 transition-all duration-300 group cursor-default bg-brand-card border border-brand hover:shadow-2xl hover:-translate-y-1 hover:border-brand-primary/30"
          >
            {/* Subtle card glow on hover */}
            <div className={`absolute -right-4 -top-4 w-24 h-24 rounded-full opacity-0 group-hover:opacity-10 transition-opacity blur-3xl ${card.iconColor.replace('text', 'bg')}`} />
            
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-muted group-hover:text-brand-main transition-colors duration-300">
                  {card.label}
                </span>
                <div
                  className={`w-11 h-11 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg ${card.iconBg} ${card.hoverBg}`}
                >
                  <Icon className={`w-5 h-5 transition-colors duration-300 ${card.iconColor} ${card.hoverIcon}`} />
                </div>
              </div>

              <div className="text-2xl font-black mb-1 text-brand-main tracking-tighter group-hover:scale-[1.02] origin-left transition-transform duration-300">
                {card.value}
              </div>

              <div className="flex items-center gap-1.5 translate-y-0 group-hover:-translate-y-0 transition-transform duration-300">
                <div className={`px-1.5 py-0.5 rounded-lg text-[10px] font-black ${
                    card.positive 
                      ? 'bg-emerald-500/10 text-emerald-500' 
                      : 'bg-rose-500/10 text-rose-500'
                  }`}>
                  {card.change}
                </div>
                <span className="text-[10px] font-bold text-brand-muted opacity-60 uppercase tracking-widest">
                  vs month
                </span>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
