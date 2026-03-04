import { ReactNode } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { LayoutGrid, Users, Phone, Store, ArrowLeftRight, Shield, AlertTriangle } from 'lucide-react';

const nav = [
  { path: '/',               label: 'Overview',       icon: LayoutGrid },
  { path: '/clerk-login',    label: 'Clerk Login',    icon: Users },
  { path: '/customer-auth',  label: 'Customer Auth',  icon: Phone },
  { path: '/merchant-lobby', label: 'Merchant Lobby', icon: Store },
  { path: '/phone-update',   label: 'Phone Update',   icon: ArrowLeftRight },
  { path: '/auth-hierarchy', label: 'Auth Hierarchy', icon: Shield },
];

export default function Layout({ children }: { children: ReactNode }) {
  const loc = useLocation();

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg)' }}>
      {/* Sidebar */}
      <aside style={{
        width: 220,
        flexShrink: 0,
        background: 'var(--bg-2)',
        borderRight: '1px solid var(--border)',
        display: 'flex',
        flexDirection: 'column',
        position: 'fixed',
        top: 0,
        bottom: 0,
        left: 0,
        zIndex: 100,
      }}>
        {/* Logo */}
        <div style={{ padding: '20px 20px 16px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 30, height: 30,
              background: 'var(--green)',
              borderRadius: 8,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
            }}>
              <span style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 11, color: '#000' }}>PJ</span>
            </div>
            <div>
              <div style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: 13, color: 'var(--text)', lineHeight: 1.2 }}>Login System</div>
              <div style={{ fontSize: 10, color: 'var(--text-dim)', fontFamily: 'DM Mono', letterSpacing: '0.04em' }}>PROTOTYPE</div>
            </div>
          </div>
        </div>

        {/* Nav items */}
        <nav style={{ flex: 1, padding: '12px 10px', display: 'flex', flexDirection: 'column', gap: 2 }}>
          {nav.map(({ path, label, icon: Icon }) => {
            const active = loc.pathname === path;
            return (
              <NavLink
                key={path}
                to={path}
                style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  padding: '8px 10px',
                  borderRadius: 7,
                  textDecoration: 'none',
                  fontFamily: 'DM Mono',
                  fontSize: 12,
                  fontWeight: active ? 500 : 400,
                  color: active ? 'var(--green)' : 'var(--text-muted)',
                  background: active ? 'var(--green-dim)' : 'transparent',
                  border: active ? '1px solid var(--green-mid)' : '1px solid transparent',
                  transition: 'all 0.15s',
                  letterSpacing: '0.02em',
                }}
              >
                <Icon size={14} />
                {label}
              </NavLink>
            );
          })}
        </nav>

        {/* PRD ref */}
        <div style={{ padding: '12px 16px', borderTop: '1px solid var(--border)', fontSize: 10, color: 'var(--text-dim)', fontFamily: 'DM Mono', lineHeight: 1.6, letterSpacing: '0.03em' }}>
          <div>SRC: Login Brief</div>
          <div>BY: Prateek Agarwal</div>
          <div>DATE: Feb 24, 2026</div>
        </div>
      </aside>

      {/* Main */}
      <div style={{ marginLeft: 220, flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Prototype banner */}
        <div style={{
          background: '#1a1200',
          borderBottom: '1px solid #f59e0b40',
          padding: '7px 24px',
          display: 'flex', alignItems: 'center', gap: 8,
          position: 'sticky', top: 0, zIndex: 50,
        }}>
          <AlertTriangle size={12} color="var(--amber)" />
          <span style={{ fontFamily: 'DM Mono', fontSize: 11, color: 'var(--amber)', letterSpacing: '0.04em' }}>
            PROTOTYPE — Not production code · Built from Login Brief (Feb 24, 2026) · All data is mock
          </span>
        </div>

        <main style={{ flex: 1, padding: '28px 32px', maxWidth: 1200 }}>
          {children}
        </main>
      </div>
    </div>
  );
}
