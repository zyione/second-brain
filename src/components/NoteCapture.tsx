'use client'

import { useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { VoiceCapture } from '@/components/VoiceCapture'
import { toast } from 'sonner'

export function NoteCapture() {
  const [content, setContent] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const router = useRouter()

  const handleSubmit = async () => {
    if (!content.trim() || isSubmitting) return

    setIsSubmitting(true)
    try {
      const res = await fetch('/api/notes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ raw_content: content.trim() }),
      })

      if (!res.ok) {
        throw new Error('Failed to save note')
      }

      setContent('')
      toast.success('Note captured!')
      router.refresh() // Refresh the page to show the new note
    } catch (error) {
      console.error('Error saving note:', error)
      toast.error('Failed to capture note')
    } finally {
      setIsSubmitting(false)
      // Re-focus the textarea for the next thought
      textareaRef.current?.focus()
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault()
      handleSubmit()
    }
  }

  // Auto-resize textarea
  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value)
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`
    }
  }

  return (
    <div className="w-full bg-slate-900 border border-slate-800 rounded-xl shadow-sm overflow-hidden flex flex-col focus-within:border-blue-500/50 focus-within:ring-1 focus-within:ring-blue-500/50 transition-all">
      <textarea
        ref={textareaRef}
        value={content}
        onChange={handleInput}
        onKeyDown={handleKeyDown}
        placeholder="What's on your mind? (Ctrl+Enter to save)"
        className="w-full bg-transparent text-slate-200 p-4 resize-none focus:outline-none min-h-[100px]"
        disabled={isSubmitting}
      />
      <div className="bg-slate-950/50 px-4 py-2 border-t border-slate-800 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <VoiceCapture />
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs text-slate-500 hidden sm:inline-block font-mono">
            Ctrl + Enter
          </span>
          <button
            onClick={handleSubmit}
            disabled={!content.trim() || isSubmitting}
            className="bg-blue-600 hover:bg-blue-500 disabled:bg-slate-800 disabled:text-slate-500 text-white text-sm font-medium py-1.5 px-4 rounded-lg transition-colors"
          >
            {isSubmitting ? 'Saving...' : 'Save Note'}
          </button>
        </div>
      </div>
    </div>
  )
}
