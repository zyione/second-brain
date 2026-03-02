'use client'

import { useState, useEffect, useCallback } from 'react'

export interface Note {
  id: string
  raw_content: string
  cleaned_content?: string | null
  title?: string | null
  summary?: string | null
  tags?: string[] | null
  todos?: any | null
  mood?: string | null
  source_type: string
  enrichment_status: 'pending' | 'completed' | 'failed'
  created_at: string
}

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchNotes = useCallback(async () => {
    try {
      const res = await fetch('/api/notes')
      if (!res.ok) throw new Error('Failed to fetch notes')
      const data = await res.json()
      setNotes(data)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchNotes()
  }, [fetchNotes])

  // Polling for elements that belong to state 'pending'
  useEffect(() => {
    const hasPending = notes.some(n => n.enrichment_status === 'pending')
    if (!hasPending) return

    const interval = setInterval(fetchNotes, 3000)
    return () => clearInterval(interval)
  }, [notes, fetchNotes])

  return { notes, isLoading, error, refetch: fetchNotes }
}
