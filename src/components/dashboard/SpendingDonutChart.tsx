'use client'

import { useState, useRef } from 'react'
import { useRoleStore } from '@/store/useRoleStore'
import { useTransactionStore } from '@/store/useTransactionStore'
import { computeSpendingByCategory, formatCurrency, computeBalance } from '@/lib/computeInsights'
import Card from '@/components/common/Card'
import TimeframeFilter, { Timeframe } from '@/components/common/TimeframeFilter'
import {
  RadialBarChart,
  RadialBar,
  ResponsiveContainer,
  Tooltip,
} from 'recharts'

export default function SpendingDonutChart() {
  const { role, adminUserFilter, theme } = useRoleStore()
  const { transactions: allTransactions } = useTransactionStore()
  const [timeframe, setTimeframe] = useState<Timeframe>('1M')

  const isAdmin = role === 'admin'
  const filterUserId = isAdmin ? adminUserFilter : role
  const userTransactions = filterUserId === 'all' ? allTransactions : allTransactions.filter(t => t.userId === filterUserId)

  // Filtering based on timeframe
  const transactions = userTransactions.filter(t => {
    const txnDate = new Date(t.date)
    const now = new Date('2026-04-03')
    
    if (timeframe === '1W') return (now.getTime() - txnDate.getTime()) <= 7 * 24 * 60 * 60 * 1000
    if (timeframe === '1M') return (now.getTime() - txnDate.getTime()) <= 30 * 24 * 60 * 60 * 1000
    if (timeframe === '6M') return (now.getTime() - txnDate.getTime()) <= 180 * 24 * 60 * 60 * 1000
    if (timeframe === '1Y') return (now.getTime() - txnDate.getTime()) <= 365 * 24 * 60 * 60 * 1000
    return true // 'Max'
  })

  const rawData = computeSpendingByCategory(transactions)
  const totalBalance = computeBalance(userTransactions)

  const isDark = theme === 'dark'
  const primaryHex = isDark ? '#A3E635' : '#1E3A8A'

  // Refined palette for radial bars - Electric mix
  const palette = isDark 
    ? ['#A3E635', '#22D3EE', '#FB923C', '#F87171', '#818CF8', '#2DD4BF']
    : [primaryHex, '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899']

  // Format data for RadialBarChart
  const data = rawData.slice(0, 6).map((item, index) => ({
    ...item,
    fill: palette[index % palette.length],
  })).reverse()

  const totalValue = rawData.reduce((acc, curr) => acc + curr.value, 0)

  // Cursor interaction state
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 })
  const [isHovered, setIsHovered] = useState(false)
  const circleRef = useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!circleRef.current) return
    const rect = circleRef.current.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    setMousePos({ x, y })
  }

  // Legend interactivity state
  const [activeCategory, setActiveCategory] = useState<string | null>(null)

  return (
    <Card className="flex flex-col h-full overflow-hidden group">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h3 className="text-base font-black text-gray-900 dark:text-white transition-colors uppercase tracking-[0.1em]">
            Portfolio Breakdown
          </h3>
          <p className="text-[10px] sm:text-[11px] mt-0.5 text-gray-500 dark:text-gray-400 font-bold uppercase tracking-widest opacity-60">
            {timeframe === 'Max' ? 'All-time Asset Allocation' : `Allocation per ${timeframe} Cycle`}
          </p>
        </div>
        <TimeframeFilter active={timeframe} onChange={setTimeframe} />
      </div>

      <div className="relative flex-1 flex flex-col items-center justify-center min-h-[320px] sm:min-h-[380px]">
        {/* Decorative background orbits - Pulsing Orbits */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5 dark:opacity-10">
          <div className="w-[180px] h-[180px] rounded-full border-2 border-brand-main animate-[pulse_3s_infinite]" />
          <div className="absolute w-[260px] h-[260px] rounded-full border border-brand-main/40" />
          <div className="absolute w-[340px] h-[340px] rounded-full border border-brand-main/20" />
        </div>

        {/* Current Balance text in center - High-End Financial Overlay Style */}
        <div className="absolute inset-0 flex flex-col items-center justify-center z-5 pointer-events-none">
          <div
            ref={circleRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            style={{
              backgroundImage: isHovered
                ? `radial-gradient(circle at ${mousePos.x}% ${mousePos.y}%, ${isDark ? 'rgba(59, 130, 246, 0.4)' : 'rgba(30, 58, 138, 0.2)'}, transparent)`
                : undefined,
            }}
            className="pointer-events-auto bg-white/60 dark:bg-black/30 backdrop-blur-xl p-4 rounded-full border-2 border-white/50 dark:border-white/10 flex flex-col items-center justify-center text-center w-[160px] h-[160px] transition-all duration-300 ease-out cursor-none shadow-[0_0_40px_rgba(59,130,246,0.15)] dark:shadow-[0_0_40px_rgba(59,130,246,0.25)]"
          >
            <div className="flex flex-col items-center -mt-1 w-full px-2">
              <span className="text-[8px] font-black text-brand-muted uppercase tracking-[0.3em] leading-none mb-2 opacity-80">Total Balance</span>
              <span className="text-lg sm:text-xl font-black text-brand-main tracking-tighter drop-shadow-sm truncate w-full">
                {formatCurrency(totalBalance).replace('₹', '₹ ')}
              </span>
              <div className="mt-3 flex items-center gap-2">
                <div className="h-0.5 w-6 bg-brand-main/20 rounded-full overflow-hidden">
                  <div className="h-full bg-brand-main w-2/3 rounded-full animate-progress" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full h-full relative z-10">
          <ResponsiveContainer width="100%" height="100%">
            <RadialBarChart
              cx="50%"
              cy="50%"
              innerRadius="40%"
              outerRadius="100%"
              barSize={typeof window !== 'undefined' && window.innerWidth < 640 ? 12 : 18}
              data={data.map(item => ({
                ...item,
                fill: activeCategory && activeCategory !== item.name ? `${item.fill}22` : item.fill,
              }))}
              startAngle={90}
              endAngle={450}
            >
              <RadialBar
                background={{ fill: isDark ? '#1E293B' : '#E2E8F0', opacity: 0.15 }}
                dataKey="value"
                cornerRadius={12}
                animationDuration={1500}
                animationEasing="ease-in-out"
              />
              <Tooltip
                cursor={{ stroke: 'rgba(255, 255, 255, 0.1)', strokeWidth: 2 }}
                offset={40}
                allowEscapeViewBox={{ x: true, y: true }}
                wrapperStyle={{ zIndex: 100 }}
                contentStyle={{
                  backgroundColor: isDark ? 'rgba(8, 10, 18, 0.95)' : 'rgba(255, 255, 255, 0.95)',
                  border: isDark ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid rgba(0, 0, 0, 0.05)',
                  borderRadius: '20px',
                  color: isDark ? '#F9FAFB' : '#111827',
                  padding: '16px 20px',
                  boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
                  backdropFilter: 'blur(12px)',
                }}
                itemStyle={{ 
                  fontSize: '14px', 
                  fontWeight: '900', 
                  textTransform: 'uppercase', 
                  letterSpacing: '0.05em',
                  color: isDark ? '#F9FAFB' : '#111827'
                }}
                labelStyle={{ display: 'none' }}
                formatter={(value: any, name: any) => [formatCurrency(value as number), name]}
              />
            </RadialBarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-x-8 gap-y-4 px-3 mb-2">
        {data.slice().reverse().map((item, index) => (
          <div
            key={item.name}
            className={`flex items-center gap-4 transition-all duration-300 cursor-pointer ${activeCategory && activeCategory !== item.name ? 'opacity-30' : 'opacity-100'}`}
            onMouseEnter={() => setActiveCategory(item.name)}
            onMouseLeave={() => setActiveCategory(null)}
          >
            <div
              className="w-4 h-4 rounded-full flex-shrink-0 transition-transform shadow-lg"
              style={{
                backgroundColor: item.fill,
                boxShadow: activeCategory === item.name ? `0 0 15px ${item.fill}88` : `0 0 5px ${item.fill}33`,
                transform: activeCategory === item.name ? 'scale(1.2)' : 'scale(1)'
              }}
            />
            <div className="flex flex-col flex-1 min-w-0">
              <span className="text-[10px] text-brand-muted font-black uppercase tracking-[0.15em] truncate mb-0.5">
                {item.name}
              </span>
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-black text-brand-main tabular-nums">
                  {formatCurrency(item.value).replace('₹', '₹ ')}
                </span>
                <span className="text-[10px] font-black text-brand-muted opacity-50 tabular-nums">
                  {totalValue > 0 ? Math.round((item.value / totalValue) * 100) : 0}%
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
