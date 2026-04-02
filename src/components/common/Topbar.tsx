'use client'

import { useRoleStore } from '@/store/useRoleStore'
import RoleSwitcher from './RoleSwitcher'
import CustomSelect from './CustomSelect'

interface TopbarProps {
  title: string
}

export default function Topbar({ title }: TopbarProps) {
  const { role, adminUserFilter, setAdminUserFilter } = useRoleStore()
  const isAdmin = role === 'admin'

  const userOptions = [
    { label: 'All Users', value: 'all' },
    { label: 'Accounts Team', value: 'viewer1' },
    { label: 'Operations', value: 'viewer2' },
  ]

  return (
    <header className="sticky top-0 z-30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 px-4 sm:px-8 py-4 backdrop-blur-xl bg-white/80 dark:bg-[#0A0C14]/80 border-b border-gray-100 dark:border-gray-800 transition-colors duration-200 overflow-hidden">
      {/* Accent top border */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-primary/0 via-primary to-primary/0 transition-colors" />

      <div>
        <h1 className="text-lg sm:text-xl font-bold tracking-tight text-gray-900 dark:text-white transition-colors">
          {title}
        </h1>
        <p className="text-xs sm:text-sm mt-0.5 text-gray-500 dark:text-gray-400">
          {new Date().toLocaleDateString('en-IN', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </p>
      </div>

      <div className="flex items-center gap-2 sm:gap-4 w-full sm:w-auto overflow-x-auto no-scrollbar pb-1 sm:pb-0">
        {isAdmin && (
          <div className="w-[120px] sm:w-[180px] shrink-0">
            <CustomSelect
              options={userOptions}
              value={adminUserFilter}
              onChange={(val) => setAdminUserFilter(val as any)}
            />
          </div>
        )}
        <div className="shrink-0">
          <RoleSwitcher />
        </div>
      </div>
    </header>
  )
}
