'use client'

import { useState, useMemo } from 'react'
import Topbar from '@/components/common/Topbar'
import SearchInput from '@/components/common/SearchInput'
import TransactionFilters from '@/components/transactions/TransactionFilters'
import TransactionTable from '@/components/transactions/TransactionTable'
import AddEditModal from '@/components/transactions/AddEditModal'
import DeleteConfirmModal from '@/components/common/DeleteConfirmModal'
import DownloadCSVButton from '@/components/transactions/DownloadCSVButton'
import { useTransactions } from '@/hooks/useTransactions'
import { useDebounceSearch } from '@/hooks/useDebounceSearch'
import { useRoleStore } from '@/store/useRoleStore'
import { Transaction } from '@/types'
import { Plus, Filter } from 'lucide-react'
import Toast from '@/components/common/Toast'

export default function AdminTransactions() {
  const { transactions, addTransaction, editTransaction, deleteTransaction } =
    useTransactions()
  const { adminUserFilter, setAdminUserFilter } = useRoleStore()
  const { search, setSearch, debouncedSearch } = useDebounceSearch()
  const [typeFilter, setTypeFilter] = useState('all')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [isFiltersVisible, setIsFiltersVisible] = useState(false)
  const [editData, setEditData] = useState<Transaction | null>(null)
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const [toast, setToast] = useState<{
    message: string
    type: 'success' | 'error'
  } | null>(null)

  const filtered = useMemo(() => {
    return transactions.filter((t) => {
      if (adminUserFilter !== 'all' && t.userId !== adminUserFilter) return false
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
  }, [transactions, typeFilter, categoryFilter, adminUserFilter, debouncedSearch, dateFrom, dateTo])

  // Count active filters
  const activeFiltersCount = [
    typeFilter !== 'all',
    categoryFilter !== 'all',
    dateFrom !== '',
    dateTo !== ''
  ].filter(Boolean).length

  const handleAdd = (t: Transaction) => {
    addTransaction(t)
    setToast({ message: 'Transaction added successfully', type: 'success' })
  }

  const handleEdit = (t: Transaction) => {
    editTransaction(t)
    setToast({ message: 'Transaction updated', type: 'success' })
  }

  const handleDelete = () => {
    if (deleteId) {
      deleteTransaction(deleteId)
      setToast({ message: 'Transaction deleted', type: 'success' })
      setDeleteId(null)
    }
  }

  const openDelete = (id: string) => {
    setDeleteId(id)
    setShowDeleteModal(true)
  }

  const openEdit = (t: Transaction) => {
    setEditData(t)
    setShowModal(true)
  }

  return (
    <>
      <Topbar title="Transactions" />
      <div className="p-4 sm:p-8 space-y-6">
        {/* Toolbar */}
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
            <button
              id="add-transaction-btn"
              onClick={() => {
                setEditData(null)
                setShowModal(true)
              }}
              className="flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest bg-primary text-white hover:shadow-lg hover:shadow-primary/25 transition-all duration-300 active:scale-95 whitespace-nowrap flex-1 sm:flex-none"
            >
              <Plus className="w-4 h-4" />
              Add Record
            </button>
          </div>
        </div>

        <TransactionFilters
          typeFilter={typeFilter}
          categoryFilter={categoryFilter}
          userFilter={adminUserFilter}
          dateFrom={dateFrom}
          dateTo={dateTo}
          onTypeChange={setTypeFilter}
          onCategoryChange={setCategoryFilter}
          onUserChange={(val) => setAdminUserFilter(val as any)}
          onDateFromChange={setDateFrom}
          onDateToChange={setDateTo}
          isVisible={isFiltersVisible}
        />

        <TransactionTable
          transactions={filtered}
          onEdit={openEdit}
          onDelete={openDelete}
        />
      </div>

      <AddEditModal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false)
          setEditData(null)
        }}
        onSubmit={editData ? handleEdit : handleAdd}
        editData={editData}
      />

      <DeleteConfirmModal
        isOpen={showDeleteModal}
        onClose={() => {
          setShowDeleteModal(false)
          setDeleteId(null)
        }}
        onConfirm={handleDelete}
      />

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </>
  )
}
