import { z } from 'zod'

export const transactionSchema = z.object({
  userId: z.enum(['viewer1', 'viewer2'], {
    message: 'Please select a user',
  }),
  description: z
    .string()
    .min(2, 'Description must be at least 2 characters')
    .max(100, 'Description must be less than 100 characters'),
  category: z
    .string()
    .min(1, 'Please select a category'),
  type: z.enum(['income', 'expense'], {
    message: 'Please select a type',
  }),
  amount: z
    .number({ message: 'Amount must be a number' })
    .positive('Amount must be positive')
    .max(10000000, 'Amount cannot exceed ₹1,00,00,000'),
  date: z
    .string()
    .min(1, 'Please select a date')
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Invalid date format'),
})

export type TransactionFormData = z.infer<typeof transactionSchema>
