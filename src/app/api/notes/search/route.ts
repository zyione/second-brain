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
    const query = url.searchParams.get('q')

    if (!query) {
      return NextResponse.json([])
    }

    // Convert query into something plainto_tsquery or phraseto_tsquery can use
    // Using Supabase textSearch operator
    const { data: notes, error } = await supabase
      .from('notes')
      .select('id, title, summary, created_at, tags')
      .eq('user_id', user.id)
      .textSearch('fts', query, {
        type: 'plain',
        config: 'english'
      })
      .order('created_at', { ascending: false })
      .limit(10)

    if (error) {
      console.error('Search notes error:', error)
      return NextResponse.json({ error: 'Database search error' }, { status: 500 })
    }

    return NextResponse.json(notes || [])

  } catch (error: any) {
    console.error('Unexpected error in GET /api/notes/search:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}
