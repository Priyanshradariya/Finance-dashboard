'use client'

import { Transaction } from '@/types'
import { useRoleStore } from '@/store/useRoleStore'
import { formatCurrency } from '@/lib/computeInsights'
import Badge from '@/components/common/Badge'
import { Pencil, Trash2 } from 'lucide-react'

interface TransactionRowProps {
  transaction: Transaction
  onEdit?: (t: Transaction) => void
  onDelete?: (id: string) => void
}

export default function TransactionRow({
  transaction,
  onEdit,
  onDelete,
}: TransactionRowProps) {
  const { role } = useRoleStore()
  const isAdmin = role === 'admin'

  return (
    <tr className="group transition-colors duration-200 hover:bg-gray-50/50 dark:hover:bg-gray-800/10 border-b border-gray-100 dark:border-gray-800/50">
      <td className="py-4 px-6">
        <span className="text-xs font-medium text-gray-500 whitespace-nowrap">
          {new Date(transaction.date).toLocaleDateString('en-IN', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
          })}
        </span>
      </td>
      <td className="py-4 px-6">
        <span className="text-sm font-semibold text-gray-900 dark:text-gray-100 whitespace-nowrap">
          {transaction.description}
        </span>
      </td>
      {isAdmin && (
        <td className="py-4 px-6">
          <Badge variant="role">
            {transaction.userId}
          </Badge>
        </td>
      )}
      <td className="py-4 px-6">
        <Badge variant="category">{transaction.category}</Badge>
      </td>
      <td className="py-4 px-6">
        <Badge variant={transaction.type}>
          {transaction.type === 'income' ? 'Income' : 'Expense'}
        </Badge>
      </td>
      <td className="py-4 px-6 text-right">
        <span
          className={`text-sm font-semibold whitespace-nowrap ${
            transaction.type === 'income' ? 'text-emerald-500' : 'text-rose-500'
          }`}
        >
          {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}
        </span>
      </td>
      {isAdmin && (
        <td className="py-4 px-6">
          <div className="flex items-center justify-end gap-1">
            <button
              id={`edit-${transaction.id}`}
              onClick={() => onEdit?.(transaction)}
              className="p-2 rounded-xl text-gray-400 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/10 transition-all active:scale-95"
            >
              <Pencil className="w-4 h-4" />
            </button>
            <button
              id={`delete-${transaction.id}`}
              onClick={() => onDelete?.(transaction.id)}
              className="p-2 rounded-xl text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 transition-all active:scale-95"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </td>
      )}
    </tr>
  )
}
