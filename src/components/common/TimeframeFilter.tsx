'use client'

import React from 'react'

export type Timeframe = '1W' | '1M' | '6M' | '1Y' | 'Max'

interface TimeframeFilterProps {
  active: Timeframe
  onChange: (timeframe: Timeframe) => void
}

const timeframes: Timeframe[] = ['1W', '1M', '6M', '1Y', 'Max']

export default function TimeframeFilter({ active, onChange }: TimeframeFilterProps) {
  return (
    <div className="flex items-center gap-1 p-1 bg-gray-50 dark:bg-brand-bg border border-gray-100 dark:border-gray-800 rounded-2xl w-fit">
      {timeframes.map((tf) => (
        <button
          key={tf}
          onClick={() => onChange(tf)}
          className={`px-4 py-1.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all duration-300 ${
            active === tf
              ? 'bg-white dark:bg-white/10 text-primary shadow-sm'
              : 'text-gray-400 dark:text-gray-600 hover:text-gray-600 dark:hover:text-gray-300'
          }`}
        >
          {tf}
        </button>
      ))}
    </div>
  )
}
