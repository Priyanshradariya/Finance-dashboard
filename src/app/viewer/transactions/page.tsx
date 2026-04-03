'use client'

import { useState, useMemo } from 'react'
import Topbar from '@/components/common/Topbar'
import SearchInput from '@/components/common/SearchInput'
import TransactionFilters from '@/components/transactions/TransactionFilters'
import TransactionTable from '@/components/transactions/TransactionTable'
import DownloadCSVButton from '@/components/transactions/DownloadCSVButton'
import { useTransactions } from '@/hooks/useTransactions'
import { useDebounceSearch } from '@/hooks/useDebounceSearch'
import { useRoleStore } from '@/store/useRoleStore'
import { Filter } from 'lucide-react'

export default function ViewerTransactions() {
  const { transactions: allTransactions } = useTransactions()
  const { role } = useRoleStore()
  const transactions = allTransactions.filter(t => t.userId === role)
  const { search, setSearch, debouncedSearch } = useDebounceSearch()
  
  const [typeFilter, setTypeFilter] = useState('all')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')
  const [isFiltersVisible, setIsFiltersVisible] = useState(false)

  const filtered = useMemo(() => {
    return transactions.filter((t) => {
      if (typeFilter !== 'all' && t.type !== typeFilter) return false
      if (categoryFilter !== 'all' && t.category !== categoryFilter)
        return false
      if (debouncedSearch) {
        const term = debouncedSearch.toLowerCase()
        if (
          !t.description.toLowerCase().includes(term) &&
          !t.category.toLowerCase().includes(term)
        )
          return false
      }
      if (dateFrom && t.date < dateFrom) return false
      if (dateTo && t.date > dateTo) return false
      return true
    })
  }, [transactions, typeFilter, categoryFilter, debouncedSearch, dateFrom, dateTo])

  // Count active filters
  const activeFiltersCount = [
    typeFilter !== 'all',
    categoryFilter !== 'all',
    dateFrom !== '',
    dateTo !== ''
  ].filter(Boolean).length

  return (
    <>
      <Topbar title="Transactions" />
      <div className="p-4 sm:p-8 space-y-6 pb-20 sm:pb-8">
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div className="w-full sm:w-80">
            <SearchInput value={search} onChange={setSearch} />
          </div>
          <div className="flex flex-wrap items-stretch sm:items-center justify-stretch gap-2 w-full lg:w-auto">
            <button
              onClick={() => setIsFiltersVisible(!isFiltersVisible)}
              className={`flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-300 border active:scale-95 relative whitespace-nowrap flex-1 sm:flex-none
                ${isFiltersVisible 
                  ? 'bg-primary/10 border-primary text-primary' 
                  : 'bg-white dark:bg-[#12141C] border-gray-100 dark:border-gray-800 text-gray-500 hover:border-primary/30'
                }`}
            >
              <Filter className={`w-3.5 h-3.5 transition-transform ${isFiltersVisible ? 'rotate-180' : ''}`} />
              Audit Filters
              {activeFiltersCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-primary text-white text-[8px] font-black flex items-center justify-center rounded-full shadow-lg shadow-primary/30 animate-in zoom-in">
                  {activeFiltersCount}
                </span>
              )}
            </button>
            <DownloadCSVButton transactions={filtered} />
          </div>
        </div>

        <TransactionFilters
          typeFilter={typeFilter}
          categoryFilter={categoryFilter}
          dateFrom={dateFrom}
          dateTo={dateTo}
          onTypeChange={setTypeFilter}
          onCategoryChange={setCategoryFilter}
          onDateFromChange={setDateFrom}
          onDateToChange={setDateTo}
          isVisible={isFiltersVisible}
        />

        <TransactionTable transactions={filtered} />
      </div>
    </>
  )
}
