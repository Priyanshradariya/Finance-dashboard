'use client'

import Topbar from '@/components/common/Topbar'
import TopCategoryCard from '@/components/insights/TopCategoryCard'
import MonthlyComparisonChart from '@/components/insights/MonthlyComparisonChart'
import SpendingRankList from '@/components/insights/SpendingRankList'
import IncomeExpenseGauge from '@/components/insights/IncomeExpenseGauge'
import InsightTipCard from '@/components/insights/InsightTipCard'

export default function ViewerInsights() {
  return (
    <>
      <Topbar title="Insights" />
      <div className="p-4 sm:p-8 space-y-6 pb-20 sm:pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <TopCategoryCard />
          <IncomeExpenseGauge />
        </div>
        <MonthlyComparisonChart />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <SpendingRankList />
          <InsightTipCard />
        </div>
      </div>
    </>
  )
}
