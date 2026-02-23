import { liveblocks } from '@/lib/liveblocks'
import { createServerSupabaseClient } from '@/lib/supabase-server'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
    try {
        const supabase = await createServerSupabaseClient()
        const { data: { user } } = await supabase.auth.getUser()

        if (!user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        const { room } = await request.json()

        const name = user.user_metadata?.full_name || user.email?.split('@')[0] || 'Anonymous'
        const avatar = user.user_metadata?.avatar_url || ''

        const { status, body } = await liveblocks.identifyUser(
            {
                userId: user.id,
                groupIds: [],
            },
            {
                userInfo: {
                    name,
                    avatar,
                    email: user.email || '',
                    color: getColorForUser(user.id),
                },
            }
        )

        return new NextResponse(body, { status })
    } catch (error) {
        console.error('Liveblocks auth error:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}

function getColorForUser(userId: string): string {
    const colors = [
        '#6366f1', '#8b5cf6', '#ec4899', '#ef4444',
        '#f97316', '#eab308', '#22c55e', '#06b6d4',
    ]
    let hash = 0
    for (let i = 0; i < userId.length; i++) {
        hash = userId.charCodeAt(i) + ((hash << 5) - hash)
    }
    return colors[Math.abs(hash) % colors.length]
}
