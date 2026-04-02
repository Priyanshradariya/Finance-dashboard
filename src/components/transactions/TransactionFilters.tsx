'use client'

import { useRoleStore } from '@/store/useRoleStore'
import { CATEGORIES } from '@/types'
import CustomSelect from '@/components/common/CustomSelect'
import { RotateCcw } from 'lucide-react'

interface TransactionFiltersProps {
  typeFilter: string
  categoryFilter: string
  userFilter?: string
  dateFrom: string
  dateTo: string
  onTypeChange: (val: string) => void
  onCategoryChange: (val: string) => void
  onUserChange?: (val: string) => void
  onDateFromChange: (val: string) => void
  onDateToChange: (val: string) => void
  isVisible: boolean
}

export default function TransactionFilters({
  typeFilter,
  categoryFilter,
  userFilter = 'all',
  dateFrom,
  dateTo,
  onTypeChange,
  onCategoryChange,
  onUserChange,
  onDateFromChange,
  onDateToChange,
  isVisible
}: TransactionFiltersProps) {
  const { role } = useRoleStore()
  const isAdmin = role === 'admin'

  const dateClass = "px-3 py-2 rounded-xl text-xs font-medium transition-all duration-200 outline-none bg-white dark:bg-[#12141C] border border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-200 hover:border-blue-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/10 shadow-sm"

  const handleClearAll = () => {
    onTypeChange('all')
    onCategoryChange('all')
    if (onUserChange) onUserChange('all')
    onDateFromChange('')
    onDateToChange('')
  }

  const typeOptions = [
    { label: 'All Types', value: 'all' },
    { label: 'Inward Flow (Income)', value: 'income' },
    { label: 'Outward Flow (Expense)', value: 'expense' },
  ]

  const categoryOptions = [
    { label: 'All Categories', value: 'all' },
    ...CATEGORIES.map(cat => ({ label: cat, value: cat }))
  ]

  const userOptions = [
    { label: 'All Users', value: 'all' },
    { label: 'Accounts Team', value: 'viewer1' },
    { label: 'Operations', value: 'viewer2' },
  ]

  if (!isVisible) return null

  return (
    <div className="p-6 bg-gray-50/30 dark:bg-gray-800/10 rounded-2xl border border-gray-100 dark:border-gray-800/80 animate-in slide-in-from-top-2 duration-300">
      <div className="flex flex-wrap gap-5 items-end">
        <div className="flex-1 min-w-[180px]">
          <label className="block text-[11px] font-semibold mb-2 text-gray-500/70 dark:text-gray-400">Flow Strategy</label>
          <CustomSelect
            options={typeOptions}
            value={typeFilter}
            onChange={onTypeChange}
          />
        </div>

        <div className="flex-1 min-w-[180px]">
          <label className="block text-[11px] font-semibold mb-2 text-gray-500/70 dark:text-gray-400">Categorization</label>
          <CustomSelect
            options={categoryOptions}
            value={categoryFilter}
            onChange={onCategoryChange}
            isSearchable={true}
          />
        </div>

        {isAdmin && onUserChange && (
          <div className="flex-1 min-w-[180px]">
            <label className="block text-[11px] font-semibold mb-2 text-gray-500/70 dark:text-gray-400">Account Filter</label>
            <CustomSelect
              options={userOptions}
              value={userFilter}
              onChange={onUserChange}
            />
          </div>
        )}

        <div className="flex-1 min-w-[240px]">
          <label className="block text-[11px] font-semibold mb-2 text-gray-500/70 dark:text-gray-400">Temporal Range</label>
          <div className="flex items-center gap-2">
            <input
              type="date"
              id="filter-date-from"
              value={dateFrom}
              onChange={(e) => onDateFromChange(e.target.value)}
              className={dateClass}
            />
            <span className="text-gray-300 dark:text-gray-700 font-bold">→</span>
            <input
              type="date"
              id="filter-date-to"
              value={dateTo}
              onChange={(e) => onDateToChange(e.target.value)}
              className={dateClass}
            />
          </div>
        </div>

        <button
          onClick={handleClearAll}
          className="flex items-center justify-center gap-2 px-5 py-2 rounded-xl text-[10px] font-bold text-red-500 hover:bg-red-50 dark:hover:bg-red-950/10 transition-all active:scale-95 border border-transparent hover:border-red-100 dark:hover:border-red-950/20"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Remove Filters
        </button>
      </div>
    </div>
  )
}
