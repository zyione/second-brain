import { Note } from '@/hooks/useNotes'

export function NoteCard({ note }: { note: Note }) {
  const isPending = note.enrichment_status === 'pending'
  const isFailed = note.enrichment_status === 'failed'

  const date = new Date(note.created_at).toLocaleDateString([], {
    month: 'short', day: 'numeric', year: 'numeric'
  })

  if (isPending) {
    return (
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm animate-pulse flex flex-col gap-3">
        <div className="h-5 bg-slate-800 rounded w-1/3"></div>
        <div className="h-4 bg-slate-800 rounded w-full"></div>
        <div className="h-4 bg-slate-800 rounded w-2/3 mt-2"></div>
        <div className="flex gap-2 mt-4">
          <div className="h-6 w-12 bg-slate-800 rounded-full"></div>
          <div className="h-6 w-16 bg-slate-800 rounded-full"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm hover:border-slate-700 transition-colors cursor-pointer group flex flex-col h-full relative overflow-hidden">
      
      {/* Decorative accent based on mood or pure theme */}
      <div className={`absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none group-hover:bg-blue-500/10 transition-colors`} />

      <div className="flex justify-between items-start mb-3">
        <h3 className="text-lg font-semibold text-slate-100 leading-tight line-clamp-2 pr-4 relative z-10">
          {note.title || 'Untitled Note'}
        </h3>
        {note.source_type === 'voice' && (
          <span className="text-emerald-500 bg-emerald-500/10 p-1.5 rounded-lg shrink-0 relative z-10" title="Captured via Voice">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
            </svg>
          </span>
        )}
      </div>

      <p className="text-slate-400 text-sm line-clamp-3 mb-4 flex-1 relative z-10">
        {note.summary || note.raw_content}
      </p>

      <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-800/50 relative z-10">
        <div className="flex flex-wrap gap-2">
          {note.tags?.slice(0, 3).map(tag => (
             <span key={tag} className="text-xs font-medium px-2 py-1 rounded-md bg-slate-800 text-slate-300">
               #{tag}
             </span>
          ))}
          {isFailed && (
            <span className="text-xs font-medium px-2 py-1 rounded-md bg-red-950/30 text-red-400 border border-red-900/50">
               AI Failed
             </span>
          )}
        </div>
        <span className="text-xs font-mono text-slate-500 shrink-0 pl-3">
          {date}
        </span>
      </div>
    </div>
  )
}
