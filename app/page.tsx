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
      <section style={{ paddingTop: 180, paddingBottom: 100, textAlign: 'center', position: 'relative' }}>
        {/* Background glows */}
        <div style={{ position: 'absolute', top: '5%', left: '50%', transform: 'translateX(-50%)', width: 800, height: 500, background: 'radial-gradient(ellipse, rgba(99,102,241,0.12) 0%, transparent 70%)', pointerEvents: 'none' }} />

        <div style={{ maxWidth: 900, margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 1 }}>
          <div className="badge badge-accent animate-fade-in" style={{ marginBottom: 32, padding: '6px 14px', letterSpacing: '0.02em' }}>
            🚀 Real-time collaboration + HD video
          </div>

          <h1 style={{ fontSize: 'clamp(44px, 7vw, 84px)', fontWeight: 900, lineHeight: 1.05, marginBottom: 28, letterSpacing: '-0.04em', color: 'var(--text-primary)' }}>
            Documents that work{' '}
            <span className="gradient-text">as fast as you think.</span>
          </h1>

          <p style={{ fontSize: 20, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 56, maxWidth: 640, margin: '0 auto 56px' }}>
            LiveDocs combines real-time collaborative editing with built-in HD video conferencing — so your team can write, review, and discuss without switching apps.
          </p>

          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/sign-in" className="btn-primary" style={{ padding: '16px 32px', fontSize: 16 }}>
              Start for free <ArrowRight size={18} />
            </Link>
            <Link href="/sign-in" className="btn-secondary" style={{ padding: '16px 32px', fontSize: 16 }}>
              <Video size={18} /> Watch demo
            </Link>
          </div>

          <div style={{ marginTop: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24, opacity: 0.6 }}>
            <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>Trusted by fast-moving teams</div>
          </div>
        </div>
      </section>

      {/* Features grid */}
      <section style={{ padding: '100px 24px', maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <h2 style={{ fontSize: 'clamp(32px, 5vw, 48px)', fontWeight: 800, color: 'var(--text-primary)', marginBottom: 16, letterSpacing: '-0.02em' }}>
            Everything your team needs
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: 18, maxWidth: 600, margin: '0 auto' }}>Built for modern teams that move fast and demand the best-in-class tools.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 32 }}>
          {[
            { icon: <FileText size={24} />, title: 'Real-time editing', desc: 'Multiple users editing simultaneously with live cursor positions, presence indicators, and instant sync.' },
            { icon: <Video size={24} />, title: 'HD video conferencing', desc: 'Crystal-clear WebRTC video and audio with screen sharing — all inside the document view.' },
            { icon: <Zap size={24} />, title: 'Auto-save & history', desc: 'Every keystroke is saved. Roll back to any version with a single click.' },
            { icon: <Shield size={24} />, title: 'Secure by default', desc: 'Your documents and video calls are encrypted. We prioritize your privacy and security.' },
            { icon: <Users size={24} />, title: 'Granular permissions', desc: 'Share with viewer or editor access. Control exactly who can see and edit your documents.' },
            { icon: <Globe size={24} />, title: 'Works everywhere', desc: 'Fully responsive on desktop, tablet, and mobile. Access your docs from anywhere in the world.' },
          ].map((f, i) => (
            <div key={i} className="card" style={{ padding: 32, display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div style={{ width: 48, height: 48, borderRadius: 12, background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#818cf8' }}>
                {f.icon}
              </div>
              <div>
                <h3 style={{ fontSize: 20, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 12 }}>{f.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: 15, lineHeight: 1.6 }}>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing section */}
      <section style={{ padding: '100px 24px', maxWidth: 1000, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <h2 style={{ fontSize: 'clamp(32px, 5vw, 48px)', fontWeight: 800, color: 'var(--text-primary)', marginBottom: 16, letterSpacing: '-0.02em' }}>Simple pricing</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: 18 }}>No surprises. Cancel anytime.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 32 }}>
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
              background: plan.highlight ? 'linear-gradient(180deg, rgba(99,102,241,0.05) 0%, rgba(139,92,246,0.03) 100%)' : 'var(--bg-card)',
              border: plan.highlight ? '1px solid rgba(99,102,241,0.3)' : '1px solid var(--border)',
              borderRadius: 20, padding: 40,
              boxShadow: plan.highlight ? '0 20px 40px -12px rgba(99,102,241,0.15)' : 'none',
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
            }}>
              {plan.highlight && (
                <div className="badge badge-accent" style={{ position: 'absolute', top: -14, left: '50%', transform: 'translateX(-50%)', whiteSpace: 'nowrap', padding: '6px 16px', fontWeight: 600 }}>
                  Most Popular
                </div>
              )}
              <div style={{ marginBottom: 32 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: plan.highlight ? 'var(--accent)' : 'var(--text-secondary)', marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{plan.name}</div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
                  <span style={{ fontSize: 44, fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>{plan.price}</span>
                  <span style={{ color: 'var(--text-muted)', fontSize: 16 }}>{plan.period}</span>
                </div>
              </div>
              <ul style={{ listStyle: 'none', marginBottom: 40, flex: 1 }}>
                {plan.features.map((feat, j) => (
                  <li key={j} style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16, color: 'var(--text-secondary)', fontSize: 15 }}>
                    <Check size={18} color="var(--success)" style={{ flexShrink: 0 }} /> {feat}
                  </li>
                ))}
              </ul>
              <Link href="/sign-in" className={plan.highlight ? 'btn-primary' : 'btn-secondary'} style={{ width: '100%', padding: '14px', fontSize: 16 }}>
                Get started
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '100px 24px', textAlign: 'center' }}>
        <div style={{ maxWidth: 800, margin: '0 auto', padding: '80px 40px', background: 'linear-gradient(135deg, rgba(99,102,241,0.05) 0%, rgba(139,92,246,0.03) 100%)', border: '1px solid rgba(99,102,241,0.2)', borderRadius: 32, position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', background: 'linear-gradient(90deg, transparent, rgba(99,102,241,0.3), transparent)' }} />
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 800, color: 'var(--text-primary)', marginBottom: 20, letterSpacing: '-0.02em' }}>
            Ready to collaborate?
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: 19, marginBottom: 40, maxWidth: 500, margin: '0 auto 40px', lineHeight: 1.6 }}>
            Join thousands of teams who use LiveDocs to work faster and stay connected.
          </p>
          <Link href="/sign-in" className="btn-primary" style={{ padding: '16px 40px', fontSize: 16 }}>
            Get started for free <ArrowRight size={18} />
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
