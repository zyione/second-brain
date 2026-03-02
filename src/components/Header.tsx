'use client'

import { useRouter } from 'next/navigation'

export function Header() {
  const router = useRouter()

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' })
    router.push('/login')
  }

  return (
    <header className="h-16 border-b border-slate-800 bg-slate-950/50 backdrop-blur-sm flex items-center justify-between px-6 sticky top-0 z-10 w-full">
      <div className="flex-1">
        <button 
          onClick={() => window.dispatchEvent(new CustomEvent('open-search'))}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700 transition-all text-sm w-64 text-left"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          Search notes...
          <span className="ml-auto text-xs font-mono bg-slate-800 px-1.5 py-0.5 rounded text-slate-500">⌘K</span>
        </button>
      </div>

      <div className="flex items-center gap-4">
        <button 
          onClick={handleLogout}
          className="text-sm font-medium text-slate-400 hover:text-white transition-colors"
        >
          Sign out
        </button>
      </div>
    </header>
  )
}
