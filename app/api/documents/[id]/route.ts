import { createServerSupabaseClient } from '@/lib/supabase-server'
import { NextRequest, NextResponse } from 'next/server'

// GET /api/documents/[id]
export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params
        const supabase = await createServerSupabaseClient()
        const { data: { user } } = await supabase.auth.getUser()
        if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

        const { data, error } = await supabase
            .from('documents')
            .select('*')
            .eq('id', id)
            .single()

        if (error) return NextResponse.json({ error: 'Not found' }, { status: 404 })
        return NextResponse.json(data)
    } catch {
        return NextResponse.json({ error: 'Failed to fetch document' }, { status: 500 })
    }
}

// PATCH /api/documents/[id]
export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params
        const supabase = await createServerSupabaseClient()
        const { data: { user } } = await supabase.auth.getUser()
        if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

        const body = await request.json()
        const { data, error } = await supabase
            .from('documents')
            .update({ ...body, updated_at: new Date().toISOString() })
            .eq('id', id)
            .eq('owner_id', user.id)
            .select()
            .single()

        if (error) throw error
        return NextResponse.json(data)
    } catch {
        return NextResponse.json({ error: 'Failed to update document' }, { status: 500 })
    }
}

// DELETE /api/documents/[id]
export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params
        const supabase = await createServerSupabaseClient()
        const { data: { user } } = await supabase.auth.getUser()
        if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

        const { error } = await supabase
            .from('documents')
            .delete()
            .eq('id', id)
            .eq('owner_id', user.id)

        if (error) throw error
        return NextResponse.json({ success: true })
    } catch {
        return NextResponse.json({ error: 'Failed to delete document' }, { status: 500 })
    }
}
