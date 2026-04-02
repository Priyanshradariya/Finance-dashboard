'use client'

import { useRoleStore } from '@/store/useRoleStore'
import { useTransactionStore } from '@/store/useTransactionStore'
import { computeSpendingRank, formatCurrency } from '@/lib/computeInsights'
import Card from '@/components/common/Card'

export default function SpendingRankList() {
  const { role, adminUserFilter } = useRoleStore()
  const { transactions: allTransactions } = useTransactionStore()
  const isAdmin = role === 'admin'
  const filterUserId = isAdmin ? adminUserFilter : role
  const transactions = filterUserId === 'all' ? allTransactions : allTransactions.filter(t => t.userId === filterUserId)
  const ranked = computeSpendingRank(transactions)

  const categoryColors: Record<string, string> = {
    Rent: '#EF4444',
    Food: '#F59E0B',
    Transport: '#3B82F6',
    Shopping: '#8B5CF6',
    Utilities: '#06B6D4',
    Entertainment: '#EC4899',
    Health: '#10B981',
    Education: '#F97316',
  }

  return (
    <Card>
      <h3 className="text-base font-semibold mb-4 text-gray-900 dark:text-white">
        Spending Breakdown
      </h3>
      <div className="space-y-4">
        {ranked.map((item, i) => {
          const color = categoryColors[item.name] || '#94A3B8'
          return (
            <div key={item.name}>
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400">
                    {i + 1}
                  </span>
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {item.name}
                  </span>
                </div>
                <span className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                  {formatCurrency(item.amount)}
                </span>
              </div>
              <div className="w-full h-2 rounded-full overflow-hidden bg-gray-100 dark:bg-gray-800">
                <div
                  className="h-full rounded-full transition-all duration-700 ease-out"
                  style={{
                    width: `${item.percentage}%`,
                    backgroundColor: color,
                  }}
                />
              </div>
            </div>
          )
        })}
      </div>
    </Card>
  )
}
