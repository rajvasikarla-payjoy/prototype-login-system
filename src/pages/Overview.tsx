import { Link } from 'react-router-dom';
import { Users, Phone, Store, ArrowLeftRight, Shield, ArrowRight, Minus, Plus, Check } from 'lucide-react';

const modules = [
  { path: '/clerk-login',    icon: Users,          label: 'Clerk Login',    tag: '5→2 STEPS',  tagClass: 'pill-green', desc: 'Three scenarios: trusted device, QR scan, first-time selfie. Before/after comparison.' },
  { path: '/customer-auth',  icon: Phone,          label: 'Customer Auth',  tag: 'NET NEW',     tagClass: 'pill-blue',  desc: 'Trusted device, new device QR, first login selfie, WhatsApp/Google social.' },
  { path: '/merchant-lobby', icon: Store,          label: 'Merchant Lobby', tag: 'NO PASSWORDS',tagClass: 'pill-green', desc: 'Auth-first, then select store. Mid-session switching without re-auth.' },
  { path: '/phone-update',   icon: ArrowLeftRight, label: 'Phone Update',   tag: 'SELF-SERVE',  tagClass: 'pill-blue',  desc: 'National ID + selfie match → new phone OTP → account linked. No agent needed.' },
  { path: '/auth-hierarchy', icon: Shield,         label: 'Auth Hierarchy', tag: '5 LEVELS',    tagClass: 'pill-dim',   desc: 'Trusted device → QR → Selfie → Social → OTP. Unified clerk + customer model.' },
];

const removed  = ['Merchant username', 'Merchant password', 'Clerk PIN'];
const kept     = ['Selfie auth', 'Trusted device cookie', 'QR scan'];
const added    = ['Merchant lobby', 'Customer portal', 'Phone update flow'];

const decisions = [
  { q: 'Build order', a: 'Merchant lobby first (smaller delta on shipped QR login)', alt: 'Customer auth first (unblocks D2C KR)' },
  { q: 'Merchant lobby switching', a: 'Switch mid-session — return to lobby, no re-auth', alt: 'Switch requires re-login' },
  { q: 'Name masking', a: '"Maria G." (first name + last initial)', alt: '"M. Garcia" (initial + last name)' },
  { q: 'Phone update OTP', a: 'Yes — verify ownership of new number after selfie match', alt: 'No — selfie match is sufficient' },
  { q: 'Token lifetime', a: '6 months (same as QR login cookie today)', alt: '30 days (tighter, more re-auths)' },
];

