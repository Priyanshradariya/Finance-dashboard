'use client'

import { useEffect } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { transactionSchema, TransactionFormData } from '@/lib/validators'
import { Transaction, CATEGORIES } from '@/types'
import { useRoleStore } from '@/store/useRoleStore'
import { X } from 'lucide-react'
import CustomSelect from '@/components/common/CustomSelect'

interface AddEditModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: Transaction) => void
  editData?: Transaction | null
}

export default function AddEditModal({
  isOpen,
  onClose,
  onSubmit,
  editData,
}: AddEditModalProps) {
  const { role } = useRoleStore()
  const isAdmin = role === 'admin'

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm<TransactionFormData>({
    resolver: zodResolver(transactionSchema),
    defaultValues: {
      userId: isAdmin ? 'viewer1' : (role === 'viewer1' ? 'viewer1' : 'viewer2'),
      description: '',
      category: '',
      type: 'expense',
      amount: 0,
      date: new Date().toISOString().split('T')[0],
    },
  })

  useEffect(() => {
    if (editData) {
      reset({
        userId: editData.userId,
        description: editData.description,
        category: editData.category,
        type: editData.type,
        amount: editData.amount,
        date: editData.date,
      })
    } else {
      reset({
        userId: isAdmin ? 'viewer1' : (role === 'viewer1' ? 'viewer1' : 'viewer2'),
        description: '',
        category: '',
        type: 'expense',
        amount: 0,
        date: new Date().toISOString().split('T')[0],
      })
    }
  }, [editData, reset, isAdmin, role])

  if (!isOpen) return null

  const onFormSubmit = (data: TransactionFormData) => {
    const transaction: Transaction = {
      id: editData?.id || `txn_${crypto.randomUUID()}`,
      ...data,
    }
    onSubmit(transaction)
    reset()
    onClose()
  }

  const inputClass = "w-full px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 outline-none bg-white dark:bg-[#12141C] border border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-100 hover:border-primary/50 focus:border-primary focus:ring-1 focus:ring-primary/10 shadow-sm"
  const labelClass = 'block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300'
  const errorClass = 'text-[11px] text-red-500 mt-1 font-medium'

  const userOptions = [
    { label: 'Accounts Team (Viewer 1)', value: 'viewer1' },
    { label: 'Operations (Viewer 2)', value: 'viewer2' },
  ]

  const typeOptions = [
    { label: 'Expense', value: 'expense' },
    { label: 'Income', value: 'income' },
  ]

  const categoryOptions = CATEGORIES.map(cat => ({ label: cat, value: cat }))

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop - slightly more transparent/lighter than before */}
      <div
        className="absolute inset-0 bg-gray-500/20 backdrop-blur-md animate-in fade-in duration-300"
        onClick={onClose}
      />

      {/* Modal Container - Soft Blue-Gray/White Theme */}
      <div className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl p-5 sm:p-8 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] animate-in zoom-in-95 duration-300 bg-white dark:bg-[#0F111A] border border-gray-200 dark:border-gray-800 transition-colors no-scrollbar">
        
        {/* Header - Simple and clean */}
        <div className="flex items-start justify-between mb-6 sm:mb-8">
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              {editData ? 'Edit Transaction' : 'Create New Transaction'}
            </h2>
            <p className="text-sm text-gray-400 mt-1">
              {editData ? 'Update the details of your financial record below.' : 'Add your income or expense information to auto-fill your reports.'}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-gray-300 hover:text-gray-500 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-6">
          {isAdmin && (
            <div>
              <label className={labelClass}>Target Account <span className="text-red-400">*</span></label>
              <Controller
                name="userId"
                control={control}
                render={({ field }) => (
                  <CustomSelect
                    options={userOptions}
                    value={field.value}
                    onChange={field.onChange}
                  />
                )}
              />
                {errors.userId && <p className={errorClass}>{errors.userId.message}</p>}
            </div>
          )}

          <div>
            <label className={labelClass}>Description / Subject <span className="text-red-400">*</span></label>
            <input
              {...register('description')}
              className={inputClass}
              placeholder="e.g., Monthly Salary or Client Payment"
            />
            {errors.description && <p className={errorClass}>{errors.description.message}</p>}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            <div>
              <label className={labelClass}>Entry Type</label>
              <Controller
                name="type"
                control={control}
                render={({ field }) => (
                  <CustomSelect
                    options={typeOptions}
                    value={field.value}
                    onChange={field.onChange}
                  />
                )}
              />
              {errors.type && <p className={errorClass}>{errors.type.message}</p>}
            </div>
            <div>
              <label className={labelClass}>Category <span className="text-gray-400 font-normal">(Optional)</span></label>
              <Controller
                name="category"
                control={control}
                render={({ field }) => (
                  <CustomSelect
                    options={categoryOptions}
                    value={field.value}
                    onChange={field.onChange}
                    placeholder="Select category"
                    isSearchable={true}
                  />
                )}
              />
              {errors.category && <p className={errorClass}>{errors.category.message}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            <div>
              <label className={labelClass}>Amount (₹)</label>
              <input
                type="number"
                {...register('amount', { valueAsNumber: true })}
                className={inputClass}
                placeholder="0"
              />
              {errors.amount && <p className={errorClass}>{errors.amount.message}</p>}
            </div>
            <div>
              <label className={labelClass}>Transaction Date</label>
              <input type="date" {...register('date')} className={inputClass} />
              {errors.date && <p className={errorClass}>{errors.date.message}</p>}
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-6 border-t border-gray-50 dark:border-gray-800/50">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2.5 rounded-xl text-sm font-semibold border border-gray-200 dark:border-gray-800 text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-all active:scale-95"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-2.5 rounded-xl text-sm font-semibold bg-primary text-white shadow-lg shadow-primary/20 hover:shadow-primary/30 disabled:opacity-50 transition-all active:scale-95"
            >
              {isSubmitting ? 'Processing...' : editData ? 'Update Record' : 'Create Record'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
