import { Transaction } from '@/types'

export function computeTotalIncome(transactions: Transaction[]): number {
  return transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0)
}

export function computeTotalExpenses(transactions: Transaction[]): number {
  return transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0)
}

export function computeBalance(transactions: Transaction[]): number {
  return computeTotalIncome(transactions) - computeTotalExpenses(transactions)
}

export function computeSavingsRate(transactions: Transaction[]): number {
  const income = computeTotalIncome(transactions)
  if (income === 0) return 0
  const expenses = computeTotalExpenses(transactions)
  return Math.round(((income - expenses) / income) * 100)
}

export function computeSpendingByCategory(
  transactions: Transaction[]
): { name: string; value: number; fill: string }[] {
  const categoryColors: Record<string, string> = {
    Rent: '#EF4444',
    Food: '#F59E0B',
    Transport: '#3B82F6',
    Shopping: '#8B5CF6',
    Utilities: '#06B6D4',
    Entertainment: '#EC4899',
    Health: '#10B981',
    Education: '#F97316',
  }

  const map = new Map<string, number>()
  transactions
    .filter((t) => t.type === 'expense')
    .forEach((t) => {
      map.set(t.category, (map.get(t.category) || 0) + t.amount)
    })

  return Array.from(map.entries())
    .map(([name, value]) => ({
      name,
      value,
      fill: categoryColors[name] || '#94A3B8',
    }))
    .sort((a, b) => b.value - a.value)
}

/**
 * Returns 12 months trend with zero padding to ensure chart is never empty
 */
export function computeMonthlyTrend(
  transactions: Transaction[]
): { month: string; income: number; expense: number; balance: number }[] {
  const year = new Date().getFullYear()
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

  const monthMap = new Map<string, { income: number; expense: number }>()
  for (let i = 1; i <= 12; i++) {
    const monthStr = `${year}-${String(i).padStart(2, '0')}`
    monthMap.set(monthStr, { income: 0, expense: 0 })
  }

  transactions.forEach((t) => {
    const month = t.date.substring(0, 7) // "2026-01"
    if (monthMap.has(month)) {
      const entry = monthMap.get(month)!
      if (t.type === 'income') entry.income += t.amount
      else entry.expense += t.amount
    }
  })

  const months = Array.from(monthMap.entries()).sort(([a], [b]) => a.localeCompare(b))

  let runningBalance = 0
  return months.map(([month, { income, expense }], idx) => {
    runningBalance += income - expense
    return {
      month: monthNames[idx],
      income,
      expense,
      balance: runningBalance,
    }
  })
}

/**
 * Computes multi-user trends for Admin view with 12-month padding
 */
export function computeMultiUserTrend(
  transactions: Transaction[]
): { month: string;[key: string]: string | number }[] {
  const year = new Date().getFullYear()
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  const allUserIds = Array.from(new Set(transactions.map(t => t.userId)))

  const userMonths = new Map<string, Map<string, { income: number, expense: number }>>()

  allUserIds.forEach(id => {
    const months = new Map<string, { income: number, expense: number }>()
    for (let i = 1; i <= 12; i++) {
      months.set(`${year}-${String(i).padStart(2, '0')}`, { income: 0, expense: 0 })
    }
    userMonths.set(id, months)
  })

  transactions.forEach((t) => {
    const month = t.date.substring(0, 7)
    const months = userMonths.get(t.userId)
    if (months && months.has(month)) {
      const entry = months.get(month)!
      if (t.type === 'income') entry.income += t.amount
      else entry.expense += t.amount
    }
  })

  const userBalances: Record<string, number> = {}
  allUserIds.forEach(id => { userBalances[id] = 0 })

  return monthNames.map((name, idx) => {
    const monthKey = `${year}-${String(idx + 1).padStart(2, '0')}`
    const result: any = { month: name }

    allUserIds.forEach(id => {
      const entry = userMonths.get(id)?.get(monthKey) || { income: 0, expense: 0 }
      userBalances[id] += entry.income - entry.expense
      result[id] = userBalances[id]
    })

    return result
  })
}

