'use client'

import { Download } from 'lucide-react'
import { Transaction } from '@/types'

interface DownloadCSVButtonProps {
  transactions: Transaction[]
}

export default function DownloadCSVButton({ transactions }: DownloadCSVButtonProps) {
  const handleDownload = () => {
    if (!transactions.length) {
      alert('No transactions to download')
      return
    }

    // Prepare headers
    const headers = ['ID', 'Date', 'Type', 'Category', 'Amount', 'Description', 'User ID']
    
    // Prepare rows
    const rows = transactions.map((t) => [
      t.id,
      t.date,
      t.type,
      t.category,
      t.amount.toString(),
      `"${t.description.replace(/"/g, '""')}"`, // escape quotes for CSV
      t.userId
    ])

    // Convert to CSV string
    const csvContent = [
      headers.join(','),
      ...rows.map(e => e.join(','))
    ].join('\n')

    // Trigger download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.setAttribute('download', 'transactions.csv')
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <button
      onClick={handleDownload}
      className="flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest bg-blue-500/10 text-blue-500 border border-blue-500 hover:bg-blue-500 hover:text-white transition-all duration-300 active:scale-95 whitespace-nowrap flex-1 sm:flex-none"
    >
      <Download className="w-4 h-4" />
      Download CSV
    </button>
  )
}
