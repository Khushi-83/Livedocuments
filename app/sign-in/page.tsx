'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase'
import { FileText, Video, Zap, Shield, ArrowRight, Loader2 } from 'lucide-react'

export default function SignInPage() {
    const [loading, setLoading] = useState(false)
    const supabase = createClient()

    const handleGoogleSignIn = async () => {
        setLoading(true)
        await supabase.auth.signInWithOAuth({
            provider: 'google',
            options: {
                redirectTo: `${window.location.origin}/auth/callback`,
            },
        })
    }

    return (
        <div style={{ minHeight: '100vh', display: 'flex', background: 'var(--bg-primary)' }}>
            {/* Left panel */}
            <div style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                padding: '60px 40px',
                position: 'relative',
                overflow: 'hidden',
            }}>
                {/* Background decoration */}
                <div style={{
                    position: 'absolute',
                    top: '20%',
                    left: '10%',
                    width: '400px',
                    height: '400px',
                    background: 'radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)',
                    pointerEvents: 'none',
                }} />
                <div style={{
                    position: 'absolute',
                    bottom: '10%',
                    right: '5%',
                    width: '300px',
                    height: '300px',
                    background: 'radial-gradient(circle, rgba(139,92,246,0.1) 0%, transparent 70%)',
                    pointerEvents: 'none',
                }} />

                <div style={{ width: '100%', maxWidth: 440, position: 'relative', zIndex: 1 }}>
                    {/* Logo */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 48 }}>
                        <div style={{
                            width: 44,
                            height: 44,
                            borderRadius: 12,
                            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: '0 0 20px rgba(99,102,241,0.4)',
                        }}>
                            <FileText size={22} color="white" />
                        </div>
                        <span style={{ fontSize: 22, fontWeight: 800, color: 'var(--text-primary)' }}>LiveDocs</span>
                    </div>

                    <h1 style={{ fontSize: 32, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 12 }}>
                        Welcome back
                    </h1>
                    <p style={{ color: 'var(--text-secondary)', fontSize: 16, marginBottom: 40 }}>
                        Sign in to continue collaborating in real time.
                    </p>

                    {/* Google Sign In */}
                    <button
                        onClick={handleGoogleSignIn}
                        disabled={loading}
                        style={{
                            width: '100%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: 12,
                            padding: '14px 24px',
                            borderRadius: 12,
                            background: loading ? 'var(--bg-card)' : 'white',
                            color: '#1a1a2e',
                            fontWeight: 600,
                            fontSize: 16,
                            border: 'none',
                            cursor: loading ? 'not-allowed' : 'pointer',
                            transition: 'all 0.2s ease',
                            boxShadow: loading ? 'none' : '0 4px 20px rgba(255,255,255,0.15)',
                        }}
                        onMouseOver={(e) => {
                            if (!loading) (e.target as HTMLButtonElement).style.transform = 'translateY(-1px)'
                        }}
                        onMouseOut={(e) => {
                            (e.target as HTMLButtonElement).style.transform = 'translateY(0)'
                        }}
                    >
                        {loading ? (
                            <Loader2 size={20} style={{ animation: 'spin 1s linear infinite', color: 'var(--text-secondary)' }} />
                        ) : (
                            <svg width="20" height="20" viewBox="0 0 24 24">
                                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                            </svg>
                        )}
                        {loading ? 'Redirecting…' : 'Continue with Google'}
                    </button>

                    <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: 13, marginTop: 24 }}>
                        By signing in you agree to our{' '}
                        <span style={{ color: 'var(--accent)', cursor: 'pointer' }}>Terms</span> and{' '}
                        <span style={{ color: 'var(--accent)', cursor: 'pointer' }}>Privacy Policy</span>
                    </p>
                </div>
            </div>

            {/* Right panel – feature highlights */}
            <div style={{
                width: 480,
                background: 'var(--bg-secondary)',
                borderLeft: '1px solid var(--border)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                padding: '60px 50px',
            }}>
                <div style={{ marginBottom: 48 }}>
                    <div className="badge badge-accent" style={{ marginBottom: 16 }}>
                        ✨ All-in-one workspace
                    </div>
                    <h2 style={{ fontSize: 26, fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.4, marginBottom: 12 }}>
                        Edit together,<br />meet together.
                    </h2>
                    <p style={{ color: 'var(--text-secondary)', fontSize: 15, lineHeight: 1.7 }}>
                        Real-time document collaboration and HD video conferencing — all in a single, beautiful interface.
                    </p>
                </div>

                {[
                    { icon: <FileText size={18} />, label: 'Real-time editing', desc: 'See changes instantly with live cursors' },
                    { icon: <Video size={18} />, label: 'HD video calls', desc: 'Crystal-clear audio and video with WebRTC' },
                    { icon: <Zap size={18} />, label: 'Auto-save & history', desc: 'Never lose work with version rollback' },
                    { icon: <Shield size={18} />, label: 'End-to-end encrypted', desc: 'Your documents and calls are secure' },
                ].map((feature, i) => (
                    <div key={i} style={{
                        display: 'flex',
                        gap: 16,
                        marginBottom: 24,
                        padding: '16px',
                        borderRadius: 12,
                        background: 'var(--bg-card)',
                        border: '1px solid var(--border)',
                    }}>
                        <div style={{
                            width: 38,
                            height: 38,
                            borderRadius: 10,
                            background: 'rgba(99,102,241,0.15)',
                            border: '1px solid rgba(99,102,241,0.3)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: '#a5b4fc',
                            flexShrink: 0,
                        }}>
                            {feature.icon}
                        </div>
                        <div>
                            <div style={{ fontWeight: 600, fontSize: 14, color: 'var(--text-primary)', marginBottom: 2 }}>
                                {feature.label}
                            </div>
                            <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{feature.desc}</div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
