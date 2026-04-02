'use client'

import { useRoleStore } from '@/store/useRoleStore'
import { useTransactionStore } from '@/store/useTransactionStore'
import { computeMonthlyTrend } from '@/lib/computeInsights'
import Card from '@/components/common/Card'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'
import { useEffect, useState } from 'react'

export default function MonthlyComparisonChart() {
  const { role, adminUserFilter, theme } = useRoleStore()
  const { transactions: allTransactions } = useTransactionStore()
  const isAdmin = role === 'admin'
  const filterUserId = isAdmin ? adminUserFilter : role
  const transactions = filterUserId === 'all' ? allTransactions : allTransactions.filter(t => t.userId === filterUserId)
  const data = computeMonthlyTrend(transactions)

  const [isMounted, setIsMounted] = useState(false)
  useEffect(() => {
    setIsMounted(true)
  }, [])

  const isDark = theme === 'dark'
  const gridColor = isDark ? '#1E293B' : '#E2E8F0'
  const textColor = isDark ? '#94A3B8' : '#64748B'
  
  const incomeColors = {
    stroke: isDark ? '#F59E0B' : '#6366F1',
    fill: isDark ? '#F59E0B' : '#6366F1',
  }
  const expenseColors = {
    stroke: isDark ? '#334155' : '#94A3B8',
    fill: isDark ? '#334155' : '#94A3B8',
  }

  return (
    <Card className="flex flex-col min-h-[400px] sm:min-h-[550px] w-full overflow-hidden border-brand-accent/20 pb-4 sm:pb-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 sm:mb-12 px-2 gap-4 flex-shrink-0">
        <div>
          <h3 className="text-xl sm:text-2xl font-black text-gray-900 dark:text-white transition-colors uppercase tracking-tight leading-none mb-2">
             Cashflow Seasonality
          </h3>
          <p className="text-[10px] sm:text-[11px] text-gray-500 dark:text-gray-400 font-bold uppercase tracking-widest opacity-60">
             Liquid Flow Dynamics • 12-Month Fiscal Analysis
          </p>
        </div>
        <div className="hidden sm:flex items-center gap-3">
          <div className="px-5 py-2.5 rounded-2xl bg-primary/5 dark:bg-primary/10 border border-primary/20 flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse shadow-[0_0_12px_rgba(var(--brand-primary),0.6)]" />
              <span className="text-[10px] font-black text-primary uppercase tracking-[0.25em] leading-none">ANALYSIS READY</span>
          </div>
        </div>
      </div>

      <div className="relative w-full h-[300px] sm:h-[420px] min-w-0">
        {isMounted ? (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart 
              data={data}
              margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
            >
              <defs>
                <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={incomeColors.fill} stopOpacity={0.3} />
                  <stop offset="95%" stopColor={incomeColors.fill} stopOpacity={0} />
                </linearGradient>
                <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={expenseColors.fill} stopOpacity={0.15} />
                  <stop offset="95%" stopColor={expenseColors.fill} stopOpacity={0} />
                </linearGradient>
              </defs>
              
              <CartesianGrid 
                strokeDasharray="10 10" 
                stroke={gridColor} 
                vertical={false} 
                strokeOpacity={0.4}
              />
              
              <XAxis
                dataKey="month"
                stroke={textColor}
                tick={{ fontSize: 9, fontWeight: 900, fill: textColor }}
                axisLine={false}
                tickLine={false}
                interval={isMounted && window.innerWidth < 640 ? 1 : 0}
              />
              
              <YAxis
                stroke={textColor}
                tick={{ fontSize: 9, fontWeight: 800, fill: textColor }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
                width={40}
              />
              
              <Tooltip
                cursor={{ stroke: gridColor, strokeWidth: 2, strokeDasharray: '6 6' }}
                content={({ active, payload, label }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="bg-white dark:bg-[#08090F] border border-gray-100 dark:border-gray-800 p-4 sm:p-6 rounded-2xl sm:rounded-[28px] shadow-xl backdrop-blur-2xl">
                        <div className="flex items-center gap-3 mb-3 sm:mb-5 pb-2 sm:pb-4 border-b border-gray-100 dark:border-gray-800/50">
                           <div className="w-2.5 h-2.5 rounded-full bg-primary" />
                           <p className="text-[10px] sm:text-[12px] font-black text-brand-muted uppercase tracking-[0.2em]">{label} AUDIT</p>
                        </div>
                        <div className="space-y-3 sm:space-y-5">
                          {payload.map((p: any) => (
                            <div key={p.name} className="flex flex-col gap-1">
                              <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: p.stroke }} />
                                <span className="text-[9px] sm:text-[11px] font-black text-brand-muted uppercase tracking-tighter opacity-70">{p.name}</span>
                              </div>
                              <span className="text-base sm:text-l font-black text-brand-main tracking-tight">₹{p.value.toLocaleString('en-IN')}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )
                  }
                  return null
                }}
              />
              
              <Legend
                verticalAlign="top"
                align="center"
                iconType="circle"
                iconSize={8}
                wrapperStyle={{ 
                  paddingBottom: 20, 
                  fontSize: 9, 
                  fontWeight: 900, 
                  textTransform: 'uppercase', 
                  letterSpacing: '0.15em',
                  color: textColor 
                }}
              />

              <Area
                type="monotone"
                dataKey="income"
                name="Inward Flow"
                stroke={incomeColors.stroke}
                strokeWidth={4}
                fill="url(#incomeGrad)"
                dot={{ r: 3, strokeWidth: 2, fill: isDark ? '#0A0C14' : '#fff' }}
                activeDot={{ r: 6, strokeWidth: 0 }}
                animationDuration={2500}
                animationEasing="ease-in-out"
              />
              
              <Area
                type="monotone"
                dataKey="expense"
                name="Outward Flow"
                stroke={expenseColors.stroke}
                strokeWidth={4}
                fill="url(#expenseGrad)"
                dot={{ r: 3, strokeWidth: 2, fill: isDark ? '#0A0C14' : '#fff' }}
                activeDot={{ r: 6, strokeWidth: 0 }}
                animationDuration={2500}
                animationEasing="ease-in-out"
              />
            </AreaChart>
          </ResponsiveContainer>
        ) : (
          <div className="w-full h-full flex items-center justify-center">
             <div className="w-14 h-14 rounded-full border-4 border-primary border-t-transparent animate-spin opacity-20" />
          </div>
        )}
      </div>
    </Card>
  )
}
