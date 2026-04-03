'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useRoleStore } from '@/store/useRoleStore'
import Sidebar from '@/components/common/Sidebar'
import BottomNav from '@/components/common/BottomNav'
import GlobalLogoutModal from '@/components/common/GlobalLogoutModal'

export default function ViewerLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const { isAuthenticated, role } = useRoleStore()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return
    if (!isAuthenticated) {
      router.replace('/login')
    } else if (role === 'admin') {
      router.replace(`/admin/dashboard`)
    }
  }, [mounted, isAuthenticated, role, router])

  if (!mounted || !isAuthenticated || role === 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-brand-bg">
      <Sidebar />
      <main className="flex-1 lg:ml-64 min-h-screen pb-20 lg:pb-0 max-w-full overflow-y-auto lg:overflow-hidden">
        {children}
      </main>
      <BottomNav />
      <GlobalLogoutModal />
    </div>
  )
}
