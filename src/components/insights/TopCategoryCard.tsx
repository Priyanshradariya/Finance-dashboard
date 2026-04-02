'use client'

import { useRoleStore } from '@/store/useRoleStore'
import { useTransactionStore } from '@/store/useTransactionStore'
import { computeTopCategory, formatCurrency } from '@/lib/computeInsights'
import Card from '@/components/common/Card'
import { Crown } from 'lucide-react'

export default function TopCategoryCard() {
  const { role, adminUserFilter } = useRoleStore()
  const { transactions: allTransactions } = useTransactionStore()
  const isAdmin = role === 'admin'
  const filterUserId = isAdmin ? adminUserFilter : role
  const transactions = filterUserId === 'all' ? allTransactions : allTransactions.filter(t => t.userId === filterUserId)
  const top = computeTopCategory(transactions)

  if (!top) return null

  return (
    <Card hover>
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 dark:from-indigo-500/20 dark:to-purple-500/20">
          <Crown className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
        </div>
        <div className="flex-1">
          <p className="text-xs font-medium uppercase tracking-wider mb-1 text-gray-500 dark:text-gray-400">
            Top Spending Category
          </p>
          <h3 className="text-xl font-bold mb-0.5 text-gray-900 dark:text-white">
            {top.name}
          </h3>
          <p className="text-red-500 dark:text-red-400 font-semibold text-sm">
            {formatCurrency(top.amount)}{' '}
            <span className="font-normal text-gray-400 dark:text-gray-500">
              · {top.percentage}% of expenses
            </span>
          </p>
        </div>
      </div>
    </Card>
  )
}
