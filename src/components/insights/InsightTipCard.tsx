'use client'

import { useRoleStore } from '@/store/useRoleStore'
import { useTransactionStore } from '@/store/useTransactionStore'
import { computeInsightTips } from '@/lib/computeInsights'
import Card from '@/components/common/Card'
import { Sparkles } from 'lucide-react'

export default function InsightTipCard() {
  const { role, adminUserFilter } = useRoleStore()
  const { transactions: allTransactions } = useTransactionStore()
  const isAdmin = role === 'admin'
  const filterUserId = isAdmin ? adminUserFilter : role
  const transactions = filterUserId === 'all' ? allTransactions : allTransactions.filter(t => t.userId === filterUserId)
  const tips = computeInsightTips(transactions)

  return (
    <Card>
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-gradient-to-br from-indigo-500/10 to-purple-500/10 dark:from-indigo-500/20 dark:to-purple-500/20">
          <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
        </div>
        <h3 className="text-base font-semibold text-gray-900 dark:text-white">
          Smart Insights
        </h3>
      </div>
      <div className="space-y-3">
        {tips.map((tip, i) => (
          <div
            key={i}
            className="flex items-start gap-3 p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50"
          >
            <span className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
              {i + 1}
            </span>
            <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300">
              {tip}
            </p>
          </div>
        ))}
      </div>
    </Card>
  )
}
