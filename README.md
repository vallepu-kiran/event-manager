# Mini Event Manager

A simple event management application built with Next.js, TypeScript, and Tailwind CSS. This project was created using the Next.js template and implements a client-side event manager with persistent storage.

## Features

- **🎨 Modern UI**: Unique gradient-based design with glassmorphism effects
- **✨ Event Creation**: Beautiful form with gradient borders and animations
- **📅 Smart Event Display**: Color-coded event icons based on dates (🔴 past, 🟡 today, 🟠 this week, 🟢 future)
- **🔍 Instant Search**: Real-time search with modern input styling
- **💾 Auto-Save**: Events persist in localStorage between sessions
- **📱 Mobile-First**: Responsive grid layout that adapts to all screen sizes
- **🚀 Smooth Animations**: Hover effects, scaling, and smooth transitions
- **🎯 Visual Feedback**: Event counters, status indicators, and interactive elements

## Tech Stack

- **Next.js 15** (App Router)
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **React** with hooks (useState, useEffect)
- **localStorage** for data persistence

## How to Run

1. Install dependencies:
```bash
pnpm install
```

2. Start the development server:
```bash
pnpm dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Pages

- **Home**: `/` - Landing page with navigation to the event manager
- **Events Manager**: `/events` - Main application page with add/list/delete functionality

## Project Structure

```
src/
├── app/
│   ├── events/
│   │   └── page.tsx      # Events page (server-side)
│   ├── globals.css       # Global styles
│   ├── layout.tsx        # App layout
│   └── page.tsx          # Home page
├── components/
│   └── EventManager.tsx  # Event manager component (client-side)
```

## Implementation Notes

- **Server/Client Architecture**: Pages are server-side rendered, with client components for interactivity
- **Client-side only**: No database or API routes required
- **State Management**: Uses React's built-in useState hooks in client components
- **Form Handling**: Controlled inputs with validation
- **Data Persistence**: localStorage automatically saves/loads events
- **TypeScript**: Full type safety with interfaces for Event objects
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Component Separation**: Interactive functionality separated into client components

## Acceptance Criteria ✅

- [x] App runs from Next.js template
- [x] `/events` page works with Add/List/Delete functionality
- [x] Code is structured, clean, and readable
- [x] Basic styling with Tailwind (clean, mobile-friendly)
- [x] **Bonus**: Persist list to localStorage
- [x] **Bonus**: Add search box to filter events by name
