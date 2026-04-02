'use client'

import { useRoleStore } from '@/store/useRoleStore'
import { useTransactionStore } from '@/store/useTransactionStore'
import { computeMonthlyTrend, computeMultiUserTrend } from '@/lib/computeInsights'
import Card from '@/components/common/Card'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts'
import { useEffect, useState } from 'react'

export default function BalanceTrendChart() {
  const { role, adminUserFilter, theme } = useRoleStore()
  const { transactions: allTransactions } = useTransactionStore()
  const isAdmin = role === 'admin'
  const filterUserId = isAdmin ? adminUserFilter : role

  const isMultiUser = isAdmin && filterUserId === 'all'

  const userIds = isMultiUser
    ? Array.from(new Set(allTransactions.map(t => t.userId)))
    : []

  const chartData = isMultiUser
    ? computeMultiUserTrend(allTransactions)
    : computeMonthlyTrend(filterUserId === 'all' ? allTransactions : allTransactions.filter(t => t.userId === filterUserId))

  const [isMounted, setIsMounted] = useState(false)
  useEffect(() => {
    setIsMounted(true)
  }, [])

  const isDark = theme === 'dark'
  const gridColor = isDark ? '#1E293B' : '#E2E8F0'
  const textColor = isDark ? '#94A3B8' : '#64748B'

  const palette = [
    { stroke: '#F59E0B', fill: '#F59E0B' }, // Amber
    { stroke: '#10B981', fill: '#10B981' }, // Emerald
    { stroke: '#6366F1', fill: '#6366F1' }, // Indigo
    { stroke: '#F43F5E', fill: '#F43F5E' }, // Rose
    { stroke: '#14B8A6', fill: '#14B8A6' }, // Teal
  ]

  return (
    <Card className="flex flex-col h-full min-h-[350px] sm:min-h-[450px] w-full overflow-hidden">
      <div className="flex items-center justify-between mb-8 px-2 flex-shrink-0">
        <div>
          <h3 className="text-sm sm:text-base font-black text-gray-900 dark:text-white uppercase tracking-tight leading-none mb-1">
            Capital Velocity
          </h3>
          <p className="text-[9px] sm:text-xs mt-0.5 text-gray-500 dark:text-gray-400 font-medium">
            {isMultiUser ? 'Comparative multi-user audit' : 'Net liquidation accumulation per cycle'}
          </p>
        </div>
        <div className="hidden sm:flex bg-gray-100 dark:bg-gray-800/50 p-1.5 rounded-xl border border-brand transition-colors">
          <span className="px-3 py-1 text-[10px] font-black rounded-lg bg-white dark:bg-gray-700 shadow-sm dark:shadow-none text-gray-900 dark:text-gray-100 uppercase tracking-widest leading-none">ANNUAL VIEW</span>
        </div>
      </div>

      <div className="relative flex-1 w-full min-h-[300px] min-w-0 pb-4">
        {isMounted ? (
          <ResponsiveContainer width="100%" height="99.9%">
            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                {isMultiUser ? (
                  userIds.map((uid, i) => (
                    <linearGradient key={`grad-${uid}`} id={`grad-${uid}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={palette[i % palette.length].stroke} stopOpacity={0.2} />
                      <stop offset="100%" stopColor={palette[i % palette.length].stroke} stopOpacity={0} />
                    </linearGradient>
                  ))
                ) : (
                  <linearGradient id="balanceGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={isDark ? '#F59E0B' : '#6366F1'} stopOpacity={0.2} />
                    <stop offset="100%" stopColor={isDark ? '#F59E0B' : '#6366F1'} stopOpacity={0} />
                  </linearGradient>
                )}
              </defs>
              <CartesianGrid strokeDasharray="4 4" stroke={gridColor} vertical={false} strokeOpacity={0.5} />
              <XAxis
                dataKey="month"
                stroke={textColor}
                tick={{ fontSize: 10, fontWeight: 700, fill: textColor }}
                axisLine={false}
                tickLine={false}
                dy={10}
              />
              <YAxis
                stroke={textColor}
                tick={{ fontSize: 10, fontWeight: 700, fill: textColor }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: isDark ? '#0A0C14' : '#FFFFFF',
                  border: `1px solid ${isDark ? '#1E293B' : '#E2E8F0'}`,
                  borderRadius: '20px',
                  color: isDark ? '#F9FAFB' : '#111827',
                  padding: '16px',
                  fontSize: '12px',
                  fontWeight: 700,
                  boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                  backdropFilter: 'blur(8px)'
                }}
                cursor={{ stroke: gridColor, strokeWidth: 2 }}
              />
              <Legend
                iconType="circle"
                iconSize={6}
                wrapperStyle={{ paddingTop: 30, fontSize: 9, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.1em', color: textColor }}
              />

              {isMultiUser ? (
                userIds.map((uid, i) => (
                  <Area
                    key={uid}
                    name={uid === 'viewer1' ? 'Accounts Team' : uid === 'viewer2' ? 'Operations' : uid}
                    type="monotone"
                    dataKey={uid}
                    stroke={palette[i % palette.length].stroke}
                    strokeWidth={4}
                    fill={`url(#grad-${uid})`}
                    dot={false}
                    activeDot={{ r: 6, strokeWidth: 3, stroke: isDark ? '#12141C' : '#fff' }}
                    animationDuration={2000}
                  />
                ))
              ) : (
                <Area
                  name="Net Balance"
                  type="monotone"
                  dataKey="balance"
                  stroke={isDark ? '#F59E0B' : '#6366F1'}
                  strokeWidth={4}
                  fill="url(#balanceGradient)"
                  dot={false}
                  activeDot={{ r: 6, strokeWidth: 3, stroke: isDark ? '#12141C' : '#fff' }}
                  animationDuration={2000}
                />
              )}
            </AreaChart>
          </ResponsiveContainer>
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin opacity-20" />
          </div>
        )}
      </div>
    </Card>
  )
}
