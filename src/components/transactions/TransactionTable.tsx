'use client'

import { useState, useMemo } from 'react'
import { Transaction } from '@/types'
import { useRoleStore } from '@/store/useRoleStore'
import TransactionRow from './TransactionRow'
import TransactionCard from './TransactionCard'
import EmptyState from '@/components/common/EmptyState'
import { ChevronUp, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react'

type SortField = 'date' | 'description' | 'category' | 'type' | 'amount' | 'userId'
type SortDir = 'asc' | 'desc'

interface TransactionTableProps {
  transactions: Transaction[]
  onEdit?: (t: Transaction) => void
  onDelete?: (id: string) => void
}

const ITEMS_PER_PAGE = 15

export default function TransactionTable({
  transactions,
  onEdit,
  onDelete,
}: TransactionTableProps) {
  const { role } = useRoleStore()
  const isAdmin = role === 'admin'
  const [sortField, setSortField] = useState<SortField>('date')
  const [sortDir, setSortDir] = useState<SortDir>('desc')
  const [currentPage, setCurrentPage] = useState(1)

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

  const paginated = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE
    return sorted.slice(start, start + ITEMS_PER_PAGE)
  }, [sorted, currentPage])

  const totalPages = Math.ceil(transactions.length / ITEMS_PER_PAGE)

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
    <div className="flex flex-col lg:h-[calc(100vh-200px)] lg:min-h-[500px]">
      {/* Table Container - Unified border for consistent look */}
      <div className="flex-1 overflow-hidden rounded-2xl border bg-brand-card border-brand transition-colors duration-300 shadow-sm flex flex-col relative">
        
        {/* Desktop View (lg+) - Professional Scroll Table */}
        <div className="hidden lg:block overflow-auto no-scrollbar sm:scrollbar flex-1">
          <table className="w-full min-w-[1000px] border-collapse">
            <thead className="sticky top-0 z-30 bg-gray-50/95 dark:bg-gray-900/95 backdrop-blur-sm shadow-sm transition-colors">
              <tr className="border-b border-brand transition-colors">
                {headers.map((h) => (
                  <th
                    key={h.field}
                    onClick={() => handleSort(h.field as SortField)}
                    className={`py-4 px-6 text-left text-[10px] font-bold uppercase tracking-widest cursor-pointer transition-colors select-none text-brand-muted hover:text-primary ${h.field === 'amount' ? 'text-right' : ''
                      } ${sortField === h.field ? 'text-primary' : ''}`}
                  >
                    <div className="flex items-center gap-1">
                      {h.label}
                      <SortIcon field={h.field as SortField} />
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
              {paginated.map((t) => (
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

        {/* Mobile/Tablet View (Below lg) - Clean Cards with Clear Space */}
        <div className="lg:hidden flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar pb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {paginated.map((t) => (
              <TransactionCard
                key={t.id}
                transaction={t}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))}
          </div>
        </div>

        {/* Sticky Pagination - Pinned to the bottom for quick access */}
        {totalPages > 1 && (
          <div className="sticky bottom-0 z-40 flex items-center justify-between px-4 py-2 bg-white/95 dark:bg-[#0A0C14]/95 backdrop-blur-md border-t border-brand transition-colors">
            <p className="text-[10px] font-black text-brand-muted uppercase tracking-[0.15em] opacity-60">
              PAGE {currentPage} <span className="mx-1">/</span> {totalPages}
            </p>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="p-1.5 rounded-xl bg-gray-50/50 dark:bg-white/5 border border-brand text-gray-400 hover:text-primary disabled:opacity-20 transition-all active:scale-95"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="p-1.5 rounded-xl bg-gray-50/50 dark:bg-white/5 border border-brand text-gray-400 hover:text-primary disabled:opacity-20 transition-all active:scale-95"
              >
                  <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
