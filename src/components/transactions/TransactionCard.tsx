'use client'

import { Transaction } from '@/types'
import { formatCurrency } from '@/lib/computeInsights'
import Badge from '@/components/common/Badge'
import { Pencil, Trash2, Calendar, User, Tag } from 'lucide-react'
import { useRoleStore } from '@/store/useRoleStore'

interface TransactionCardProps {
  transaction: Transaction
  onEdit?: (t: Transaction) => void
  onDelete?: (id: string) => void
}

export default function TransactionCard({
  transaction,
  onEdit,
  onDelete,
}: TransactionCardProps) {
  const { role } = useRoleStore()
  const isAdmin = role === 'admin'

  return (
    <div className="bg-brand-card border border-brand p-4 rounded-2xl space-y-4 shadow-sm hover:shadow-md transition-all">
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
            {transaction.description}
          </p>
          <div className="flex items-center gap-2 text-[10px] text-gray-500 font-medium">
            <Calendar className="w-3 h-3" />
            {new Date(transaction.date).toLocaleDateString('en-IN', {
                day: '2-digit',
                month: 'short',
                year: 'numeric'
            })}
          </div>
        </div>
        <div className="flex flex-col items-end gap-2">
            <span
                className={`text-sm font-bold ${
                    transaction.type === 'income' ? 'text-emerald-500' : 'text-rose-500'
                }`}
            >
                {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}
            </span>
            <Badge variant={transaction.type}>
                {transaction.type === 'income' ? 'Income' : 'Expense'}
            </Badge>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 pt-2 border-t border-gray-100 dark:border-gray-800/50">
        <div className="flex items-center gap-1.5 px-2 py-1 bg-gray-50 dark:bg-gray-800/30 rounded-lg">
            <Tag className="w-3 h-3 text-gray-400" />
            <span className="text-[10px] font-bold text-gray-600 dark:text-gray-400 capitalize">{transaction.category}</span>
        </div>
        {isAdmin && (
            <div className="flex items-center gap-1.5 px-2 py-1 bg-primary/5 dark:bg-primary/10 rounded-lg">
                <User className="w-3 h-3 text-primary" />
                <span className="text-[10px] font-bold text-primary capitalize">{transaction.userId}</span>
            </div>
        )}
      </div>

      {isAdmin && (
        <div className="flex items-center gap-2 pt-2 border-t border-gray-100 dark:border-gray-800/50">
            <button
                onClick={() => onEdit?.(transaction)}
                className="flex-1 flex items-center justify-center gap-2 bg-blue-50 dark:bg-blue-900/10 text-blue-600 dark:text-blue-400 py-2 rounded-xl text-xs font-bold transition-all active:scale-95"
            >
                <Pencil className="w-3.5 h-3.5" />
                Edit
            </button>
            <button
                onClick={() => onDelete?.(transaction.id)}
                className="flex-1 flex items-center justify-center gap-2 bg-red-50 dark:bg-red-900/10 text-red-600 dark:text-red-400 py-2 rounded-xl text-xs font-bold transition-all active:scale-95"
            >
                <Trash2 className="w-3.5 h-3.5" />
                Delete
            </button>
        </div>
      )}
    </div>
  )
}
