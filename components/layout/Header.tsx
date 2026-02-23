'use client'

import { useState } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase'
import { useRouter } from 'next/navigation'
import { FileText, LogOut, Bell, Settings, ChevronDown, User } from 'lucide-react'
import { getInitials, getAvatarColor } from '@/lib/utils'

interface HeaderProps {
    user: {
        id: string
        email?: string
        user_metadata?: {
            full_name?: string
            avatar_url?: string
        }
    }
    docTitle?: string
    onTitleChange?: (title: string) => void
    saving?: boolean
}

export default function Header({ user, docTitle, onTitleChange, saving }: HeaderProps) {
    const router = useRouter()
    const supabase = createClient()
    const [showDropdown, setShowDropdown] = useState(false)
    const [editingTitle, setEditingTitle] = useState(false)
    const [title, setTitle] = useState(docTitle || '')

    const name = user.user_metadata?.full_name || user.email?.split('@')[0] || 'User'
    const avatar = user.user_metadata?.avatar_url

    const handleSignOut = async () => {
        await supabase.auth.signOut()
        router.push('/sign-in')
    }

    const handleTitleBlur = () => {
        setEditingTitle(false)
        if (onTitleChange && title !== docTitle) {
            onTitleChange(title)
        }
    }

    return (
        <header style={{
            height: 56,
            background: 'var(--bg-secondary)',
            borderBottom: '1px solid var(--border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 16px',
            position: 'sticky',
            top: 0,
            zIndex: 50,
            gap: 16,
        }}>
            {/* Left: Logo + breadcrumb */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
                <Link href="/documents" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none', flexShrink: 0 }}>
                    <div style={{
                        width: 32, height: 32, borderRadius: 8,
                        background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        boxShadow: '0 0 12px rgba(99,102,241,0.35)',
                    }}>
                        <FileText size={16} color="white" />
                    </div>
                    <span style={{ fontWeight: 800, fontSize: 16, color: 'var(--text-primary)' }}>LiveDocs</span>
                </Link>

                {docTitle !== undefined && (
                    <>
                        <span style={{ color: 'var(--border-bright)', fontSize: 18 }}>/</span>
                        {editingTitle ? (
                            <input
                                value={title}
                                onChange={e => setTitle(e.target.value)}
                                onBlur={handleTitleBlur}
                                onKeyDown={e => e.key === 'Enter' && handleTitleBlur()}
                                autoFocus
                                style={{
                                    background: 'var(--bg-primary)',
                                    border: '1px solid var(--accent)',
                                    borderRadius: 6,
                                    color: 'var(--text-primary)',
                                    fontSize: 14,
                                    fontWeight: 600,
                                    padding: '3px 8px',
                                    outline: 'none',
                                    minWidth: 180,
                                    maxWidth: 300,
                                }}
                            />
                        ) : (
                            <button
                                onClick={() => setEditingTitle(true)}
                                style={{
                                    background: 'none', border: 'none', cursor: 'pointer',
                                    color: 'var(--text-primary)', fontSize: 14, fontWeight: 600,
                                    padding: '3px 8px', borderRadius: 6,
                                    maxWidth: 300, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                                }}
                                onMouseOver={e => (e.currentTarget.style.background = 'var(--bg-card)')}
                                onMouseOut={e => (e.currentTarget.style.background = 'none')}
                            >
                                {docTitle}
                            </button>
                        )}
                        {saving && (
                            <span style={{ fontSize: 12, color: 'var(--text-muted)', marginLeft: 4 }}>Saving…</span>
                        )}
                    </>
                )}
            </div>

            {/* Right: actions + user */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
                <button className="btn-ghost" style={{ padding: '6px 10px' }} data-tooltip="Notifications">
                    <Bell size={16} />
                </button>

                {/* User menu */}
                <div style={{ position: 'relative' }}>
                    <button
                        onClick={() => setShowDropdown(!showDropdown)}
                        style={{
                            display: 'flex', alignItems: 'center', gap: 8,
                            background: 'var(--bg-card)', border: '1px solid var(--border)',
                            borderRadius: 10, padding: '5px 10px 5px 6px', cursor: 'pointer',
                            transition: 'all 0.2s ease',
                        }}
                        onMouseOver={e => (e.currentTarget.style.borderColor = 'var(--border-bright)')}
                        onMouseOut={e => (e.currentTarget.style.borderColor = 'var(--border)')}
                    >
                        {avatar ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={avatar} alt={name} style={{ width: 26, height: 26, borderRadius: '50%', objectFit: 'cover' }} />
                        ) : (
                            <div style={{
                                width: 26, height: 26, borderRadius: '50%',
                                background: getAvatarColor(name), display: 'flex',
                                alignItems: 'center', justifyContent: 'center',
                                fontSize: 11, fontWeight: 700, color: 'white',
                            }}>
                                {getInitials(name)}
                            </div>
                        )}
                        <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-primary)', maxWidth: 120, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {name}
                        </span>
                        <ChevronDown size={14} color="var(--text-muted)" />
                    </button>

                    {showDropdown && (
                        <>
                            <div onClick={() => setShowDropdown(false)} style={{ position: 'fixed', inset: 0, zIndex: 40 }} />
                            <div style={{
                                position: 'absolute', right: 0, top: 'calc(100% + 6px)',
                                background: 'var(--bg-card)', border: '1px solid var(--border)',
                                borderRadius: 12, minWidth: 200, zIndex: 50,
                                boxShadow: '0 8px 30px rgba(0,0,0,0.4)', overflow: 'hidden',
                            }}>
                                <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)' }}>
                                    <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{name}</div>
                                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{user.email}</div>
                                </div>
                                {[
                                    { icon: <User size={14} />, label: 'Profile' },
                                    { icon: <Settings size={14} />, label: 'Settings' },
                                ].map((item, i) => (
                                    <button key={i} style={{
                                        width: '100%', textAlign: 'left', display: 'flex', alignItems: 'center', gap: 10,
                                        padding: '10px 16px', background: 'none', border: 'none', cursor: 'pointer',
                                        color: 'var(--text-secondary)', fontSize: 13,
                                    }}
                                        onMouseOver={e => (e.currentTarget.style.background = 'var(--bg-card-hover)')}
                                        onMouseOut={e => (e.currentTarget.style.background = 'none')}
                                    >
                                        {item.icon} {item.label}
                                    </button>
                                ))}
                                <div style={{ borderTop: '1px solid var(--border)' }}>
                                    <button onClick={handleSignOut} style={{
                                        width: '100%', textAlign: 'left', display: 'flex', alignItems: 'center', gap: 10,
                                        padding: '10px 16px', background: 'none', border: 'none', cursor: 'pointer',
                                        color: '#ef4444', fontSize: 13,
                                    }}
                                        onMouseOver={e => (e.currentTarget.style.background = 'rgba(239,68,68,0.08)')}
                                        onMouseOut={e => (e.currentTarget.style.background = 'none')}
                                    >
                                        <LogOut size={14} /> Sign out
                                    </button>
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </header>
    )
}
