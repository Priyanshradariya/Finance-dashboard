'use client'

import { useRoleStore } from '@/store/useRoleStore'
import { CATEGORIES } from '@/types'
import CustomSelect from '@/components/common/CustomSelect'
import { Trash2, Calendar, X } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'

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
  const [rangeOption, setRangeOption] = useState('all')

  const setRange = (option: string) => {
    setRangeOption(option)
    const now = new Date('2026-04-03')
    let from = ''
    let to = now.toISOString().split('T')[0]

    if (option === 'last-week') {
      const d = new Date(now)
      d.setDate(d.getDate() - 7)
      from = d.toISOString().split('T')[0]
    } else if (option === 'last-month') {
      const d = new Date(now)
      d.setMonth(d.getMonth() - 1)
      from = d.toISOString().split('T')[0]
    } else if (option === '3-months') {
      const d = new Date(now)
      d.setMonth(d.getMonth() - 3)
      from = d.toISOString().split('T')[0]
    } else if (option === 'all') {
      from = ''
      to = ''
    }

    if (option !== 'custom') {
      onDateFromChange(from)
      onDateToChange(to)
    }
  }

  const handleClearAll = () => {
    onTypeChange('all')
    onCategoryChange('all')
    if (onUserChange) onUserChange('all')
    setRange('all')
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

  const rangeOptions = [
    { label: 'All Time', value: 'all' },
    { label: 'Last Week', value: 'last-week' },
    { label: 'Last Month', value: 'last-month' },
    { label: '3 Months', value: '3-months' },
    { label: 'Custom Range', value: 'custom' },
  ]

  if (!isVisible) return null

  return (
    <div className="p-6 bg-gray-100/50 dark:bg-gray-800/10 rounded-2xl border border-gray-200 dark:border-gray-800/80 animate-in slide-in-from-top-2 duration-300">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5 items-end">
        <div className="lg:col-span-2">
          <label className="block text-[11px] font-semibold mb-2 text-gray-500/70 dark:text-gray-400">Flow Strategy</label>
          <CustomSelect
            options={typeOptions}
            value={typeFilter}
            onChange={onTypeChange}
          />
        </div>

        <div className="lg:col-span-2">
          <label className="block text-[11px] font-semibold mb-2 text-gray-500/70 dark:text-gray-400">Categorization</label>
          <CustomSelect
            options={categoryOptions}
            value={categoryFilter}
            onChange={onCategoryChange}
            isSearchable={true}
          />
        </div>

        {isAdmin && onUserChange && (
          <div className="lg:col-span-2">
            <label className="block text-[11px] font-semibold mb-2 text-gray-500/70 dark:text-gray-400">Account Filter</label>
            <CustomSelect
              options={userOptions}
              value={userFilter}
              onChange={onUserChange}
            />
          </div>
        )}

        <div className={isAdmin ? "sm:col-span-2 lg:col-span-4" : "sm:col-span-2 lg:col-span-6"}>
          <label className="block text-[11px] font-semibold mb-2 text-gray-500/70 dark:text-gray-400">Temporal Range</label>
          <div className="flex flex-col sm:flex-row gap-3">
             <div className="flex-1 min-w-[140px]">
                <CustomSelect
                  options={rangeOptions}
                  value={rangeOption}
                  onChange={setRange}
                />
             </div>
             {rangeOption === 'custom' && (
               <div className="flex items-center gap-2 animate-in slide-in-from-left-2 duration-300">
                  <input
                    type="date"
                    value={dateFrom}
                    onChange={(e) => onDateFromChange(e.target.value)}
                    className="flex-1 min-w-[120px] px-3 py-2 rounded-xl text-[11px] font-bold bg-white dark:bg-[#12141C] border border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-200 hover:border-blue-400 focus:border-blue-500 transition-all outline-none"
                  />
                  <span className="text-gray-400 font-bold text-[10px]">TO</span>
                  <input
                    type="date"
                    value={dateTo}
                    onChange={(e) => onDateToChange(e.target.value)}
                    className="flex-1 min-w-[120px] px-3 py-2 rounded-xl text-[11px] font-bold bg-white dark:bg-[#12141C] border border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-200 hover:border-blue-400 focus:border-blue-500 transition-all outline-none"
                  />
               </div>
             )}
          </div>
        </div>

        <div className="sm:col-span-2 lg:col-span-2 flex justify-start lg:justify-end">
          {(typeFilter !== 'all' || categoryFilter !== 'all' || userFilter !== 'all' || dateFrom !== '' || dateTo !== '') && (
            <button
              onClick={handleClearAll}
              title="Clear all filters"
              className="flex items-center justify-center p-2.5 rounded-xl bg-rose-500/10 text-rose-500 hover:bg-rose-500 hover:text-white transition-all active:scale-90 border border-rose-500/20 shadow-sm animate-in zoom-in duration-200"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