export function computeUserStats(transactions: Transaction[]) {
  const userMap = new Map<string, { income: number, expense: number, lastActive: string }>()

  transactions.forEach(t => {
    if (!userMap.has(t.userId)) {
      userMap.set(t.userId, { income: 0, expense: 0, lastActive: t.date })
    }
    const stats = userMap.get(t.userId)!
    if (t.type === 'income') stats.income += t.amount
    else stats.expense += t.amount
    if (t.date > stats.lastActive) stats.lastActive = t.date
  })

  return Array.from(userMap.entries()).map(([userId, stats]) => ({
    userId,
    ...stats,
    balance: stats.income - stats.expense
  }))
}

export function computeTopCategory(transactions: Transaction[]): {
  name: string
  amount: number
  percentage: number
} | null {
  const spending = computeSpendingByCategory(transactions)
  if (spending.length === 0) return null
  const totalExpense = computeTotalExpenses(transactions)
  const top = spending[0]
  return {
    name: top.name,
    amount: top.value,
    percentage: totalExpense > 0 ? Math.round((top.value / totalExpense) * 100) : 0,
  }
}

export function computeMonthlyComparison(transactions: Transaction[]): {
  thisMonth: { income: number; expense: number }
  lastMonth: { income: number; expense: number }
  changePercent: number
} {
  const now = new Date()
  const thisMonthStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`
  const lastDate = new Date(now.getFullYear(), now.getMonth() - 1, 1)
  const lastMonthStr = `${lastDate.getFullYear()}-${String(lastDate.getMonth() + 1).padStart(2, '0')}`

  const thisMonthTx = transactions.filter((t) => t.date.startsWith(thisMonthStr))
  const lastMonthTx = transactions.filter((t) => t.date.startsWith(lastMonthStr))

  const thisExpense = computeTotalExpenses(thisMonthTx)
  const lastExpense = computeTotalExpenses(lastMonthTx)

  const changePercent =
    lastExpense > 0
      ? Math.round(((thisExpense - lastExpense) / lastExpense) * 100)
      : 0

  return {
    thisMonth: {
      income: computeTotalIncome(thisMonthTx),
      expense: thisExpense,
    },
    lastMonth: {
      income: computeTotalIncome(lastMonthTx),
      expense: lastExpense,
    },
    changePercent,
  }
}

export function computeSpendingRank(
  transactions: Transaction[]
): { name: string; amount: number; percentage: number }[] {
  const spending = computeSpendingByCategory(transactions)
  const total = spending.reduce((s, c) => s + c.value, 0)
  return spending.slice(0, 5).map((c) => ({
    name: c.name,
    amount: c.value,
    percentage: total > 0 ? Math.round((c.value / total) * 100) : 0,
  }))
}

export function computeInsightTips(transactions: Transaction[]): string[] {
  const tips: string[] = []
  const spending = computeSpendingByCategory(transactions)
  const totalIncome = computeTotalIncome(transactions)
  const totalExpenses = computeTotalExpenses(transactions)
  const savingsRate = computeSavingsRate(transactions)

  if (spending.length > 0) {
    tips.push(
      `Your highest spending category is ${spending[0].name} at ₹${spending[0].value.toLocaleString('en-IN')}`
    )
  }

  if (savingsRate > 50) {
    tips.push(
      `Great job! Your savings rate is ${savingsRate}% -well above the recommended 20%`
    )
  } else if (savingsRate < 20 && savingsRate > 0) {
    tips.push(
      `Your savings rate is ${savingsRate}%. Try to aim for at least 20% of income`
    )
  }

  if (totalExpenses > totalIncome * 0.8) {
    tips.push('⚠️ Expenses are over 80% of income. Review non-essential spending.')
  }

  const foodSpend = spending.find((s) => s.name === 'Food')
  if (foodSpend && totalExpenses > 0) {
    const foodPct = Math.round((foodSpend.value / totalExpenses) * 100)
    if (foodPct > 15) {
      tips.push(`Food spending is ${foodPct}% of total expenses -consider meal planning`)
    }
  }

  if (tips.length === 0) {
    tips.push('Your finances look balanced. Keep tracking for more insights!')
  }

  return tips
}

export function formatCurrency(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`
}
