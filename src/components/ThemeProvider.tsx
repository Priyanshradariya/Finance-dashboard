'use client'

import { useEffect, useState } from 'react'
import { useRoleStore } from '@/store/useRoleStore'

export default function ThemeProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const { theme } = useRoleStore()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (mounted) {
      if (theme === 'dark') {
        document.documentElement.classList.add('dark')
      } else {
        document.documentElement.classList.remove('dark')
      }
    }
  }, [theme, mounted])

  // Prevent flash by forcing layout to wait or simply not applying specific client classes
  // In Next.js with Zustand persist, the html tag is safely manipulated by the effect.
  return <>{children}</>
}
