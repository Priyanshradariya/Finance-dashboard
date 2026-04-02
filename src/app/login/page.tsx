'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useRoleStore } from '@/store/useRoleStore'
import { Zap, ArrowRight, ShieldAlert } from 'lucide-react'

export default function LoginPage() {
  const [username, setUsername] = useState('')
  const [error, setError] = useState('')
  const { login } = useRoleStore()
  const router = useRouter()

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    const val = username.trim()
    
    if (val === 'ADMIN' || val === 'admin') {
      login('admin')
      router.push('/admin/dashboard')
    } else if (val === 'user1' || val === 'viewer1') {
      login('viewer1')
      router.push('/viewer/dashboard')
    } else if (val === 'user2' || val === 'viewer2') {
      login('viewer2')
      router.push('/viewer/dashboard')
    } else {
      setError('Invalid access. Try ADMIN, user1, or user2.')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-sm bg-brand-card border border-brand rounded-3xl p-8 shadow-xl shadow-gray-200/50 dark:shadow-none transition-all duration-300">
        <div className="flex justify-center mb-8">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-gradient-to-br from-primary to-purple-600 shadow-lg shadow-primary/25 transition-all">
            <Zap className="w-6 h-6 text-white" />
          </div>
        </div>
        
        <div className="text-center mb-10">
          <h1 className="text-2xl font-bold tracking-tight text-brand-main mb-2">
            Welcome to Zorvyn
          </h1>
          <p className="text-sm text-brand-muted">
            Sign in with your workspace credentials
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-brand-main mb-2">
              Workspace ID
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="e.g. ADMIN, user1"
              autoComplete="off"
              className="w-full bg-brand-bg border border-brand text-brand-main text-sm rounded-xl px-4 py-3 outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-200"
            />
          </div>

          {error && (
            <div className="flex items-center gap-2 text-red-600 bg-red-50 dark:bg-red-500/10 dark:text-red-400 p-3 rounded-xl text-sm font-medium">
              <ShieldAlert className="w-4 h-4" />
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/25 transition-all duration-200"
          >
            Access Dashboard
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="mt-8 text-center border-t border-brand pt-6 transition-colors">
          <p className="text-[11px] text-brand-muted font-medium tracking-wide flex flex-col gap-1">
            <span>VALID CREDENTIALS:</span>
            <span className="text-brand-main">ADMIN | user1 | user2</span>
          </p>
        </div>
      </div>
    </div>
  )
}