export default function Overview() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>

      {/* Hero */}
      <div style={{
        background: 'var(--bg-2)',
        border: '1px solid var(--border)',
        borderRadius: 12,
        overflow: 'hidden',
      }}>
        {/* Top bar */}
        <div style={{
          background: 'linear-gradient(135deg, #001a0a 0%, #0b1a12 50%, #060d15 100%)',
          borderBottom: '1px solid var(--border)',
          padding: '28px 32px 24px',
          position: 'relative',
          overflow: 'hidden',
        }}>
          {/* Grid overlay */}
          <div style={{
            position: 'absolute', inset: 0,
            backgroundImage: 'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
            opacity: 0.4,
          }} />
          {/* Green corner accent */}
          <div style={{
            position: 'absolute', top: 0, right: 0,
            width: 200, height: 200,
            background: 'radial-gradient(circle at top right, #00C85318 0%, transparent 70%)',
          }} />

          <div style={{ position: 'relative' }}>
            <div className="pill pill-green" style={{ marginBottom: 14 }}>
              <span style={{ width: 5, height: 5, borderRadius: '50%', background: 'var(--green)', display: 'inline-block' }} />
              LOGIN BRIEF · FEB 24 2026 · PRATEEK AGARWAL
            </div>
            <h1 style={{ fontFamily: 'Syne', fontSize: 32, fontWeight: 800, color: 'var(--text)', margin: '0 0 8px', lineHeight: 1.1 }}>
              PayJoy Login System
            </h1>
            <p style={{ fontFamily: 'DM Mono', fontSize: 12, color: 'var(--text-muted)', maxWidth: 560, lineHeight: 1.7, margin: 0, letterSpacing: '0.02em' }}>
              One unified auth model for clerks and customers. Phone + selfie + trusted device
              replaces merchant credentials, clerk PINs, and adds a net-new customer portal.
            </p>
          </div>
        </div>

        {/* Stats row */}
        <div style={{ display: 'flex', borderBottom: '1px solid var(--border)' }}>
          {[
            { n: '5→2', label: 'CLERK STEPS', color: 'var(--green)' },
            { n: '0', label: 'PASSWORDS', color: 'var(--green)' },
            { n: '~0s', label: 'TRUSTED DEVICE', color: 'var(--text)' },
            { n: '~15s', label: 'FIRST SELFIE', color: 'var(--text)' },
            { n: '~5s', label: 'QR SCAN', color: 'var(--text)' },
          ].map(s => (
            <div key={s.label} className="stat-block" style={{ flex: 1 }}>
              <div className="stat-num" style={{ color: s.color }}>{s.n}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Migration delta */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', borderBottom: '1px solid var(--border)' }}>
          {[
            { label: 'REMOVED', icon: Minus, color: 'var(--red)', items: removed, bg: 'var(--red-dim)', borderColor: '#ef444430' },
            { label: 'KEPT', icon: Check, color: 'var(--blue)', items: kept, bg: 'var(--blue-dim)', borderColor: '#3b82f630' },
            { label: 'ADDED', icon: Plus, color: 'var(--green)', items: added, bg: 'var(--green-dim)', borderColor: 'var(--green-mid)' },
          ].map((col, ci) => (
            <div key={col.label} style={{ padding: '16px 20px', borderRight: ci < 2 ? '1px solid var(--border)' : 'none' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10 }}>
                <col.icon size={12} color={col.color} />
                <span style={{ fontFamily: 'DM Mono', fontSize: 10, color: col.color, letterSpacing: '0.08em', fontWeight: 500 }}>{col.label}</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {col.items.map(item => (
                  <div key={item} style={{
                    padding: '5px 10px',
                    background: col.bg,
                    border: `1px solid ${col.borderColor}`,
                    borderRadius: 6,
                    fontFamily: 'DM Mono', fontSize: 11,
                    color: col.color,
                  }}>{item}</div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Module grid */}
      <div>
        <div style={{ fontFamily: 'DM Mono', fontSize: 10, color: 'var(--text-dim)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 12 }}>
          — PROTOTYPE MODULES
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
          {modules.map(m => (
            <Link key={m.path} to={m.path} style={{ textDecoration: 'none' }}>
              <div className="card" style={{ padding: '16px', cursor: 'pointer', transition: 'all 0.2s' }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--green)';
                  (e.currentTarget as HTMLDivElement).style.background = '#001a0a';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--border)';
                  (e.currentTarget as HTMLDivElement).style.background = 'var(--bg-2)';
                }}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 10 }}>
                  <m.icon size={15} color="var(--text-muted)" />
                  <span className={`pill ${m.tagClass}`}>{m.tag}</span>
                </div>
                <div style={{ fontFamily: 'Syne', fontSize: 15, fontWeight: 700, color: 'var(--text)', marginBottom: 6 }}>{m.label}</div>
                <div style={{ fontFamily: 'DM Mono', fontSize: 11, color: 'var(--text-muted)', lineHeight: 1.7, letterSpacing: '0.02em' }}>{m.desc}</div>
                <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 5, fontFamily: 'DM Mono', fontSize: 11, color: 'var(--green)' }}>
                  Open <ArrowRight size={11} />
                </div>
              </div>
            </Link>
          ))}

          {/* Open decisions card */}
          <div className="card" style={{ padding: '16px', borderColor: '#f59e0b30', background: '#0f0b00' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 10 }}>
              <Shield size={15} color="var(--amber)" />
              <span className="pill pill-amber">5 OPEN</span>
            </div>
            <div style={{ fontFamily: 'Syne', fontSize: 15, fontWeight: 700, color: 'var(--text)', marginBottom: 10 }}>Open Decisions</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {decisions.slice(0, 3).map(d => (
                <div key={d.q} style={{ borderLeft: '2px solid #f59e0b40', paddingLeft: 8 }}>
                  <div style={{ fontFamily: 'DM Mono', fontSize: 10, color: 'var(--amber)', letterSpacing: '0.03em', marginBottom: 1 }}>{d.q}</div>
                  <div style={{ fontFamily: 'DM Mono', fontSize: 10, color: 'var(--text-muted)' }}>A: {d.a.slice(0, 45)}…</div>
                </div>
              ))}
              <div style={{ fontFamily: 'DM Mono', fontSize: 10, color: 'var(--text-dim)' }}>+2 more decisions…</div>
            </div>
          </div>
        </div>
      </div>

      {/* Key dependencies */}
      <div className="card" style={{ padding: '16px 20px' }}>
        <div style={{ fontFamily: 'DM Mono', fontSize: 10, color: 'var(--text-dim)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 14 }}>
          — KEY DEPENDENCIES
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
          {[
            { label: 'D2C 360k OKR', detail: 'Customer auth unblocks 1P optimizations. Coordinate with Paco.', tag: '2026 KR' },
            { label: 'India MVP', detail: 'Auth must meet RBI data residency. Coordinate with India Audit.', tag: 'Sep 30 2026' },
            { label: 'Identity Microservices', detail: 'Build against decoupled Persons API, not monolith. (Bia)', tag: 'BLOCKER' },
            { label: 'Clerk↔Merchant Map', detail: 'Validate accuracy from 18mo sales data before lobby rollout.', tag: 'PREREQ' },
            { label: 'QR Login Rollout', detail: 'Still scaling in CO. Merchant lobby follows full QR coverage.', tag: 'IN PROGRESS' },
            { label: 'Incode / Au10tix', detail: 'Selfie auth extends existing KYC infra. Coordinate with Bia + Raj.', tag: 'EXISTING' },
          ].map(dep => (
            <div key={dep.label} style={{ padding: '10px 12px', background: 'var(--bg-3)', borderRadius: 8, border: '1px solid var(--border)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                <span style={{ fontFamily: 'Syne', fontSize: 12, fontWeight: 600, color: 'var(--text)' }}>{dep.label}</span>
                <span className="pill pill-dim">{dep.tag}</span>
              </div>
              <div style={{ fontFamily: 'DM Mono', fontSize: 10, color: 'var(--text-dim)', lineHeight: 1.6, letterSpacing: '0.02em' }}>{dep.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
