'use client'

import { useState, useEffect, useCallback } from 'react'

export function useSpeechRecognition() {
  const [isListening, setIsListening] = useState(false)
  const [transcript, setTranscript] = useState('')
  const [isSupported, setIsSupported] = useState(true)
  const [recognition, setRecognition] = useState<any>(null) // any typed here as SpeechRecognition is non-standard

  useEffect(() => {
    if (typeof window === 'undefined') return

    // @ts-ignore
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SpeechRecognition) {
      setIsSupported(false)
      return
    }

    const rec = new SpeechRecognition()
    rec.continuous = true
    rec.interimResults = true
    rec.lang = 'en-US'

    rec.onresult = (event: any) => {
      let currentTranscript = ''
      for (let i = event.resultIndex; i < event.results.length; i++) {
        currentTranscript += event.results[i][0].transcript
      }
      setTranscript(prev => prev + currentTranscript)
    }

    rec.onerror = (event: any) => {
      console.error('Speech recognition error', event.error)
      setIsListening(false)
    }

    rec.onend = () => {
      setIsListening(false)
    }

    setRecognition(rec)
  }, [])

  const startListening = useCallback(() => {
    if (!recognition) return
    setTranscript('')
    setIsListening(true)
    recognition.start()
  }, [recognition])

  const stopListening = useCallback(() => {
    if (!recognition) return
    recognition.stop()
    setIsListening(false) // Triggered immediately for UI responsiveness
  }, [recognition])

  const toggleListening = useCallback(() => {
    if (isListening) {
      stopListening()
    } else {
      startListening()
    }
  }, [isListening, startListening, stopListening])

  const resetTranscript = useCallback(() => {
    setTranscript('')
  }, [])

  return {
    isListening,
    transcript,
    isSupported,
    toggleListening,
    resetTranscript,
    setTranscript
  }
}
