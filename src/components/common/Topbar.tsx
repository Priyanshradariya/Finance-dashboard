'use client'

import { useRoleStore } from '@/store/useRoleStore'
import { Zap } from 'lucide-react'
import RoleSwitcher from './RoleSwitcher'
import CustomSelect from './CustomSelect'

export default function Topbar({ title }: { title: string }) {
  const { role, adminUserFilter, setAdminUserFilter } = useRoleStore()
  const isAdmin = role === 'admin'

  const userOptions = [
    { label: 'All Users', value: 'all' },
    { label: 'Accounts Team', value: 'viewer1' },
    { label: 'Operations', value: 'viewer2' },
  ]

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between gap-4 px-4 sm:px-8 py-4 backdrop-blur-xl bg-white/80 dark:bg-[#0A0C14]/80 border-b border-gray-100 dark:border-gray-800 transition-colors duration-200">
      <div>
        {/* Mobile/Tablet Branding (Logo + Brand Name) */}
        <div className="flex lg:hidden items-center gap-3">
          <img src="/logo.png" alt="FinTrack Logo" className="w-9 h-9 object-contain dark:invert" />
          <span className="text-lg font-bold tracking-tight text-gray-900 dark:text-white transition-colors">
            FinTrack
          </span>
        </div>

        {/* Desktop Branding (Page Title + Date) */}
        <div className="hidden lg:block">
          <h1 className="text-xl font-bold tracking-tight text-gray-900 dark:text-white transition-colors">
            {title}
          </h1>
          <p className="text-[11px] mt-0.5 text-gray-500 dark:text-gray-400 font-medium leading-none">
            {new Date().toLocaleDateString('en-IN', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-end gap-2 sm:gap-4 w-full sm:w-auto overflow-visible pb-1 sm:pb-0">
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
