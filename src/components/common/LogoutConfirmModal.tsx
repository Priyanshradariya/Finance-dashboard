'use client'

import { X, LogOut } from 'lucide-react'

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
    <div className="fixed inset-0 w-full h-full z-[9999] flex items-center justify-center p-4 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-gray-900/40 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={onClose}
      />

      {/* Modal Container - Root Level Hub */}
      <div className="relative w-full max-w-[520px] rounded-[32px] p-10 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.3)] animate-in zoom-in-95 duration-300 bg-white dark:bg-[#0F111A] border border-gray-100 dark:border-gray-800 transition-colors z-10">
        
        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-red-50 dark:bg-red-900/10 rounded-full flex items-center justify-center mb-6 border border-red-100 dark:border-red-900/20">
            <LogOut className="w-8 h-8 text-red-500" />
          </div>
          
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 tracking-tight">
            Sign Out?
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed max-w-[400px]">
             Confirm security termination of your financial audit session. You will be redirected to the root authentication portal.
          </p>

          <div className="grid grid-cols-2 gap-4 w-full mt-10">
            <button
              onClick={onClose}
              className="px-8 py-3.5 rounded-2xl text-sm font-semibold border border-gray-200 dark:border-gray-800 text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-all active:scale-95 shadow-sm"
            >
              Cancel
            </button>
            <button
              onClick={() => {
                onConfirm()
              }}
              className="px-8 py-3.5 rounded-2xl text-sm font-bold bg-red-600 text-white hover:bg-red-500 shadow-[0_12px_24px_-8px_rgba(220,38,38,0.5)] active:scale-95 transition-all outline-none"
            >
              Yes, Sign Out
            </button>
          </div>
        </div>

        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-gray-300 hover:text-gray-500 transition-colors active:scale-90"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  )
}
