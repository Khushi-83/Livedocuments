import Link from 'next/link'
import { FileText, Video, Zap, Shield, Users, Globe, ArrowRight, Check } from 'lucide-react'

export default function LandingPage() {
  return (
    <div style={{ background: 'var(--bg-primary)', minHeight: '100vh', overflowX: 'hidden' }}>
      {/* Header */}
      <header style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        borderBottom: '1px solid var(--border)',
        background: 'rgba(10,10,15,0.85)',
        backdropFilter: 'blur(20px)',
      }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 15px rgba(99,102,241,0.4)' }}>
              <FileText size={18} color="white" />
            </div>
            <span style={{ fontSize: 18, fontWeight: 800, color: 'var(--text-primary)' }}>LiveDocs</span>
          </div>
          <nav style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Link href="/sign-in" className="btn-ghost">Sign in</Link>
            <Link href="/sign-in" className="btn-primary" style={{ padding: '8px 18px' }}>
              Get started <ArrowRight size={14} />
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section style={{ paddingTop: 160, paddingBottom: 100, textAlign: 'center', position: 'relative' }}>
        {/* Background glows */}
        <div style={{ position: 'absolute', top: '10%', left: '50%', transform: 'translateX(-50%)', width: 700, height: 400, background: 'radial-gradient(ellipse, rgba(99,102,241,0.15) 0%, transparent 70%)', pointerEvents: 'none' }} />

        <div style={{ maxWidth: 800, margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 1 }}>
          <div className="badge badge-accent animate-fade-in" style={{ marginBottom: 24, display: 'inline-flex' }}>
            🚀 Real-time collaboration + HD video
          </div>

          <h1 style={{ fontSize: 'clamp(40px, 6vw, 72px)', fontWeight: 900, lineHeight: 1.1, marginBottom: 24, color: 'var(--text-primary)' }}>
            Documents that work{' '}
            <span className="gradient-text">as fast as you think.</span>
          </h1>

          <p style={{ fontSize: 20, color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: 48, maxWidth: 600, margin: '0 auto 48px' }}>
            LiveDocs combines real-time collaborative editing with built-in HD video conferencing — so your team can write, review, and discuss without switching apps.
          </p>

          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/sign-in" className="btn-primary" style={{ padding: '14px 28px', fontSize: 16, borderRadius: 12 }}>
              Start for free <ArrowRight size={16} />
            </Link>
            <Link href="/sign-in" className="btn-secondary" style={{ padding: '14px 28px', fontSize: 16, borderRadius: 12 }}>
              <Video size={16} /> Watch demo
            </Link>
          </div>

          <p style={{ marginTop: 20, color: 'var(--text-muted)', fontSize: 14 }}>
            No credit card required · Free plan available
          </p>
        </div>
      </section>

      {/* Features grid */}
      <section style={{ padding: '80px 24px', maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 60 }}>
          <h2 style={{ fontSize: 40, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 12 }}>
            Everything your team needs
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: 18 }}>Built for modern teams that move fast.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 24 }}>
          {[
            { icon: <FileText size={24} />, title: '✏️ Real-time editing', desc: 'Multiple users editing simultaneously with live cursor positions, presence indicators, and instant sync.' },
            { icon: <Video size={24} />, title: '📹 HD video conferencing', desc: 'Crystal-clear WebRTC video and audio with screen sharing — all inside the document view.' },
            { icon: <Zap size={24} />, title: '⚡ Auto-save & history', desc: 'Every keystroke is saved. Roll back to any version with a single click.' },
            { icon: <Shield size={24} />, title: '🔒 End-to-end encryption', desc: 'Your documents and video calls are encrypted. Secure by default.' },
            { icon: <Users size={24} />, title: '👥 Granular permissions', desc: 'Share with viewer or editor access. Control exactly who can see and edit.' },
            { icon: <Globe size={24} />, title: '🌍 Works everywhere', desc: 'Fully responsive on desktop, tablet, and mobile. Access your docs from anywhere.' },
          ].map((f, i) => (
            <div key={i} className="card" style={{ padding: 28 }}>
              <div style={{ width: 48, height: 48, borderRadius: 14, background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#a5b4fc', marginBottom: 20 }}>
                {f.icon}
              </div>
              <h3 style={{ fontSize: 18, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 10 }}>{f.title}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: 15, lineHeight: 1.7 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing section */}
      <section style={{ padding: '80px 24px', maxWidth: 1000, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 60 }}>
          <h2 style={{ fontSize: 40, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 12 }}>Simple pricing</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: 18 }}>No surprises. Cancel anytime.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
          {[
            {
              name: 'Free', price: '$0', period: '/month', highlight: false,
              features: ['Up to 5 documents', '3 collaborators per doc', 'Video calls up to 30 min', '1 GB storage'],
            },
            {
              name: 'Pro', price: '$12', period: '/month', highlight: true,
              features: ['Unlimited documents', 'Unlimited collaborators', 'Unlimited video calls', '50 GB storage', 'Version history', 'Priority support'],
            },
            {
              name: 'Team', price: '$49', period: '/month', highlight: false,
              features: ['Everything in Pro', 'Team workspace', 'Admin controls', 'SSO / SAML', '500 GB storage', 'SLA guarantee'],
            },
          ].map((plan, i) => (
            <div key={i} style={{
              background: plan.highlight ? 'linear-gradient(135deg, rgba(99,102,241,0.15), rgba(139,92,246,0.1))' : 'var(--bg-card)',
              border: plan.highlight ? '1px solid rgba(99,102,241,0.5)' : '1px solid var(--border)',
              borderRadius: 16, padding: 32,
              boxShadow: plan.highlight ? '0 0 40px rgba(99,102,241,0.2)' : 'none',
              position: 'relative',
            }}>
              {plan.highlight && (
                <div className="badge badge-accent" style={{ position: 'absolute', top: -12, left: '50%', transform: 'translateX(-50%)', whiteSpace: 'nowrap' }}>
                  Most Popular
                </div>
              )}
              <div style={{ marginBottom: 24 }}>
                <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 8 }}>{plan.name}</div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
                  <span style={{ fontSize: 40, fontWeight: 800, color: 'var(--text-primary)' }}>{plan.price}</span>
                  <span style={{ color: 'var(--text-muted)', fontSize: 14 }}>{plan.period}</span>
                </div>
              </div>
              <ul style={{ listStyle: 'none', marginBottom: 28 }}>
                {plan.features.map((feat, j) => (
                  <li key={j} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12, color: 'var(--text-secondary)', fontSize: 14 }}>
                    <Check size={16} color="#22c55e" style={{ flexShrink: 0 }} /> {feat}
                  </li>
                ))}
              </ul>
              <Link href="/sign-in" className={plan.highlight ? 'btn-primary' : 'btn-secondary'} style={{ width: '100%', justifyContent: 'center', display: 'flex', borderRadius: 10 }}>
                Get started
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '80px 24px', textAlign: 'center' }}>
        <div style={{ maxWidth: 600, margin: '0 auto', padding: 60, background: 'linear-gradient(135deg, rgba(99,102,241,0.1), rgba(139,92,246,0.08))', border: '1px solid rgba(99,102,241,0.3)', borderRadius: 24 }}>
          <h2 style={{ fontSize: 36, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 16 }}>
            Ready to collaborate?
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: 18, marginBottom: 32 }}>
            Join thousands of teams who use LiveDocs to work smarter.
          </p>
          <Link href="/sign-in" className="btn-primary" style={{ padding: '14px 32px', fontSize: 16, borderRadius: 12 }}>
            Get started for free <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid var(--border)', padding: '32px 24px', textAlign: 'center', color: 'var(--text-muted)', fontSize: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, marginBottom: 12 }}>
          <div style={{ width: 28, height: 28, borderRadius: 8, background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <FileText size={14} color="white" />
          </div>
          <span style={{ fontWeight: 700, color: 'var(--text-secondary)' }}>LiveDocs</span>
        </div>
        <p>© 2026 LiveDocs. All rights reserved.</p>
      </footer>
    </div>
  )
}
