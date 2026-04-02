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
  const primaryHex = isDark ? '#F59E0B' : '#6366F1'
  const secondaryHex = isDark ? '#14B8A6' : '#10B981'
  const tertiaryHex = isDark ? '#EF4444' : '#F43F5E'

  const cards = [
    {
      label: 'Total Balance',
      value: formatCurrency(balance),
      change: '+12.5%',
      positive: true,
      icon: Wallet,
      gradient: isDark ? 'from-amber-600/20 to-amber-900/10' : 'from-indigo-500/10 to-purple-500/10',
      iconBg: isDark ? 'bg-amber-500/20' : 'bg-indigo-50',
      iconColor: isDark ? 'text-amber-400' : 'text-indigo-600',
    },
    {
      label: 'Total Income',
      value: formatCurrency(income),
      change: '+8.2%',
      positive: true,
      icon: TrendingUp,
      gradient: isDark ? 'from-teal-600/20 to-teal-900/10' : 'from-emerald-500/10 to-green-600/10',
      iconBg: isDark ? 'bg-teal-500/20' : 'bg-emerald-50',
      iconColor: isDark ? 'text-teal-400' : 'text-emerald-600',
    },
    {
      label: 'Total Expenses',
      value: formatCurrency(expenses),
      change: '-3.1%',
      positive: false,
      icon: TrendingDown,
      gradient: isDark ? 'from-red-600/20 to-red-900/10' : 'from-rose-500/10 to-red-600/10',
      iconBg: isDark ? 'bg-red-500/20' : 'bg-rose-50',
      iconColor: isDark ? 'text-red-400' : 'text-rose-600',
    },
    {
      label: 'Savings Rate',
      value: `${savingsRate}%`,
      change: '+2.3%',
      positive: true,
      icon: PiggyBank,
      gradient: isDark ? 'from-cyan-600/20 to-cyan-900/10' : 'from-cyan-500/10 to-blue-600/10',
      iconBg: isDark ? 'bg-cyan-500/20' : 'bg-cyan-50',
      iconColor: isDark ? 'text-cyan-400' : 'text-cyan-600',
    },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => {
        const Icon = card.icon
        return (
          <div
            key={card.label}
            className="relative overflow-hidden rounded-3xl p-6 transition-all duration-300 group cursor-default bg-brand-card border border-brand hover:shadow-lg dark:hover:border-primary/50"
          >
            {/* Gradient overlay */}
            <div
              className={`absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
            />

            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] font-bold uppercase tracking-widest text-brand-muted">
                  {card.label}
                </span>
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${card.iconBg}`}
                >
                  <Icon className={`w-5 h-5 ${card.iconColor}`} />
                </div>
              </div>

              <div className="text-2xl font-bold mb-1 text-brand-main tracking-tight">
                {card.value}
              </div>

              <div className="flex items-center gap-1.5">
                <span
                  className={`text-xs font-bold ${
                    card.positive ? 'text-emerald-500' : 'text-tertiary'
                  }`}
                >
                  {card.change}
                </span>
                <span className="text-xs font-medium text-brand-muted opacity-80">
                  vs last month
                </span>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
