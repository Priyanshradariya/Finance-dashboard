# FinTrack -Finance Dashboard

## Overview
A role-based Finance Dashboard built with Next.js 15, Zustand, and TanStack Query.

## Tech Stack
Next.js 15 (App Router) | Zustand | TanStack Query | Tailwind CSS v4 | Recharts | React Hook Form + Zod

## Features
- Admin & Viewer roles with completely different UI themes
- Dashboard: Summary cards + Balance trend chart + Spending donut chart
- Transactions: Filter, search (debounced), sort, add/edit/delete (Admin)
- Insights: Top categories, monthly comparison, spending ratio
- TanStack Query caching with staleTime
- Zustand + localStorage persistence
- Next.js Route Handlers as mock API

## Getting Started
\`\`\`bash
npm install
npm run dev
\`\`\`

## Role Switching
Use the Role dropdown in the top bar. Admin = dark amber UI. Viewer = light indigo UI.

## Architecture Note
Uses Next.js nested routes `admin` and `viewer` for clean role-based layouts and correct path routing.
All search inputs use 300ms debounce via `use-debounce`.
