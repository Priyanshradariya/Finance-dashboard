'use client'

import { useRoleStore } from '@/store/useRoleStore'
import { useTransactionStore } from '@/store/useTransactionStore'
import { computeSpendingByCategory, formatCurrency, computeBalance } from '@/lib/computeInsights'
import Card from '@/components/common/Card'
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from 'recharts'

export default function SpendingDonutChart() {
  const { role, adminUserFilter, theme } = useRoleStore()
  const { transactions: allTransactions } = useTransactionStore()
  const isAdmin = role === 'admin'
  const filterUserId = isAdmin ? adminUserFilter : role
  const transactions = filterUserId === 'all' ? allTransactions : allTransactions.filter(t => t.userId === filterUserId)
  const data = computeSpendingByCategory(transactions)
  const totalBalance = computeBalance(transactions)
  
  const isDark = theme === 'dark'

  const palette = isDark 
    ? ['#F59E0B', '#14B8A6', '#EF4444', '#3B82F6', '#8B5CF6', '#EC4899'] 
    : ['#6366F1', '#10B981', '#F43F5E', '#3B82F6', '#8B5CF6', '#EC4899']

  return (
    <Card className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-base font-bold text-gray-900 dark:text-white transition-colors uppercase tracking-tight">
             Asset Allocation
          </h3>
          <p className="text-xs mt-0.5 text-gray-500 dark:text-gray-400">
            Current portfolio distribution
          </p>
        </div>
      </div>
      
      <div className="relative flex-1 flex flex-col items-center justify-center min-h-[250px] sm:min-h-[300px]">
        {/* Total Assets text in center - Vault Style */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-[9px] sm:text-[10px] font-bold text-brand-muted uppercase tracking-widest leading-none mb-1">Total Assets</span>
          <span className="text-xl sm:text-2xl font-black text-brand-main tracking-tighter">
            {formatCurrency(totalBalance).replace('₹', '₹ ')}
          </span>
        </div>

        <div className="w-full h-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={typeof window !== 'undefined' && window.innerWidth < 640 ? 65 : 85}
                outerRadius={typeof window !== 'undefined' && window.innerWidth < 640 ? 85 : 110}
                paddingAngle={4}
                dataKey="value"
                strokeWidth={0}
                startAngle={90}
                endAngle={450}
              >
                {data.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={palette[index % palette.length]} 
                    className="hover:opacity-80 transition-opacity cursor-pointer"
                  />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: isDark ? '#12141C' : '#FFFFFF',
                  border: isDark ? '1px solid #1E293B' : '1px solid #E2E8F0',
                  borderRadius: '16px',
                  color: isDark ? '#F9FAFB' : '#111827',
                  padding: '12px 16px',
                  boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)'
                }}
                itemStyle={{ fontSize: '12px', fontWeight: 'bold' }}
                formatter={(value: any) => [formatCurrency(value as number)]}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-x-8 gap-y-3">
        {data.slice(0, 6).map((item, index) => (
          <div key={item.name} className="flex items-center gap-2">
            <div
              className="w-2 h-2 rounded-full flex-shrink-0"
              style={{ backgroundColor: palette[index % palette.length] }}
            />
            <span className="text-[11px] flex-1 text-brand-muted font-bold uppercase tracking-wide truncate">
              {item.name}
            </span>
            <span className="text-[11px] font-black text-brand-main">
              {Math.round((item.value / data.reduce((a,b)=>a+b.value,0)) * 100)}%
            </span>
          </div>
        ))}
      </div>
    </Card>
  )
}
