'use client'

import { useRef, useEffect } from 'react'
import { useSearch } from '@/hooks/useSearch'

export function SearchDialog() {
  const { query, setQuery, results, isSearching, isOpen, setIsOpen } = useSearch()
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-32 bg-slate-950/80 backdrop-blur-sm" onClick={() => setIsOpen(false)}>
      <div 
        className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-xl shadow-2xl overflow-hidden flex flex-col"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center px-4 py-3 border-b border-slate-800 relative">
          <svg className="w-5 h-5 text-slate-500 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            className="flex-1 bg-transparent border-none text-slate-200 focus:outline-none focus:ring-0 text-lg placeholder-slate-500"
            placeholder="Search notes, tags, or topics..."
          />
          <button 
            onClick={() => setIsOpen(false)}
            className="text-xs font-mono bg-slate-800 text-slate-400 px-2 py-1 rounded hover:bg-slate-700 transition-colors ml-2"
          >
            ESC
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto">
          {query.length > 0 && results.length === 0 && !isSearching && (
            <div className="p-8 text-center text-slate-500">
              No results found for "{query}"
            </div>
          )}

          {isSearching && results.length === 0 && (
             <div className="p-8 text-center text-slate-500 animate-pulse">
              Searching...
            </div>
          )}

          {results.length > 0 && (
            <ul className="py-2">
              {results.map(note => (
                <li key={note.id} className="px-4 py-3 hover:bg-slate-800/50 cursor-pointer border-b border-slate-800/50 last:border-0 transition-colors group">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0 pr-4">
                      <h4 className="text-slate-200 font-medium truncate group-hover:text-blue-400 transition-colors">
                        {note.title || 'Untitled Note'}
                      </h4>
                      <p className="text-sm text-slate-500 truncate mt-1">
                        {note.summary}
                      </p>
                    </div>
                    <span className="text-xs text-slate-600 font-mono whitespace-nowrap mt-1">
                      {new Date(note.created_at).toLocaleDateString([], { month: 'short', day: 'numeric'})}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {query.length === 0 && (
             <div className="p-8 flex flex-col items-center justify-center text-slate-500">
                <svg className="w-12 h-12 mb-3 text-slate-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                </svg>
                <p className="text-sm">Type anything to search across all your thoughts</p>
             </div>
          )}
        </div>
      </div>
    </div>
  )
}
