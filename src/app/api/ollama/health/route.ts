import { NextResponse } from 'next/server'
import { checkOllamaHealth } from '@/lib/ollama'

export async function GET() {
  const isHealthy = await checkOllamaHealth()
  
  if (isHealthy) {
    return NextResponse.json({ status: 'ok' })
  } else {
    // 503 Service Unavailable since Ollama isn't accessible
    return NextResponse.json({ status: 'offline' }, { status: 503 })
  }
}
