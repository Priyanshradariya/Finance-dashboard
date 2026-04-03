'use client'

import { X, AlertCircle } from 'lucide-react'

interface LogoutConfirmModalProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
}

export default function LogoutConfirmModal({
  isOpen,
  onClose,
  onConfirm,
}: LogoutConfirmModalProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-gray-500/20 backdrop-blur-md animate-in fade-in duration-300"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-sm rounded-[32px] p-8 sm:p-10 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.15)] animate-in zoom-in-95 duration-300 bg-white dark:bg-[#0F111A] border border-gray-100 dark:border-gray-800 transition-colors text-center">
        
        {/* Header Logo */}
        <div className="flex items-center justify-center mx-auto mb-8 transition-colors">
          <img src="/logo.png" alt="FinTrack Logo" className="w-20 h-20 object-contain dark:invert" />
        </div>

        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
          Sign Out?
        </h2>
        <p className="text-[13px] text-gray-500 dark:text-gray-400 mb-10 leading-relaxed px-4">
          Are you sure you want to exit your workspace? You'll need to sign in again to access your dashboard.
        </p>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 px-6 py-3 rounded-xl text-sm font-bold border border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-white/5 transition-all active:scale-95"
          >
            Stay Signed In
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="flex-1 px-6 py-3 rounded-xl text-sm font-bold bg-red-500 text-white shadow-lg shadow-red-500/20 hover:bg-red-600 hover:shadow-red-500/30 transition-all active:scale-95"
          >
            Yes, Logout
          </button>
        </div>

        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1 text-gray-300 hover:text-gray-500 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  )
}
