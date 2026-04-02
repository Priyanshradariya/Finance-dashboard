'use client'

import { Inbox } from 'lucide-react'

interface EmptyStateProps {
  title?: string
  description?: string
}

export default function EmptyState({
  title = 'No data found',
  description = 'Try adjusting your filters or adding new entries.',
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4 bg-gray-100 dark:bg-gray-800">
        <Inbox className="w-8 h-8 text-gray-400 dark:text-gray-600" />
      </div>
      <h3 className="text-lg font-semibold mb-1 text-gray-700 dark:text-gray-300">
        {title}
      </h3>
      <p className="text-sm text-gray-400 dark:text-gray-500">
        {description}
      </p>
    </div>
  )
}
