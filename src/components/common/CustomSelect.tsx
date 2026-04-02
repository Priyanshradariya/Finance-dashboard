'use client'

import { useState, useRef, useEffect } from 'react'
import { ChevronDown, Check, Search, X } from 'lucide-react'

interface Option {
  label: string
  value: string
}

interface CustomSelectProps {
  options: Option[]
  value: string
  onChange: (value: string) => void
  placeholder?: string
  className?: string
  isSearchable?: boolean
  onClear?: () => void
  defaultValue?: string
}

export default function CustomSelect({
  options,
  value,
  onChange,
  placeholder = 'Select option...',
  className = '',
  isSearchable = false,
  onClear,
  defaultValue = 'all'
}: CustomSelectProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const containerRef = useRef<HTMLDivElement>(null)
  
  const selectedOption = options.find((o) => o.value === value)
  const isSelected = value !== defaultValue && !!selectedOption

  const filteredOptions = options.filter((o) =>
    o.label.toLowerCase().includes(searchTerm.toLowerCase())
  )

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (onClear) {
      onClear()
    } else {
      onChange(defaultValue)
    }
    setIsOpen(false)
  }

  return (
    <div ref={containerRef} className={`relative w-full ${className}`}>
      {/* Trigger */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`
          flex items-center justify-between w-full px-3 py-2
          bg-white dark:bg-[#12141C] 
          border border-gray-200 dark:border-gray-800 
          rounded-xl shadow-sm text-left
          transition-all duration-200
          hover:border-primary/50 dark:hover:border-primary/50
          focus:outline-none focus:ring-2 focus:ring-primary/20
          ${isOpen ? 'ring-2 ring-primary/20 border-primary/50' : ''}
        `}
      >
        <span className={`text-xs font-medium truncate ${!selectedOption ? 'text-gray-400' : 'text-gray-700 dark:text-gray-200'}`}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        
        <div className="flex items-center ml-2">
          {isSelected ? (
            <div 
              onClick={handleClear}
              className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-3 h-3" />
            </div>
          ) : (
            <ChevronDown 
              className={`w-3.5 h-3.5 text-gray-400 transition-transform duration-200 ${isOpen ? 'rotate-180 text-primary' : ''}`} 
            />
          )}
        </div>
      </button>

      {/* Popover */}
      {isOpen && (
        <div className="absolute z-[100] w-full mt-1.5 bg-white dark:bg-[#12141C] border border-gray-200 dark:border-gray-800 rounded-xl shadow-[0_10px_25px_-5px_rgba(0,0,0,0.1)] overflow-hidden animate-in fade-in zoom-in-95 duration-150">
          {isSearchable && (
            <div className="p-2 border-b border-gray-100 dark:border-gray-800">
              <div className="relative">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-400" />
                <input
                  type="text"
                  placeholder="Type to filter..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-8 pr-2.5 py-2 bg-gray-50 dark:bg-gray-800/50 rounded-lg text-xs border-none focus:ring-0 outline-none placeholder:text-gray-400"
                  onKeyDown={(e) => e.stopPropagation()}
                />
              </div>
            </div>
          )}

          <div className="max-h-52 overflow-y-auto scroll-smooth">
            {filteredOptions.length > 0 ? (
              <div className="py-1">
                {filteredOptions.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => {
                      onChange(option.value)
                      setIsOpen(false)
                      setSearchTerm('')
                    }}
                    className={`
                      flex items-center justify-between w-full px-3.5 py-2
                      text-xs font-medium text-left
                      transition-colors
                      ${value === option.value 
                        ? 'bg-blue-50 dark:bg-blue-900/10 text-primary' 
                        : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800/50'
                      }
                    `}
                  >
                    <span>{option.label}</span>
                    {value === option.value && <Check className="w-3 h-3" />}
                  </button>
                ))}
              </div>
            ) : (
              <div className="px-4 py-6 text-center">
                <p className="text-xs text-gray-400">No results found</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
