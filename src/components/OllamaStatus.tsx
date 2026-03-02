'use client'

import { useEffect, useState } from 'react'

export function OllamaStatus() {
  const [status, setStatus] = useState<'checking' | 'online' | 'offline'>('checking')

  useEffect(() => {
    let isMounted = true

    async function checkHealth() {
      try {
        const res = await fetch('/api/ollama/health')
        if (isMounted) {
          setStatus(res.ok ? 'online' : 'offline')
        }
      } catch (error) {
        if (isMounted) {
          setStatus('offline')
        }
      }
    }

    checkHealth()
    // Check every 30 seconds
    const interval = setInterval(checkHealth, 30000)

    return () => {
      isMounted = false
      clearInterval(interval)
    }
  }, [])

  if (status === 'checking') return null

  return (
    <div className={`p-3 mx-4 mb-4 rounded-lg border text-xs flex items-center justify-between transition-colors
      ${status === 'online' 
        ? 'bg-emerald-950/30 border-emerald-900/50 text-emerald-400' 
        : 'bg-red-950/30 border-red-900/50 text-red-400'
      }`}
    >
      <div className="flex items-center gap-2">
        <div className={`w-2 h-2 rounded-full ${status === 'online' ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]' : 'bg-red-500'}`} />
        <span>Ollama Agent {status}</span>
      </div>
      {status === 'offline' && (
        <span className="text-red-500/80 cursor-help" title="Start Ollama locally (e.g. `ollama serve`) to enable AI enrichment.">
           ?
        </span>
      )}
    </div>
  )
}
