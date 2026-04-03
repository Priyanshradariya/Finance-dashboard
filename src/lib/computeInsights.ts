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
export function computeTrend(
  transactions: Transaction[],
  timeframe: string = '1M'
): { name: string; income: number; expense: number; balance: number }[] {
  const now = new Date('2026-04-03')
  const startDate = new Date(now)

  if (timeframe === '1W') startDate.setDate(now.getDate() - 7)
  else if (timeframe === '1M') startDate.setDate(now.getDate() - 30)
  else if (timeframe === '6M') startDate.setMonth(now.getMonth() - 6)
  else if (timeframe === '1Y') startDate.setFullYear(now.getFullYear() - 1)
  else startDate.setFullYear(now.getFullYear() - 5) // Max

  const filtered = transactions.filter(t => new Date(t.date) >= startDate)

  if (timeframe === '1W' || timeframe === '1M') {
    // Daily aggregation
    const dayMap = new Map<string, { income: number; expense: number }>()
    for (let d = new Date(startDate); d <= now; d.setDate(d.getDate() + 1)) {
      dayMap.set(d.toISOString().split('T')[0], { income: 0, expense: 0 })
    }

    filtered.forEach(t => {
      if (dayMap.has(t.date)) {
        const entry = dayMap.get(t.date)!
        if (t.type === 'income') entry.income += t.amount
        else entry.expense += t.amount
      }
    })

    let runningBalance = 0
    return Array.from(dayMap.entries()).map(([date, { income, expense }]) => {
      runningBalance += income - expense
      return {
        name: date.split('-')[2] + '/' + date.split('-')[1],
        income,
        expense,
        balance: runningBalance
      }
    })
  } else {
    // Monthly aggregation
    const monthMap = new Map<string, { income: number; expense: number }>()
    for (let m = new Date(startDate); m <= now; m.setMonth(m.getMonth() + 1)) {
      const key = `${m.getFullYear()}-${String(m.getMonth() + 1).padStart(2, '0')}`
      monthMap.set(key, { income: 0, expense: 0 })
    }

    filtered.forEach(t => {
      const key = t.date.substring(0, 7)
      if (monthMap.has(key)) {
        const entry = monthMap.get(key)!
        if (t.type === 'income') entry.income += t.amount
        else entry.expense += t.amount
      }
    })

    let runningBalance = 0
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
    return Array.from(monthMap.entries()).map(([key, { income, expense }]) => {
      runningBalance += income - expense
      return {
        name: monthNames[parseInt(key.split('-')[1]) - 1],
        income,
        expense,
        balance: runningBalance
      }
    })
  }
}

export function computeMultiUserTrend(
  transactions: Transaction[],
  timeframe: string = '1M'
): { name: string; [key: string]: string | number }[] {
  const now = new Date('2026-04-03')
  const startDate = new Date(now)

  if (timeframe === '1W') startDate.setDate(now.getDate() - 7)
  else if (timeframe === '1M') startDate.setDate(now.getDate() - 30)
  else if (timeframe === '6M') startDate.setMonth(now.getMonth() - 6)
  else if (timeframe === '1Y') startDate.setFullYear(now.getFullYear() - 1)
  else startDate.setFullYear(now.getFullYear() - 5)

  const filtered = transactions.filter(t => new Date(t.date) >= startDate)
  const allUserIds = Array.from(new Set(transactions.map(t => t.userId)))

  if (timeframe === '1W' || timeframe === '1M') {
    const dayMap = new Map<string, Map<string, number>>()
    for (let d = new Date(startDate); d <= now; d.setDate(d.getDate() + 1)) {
      dayMap.set(d.toISOString().split('T')[0], new Map())
    }

    filtered.forEach(t => {
      const dMap = dayMap.get(t.date)
      if (dMap) {
        const current = dMap.get(t.userId) || 0
        dMap.set(t.userId, current + (t.type === 'income' ? t.amount : -t.amount))
      }
    })

    const userBalances: Record<string, number> = {}
    allUserIds.forEach(id => { userBalances[id] = 0 })

    return Array.from(dayMap.entries()).map(([date, uMap]) => {
      const result: any = { name: date.split('-')[2] + '/' + date.split('-')[1] }
      allUserIds.forEach(id => {
        userBalances[id] += uMap.get(id) || 0
        result[id] = userBalances[id]
      })
      return result
    })
  } else {
    const monthMap = new Map<string, Map<string, number>>()
    for (let m = new Date(startDate); m <= now; m.setMonth(m.getMonth() + 1)) {
      const key = `${m.getFullYear()}-${String(m.getMonth() + 1).padStart(2, '0')}`
      monthMap.set(key, new Map())
    }

    filtered.forEach(t => {
      const key = t.date.substring(0, 7)
      const uMap = monthMap.get(key)
      if (uMap) {
        const current = uMap.get(t.userId) || 0
        uMap.set(t.userId, current + (t.type === 'income' ? t.amount : -t.amount))
      }
    })

    const userBalances: Record<string, number> = {}
    allUserIds.forEach(id => { userBalances[id] = 0 })
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

    return Array.from(monthMap.entries()).map(([key, uMap]) => {
      const result: any = { name: monthNames[parseInt(key.split('-')[1]) - 1] }
      allUserIds.forEach(id => {
        userBalances[id] += uMap.get(id) || 0
        result[id] = userBalances[id]
      })
      return result
    })
  }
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
  return `₹${Math.round(amount).toLocaleString('en-IN')}`
}
