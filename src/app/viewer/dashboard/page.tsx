'use client'

import Topbar from '@/components/common/Topbar'
import SummaryCards from '@/components/dashboard/SummaryCards'
import BalanceTrendChart from '@/components/dashboard/BalanceTrendChart'
import SpendingDonutChart from '@/components/dashboard/SpendingDonutChart'

export default function ViewerDashboard() {
  return (
    <>
      <Topbar title="Dashboard" />
      <div className="p-4 sm:p-8 space-y-6 pb-20 sm:pb-8">
        <SummaryCards />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <BalanceTrendChart />
          <SpendingDonutChart />
        </div>
      </div>
    </>
  )
}
