'use client'

interface LoadingSkeletonProps {
  lines?: number
  className?: string
  variant?: 'card' | 'table' | 'chart'
}

export default function LoadingSkeleton({
  lines = 3,
  className = '',
  variant = 'card',
}: LoadingSkeletonProps) {
  const shimmer = 'bg-brand-bg/60 dark:bg-gray-800'
  const bg = 'bg-brand-card border border-brand transition-colors'

  if (variant === 'chart') {
    return (
      <div className={`${bg} rounded-2xl p-6 ${className}`}>
        <div className={`${shimmer} animate-pulse rounded h-6 w-32 mb-4`} />
        <div className={`${shimmer} animate-pulse rounded-xl h-64 w-full`} />
      </div>
    )
  }

  if (variant === 'table') {
    return (
      <div className={`${bg} rounded-2xl p-6 space-y-3 ${className}`}>
        {Array.from({ length: lines }).map((_, i) => (
          <div key={i} className="flex gap-4">
            <div className={`${shimmer} animate-pulse rounded h-10 flex-1`} />
            <div className={`${shimmer} animate-pulse rounded h-10 w-24`} />
            <div className={`${shimmer} animate-pulse rounded h-10 w-20`} />
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className={`${bg} rounded-2xl p-6 space-y-3 ${className}`}>
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className={`${shimmer} animate-pulse rounded h-4`}
          style={{ width: `${80 - i * 15}%` }}
        />
      ))}
    </div>
  )
}
