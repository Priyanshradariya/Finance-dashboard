'use client'

import Topbar from '@/components/common/Topbar'
import SummaryCards from '@/components/dashboard/SummaryCards'
import BalanceTrendChart from '@/components/dashboard/BalanceTrendChart'
import SpendingDonutChart from '@/components/dashboard/SpendingDonutChart'
import { Plus } from 'lucide-react'
import { useState } from 'react'
import AddEditModal from '@/components/transactions/AddEditModal'
import { useTransactions } from '@/hooks/useTransactions'
import { useTransactionStore } from '@/store/useTransactionStore'

export default function AdminDashboard() {
  const [showAddModal, setShowAddModal] = useState(false)
  const { addTransaction } = useTransactions()
  const { lastUpdated } = useTransactionStore()

  return (
    <>
      <Topbar title="Dashboard" />
      <div className="p-4 sm:p-8 space-y-6">
        <div className="flex items-center justify-end px-1">
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-muted opacity-60">
            Last updated: {lastUpdated}
          </span>
        </div>
        <SummaryCards />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-20 sm:pb-0">
          <BalanceTrendChart />
          <SpendingDonutChart />
        </div>
      </div>

      {/* Dynamic FAB Button following theme primary */}
      <button
        id="fab-add-transaction"
        onClick={() => setShowAddModal(true)}
        className="fixed bottom-24 sm:bottom-8 right-6 sm:right-8 w-14 h-14 rounded-2xl bg-primary text-white shadow-2xl shadow-primary/30 flex items-center justify-center hover:shadow-primary/50 hover:scale-110 active:scale-95 transition-all duration-300 z-40"
      >
        <Plus className="w-8 h-8" />
      </button>

      <AddEditModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onSubmit={addTransaction}
      />
    </>
  )
}
