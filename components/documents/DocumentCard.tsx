'use client'

import { useRouter } from 'next/navigation'
import { FileText, Trash2, MoreHorizontal, ExternalLink, Clock } from 'lucide-react'
import { formatDate } from '@/lib/utils'
import { useState } from 'react'

interface Document {
    id: string
    title: string
    owner_id: string
    created_at: string
    updated_at: string
}

interface DocumentCardProps {
    doc: Document
    currentUserId: string
    onDelete: (id: string) => void
}

export default function DocumentCard({ doc, currentUserId, onDelete }: DocumentCardProps) {
    const router = useRouter()
    const [showMenu, setShowMenu] = useState(false)
    const [deleting, setDeleting] = useState(false)
    const isOwner = doc.owner_id === currentUserId

    const handleDelete = async (e: React.MouseEvent) => {
        e.stopPropagation()
        if (!confirm('Delete this document? This cannot be undone.')) return
        setDeleting(true)
        try {
            await fetch(`/api/documents/${doc.id}`, { method: 'DELETE' })
            onDelete(doc.id)
        } catch {
            alert('Failed to delete document')
        } finally {
            setDeleting(false)
        }
    }

    return (
        <div
            className="card gradient-border"
            style={{ padding: 20, cursor: 'pointer', position: 'relative' }}
            onClick={() => router.push(`/documents/${doc.id}`)}
        >
            {/* Doc preview thumbnail */}
            <div style={{
                height: 120,
                background: 'var(--bg-secondary)',
                borderRadius: 8,
                marginBottom: 14,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '1px solid var(--border)',
                position: 'relative',
                overflow: 'hidden',
            }}>
                <div style={{
                    position: 'absolute', inset: 0, opacity: 0.06,
                    backgroundImage: 'repeating-linear-gradient(0deg, var(--border) 0px, var(--border) 1px, transparent 1px, transparent 24px)',
                }} />
                <FileText size={36} color="var(--border-bright)" />
            </div>

            {/* Title & meta */}
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 }}>
                <div style={{ minWidth: 0 }}>
                    <h3 style={{
                        fontSize: 15, fontWeight: 600, color: 'var(--text-primary)',
                        marginBottom: 6, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                    }}>
                        {doc.title}
                    </h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--text-muted)', fontSize: 12 }}>
                        <Clock size={11} />
                        {formatDate(doc.updated_at)}
                    </div>
                </div>

                {/* Menu button */}
                <div style={{ position: 'relative' }}>
                    <button
                        onClick={e => { e.stopPropagation(); setShowMenu(!showMenu) }}
                        style={{
                            background: 'none', border: 'none', cursor: 'pointer',
                            color: 'var(--text-muted)', padding: '4px', borderRadius: 6,
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                        }}
                        onMouseOver={e => {
                            e.currentTarget.style.background = 'var(--bg-card-hover)'
                            e.currentTarget.style.color = 'var(--text-primary)'
                        }}
                        onMouseOut={e => {
                            e.currentTarget.style.background = 'none'
                            e.currentTarget.style.color = 'var(--text-muted)'
                        }}
                    >
                        <MoreHorizontal size={16} />
                    </button>

                    {showMenu && (
                        <>
                            <div onClick={e => { e.stopPropagation(); setShowMenu(false) }} style={{ position: 'fixed', inset: 0, zIndex: 40 }} />
                            <div style={{
                                position: 'absolute', right: 0, top: 'calc(100% + 4px)',
                                background: 'var(--bg-card)', border: '1px solid var(--border)',
                                borderRadius: 10, zIndex: 50, minWidth: 160,
                                boxShadow: '0 8px 30px rgba(0,0,0,0.4)', overflow: 'hidden',
                            }}>
                                <button
                                    onClick={e => { e.stopPropagation(); setShowMenu(false); router.push(`/documents/${doc.id}`) }}
                                    style={{
                                        width: '100%', textAlign: 'left', display: 'flex', alignItems: 'center', gap: 10,
                                        padding: '9px 14px', background: 'none', border: 'none', cursor: 'pointer',
                                        color: 'var(--text-secondary)', fontSize: 13,
                                    }}
                                    onMouseOver={e => (e.currentTarget.style.background = 'var(--bg-card-hover)')}
                                    onMouseOut={e => (e.currentTarget.style.background = 'none')}
                                >
                                    <ExternalLink size={13} /> Open
                                </button>
                                {isOwner && (
                                    <button
                                        onClick={handleDelete}
                                        disabled={deleting}
                                        style={{
                                            width: '100%', textAlign: 'left', display: 'flex', alignItems: 'center', gap: 10,
                                            padding: '9px 14px', background: 'none', border: 'none', cursor: 'pointer',
                                            color: '#ef4444', fontSize: 13,
                                        }}
                                        onMouseOver={e => (e.currentTarget.style.background = 'rgba(239,68,68,0.08)')}
                                        onMouseOut={e => (e.currentTarget.style.background = 'none')}
                                    >
                                        <Trash2 size={13} /> {deleting ? 'Deleting…' : 'Delete'}
                                    </button>
                                )}
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    )
}
