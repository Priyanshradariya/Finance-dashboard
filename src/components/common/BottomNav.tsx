'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useRoleStore } from '@/store/useRoleStore'
import { LayoutDashboard, ArrowLeftRight, Lightbulb, Users } from 'lucide-react'

const baseNavItems = [
  { label: 'Home', icon: LayoutDashboard, path: 'dashboard' },
  { label: 'Txns', icon: ArrowLeftRight, path: 'transactions' },
  { label: 'Vault', icon: Lightbulb, path: 'insights' },
]

export default function BottomNav() {
  const pathname = usePathname()
  const { role } = useRoleStore()
  const isAdmin = role === 'admin'

  const navItems = isAdmin 
    ? [...baseNavItems, { label: 'Users', icon: Users, path: 'users' }] 
    : baseNavItems

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-16 lg:hidden bg-white dark:bg-[#0A0C14] border-t border-gray-100 dark:border-gray-800 z-50 flex items-center justify-around px-2">
      {navItems.map((item) => {
        const routePrefix = isAdmin ? 'admin' : 'viewer'
        const href = `/${routePrefix}/${item.path}`
        const isActive = pathname?.includes(item.path)
        const Icon = item.icon

        return (
          <Link
            key={item.path}
            href={href}
            className={`flex flex-col items-center justify-center gap-1 flex-1 py-1 transition-all ${
              isActive ? 'text-primary' : 'text-gray-400 dark:text-gray-500'
            }`}
          >
            <Icon className={`w-5 h-5 ${isActive ? 'scale-110' : ''} transition-transform`} />
            <span className="text-[10px] font-bold uppercase tracking-tight">{item.label}</span>
            {isActive && (
              <span className="absolute bottom-1 w-1 h-1 rounded-full bg-primary" />
            )}
          </Link>
        )
      })}
    </nav>
  )
}
