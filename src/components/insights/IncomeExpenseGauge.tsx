'use client'

import { useRoleStore } from '@/store/useRoleStore'
import { useTransactionStore } from '@/store/useTransactionStore'
import {
  computeTotalIncome,
  computeTotalExpenses,
  formatCurrency,
} from '@/lib/computeInsights'
import Card from '@/components/common/Card'
import { TrendingUp, TrendingDown } from 'lucide-react'

export default function IncomeExpenseGauge() {
  const { role, adminUserFilter, theme } = useRoleStore()
  const { transactions: allTransactions } = useTransactionStore()
  const isAdmin = role === 'admin'
  const filterUserId = isAdmin ? adminUserFilter : role
  const transactions = filterUserId === 'all' ? allTransactions : allTransactions.filter(t => t.userId === filterUserId)

  const income = computeTotalIncome(transactions)
  const expenses = computeTotalExpenses(transactions)
  const total = income + expenses
  const incomeRatio = total > 0 ? Math.round((income / total) * 100) : 50
  const expenseRatio = 100 - incomeRatio

  const isDark = theme === 'dark'
  const incomeColor = isDark ? '#14B8A6' : '#10B981'
  const expenseColor = isDark ? '#EF4444' : '#F43F5E'

  return (
    <Card>
      <h3 className="text-base font-semibold mb-4 text-brand-main">
        Income vs Expense Ratio
      </h3>

      {/* Visual gauge bar */}
      <div className="w-full h-4 rounded-full overflow-hidden flex mb-6 bg-brand-bg transition-colors">
        <div
          className="h-full bg-gradient-to-r transition-all duration-700 shadow-sm"
          style={{ 
            width: `${incomeRatio}%`,
            background: isDark ? 'linear-gradient(90deg, #0F766E, #14B8A6)' : 'linear-gradient(90deg, #10B981, #34D399)'
          }}
        />
        <div
          className="h-full bg-gradient-to-r transition-all duration-700 shadow-sm"
          style={{ 
            width: `${expenseRatio}%`,
            background: isDark ? 'linear-gradient(90deg, #EF4444, #991B1B)' : 'linear-gradient(90deg, #F43F5E, #E11D48)'
          }}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-secondary" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-brand-muted opacity-70">
              Income
            </p>
            <p className="text-sm font-bold text-secondary">
              {formatCurrency(income)}
            </p>
            <p className="text-xs font-semibold text-brand-muted">
              {incomeRatio}%
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-tertiary/10 flex items-center justify-center">
            <TrendingDown className="w-5 h-5 text-tertiary" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-brand-muted opacity-70">
              Expenses
            </p>
            <p className="text-sm font-bold text-tertiary">
              {formatCurrency(expenses)}
            </p>
            <p className="text-xs font-semibold text-brand-muted">
              {expenseRatio}%
            </p>
          </div>
        </div>
      </div>
    </Card>
  )
}
