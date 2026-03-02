'use client'

import { Note } from '@/hooks/useNotes'

export function NoteDetailModal({ note, onClose }: { note: Note, onClose: () => void }) {
  if (!note) return null

  const date = new Date(note.created_at).toLocaleDateString([], {
    month: 'long', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit'
  })

  // Format todos if they exist
  let parsedTodos: { id: string; text: string; completed: boolean }[] = []
  if (note.todos) {
    if (typeof note.todos === 'string') {
      try {
        parsedTodos = JSON.parse(note.todos)
      } catch (e) {
        // ignore
      }
    } else if (Array.isArray(note.todos)) {
      parsedTodos = note.todos
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4" onClick={onClose}>
      <div 
        className="w-full max-w-2xl max-h-[90vh] bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-y-auto flex flex-col relative"
        onClick={e => e.stopPropagation()}
      >
        
        {/* Header */}
        <div className="flex items-start justify-between p-6 border-b border-slate-800/50">
          <div className="pr-8">
             <h2 className="text-2xl font-semibold text-slate-100 mb-2 leading-tight">
               {note.title || 'Untitled'}
             </h2>
             <div className="flex items-center gap-3 text-sm text-slate-500">
               <span>{date}</span>
               {note.mood && (
                 <>
                   <span>•</span>
                   <span className="capitalize">Mood: {note.mood}</span>
                 </>
               )}
               {note.source_type === 'voice' && (
                 <>
                    <span>•</span>
                    <span className="text-emerald-500 flex items-center gap-1">
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                      </svg>
                      Voice Note
                    </span>
                 </>
               )}
             </div>
          </div>
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 p-2 rounded-full hover:bg-slate-800 text-slate-400 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 flex flex-col gap-8">
          
          {/* Summary Section */}
          {note.summary && (
            <div className="bg-blue-500/5 border border-blue-500/10 rounded-xl p-5">
              <h3 className="text-blue-400 text-sm font-semibold mb-2 uppercase tracking-wider">AI Summary</h3>
              <p className="text-slate-300 leading-relaxed text-sm">
                {note.summary}
              </p>
            </div>
          )}

          {/* Actionable Todos */}
          {parsedTodos.length > 0 && (
            <div className="bg-slate-950/50 border border-slate-800 rounded-xl p-5">
              <h3 className="text-slate-400 text-sm font-semibold mb-4 uppercase tracking-wider">Tasks</h3>
              <ul className="flex flex-col gap-3">
                {parsedTodos.map((todo, idx) => (
                  <li key={todo.id || idx} className="flex items-start gap-3 group">
                    <button className={`mt-0.5 shrink-0 flex items-center justify-center w-5 h-5 rounded border ${todo.completed ? 'bg-blue-600 border-blue-600' : 'border-slate-600 group-hover:border-slate-400'} transition-colors`}>
                      {todo.completed && (
                        <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </button>
                    <span className={`text-slate-300 ${todo.completed ? 'line-through text-slate-500' : ''}`}>
                      {todo.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* The Content */}
          <div>
            <h3 className="text-slate-500 text-sm font-semibold mb-3 tracking-wider">Note Content</h3>
            <div className="prose prose-invert max-w-none">
              <p className="text-slate-300 leading-relaxed whitespace-pre-wrap font-serif text-lg">
                {note.cleaned_content || note.raw_content}
              </p>
            </div>
          </div>
          
        </div>

        {/* Footer info */}
        {note.tags && note.tags.length > 0 && (
          <div className="px-6 py-4 mt-auto border-t border-slate-800/50 bg-slate-950/30 flex flex-wrap gap-2">
            {note.tags.map(tag => (
              <span key={tag} className="text-xs font-medium px-2.5 py-1 rounded-md bg-slate-800 text-slate-300">
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
