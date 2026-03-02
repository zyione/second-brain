'use client'

import { useState } from 'react'
import { useNotes, Note } from '@/hooks/useNotes'
import { NoteCard } from '@/components/NoteCard'
import { NoteDetailModal } from '@/components/NoteDetailModal'

export function NotesList() {
  const { notes, isLoading, error } = useNotes()
  const [selectedNote, setSelectedNote] = useState<Note | null>(null)

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-7xl mx-auto auto-rows-fr">
         {[1, 2, 3].map(i => (
           <div key={i} className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm animate-pulse h-48" />
         ))}
      </div>
    )
  }

  if (error) {
    return <div className="text-red-400 p-4 bg-red-950/30 rounded-lg text-center w-full max-w-2xl mx-auto border border-red-900/50">Error: {error}</div>
  }

  if (notes.length === 0) {
    return (
       <div className="text-center mt-12">
          <div className="w-16 h-16 bg-slate-800 rounded-2xl mx-auto mb-4 flex items-center justify-center">
            <svg className="w-8 h-8 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-slate-200 mb-2">No notes yet</h2>
          <p className="text-slate-400 max-w-sm mx-auto mb-6">
            Capture your first thought, idea, or task above. We'll automatically enrich it with tags and a summary.
          </p>
        </div>
    )
  }

  return (
    <>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-6 w-full max-w-7xl mx-auto auto-rows-fr items-stretch">
        {notes.map(note => (
          <div key={note.id} onClick={() => setSelectedNote(note)}>
            <NoteCard note={note} />
          </div>
        ))}
      </div>

      {selectedNote && (
        <NoteDetailModal 
          note={selectedNote} 
          onClose={() => setSelectedNote(null)} 
        />
      )}
    </>
  )
}
