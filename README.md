# FinTrack Finance Dashboard

**Live Demo:** [https://fintrack-sigma-ten.vercel.app/](https://fintrack-sigma-ten.vercel.app/)

## Overview
A high-end, intricately designed, and role-based Finance Dashboard built with next-generation web technologies. FinTrack Finance is constructed to provide an immersive and highly responsive experience across all screen sizes, coupling robust state management with premium UI aesthetics.

## Technology Stack
* Next.js 15 (App Router)
* Zustand (State Management)
* TanStack Query (Data Fetching & Caching)
* Tailwind CSS (Styling)
* Recharts (Data Visualization)
* React Hook Form & Zod (Form Validation)

## Folder Structure
* `public/`: Static assets including branded icons and logo configurations.
* `src/app/`: Next.js App Router containing nested layouts and page definitions for role-based separation.
* `src/components/`: Modular UI system divided into common utilities, dashboard visualizations, and specialized transaction tools.
* `src/hooks/`: Custom React hooks for debouncing, search logic, and data fetching.
* `src/store/`: Zustand implementations for global state persistence and role management.
* `src/types/`: Centralized TypeScript definitions and schema interfaces.

## Core Capabilities & Functionality

### Immersive & Premium User Interface
* Global Dark Theme implementing glassmorphism, dynamic animations, and curated colors for an elite visual impression.
* Sophisticated hover states throughout all UI components, including dynamic icon color shifts and subtle glowing cards.
* Custom, perfectly centered global Modals for smooth user interruption (Add/Edit Transactions, Confirm Deletions, Sign-Out confirmations).
* Mobile-first responsive perfection, implementing dynamic row wrapping and toolbar dimension control gracefully across breakpoints.

### Dynamic Role Management
* Effortless role switching between 'Admin' and 'Viewer' identities.
* Dedicated environment routing granting Admins full control to manipulate entries across all users, while Viewers remain confined to personal data oversight.
* Admin users feature a specialized 'All Users' dropdown in the top bar, allowing for instant audit of data across the entire platform or isolation of specific individual user records.
* Note: Viewers can only interact with their own designated data. To view data from a different perspective (e.g., switching between user1 and user2), the user must logout and re-authenticate with the desired profile.

### Data Interactivity & Advanced Filtering
* Collapsible, responsive filter panels encompassing a robust "Clear All" mechanic.
* Deep search capabilities utilizing 300ms debounced inputs.
* High-end Custom Selects completely substituting native dropdowns with interactive, searchable overlays.
* Date filtering system permitting both predefined constraints and strict custom entry ranges.

### Comprehensive Transaction Processing
* Fast-action CSV Download functional component allowing data exports for analysis.
* Full CRUD (Create, Read, Update, Delete) transaction controls accessible through seamless interactive modal overlays.
* High-performance responsive data table packed with horizontal scrolling, sticky headers, structured column tracking, and integrated pagination rendering batches of items seamlessly.

### Intelligent Data Visualization & Insights
* Variance Rose Audit Chart: A polar-area distribution chart delivering unmatched clarity for comparing financial discrepancies side-by-side.
* Balance Trend Charts & Spending Donut Charts displaying metrics reliably.
* AI-driven structural calculation parsing insights regarding top categorical spending routines.

## System Architecture
FinTrack Finance is divided cleanly by App Router routing definitions ensuring total isolation of role-based domains. It relies thoroughly on `use-debounce` for optimized input execution. Behind the scenes, Next.js Route Handlers act as a scalable foundation for mock-API transaction endpoints, directly cached by TanStack Query and synced into localStorage via Zustand.

## Getting Started

1. Install Dependencies
`npm install`

2. Launch Development Server
`npm run dev`
