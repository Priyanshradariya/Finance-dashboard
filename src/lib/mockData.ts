import { Transaction } from '@/types'

// Seeded random generator to ensure static data across reloads
const createRandom = (seed: number) => {
  return () => {
    seed = (seed * 9301 + 49297) % 233280
    return seed / 233280
  }
}
const random = createRandom(12345)

const generateYearlyData = (year: number) => {
  const categories = {
    income: ['Income', 'Dividends', 'Freelance', 'Bonus'],
    expense: ['Rent', 'Food', 'Utilities', 'Shopping', 'Transport', 'Health', 'Entertainment']
  }

  const userIds = ['viewer1', 'viewer2']
  const transactions: Transaction[] = []
  let idCounter = 1

  for (let month = 0; month < 12; month++) {
    const monthStr = String(month + 1).padStart(2, '0')
    const daysInMonth = new Date(year, month + 1, 0).getDate()

    for (const userId of userIds) {
      const typedUserId = userId as 'viewer1' | 'viewer2'
      // Monthly Salary
      transactions.push({
        id: `txn_${year}_${monthStr}_${idCounter++}`,
        userId: typedUserId,
        date: `${year}-${monthStr}-01`,
        description: `${userId === 'viewer1' ? 'Project Milestone' : 'Executive Paycheck'} - ${monthStr}/${year}`,
        category: 'Income',
        type: 'income',
        amount: userId === 'viewer1' ? 75000 + random() * 10000 : 95000 + random() * 10000
      })

      // Monthly Rent
      transactions.push({
        id: `txn_${year}_${monthStr}_${idCounter++}`,
        userId: typedUserId,
        date: `${year}-${monthStr}-03`,
        description: `Monthly Rental Coverage - ${monthStr}/${year}`,
        category: 'Rent',
        type: 'expense',
        amount: userId === 'viewer1' ? 18500 : 22000
      })

      // Random expenses throughout the month
      const numExpenses = 15 + Math.floor(random() * 5) // Fixed amount per month
      for (let i = 0; i < numExpenses; i++) {
        const day = Math.floor(random() * (daysInMonth - 5)) + 4
        const dayStr = String(day).padStart(2, '0')
        const cat = categories.expense[Math.floor(random() * categories.expense.length)]
        
        transactions.push({
          id: `txn_${year}_${monthStr}_${idCounter++}`,
          userId: typedUserId,
          date: `${year}-${monthStr}-${dayStr}`,
          description: `${cat} - Transaction ${i + 1}`,
          category: cat,
          type: 'expense',
          amount: Math.floor(500 + random() * 15000)
        })
      }

      // Occasional extra income
      if (random() > 0.7) {
        transactions.push({
          id: `txn_${year}_${monthStr}_${idCounter++}`,
          userId: typedUserId,
          date: `${year}-${monthStr}-25`,
          description: `Freelance/Dividends Surplus`,
          category: 'Income',
          type: 'income',
          amount: Math.floor(5000 + random() * 20000)
        })
      }
    }
  }
  return transactions
}

// Generate data for 2025 and 2024 (last year) and part of 2026
const data2024 = generateYearlyData(2024)
const data2025 = generateYearlyData(2025)
const data2026 = generateYearlyData(2026).filter(t => new Date(t.date) <= new Date('2026-04-03'))

export const mockTransactions: Transaction[] = [
  ...data2026,
  ...data2025,
  ...data2024,
].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
