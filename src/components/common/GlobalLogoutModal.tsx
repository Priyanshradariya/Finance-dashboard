'use client'

import { useRoleStore } from '@/store/useRoleStore'
import { useRouter } from 'next/navigation'
import LogoutConfirmModal from './LogoutConfirmModal'

export default function GlobalLogoutModal() {
  const { isLogoutModalOpen, setLogoutModalOpen, logout } = useRoleStore()
  const router = useRouter()

  const handleConfirm = () => {
    logout()
    router.replace('/login')
  }

  return (
    <LogoutConfirmModal
      isOpen={isLogoutModalOpen}
      onClose={() => setLogoutModalOpen(false)}
      onConfirm={handleConfirm}
    />
  )
}
