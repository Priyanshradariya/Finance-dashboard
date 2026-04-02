import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Transaction } from '@/types'
import { mockTransactions } from '@/lib/mockData'

interface TransactionStore {
  transactions: Transaction[]
  addTransaction: (t: Transaction) => void
  editTransaction: (t: Transaction) => void
  deleteTransaction: (id: string) => void
  setTransactions: (transactions: Transaction[]) => void
}

export const useTransactionStore = create<TransactionStore>()(
  persist(
    (set) => ({
      transactions: mockTransactions,
      addTransaction: (t) =>
        set((state) => ({ transactions: [t, ...state.transactions] })),
      editTransaction: (t) =>
        set((state) => ({
          transactions: state.transactions.map((tx) =>
            tx.id === t.id ? t : tx
          ),
        })),
      deleteTransaction: (id) =>
        set((state) => ({
          transactions: state.transactions.filter((tx) => tx.id !== id),
        })),
      setTransactions: (transactions) => set({ transactions }),
    }),
    {
      name: 'zorvyn-transactions',
      version: 3,
    }
  )
)
