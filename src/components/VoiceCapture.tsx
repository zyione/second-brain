'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useSpeechRecognition } from '@/hooks/useSpeechRecognition'
import { toast } from 'sonner'

export function VoiceCapture() {
  const { isListening, transcript, isSupported, toggleListening, resetTranscript, setTranscript } = useSpeechRecognition()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const router = useRouter()

  if (!isSupported) {
    return (
        <button
          disabled
          title="Voice dictation is not supported in your browser. Feel free to use the text box!"
          className="text-slate-500 p-1.5 rounded-lg opacity-50 cursor-not-allowed"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
          </svg>
        </button>
    )
  }

  const handleSubmit = async () => {
    if (!transcript.trim() || isSubmitting) return

    setIsSubmitting(true)
    try {
      const res = await fetch('/api/notes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ raw_content: transcript.trim(), source_type: 'voice' }),
      })

      if (!res.ok) throw new Error('Failed to save note')

      resetTranscript()
      toast.success('Voice dictation captured!')
      router.refresh()
    } catch (error) {
      console.error('Error saving voice note:', error)
      toast.error('Failed to capture voice dictation', {
        description: 'Check your database connection or try again.'
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={toggleListening}
        disabled={isSubmitting}
        className={`p-1.5 rounded-lg transition-colors ${
          isListening 
            ? 'bg-red-500/20 text-red-500 hover:bg-red-500/30' 
            : 'text-slate-400 hover:text-slate-300 hover:bg-slate-800'
        } disabled:opacity-50`}
        title={isListening ? 'Stop listening' : 'Start dictation'}
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          {isListening ? (
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z M9 10a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
          )}
        </svg>
      </button>

      {/* Floating dictation mini-editor */}
      {(isListening || transcript) && (
        <div className="fixed bottom-6 right-6 w-80 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl overflow-hidden z-50">
          <div className="p-3 border-b border-slate-800 flex items-center justify-between bg-slate-950/50">
            <div className="flex items-center gap-2 text-sm font-medium">
              {isListening && <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />}
              {isListening ? 'Listening...' : 'Dictation Mode'}
            </div>
            <button 
              onClick={resetTranscript}
              className="text-slate-500 hover:text-slate-300 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <textarea
            value={transcript}
            onChange={(e) => setTranscript(e.target.value)}
            className="w-full h-32 p-3 bg-transparent text-sm text-slate-300 resize-none focus:outline-none"
            placeholder="Speak now..."
          />
          
          <div className="p-3 border-t border-slate-800 flex justify-end">
            <button
              onClick={handleSubmit}
              disabled={!transcript.trim() || isSubmitting}
              className="bg-blue-600 hover:bg-blue-500 disabled:bg-slate-800 disabled:text-slate-500 text-white text-sm font-medium py-1.5 px-4 rounded-lg transition-colors"
            >
              {isSubmitting ? 'Saving...' : 'Save Voice Note'}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
