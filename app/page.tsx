"use client";

import Link from "next/link";

export default function Home() {
  return (
    <>
      <header style={{ borderBottom: '1px solid var(--border)', background: 'var(--surface)' }}>
        <div className="container flex items-center justify-between" style={{ height: '72px' }}>
          <div className="font-display font-weight-600" style={{ fontSize: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--accent)' }}>
              <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
            </svg>
            AutoApply AI
          </div>
          <div className="flex gap-4">
            <Link href="/dashboard" className="btn-secondary flex items-center">Log in</Link>
            <Link href="/profile" className="btn-primary flex items-center">Start Free Trial</Link>
          </div>
        </div>
      </header>

      <section className="hero" style={{
        padding: '120px 0 80px',
        textAlign: 'center',
        background: 'linear-gradient(180deg, var(--surface) 0%, var(--bg) 100%)'
      }}>
        <div className="container">
          <h1 style={{
            fontSize: 'clamp(40px, 6vw, 64px)',
            maxWidth: '800px',
            margin: '0 auto 24px'
          }}>
            Your personal AI career agent.
          </h1>
          <p style={{
            fontSize: '20px',
            color: 'var(--muted)',
            maxWidth: '600px',
            margin: '0 auto 40px'
          }}>
            Upload your resume once. Six specialized AI agents scout, tailor, and apply to jobs on your behalf across India and the globe.
          </p>
          <div className="hero-actions" style={{
            display: 'flex',
            gap: '16px',
            justifyContent: 'center'
          }}>
            <Link href="/profile" className="btn-primary" style={{ fontSize: '16px', padding: '12px 24px' }}>
              Upload Resume &rarr;
            </Link>
          </div>
        </div>
      </section>

      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        <div className="preview-frame" style={{
          maxWidth: '1000px',
          margin: '0 auto',
          borderRadius: '16px',
          overflow: 'hidden',
          border: '1px solid var(--border)',
          boxShadow: '0 20px 40px rgba(0,0,0,0.05)',
          position: 'relative',
          marginTop: '-40px',
          background: 'var(--surface)'
        }}>
          <div style={{
            background: 'var(--bg)',
            padding: '12px 16px',
            borderBottom: '1px solid var(--border)',
            display: 'flex',
            gap: '8px'
          }}>
            <div className="dot" style={{ width: '12px', height: '12px', borderRadius: '50%', background: 'var(--border)' }}></div>
            <div className="dot" style={{ width: '12px', height: '12px', borderRadius: '50%', background: 'var(--border)' }}></div>
            <div className="dot" style={{ width: '12px', height: '12px', borderRadius: '50%', background: 'var(--border)' }}></div>
          </div>
          <iframe src="/dashboard-preview" width="100%" height="600" style={{ border: 'none', display: 'block' }}></iframe>
        </div>
      </div>

      <section className="features" style={{ padding: '80px 0' }}>
        <div className="container">
          <div className="feature-grid" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '32px'
          }}>
            <div>
              <div className="feature-icon" style={{
                width: '48px',
                height: '48px',
                borderRadius: '12px',
                background: 'color-mix(in oklch, var(--accent) 10%, transparent)',
                color: 'var(--accent)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '24px'
              }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
                </svg>
              </div>
              <h3 className="mb-4">Multi-portal Scouting</h3>
              <p className="color-muted">Automatically ranks jobs from LinkedIn, Naukri, Indeed, and more based on your unique profile.</p>
            </div>
            <div>
              <div className="feature-icon" style={{
                width: '48px',
                height: '48px',
                borderRadius: '12px',
                background: 'color-mix(in oklch, var(--accent) 10%, transparent)',
                color: 'var(--accent)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '24px'
              }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                  <polyline points="14 2 14 8 20 8"/>
                  <line x1="16" y1="13" x2="8" y2="13"/>
                  <line x1="16" y1="17" x2="8" y2="17"/>
                  <polyline points="10 9 9 9 8 9"/>
                </svg>
              </div>
              <h3 className="mb-4">Resume Enrichment</h3>
              <p className="color-muted">Tailors your resume and writes specific cover letters for every single application to beat ATS.</p>
            </div>
            <div>
              <div className="feature-icon" style={{
                width: '48px',
                height: '48px',
                borderRadius: '12px',
                background: 'color-mix(in oklch, var(--accent) 10%, transparent)',
                color: 'var(--accent)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '24px'
              }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                </svg>
              </div>
              <h3 className="mb-4">Secure Automation</h3>
              <p className="color-muted">Your credentials stay in a zero-knowledge vault. Agents apply securely while enforcing skip-lists.</p>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        @media (max-width: 768px) {
          .feature-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </>
  );
}
