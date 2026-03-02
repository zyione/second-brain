import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  try {
    const supabase = await createClient()
    const { data: { user }, error: authError } = await supabase.auth.getUser()
    
    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const url = new URL(request.url)
    const limit = parseInt(url.searchParams.get('limit') || '20')
    const page = parseInt(url.searchParams.get('page') || '0')
    const offset = page * limit

    const { data: notes, error } = await supabase
      .from('notes')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1)

    if (error) {
      console.error('Fetch notes error:', error)
      return NextResponse.json({ error: 'Database error' }, { status: 500 })
    }

    return NextResponse.json(notes || [])

  } catch (error: any) {
    console.error('Unexpected error in GET /api/notes:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const supabase = await createClient()
    
    // 1. Authenticate user
    const { data: { user }, error: authError } = await supabase.auth.getUser()
    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // 2. Parse request
    const { raw_content, source_type = 'text' } = await request.json()
    
    if (!raw_content) {
      return NextResponse.json({ error: 'raw_content is required' }, { status: 400 })
    }

    // 3. Insert into Supabase with 'pending' status
    const { data: note, error: insertError } = await supabase
      .from('notes')
      .insert({
        user_id: user.id,
        raw_content,
        source_type,
        enrichment_status: 'pending'
      })
      .select()
      .single()

    if (insertError) {
      console.error('Insert error:', insertError)
      return NextResponse.json({ error: 'Database error' }, { status: 500 })
    }

    // 4. Fire-and-forget background enrichment
    // Note: Next.js App Router API routes can easily terminate background tasks if deployed to serverless environments before they finish.
    // For local dev, this is fine. For production, consider queues (e.g., Inngest or specialized background workers).
    try {
      // Intentionally not awaiting this so we can return the pending note immediately to the UI
      const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'
      fetch(`${baseUrl}/api/notes/enrich`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          // Pass the auth cookie/token if your enrich wrapper needs it, though we will authenticate by keeping enrichment an internal API or trusting server-to-server requests.
          // For simplicity and since enrichment will be a server-side process, we'll pass the note ID.
        },
        body: JSON.stringify({ noteId: note.id, userId: user.id }),
      }).catch(err => {
        console.error('Failed to trigger enrichment:', err)
      })
    } catch (e) {
      console.error('Enrichment trigger failed synchronously:', e)
    }

    // 5. Return the newly created record instantly
    return NextResponse.json(note)

  } catch (error: any) {
    console.error('Unexpected error in POST /api/notes:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}
