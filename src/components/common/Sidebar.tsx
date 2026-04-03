'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useRoleStore } from '@/store/useRoleStore'
import { LayoutDashboard, ArrowLeftRight, Lightbulb, Zap, Users } from 'lucide-react'

const baseNavItems = [
  { label: 'Dashboard', icon: LayoutDashboard, path: 'dashboard' },
  { label: 'Transactions', icon: ArrowLeftRight, path: 'transactions' },
  { label: 'Insights', icon: Lightbulb, path: 'insights' },
]

export default function Sidebar() {
  const pathname = usePathname()
  const { role } = useRoleStore()
  const isAdmin = role === 'admin'

  const navItems = isAdmin
    ? [...baseNavItems, { label: 'Users', icon: Users, path: 'users' }]
    : baseNavItems

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 hidden lg:flex flex-col z-40 transition-colors duration-500 bg-white dark:bg-[#0A0C14] border-r border-gray-100 dark:border-gray-800">
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-6 border-b border-gray-50 dark:border-white/5">
        <div className="flex items-center justify-center transition-colors">
          <img src="/logo.png" alt="FinTrack Logo" className="w-10 h-10 object-contain dark:invert" />
        </div>
        <div>
          <span className="text-lg font-bold tracking-tight text-gray-900 dark:text-white transition-colors">
            FinTrack
          </span>
          <span className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 dark:text-gray-500 leading-none mt-0.5">
            Finance
          </span>
        </div>
      </div>

      {/* Role Badge */}
      <div className="px-6 mb-6">
        <span className="text-[11px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full inline-block bg-primary/10 text-primary border border-primary/20 transition-colors">
          {role === 'admin' ? 'ADMIN PANEL' : role === 'viewer1' ? 'ACCOUNTS' : 'OPERATIONS'}
        </span>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 space-y-1">
        {navItems.map((item) => {
          const routePrefix = isAdmin ? 'admin' : 'viewer'
          const href = `/${routePrefix}/${item.path}`
          const isActive = pathname?.includes(item.path)
          const Icon = item.icon

          return (
            <Link
              key={item.path}
              href={href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 group ${isActive
                  ? 'bg-primary/10 text-primary'
                  : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-50 dark:hover:bg-white/5'
                }`}
            >
              <Icon
                className={`w-5 h-5 transition-colors ${isActive
                    ? 'text-primary'
                    : 'text-gray-400 dark:text-gray-500 group-hover:text-current'
                  }`}
              />
              {item.label}
              {isActive && (
                <span className="ml-auto w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_rgba(var(--brand-primary),0.5)]" />
              )}
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="px-6 py-4 border-t text-[11px] border-gray-100 dark:border-gray-800/50 text-gray-400 dark:text-gray-600">
        FinTrack v1.0
      </div>
    </aside>
  )
}
