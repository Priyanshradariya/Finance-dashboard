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
  const [isDateOpen, setIsDateOpen] = useState(false)
  const datePopoverRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (datePopoverRef.current && !datePopoverRef.current.contains(event.target as Node)) {
        setIsDateOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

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

        <div className={isAdmin ? "sm:col-span-2 lg:col-span-3" : "sm:col-span-2 lg:col-span-5"}>
          <label className="block text-[11px] font-semibold mb-2 text-gray-500/70 dark:text-gray-400">Temporal Range</label>
          <div className="relative" ref={datePopoverRef}>
            <button
              onClick={() => setIsDateOpen(!isDateOpen)}
              className={`w-full flex items-center justify-between gap-3 px-3 py-2 rounded-xl text-xs font-bold transition-all duration-300 border ${
                dateFrom || dateTo 
                ? 'bg-blue-500/5 border-blue-500/30 text-blue-600 dark:text-blue-400' 
                : 'bg-white dark:bg-[#12141C] border-gray-200 dark:border-gray-800 text-gray-500'
              } hover:border-blue-400 shadow-sm`}
            >
              <div className="flex items-center gap-2 truncate">
                <Calendar className="w-3.5 h-3.5 flex-shrink-0" />
                <span className="truncate">
                  {dateFrom && dateTo 
                    ? `${new Date(dateFrom).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })} - ${new Date(dateTo).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}`
                    : dateFrom ? `From ${new Date(dateFrom).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}`
                    : dateTo ? `Until ${new Date(dateTo).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}`
                    : 'Select Date Range'
                  }
                </span>
              </div>
              {(dateFrom || dateTo) && (
                <div 
                  onClick={(e) => { e.stopPropagation(); onDateFromChange(''); onDateToChange(''); }}
                  className="p-0.5 rounded-md hover:bg-red-500/10 hover:text-red-500 transition-colors"
                >
                  <X className="w-3 h-3" />
                </div>
              )}
            </button>

            {isDateOpen && (
              <div className="absolute top-full mt-2 left-0 z-50 p-4 bg-white dark:bg-[#0F111A] rounded-2xl border border-gray-200 dark:border-gray-800 shadow-2xl animate-in zoom-in-95 duration-200 origin-top-left min-w-[280px]">
                <div className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Start Cycle</label>
                    <input
                      type="date"
                      value={dateFrom}
                      onChange={(e) => onDateFromChange(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl text-xs bg-gray-50/50 dark:bg-white/5 border border-gray-100 dark:border-gray-800 outline-none text-gray-700 dark:text-gray-200 focus:border-blue-500/50"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Completion</label>
                    <input
                      type="date"
                      value={dateTo}
                      onChange={(e) => onDateToChange(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl text-xs bg-gray-50/50 dark:bg-white/5 border border-gray-100 dark:border-gray-800 outline-none text-gray-700 dark:text-gray-200 focus:border-blue-500/50"
                    />
                  </div>
                  <button 
                    onClick={() => setIsDateOpen(false)}
                    className="w-full py-2 bg-blue-500 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/20"
                  >
                    Apply Range
                  </button>
                </div>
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
