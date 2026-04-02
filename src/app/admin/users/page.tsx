'use client'

import { useState, useMemo } from 'react'
import { useTransactionStore } from '@/store/useTransactionStore'
import { computeUserStats, formatCurrency } from '@/lib/computeInsights'
import Topbar from '@/components/common/Topbar'
import Card from '@/components/common/Card'
import { Search, UserCircle, ArrowUpRight, TrendingDown, Calendar, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { useRoleStore } from '@/store/useRoleStore'

export default function AdminUsersPage() {
  const { transactions } = useTransactionStore()
  const { setAdminUserFilter } = useRoleStore()
  const [search, setSearch] = useState('')
  
  const userStats = useMemo(() => computeUserStats(transactions), [transactions])
  
  const filteredUsers = userStats.filter(u => 
    u.userId.toLowerCase().includes(search.toLowerCase())
  )

  const handleInspectUser = (userId: string) => {
    setAdminUserFilter(userId as any)
  }

  return (
    <>
      <Topbar title="User Management" />
      <div className="p-4 sm:p-8 space-y-6 pb-20 sm:pb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Active Entities</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">Manage and monitor {userStats.length} active workspace accounts</p>
          </div>
          
          <div className="relative max-w-sm w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search by ID or team..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-brand bg-brand-card text-brand-main text-sm outline-none focus:border-primary/50 transition-all"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredUsers.map((user) => (
            <Card key={user.userId} hover className="flex flex-col">
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                    <UserCircle className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-brand-main capitalize">
                      {user.userId === 'viewer1' ? 'Accounts Team' : user.userId === 'viewer2' ? 'Operations' : user.userId}
                    </h3>
                    <p className="text-[10px] font-bold text-brand-muted tracking-widest uppercase opacity-70">
                      ID: {user.userId}
                    </p>
                  </div>
                </div>
                <div className="px-2 py-1 rounded-md bg-emerald-500/10 text-emerald-500 text-[10px] font-black uppercase tracking-tighter">
                  Active
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-brand-muted">Net Liquid Balance</span>
                  <span className="text-sm font-bold text-brand-main">{formatCurrency(user.balance)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 grayscale opacity-60">
                    <ArrowUpRight className="w-3.5 h-3.5 text-emerald-500" />
                    <span className="text-xs font-medium text-brand-muted">Income</span>
                  </div>
                  <span className="text-xs font-bold text-emerald-500">{formatCurrency(user.income)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 grayscale opacity-60">
                    <TrendingDown className="w-3.5 h-3.5 text-rose-500" />
                    <span className="text-xs font-medium text-brand-muted">Expense</span>
                  </div>
                  <span className="text-xs font-bold text-rose-500">{formatCurrency(user.expense)}</span>
                </div>
              </div>

              <div className="mt-auto pt-4 border-t border-brand flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3 h-3 text-brand-muted" />
                  <span className="text-[10px] font-medium text-brand-muted italic">Last txn: {user.lastActive}</span>
                </div>
                <Link
                  href="/admin/dashboard"
                  onClick={() => handleInspectUser(user.userId)}
                  className="flex items-center gap-1.5 text-xs font-bold text-primary hover:gap-2 transition-all"
                >
                  Inspect
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </Card>
          ))}
        </div>
        
        {filteredUsers.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
             <div className="w-16 h-16 rounded-3xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center mb-4">
                <Search className="w-8 h-8 text-gray-400 dark:text-gray-600" />
             </div>
             <h3 className="text-lg font-bold text-brand-main">No Users Found</h3>
             <p className="text-sm text-brand-muted">Try adjusting your search query</p>
          </div>
        )}
      </div>
    </>
  )
}
