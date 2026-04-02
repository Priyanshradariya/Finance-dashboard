import { NextResponse } from 'next/server'
import { mockTransactions } from '@/lib/mockData'

export async function GET() {
  // Simulate a slight network delay
  await new Promise((resolve) => setTimeout(resolve, 300))
  return NextResponse.json(mockTransactions)
}

export async function POST(req: Request) {
  const body = await req.json()
  // In a real app, this would insert into a database
  return NextResponse.json({ success: true, transaction: body }, { status: 201 })
}
