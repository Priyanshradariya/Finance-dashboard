import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Transaction } from '@/types'
import { useTransactionStore } from '@/store/useTransactionStore'

async function fetchTransactions(): Promise<Transaction[]> {
  const res = await fetch('/api/transactions')
  if (!res.ok) throw new Error('Failed to fetch transactions')
  return res.json()
}

export function useTransactions() {
  const store = useTransactionStore()
  const queryClient = useQueryClient()

  const query = useQuery({
    queryKey: ['transactions'],
    queryFn: fetchTransactions,
    staleTime: 60 * 1000,
    initialData: store.transactions,
  })

  const addMutation = useMutation({
    mutationFn: async (t: Transaction) => {
      const res = await fetch('/api/transactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(t),
      })
      return res.json()
    },
    onSuccess: (_, t) => {
      store.addTransaction(t)
      queryClient.invalidateQueries({ queryKey: ['transactions'] })
    },
  })

  const editMutation = useMutation({
    mutationFn: async (t: Transaction) => {
      const res = await fetch(`/api/transactions/${t.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(t),
      })
      return res.json()
    },
    onSuccess: (_, t) => {
      store.editTransaction(t)
      queryClient.invalidateQueries({ queryKey: ['transactions'] })
    },
  })

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/transactions/${id}`, {
        method: 'DELETE',
      })
      return res.json()
    },
    onSuccess: (_, id) => {
      store.deleteTransaction(id)
      queryClient.invalidateQueries({ queryKey: ['transactions'] })
    },
  })

  return {
    transactions: store.transactions,
    isLoading: query.isLoading,
    addTransaction: addMutation.mutate,
    editTransaction: editMutation.mutate,
    deleteTransaction: deleteMutation.mutate,
    isAdding: addMutation.isPending,
    isEditing: editMutation.isPending,
    isDeleting: deleteMutation.isPending,
  }
}
