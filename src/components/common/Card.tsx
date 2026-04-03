'use client'

interface CardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
}

export default function Card({ children, className = '', hover = false }: CardProps) {
  return (
    <div
      className={`rounded-2xl p-6 transition-all duration-300 bg-brand-card border border-brand shadow-sm dark:shadow-none ${
        hover
          ? 'hover:border-primary/50 hover:shadow-md dark:shadow-primary/5'
          : ''
      } ${className}`}
    >
      {children}
    </div>
  )
}
