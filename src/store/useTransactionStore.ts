import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Transaction } from '@/types'
import { mockTransactions } from '@/lib/mockData'

interface TransactionStore {
  transactions: Transaction[]
  lastUpdated: string
  addTransaction: (t: Transaction) => void
  editTransaction: (t: Transaction) => void
  deleteTransaction: (id: string) => void
  setTransactions: (transactions: Transaction[]) => void
}

export const useTransactionStore = create<TransactionStore>()(
  persist(
    (set) => ({
      transactions: mockTransactions,
      lastUpdated: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true }),
      addTransaction: (t) =>
        set((state) => ({ 
          transactions: [t, ...state.transactions],
          lastUpdated: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true })
        })),
      editTransaction: (t) =>
        set((state) => ({
          transactions: state.transactions.map((tx) =>
            tx.id === t.id ? t : tx
          ),
          lastUpdated: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true })
        })),
      deleteTransaction: (id) =>
        set((state) => ({
          transactions: state.transactions.filter((tx) => tx.id !== id),
          lastUpdated: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true })
        })),
      setTransactions: (transactions) => set({ 
        transactions,
        lastUpdated: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true })
      }),
    }),
    {
      name: 'zorvyn-transactions',
      version: 3,
    }
  )
)
