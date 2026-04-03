'use client'

import Topbar from '@/components/common/Topbar'
import SummaryCards from '@/components/dashboard/SummaryCards'
import BalanceTrendChart from '@/components/dashboard/BalanceTrendChart'
import SpendingDonutChart from '@/components/dashboard/SpendingDonutChart'
import { useTransactionStore } from '@/store/useTransactionStore'

export default function ViewerDashboard() {
  const { lastUpdated } = useTransactionStore()

  return (
    <>
      <Topbar title="Dashboard" />
      <div className="p-4 sm:p-8 space-y-6 pb-20 sm:pb-8">
        <div className="flex items-center justify-end px-1">
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-muted opacity-60">
            Last updated: {lastUpdated}
          </span>
        </div>
        <SummaryCards />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <BalanceTrendChart />
          <SpendingDonutChart />
        </div>
      </div>
    </>
  )
}
