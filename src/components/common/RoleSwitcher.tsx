'use client'

import { useRoleStore } from '@/store/useRoleStore'
import { useRouter } from 'next/navigation'
import { LogOut, Moon, Sun } from 'lucide-react'

export default function RoleSwitcher() {
  const { logout, theme, toggleTheme } = useRoleStore()
  const router = useRouter()

  const handleLogout = () => {
    logout()
    router.push('/login')
  }

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={toggleTheme}
        className="p-2 rounded-xl text-gray-500 hover:text-gray-900 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-gray-100 dark:hover:bg-white/5 transition-all"
        title="Toggle Theme"
      >
        {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
      </button>

      <button
        onClick={handleLogout}
        className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/10 transition-all duration-300"
      >
        <LogOut className="w-4 h-4" />
        Logout
      </button>
    </div>
  )
}
