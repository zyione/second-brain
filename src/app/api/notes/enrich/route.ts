import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { generateEnrichment } from '@/lib/ollama'

export async function POST(request: Request) {
  try {
    const { noteId, userId } = await request.json()

    if (!noteId || !userId) {
      return NextResponse.json({ error: 'Missing noteId or userId' }, { status: 400 })
    }

    const supabase = await createClient()

    // 1. Fetch note
    const { data: note, error: fetchError } = await supabase
      .from('notes')
      .select('raw_content')
      .eq('id', noteId)
      .single()

    if (fetchError || !note) {
      return NextResponse.json({ error: 'Note not found' }, { status: 404 })
    }

    // 2. Process with Ollama
    const enrichmentData = await generateEnrichment(note.raw_content)

    if (!enrichmentData) {
      // Mark as failed so UI knows
      await supabase
        .from('notes')
        .update({ enrichment_status: 'failed' })
        .eq('id', noteId)
      return NextResponse.json({ error: 'Ollama processing failed' }, { status: 500 })
    }

    // 3. Update note with results
    const { error: updateError } = await supabase
      .from('notes')
      .update({
        enrichment_status: 'completed',
        title: enrichmentData.title,
        summary: enrichmentData.summary,
        cleaned_content: enrichmentData.cleaned_content,
        tags: enrichmentData.tags,
        todos: enrichmentData.todos,
        mood: enrichmentData.mood,
      })
      .eq('id', noteId)

    if (updateError) {
      console.error('Failed to update enriched note:', updateError)
      return NextResponse.json({ error: 'Failed to save enrichment data' }, { status: 500 })
    }

    return NextResponse.json({ success: true })

  } catch (error) {
    console.error('Enrich API error:', error)
    return NextResponse.json({ error: 'Internal error' }, { status: 500 })
  }
}

