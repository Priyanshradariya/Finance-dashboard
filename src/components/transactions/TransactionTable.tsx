'use client'

import { useState, useMemo } from 'react'
import { Transaction } from '@/types'
import { useRoleStore } from '@/store/useRoleStore'
import TransactionRow from './TransactionRow'
import EmptyState from '@/components/common/EmptyState'
import { ChevronUp, ChevronDown } from 'lucide-react'

type SortField = 'date' | 'description' | 'category' | 'type' | 'amount' | 'userId'
type SortDir = 'asc' | 'desc'

interface TransactionTableProps {
  transactions: Transaction[]
  onEdit?: (t: Transaction) => void
  onDelete?: (id: string) => void
}

export default function TransactionTable({
  transactions,
  onEdit,
  onDelete,
}: TransactionTableProps) {
  const { role } = useRoleStore()
  const isAdmin = role === 'admin'
  const [sortField, setSortField] = useState<SortField>('date')
  const [sortDir, setSortDir] = useState<SortDir>('desc')

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortDir('desc')
    }
  }

  const sorted = useMemo(() => {
    return [...transactions].sort((a, b) => {
      const mul = sortDir === 'asc' ? 1 : -1
      const aVal = a[sortField]
      const bVal = b[sortField]
      if (typeof aVal === 'string' && typeof bVal === 'string') {
        return aVal.localeCompare(bVal) * mul
      }
      return ((aVal as number) - (bVal as number)) * mul
    })
  }, [transactions, sortField, sortDir])

  if (transactions.length === 0) {
    return <EmptyState />
  }

  const headers: { label: string; field: SortField | 'userId' }[] = [
    { label: 'Date', field: 'date' },
    { label: 'Description', field: 'description' },
    ...(isAdmin ? [{ label: 'User', field: 'userId' as const }] : []),
    { label: 'Category', field: 'category' },
    { label: 'Type', field: 'type' },
    { label: 'Amount', field: 'amount' },
  ]

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return null
    return sortDir === 'asc' ? (
      <ChevronUp className="w-3.5 h-3.5 inline ml-1" />
    ) : (
      <ChevronDown className="w-3.5 h-3.5 inline ml-1" />
    )
  }

  return (
    <div className="rounded-2xl overflow-hidden border bg-brand-card border-brand transition-colors duration-300">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50/80 dark:bg-gray-800/20 border-b border-brand transition-colors">
              {headers.map((h) => (
                <th
                  key={h.field}
                  onClick={() => handleSort(h.field)}
                  className={`py-4 px-6 text-left text-[10px] font-bold uppercase tracking-widest cursor-pointer transition-colors select-none text-brand-muted hover:text-primary ${h.field === 'amount' ? 'text-right' : ''
                    } ${sortField === h.field ? 'text-primary' : ''}`}
                >
                  <div className="flex items-center gap-1">
                    {h.label}
                    <SortIcon field={h.field} />
                  </div>
                </th>
              ))}
              {isAdmin && (
                <th className="py-4 px-6 text-right text-[10px] font-bold uppercase tracking-widest text-brand-muted">
                  Actions
                </th>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-800/30">
            {sorted.map((t) => (
              <TransactionRow
                key={t.id}
                transaction={t}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
