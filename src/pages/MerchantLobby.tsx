import { useState } from 'react';
import { CheckCircle, ArrowRight, LogOut } from 'lucide-react';
import { merchants, clerks } from '../data/mockData';
import PhoneFrame from '../components/PhoneFrame';

type Phase = 'pre_auth' | 'lobby' | 'in_session' | 'switching';

export default function MerchantLobby() {
  const [phase, setPhase] = useState<Phase>('pre_auth');
  const [clerkIdx, setClerkIdx] = useState(1); // default multi-merchant
  const [activeMerchantId, setActiveMerchantId] = useState('');

  const clerk = clerks[clerkIdx];
  const clerkMerchants = merchants.filter(m => clerk.merchantIds.includes(m.id));
  const activeMerchant = merchants.find(m => m.id === activeMerchantId);

  const reset = () => { setPhase('pre_auth'); setActiveMerchantId(''); };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ fontFamily: 'Syne', fontSize: 24, fontWeight: 800, color: 'var(--text)', margin: '0 0 4px' }}>Merchant Lobby</h1>
          <p style={{ fontFamily: 'DM Mono', fontSize: 11, color: 'var(--text-muted)', margin: 0, letterSpacing: '0.03em' }}>Auth first, then select store. No merchant passwords.</p>
        </div>
        {/* Clerk switcher */}
        <div style={{ display: 'flex', background: 'var(--bg-3)', borderRadius: 8, padding: 3, border: '1px solid var(--border)', gap: 2 }}>
          {clerks.map((c, i) => (
            <button key={c.id} onClick={() => { setClerkIdx(i); reset(); }} style={{
              padding: '6px 12px', borderRadius: 6, cursor: 'pointer',
              background: clerkIdx === i ? 'var(--bg-2)' : 'transparent',
              border: clerkIdx === i ? '1px solid var(--border-2)' : '1px solid transparent',
              fontFamily: 'DM Mono', fontSize: 11,
              color: clerkIdx === i ? 'var(--green)' : 'var(--text-dim)', transition: 'all 0.15s',
            }}>
              {c.name.split(' ')[0]} ({c.merchantIds.length === 1 ? '1 store' : `${c.merchantIds.length} stores`})
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: 16 }}>
        {/* Flow steps + notes */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ fontFamily: 'DM Mono', fontSize: 9, color: 'var(--text-dim)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 4 }}>FLOW</div>

          {[
            { label: 'Clerk Authenticates', detail: 'Trusted device OR QR scan. No merchant username. No password.', phase: 'pre_auth' as Phase, action: () => setPhase('lobby') },
            { label: 'Select Merchant', detail: clerkMerchants.length === 1 ? 'Single-store clerk: auto-assigned, no lobby shown.' : `${clerkMerchants.length} merchants available. Tap to select.`, phase: 'lobby' as Phase, action: undefined },
            { label: 'Active Session', detail: 'Selling at selected store. Switch stores without re-auth.', phase: 'in_session' as Phase, action: undefined },
          ].map((s, i) => {
            const phases: Phase[] = ['pre_auth', 'lobby', 'in_session', 'switching'];
            const phaseOrder = phases.indexOf(phase);
            const stepOrder = ['pre_auth', 'lobby', 'in_session'].indexOf(s.phase);
            const isActive = phase === s.phase || (s.phase === 'in_session' && phase === 'switching');
            const isDone = phaseOrder > stepOrder;

            return (
              <div key={s.label} style={{
                padding: '12px 14px',
                background: isActive ? '#001a0a' : 'var(--bg-2)',
                border: isActive ? '1px solid var(--green)' : isDone ? '1px solid var(--green-dark)' : '1px solid var(--border)',
                borderRadius: 9, opacity: phaseOrder < stepOrder ? 0.4 : 1,
                transition: 'all 0.2s',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                  <div style={{
                    width: 22, height: 22, borderRadius: '50%', flexShrink: 0,
                    background: isDone ? 'var(--green-dark)' : isActive ? 'var(--green)' : 'var(--border-2)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: 'DM Mono', fontSize: 10, fontWeight: 700,
                    color: (isDone || isActive) ? '#000' : 'var(--text-dim)',
                  }}>
                    {isDone ? '✓' : i + 1}
                  </div>
                  <span style={{ fontFamily: 'Syne', fontSize: 13, fontWeight: 700, color: 'var(--text)' }}>{s.label}</span>
                </div>
                <div style={{ fontFamily: 'DM Mono', fontSize: 10, color: 'var(--text-dim)', lineHeight: 1.5, marginLeft: 32 }}>{s.detail}</div>
                {s.action && phase === 'pre_auth' && (
                  <button className="btn-primary" onClick={s.action} style={{ marginTop: 10, fontSize: 11, padding: '7px 14px' }}>
                    Simulate Auth Complete →
                  </button>
                )}
              </div>
            );
          })}

          {/* Key reqs */}
          <div style={{ marginTop: 4, padding: '12px 14px', background: 'var(--bg-3)', border: '1px solid var(--border)', borderRadius: 9 }}>
            <div style={{ fontFamily: 'DM Mono', fontSize: 9, color: 'var(--amber)', letterSpacing: '0.08em', marginBottom: 8 }}>KEY REQUIREMENTS — §2</div>
            {[
              'No merchant username/password in clerk flow',
              'Single-merchant clerks skip lobby — auto-assigned',
              'Mid-session switch: return to lobby, no re-auth',
              'Managers edit clerk↔merchant mapping in admin',
              'Pre-populate from 18mo+ QR sales data',
            ].map(r => (
              <div key={r} style={{ display: 'flex', gap: 6, marginBottom: 5, fontFamily: 'DM Mono', fontSize: 10, color: 'var(--text-dim)', lineHeight: 1.5 }}>
                <span style={{ color: 'var(--green)', flexShrink: 0 }}>·</span> {r}
              </div>
            ))}
          </div>
        </div>

        {/* Phone frame */}
        <PhoneFrame title="payjoy — clerk app · merchant lobby" onReset={reset} minHeight={400}>
          <div style={{ width: '100%', maxWidth: 340 }} className="fade-up">

            {phase === 'pre_auth' && (
              <div style={{ textAlign: 'center' }}>
                <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'var(--bg-3)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' }}>
                  <span style={{ fontFamily: 'DM Mono', fontSize: 20 }}>🔒</span>
                </div>
                <div style={{ fontFamily: 'DM Mono', fontSize: 11, color: 'var(--text-dim)' }}>Auth required to access lobby</div>
              </div>
            )}

            {(phase === 'lobby') && (
              <div>
                <div style={{ marginBottom: 16 }}>
                  <div style={{ fontFamily: 'Syne', fontSize: 16, fontWeight: 800, color: 'var(--text)', marginBottom: 2 }}>
                    Hi, {clerk.name.split(' ')[0]}
                  </div>
                  <div style={{ fontFamily: 'DM Mono', fontSize: 11, color: 'var(--text-muted)' }}>
                    {clerkMerchants.length === 1 ? 'Auto-assigning you to your store…' : `Authorized at ${clerkMerchants.length} stores — where today?`}
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 14 }}>
                  {clerkMerchants.map(m => (
                    <button key={m.id} onClick={() => { setActiveMerchantId(m.id); setPhase('in_session'); }} style={{
                      display: 'flex', alignItems: 'center', gap: 12, padding: '10px 14px',
                      background: 'var(--bg-3)', border: '1px solid var(--border-2)', borderRadius: 9,
                      cursor: 'pointer', textAlign: 'left', transition: 'all 0.15s',
                    }}
                      onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = m.accent; }}
                      onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--border-2)'; }}
                    >
                      <div style={{ width: 38, height: 38, borderRadius: 9, background: m.accent, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, color: '#000', flexShrink: 0 }}>{m.initials}</div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontFamily: 'Syne', fontSize: 13, fontWeight: 700, color: 'var(--text)' }}>{m.name}</div>
                        <div style={{ fontFamily: 'DM Mono', fontSize: 10, color: 'var(--text-dim)' }}>{m.location}</div>
                      </div>
                      <ArrowRight size={13} color="var(--text-dim)" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {phase === 'in_session' && activeMerchant && (
              <div>
                {/* Active banner */}
                <div style={{ padding: '10px 14px', background: 'var(--green-dim)', border: '1px solid var(--green-mid)', borderRadius: 8, display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                  <div style={{ width: 36, height: 36, borderRadius: 8, background: activeMerchant.accent, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, color: '#000', flexShrink: 0 }}>{activeMerchant.initials}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: 'Syne', fontSize: 13, fontWeight: 700, color: 'var(--text)' }}>{activeMerchant.name}</div>
                    <div style={{ fontFamily: 'DM Mono', fontSize: 10, color: 'var(--green)' }}>● ACTIVE</div>
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {['New Sale', 'View Transactions', 'Scan Device'].map(action => (
                    <div key={action} style={{ padding: '9px 12px', background: 'var(--bg-3)', border: '1px solid var(--border)', borderRadius: 7, fontFamily: 'DM Mono', fontSize: 11, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--border-2)' }} />
                      {action}
                    </div>
                  ))}
                  {clerkMerchants.length > 1 && (
                    <button onClick={() => setPhase('switching')} style={{
                      marginTop: 4, padding: '9px 12px', background: 'transparent',
                      border: '1px solid var(--border-2)', borderRadius: 7, cursor: 'pointer',
                      fontFamily: 'DM Mono', fontSize: 11, color: 'var(--text-muted)', textAlign: 'left',
                      display: 'flex', alignItems: 'center', gap: 8, transition: 'all 0.15s',
                    }}
                      onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.color = 'var(--text)'; }}
                      onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.color = 'var(--text-muted)'; }}
                    >
                      <ArrowRight size={12} /> Switch store — no re-auth
                    </button>
                  )}
                  <button onClick={reset} style={{
                    padding: '9px 12px', background: 'transparent', border: '1px solid #ef444420', borderRadius: 7, cursor: 'pointer',
                    fontFamily: 'DM Mono', fontSize: 11, color: 'var(--red)', textAlign: 'left',
                    display: 'flex', alignItems: 'center', gap: 8,
                  }}>
                    <LogOut size={12} /> Sign out
                  </button>
                </div>
              </div>
            )}

            {phase === 'switching' && (
              <div>
                <div style={{ fontFamily: 'Syne', fontSize: 16, fontWeight: 800, color: 'var(--text)', marginBottom: 4 }}>Switch Store</div>
                <div className="pill pill-green" style={{ marginBottom: 14 }}>NO RE-AUTH REQUIRED</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {clerkMerchants.map(m => (
                    <button key={m.id} onClick={() => { setActiveMerchantId(m.id); setPhase('in_session'); }} style={{
                      display: 'flex', alignItems: 'center', gap: 12, padding: '10px 14px',
                      background: m.id === activeMerchantId ? '#001a0a' : 'var(--bg-3)',
                      border: m.id === activeMerchantId ? '1px solid var(--green)' : '1px solid var(--border-2)',
                      borderRadius: 9, cursor: 'pointer', textAlign: 'left', transition: 'all 0.15s',
                    }}>
                      <div style={{ width: 34, height: 34, borderRadius: 8, background: m.accent, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, color: '#000', flexShrink: 0 }}>{m.initials}</div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontFamily: 'Syne', fontSize: 12, fontWeight: 700, color: 'var(--text)' }}>{m.name}</div>
                        <div style={{ fontFamily: 'DM Mono', fontSize: 10, color: 'var(--text-dim)' }}>{m.location}</div>
                      </div>
                      {m.id === activeMerchantId ? (
                        <span style={{ fontFamily: 'DM Mono', fontSize: 9, color: 'var(--green)' }}>CURRENT</span>
                      ) : (
                        <CheckCircle size={13} color="var(--border-2)" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </PhoneFrame>
      </div>
    </div>
  );
}
