import { useState } from 'react';
import { Smartphone, QrCode, Camera, MessageCircle, MessageSquare, ChevronDown, ChevronUp, Shield } from 'lucide-react';
import { authLevels } from '../data/mockData';

const icons = [Smartphone, QrCode, Camera, MessageCircle, MessageSquare];
const colors = ['var(--green)', 'var(--blue)', 'var(--amber)', '#a855f7', 'var(--red)'];
const dimColors = ['var(--green-dim)', 'var(--blue-dim)', 'var(--amber-dim)', '#a855f720', 'var(--red-dim)'];

const frictionLabel = ['ZERO', 'LOW', 'MEDIUM', 'HIGH', 'EXTREME'];

export default function AuthHierarchy() {
  const [expanded, setExpanded] = useState<number | null>(3);
  const [selectedRole, setSelectedRole] = useState<'all' | 'Clerk' | 'Customer'>('all');

  const filtered = authLevels.filter(l => selectedRole === 'all' || l.roles.includes(selectedRole));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ fontFamily: 'Syne', fontSize: 24, fontWeight: 800, color: 'var(--text)', margin: '0 0 4px' }}>Auth Hierarchy</h1>
          <p style={{ fontFamily: 'DM Mono', fontSize: 11, color: 'var(--text-muted)', margin: 0, letterSpacing: '0.03em' }}>5 levels, strongest → weakest. One unified model for clerks and customers.</p>
        </div>
        {/* Role filter */}
        <div style={{ display: 'flex', background: 'var(--bg-3)', borderRadius: 8, padding: 3, border: '1px solid var(--border)', gap: 2 }}>
          {(['all', 'Clerk', 'Customer'] as const).map(r => (
            <button key={r} onClick={() => setSelectedRole(r)} style={{
              padding: '6px 12px', borderRadius: 6, cursor: 'pointer',
              background: selectedRole === r ? 'var(--bg-2)' : 'transparent',
              border: selectedRole === r ? '1px solid var(--border-2)' : '1px solid transparent',
              fontFamily: 'DM Mono', fontSize: 11,
              color: selectedRole === r ? 'var(--green)' : 'var(--text-dim)', transition: 'all 0.15s',
            }}>{r === 'all' ? 'All roles' : r}</button>
          ))}
        </div>
      </div>

      {/* Key principle */}
      <div style={{
        padding: '16px 20px',
        background: 'linear-gradient(135deg, #001a0a, #060d15)',
        border: '1px solid var(--green-mid)',
        borderRadius: 10,
        display: 'flex', alignItems: 'flex-start', gap: 12,
        boxShadow: '0 0 24px var(--green-dim)',
      }}>
        <Shield size={18} color="var(--green)" style={{ flexShrink: 0, marginTop: 1 }} />
        <div>
          <div style={{ fontFamily: 'Syne', fontSize: 14, fontWeight: 700, color: 'var(--text)', marginBottom: 6 }}>Key Principle</div>
          <div style={{ fontFamily: 'DM Mono', fontSize: 11, color: 'var(--text-muted)', lineHeight: 1.7, letterSpacing: '0.02em' }}>
            Once you have a trusted device, you should <span style={{ color: 'var(--green)', fontWeight: 700 }}>never need to take a selfie again</span> — just scan a QR code
            from that device to authenticate on any new device. Selfie is only for bootstrapping (first-ever login or when all trusted devices are lost).
          </div>
        </div>
      </div>

      {/* Selfie vs OTP */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
        {[
          { label: 'SMS OTP WEAKNESSES', color: 'var(--red)', bg: 'var(--red-dim)', border: '#ef444430', items: ['SIM swapping attacks', '~95% delivery rate in MX/BR', 'Heavy phone number churn', 'Can be phished or shared'] },
          { label: 'SELFIE ADVANTAGES', color: 'var(--green)', bg: 'var(--green-dim)', border: 'var(--green-mid)', items: ["Can't be SIM-swapped", "Can't be phished or shared", 'Infra already exists (Incode/Au10tix)', 'KYC reference photo already on file'] },
          { label: 'MARKET CONTEXT', color: 'var(--blue)', bg: 'var(--blue-dim)', border: '#3b82f630', items: ['India: RBI data residency req.', 'MX/BR: WhatsApp preferred', 'All markets: local SMS carriers', 'Market-specific social login prefs'] },
        ].map(col => (
          <div key={col.label} style={{ padding: '12px 14px', background: col.bg, border: `1px solid ${col.border}`, borderRadius: 9 }}>
            <div style={{ fontFamily: 'DM Mono', fontSize: 9, color: col.color, letterSpacing: '0.1em', marginBottom: 10 }}>{col.label}</div>
            {col.items.map(item => (
              <div key={item} style={{ display: 'flex', gap: 6, marginBottom: 5, fontFamily: 'DM Mono', fontSize: 10, color: col.color, lineHeight: 1.5 }}>
                <span style={{ flexShrink: 0 }}>·</span> {item}
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Levels */}
      <div>
        <div style={{ fontFamily: 'DM Mono', fontSize: 9, color: 'var(--text-dim)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 10 }}>— AUTHENTICATION LEVELS</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {filtered.map(level => {
            const Icon = icons[level.rank - 1];
            const color = colors[level.rank - 1];
            const dimBg = dimColors[level.rank - 1];
            const isOpen = expanded === level.rank;

            return (
              <div key={level.rank} style={{
                background: isOpen ? '#000d05' : 'var(--bg-2)',
                border: isOpen ? `1px solid ${color}` : '1px solid var(--border)',
                borderRadius: 9,
                overflow: 'hidden',
                transition: 'all 0.2s',
                boxShadow: isOpen ? `0 0 16px ${dimBg}` : 'none',
              }}>
                <button onClick={() => setExpanded(isOpen ? null : level.rank)} style={{
                  width: '100%', display: 'flex', alignItems: 'center', gap: 14, padding: '12px 16px',
                  background: 'transparent', border: 'none', cursor: 'pointer', textAlign: 'left',
                }}>
                  {/* Rank + icon */}
                  <div style={{
                    width: 36, height: 36, borderRadius: 9, flexShrink: 0,
                    background: dimBg, border: `1px solid ${color}40`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Icon size={16} color={color} />
                  </div>

                  {/* Label */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 2 }}>
                      <span style={{ fontFamily: 'DM Mono', fontSize: 10, color: 'var(--text-dim)' }}>#{level.rank}</span>
                      <span style={{ fontFamily: 'Syne', fontSize: 14, fontWeight: 700, color: 'var(--text)' }}>{level.label}</span>
                      <span className="pill" style={{ background: dimBg, color: color, border: `1px solid ${color}40`, fontSize: 9 }}>
                        {level.friction}
                      </span>
                    </div>
                    <div style={{ fontFamily: 'DM Mono', fontSize: 10, color: 'var(--text-dim)', letterSpacing: '0.02em' }}>{level.when}</div>
                  </div>

                  {/* Friction bar */}
                  <div style={{ display: 'flex', gap: 3, marginRight: 8 }}>
                    {[0, 1, 2, 3].map(i => (
                      <div key={i} style={{
                        width: 10, height: 10, borderRadius: 2,
                        background: i < level.frictionScore ? color : 'var(--border-2)',
                        transition: 'background 0.2s',
                      }} />
                    ))}
                  </div>

                  {/* Roles */}
                  <div style={{ display: 'flex', gap: 4 }}>
                    {level.roles.map(r => (
                      <span key={r} className="pill pill-dim" style={{ fontSize: 9 }}>{r}</span>
                    ))}
                  </div>

                  {isOpen ? <ChevronUp size={14} color="var(--text-dim)" /> : <ChevronDown size={14} color="var(--text-dim)" />}
                </button>

                {isOpen && (
                  <div style={{ padding: '0 16px 16px', borderTop: '1px solid var(--border)', paddingTop: 14 }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
                      {[
                        { label: 'HOW IT WORKS', content: level.how },
                        { label: 'TRADEOFF', content: level.tradeoff },
                        { label: 'FRICTION LEVEL', content: null },
                      ].map((col, i) => (
                        <div key={i}>
                          <div style={{ fontFamily: 'DM Mono', fontSize: 9, color: 'var(--text-dim)', letterSpacing: '0.1em', marginBottom: 8 }}>{col.label}</div>
                          {col.content ? (
                            <div style={{ fontFamily: 'DM Mono', fontSize: 11, color: 'var(--text-muted)', lineHeight: 1.7, letterSpacing: '0.02em' }}>{col.content}</div>
                          ) : (
                            <div>
                              <div style={{ fontFamily: 'Syne', fontSize: 20, fontWeight: 800, color, marginBottom: 6 }}>{frictionLabel[level.frictionScore]}</div>
                              <div style={{ display: 'flex', gap: 4 }}>
                                {[0, 1, 2, 3].map(i => (
                                  <div key={i} style={{ flex: 1, height: 6, borderRadius: 3, background: i < level.frictionScore ? color : 'var(--border-2)' }} />
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
