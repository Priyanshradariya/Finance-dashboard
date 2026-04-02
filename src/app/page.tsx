'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useRoleStore } from '@/store/useRoleStore'

export default function Home() {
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
    } else {
      const routePrefix = role === 'admin' ? 'admin' : 'viewer'
      router.replace(`/${routePrefix}/dashboard`)
    }
  }, [mounted, isAuthenticated, role, router])

  return (
    <div className="min-h-screen flex items-center justify-center transition-colors duration-300">
      <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
    </div>
  )
}
