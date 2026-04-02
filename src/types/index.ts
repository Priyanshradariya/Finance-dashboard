export type Role = 'admin' | 'viewer1' | 'viewer2'

export type TransactionType = 'income' | 'expense'

export interface Transaction {
  id: string
  userId: 'viewer1' | 'viewer2' // Added userId
  date: string          // ISO format YYYY-MM-DD
  description: string
  category: string
  type: TransactionType
  amount: number        // in ₹
}

export interface Filters {
  type: 'all' | TransactionType
  category: string      // 'all' or specific category name
  search: string        // debounced
  dateRange: { from: string; to: string } | null
}

export const CATEGORIES = [
  'Income',
  'Rent',
  'Food',
  'Transport',
  'Shopping',
  'Utilities',
  'Entertainment',
  'Health',
  'Education',
] as const

export type Category = (typeof CATEGORIES)[number]
