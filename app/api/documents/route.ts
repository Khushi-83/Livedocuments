import { createServerSupabaseClient } from '@/lib/supabase-server'
import { NextRequest, NextResponse } from 'next/server'
import { v4 as uuidv4 } from 'uuid'

// GET /api/documents - list user's documents
export async function GET() {
    try {
        const supabase = await createServerSupabaseClient()
        const { data: { user } } = await supabase.auth.getUser()
        if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

        const { data, error } = await supabase
            .from('documents')
            .select('*')
            .or(`owner_id.eq.${user.id},id.in.(select document_id from document_permissions where user_email.eq.${user.email})`)
            .order('updated_at', { ascending: false })

        if (error) throw error
        return NextResponse.json(data)
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch documents' }, { status: 500 })
    }
}

// POST /api/documents - create new document
export async function POST(request: NextRequest) {
    try {
        const supabase = await createServerSupabaseClient()
        const { data: { user } } = await supabase.auth.getUser()
        if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

        const { title } = await request.json().catch(() => ({}))

        const { data, error } = await supabase
            .from('documents')
            .insert({
                id: uuidv4(),
                title: title || 'Untitled Document',
                content: {},
                owner_id: user.id,
            })
            .select()
            .single()

        if (error) throw error
        return NextResponse.json(data, { status: 201 })
    } catch (error) {
        return NextResponse.json({ error: 'Failed to create document' }, { status: 500 })
    }
}
