import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Role } from '@/types'

interface RoleStore {
  isAuthenticated: boolean
  theme: 'light' | 'dark'
  role: Role
  adminUserFilter: 'all' | 'viewer1' | 'viewer2'
  isLogoutModalOpen: boolean
  login: (role: Role) => void
  logout: () => void
  toggleTheme: () => void
  setRole: (role: Role) => void
  setAdminUserFilter: (filter: 'all' | 'viewer1' | 'viewer2') => void
  setLogoutModalOpen: (isOpen: boolean) => void
}

export const useRoleStore = create<RoleStore>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      theme: 'light',
      role: 'admin',
      adminUserFilter: 'all',
      isLogoutModalOpen: false,
      login: (role) => set({ role, isAuthenticated: true }),
      logout: () => set({ isAuthenticated: false, role: 'admin', isLogoutModalOpen: false }),
      toggleTheme: () => set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),
      setRole: (role) => set({ role }),
      setAdminUserFilter: (filter) => set({ adminUserFilter: filter }),
      setLogoutModalOpen: (isOpen) => set({ isLogoutModalOpen: isOpen }),
    }),
    {
      name: 'zorvyn-role',
      partialize: (state) => ({
        isAuthenticated: state.isAuthenticated,
        theme: state.theme,
        role: state.role,
        adminUserFilter: state.adminUserFilter,
      }),
    }
  )
)
