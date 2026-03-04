import { useState } from 'react';
import { CheckCircle, MessageCircle, Chrome } from 'lucide-react';
import { customers } from '../data/mockData';
import { FlowStep } from '../types';
import PhoneFrame from '../components/PhoneFrame';
import SelfieCapture from '../components/SelfieCapture';

type ScenarioId = 'trusted' | 'new_device' | 'first' | 'social';
interface Scenario { id: ScenarioId; label: string; badge: string; badgeClass: string; steps: FlowStep[]; desc: string }

const scenarios: Scenario[] = [
  { id: 'trusted',    label: 'Trusted Device', badge: '~0 SEC',  badgeClass: 'pill-green', steps: ['success'],                                        desc: 'Auto-login via device token. Zero friction.' },
  { id: 'new_device', label: 'New Device',     badge: '~5 SEC',  badgeClass: 'pill-blue',  steps: ['qr_scan', 'success'],                             desc: 'QR scan from trusted device.' },
  { id: 'first',      label: 'First Login',    badge: '~15 SEC', badgeClass: 'pill-amber', steps: ['phone', 'name_confirm', 'selfie', 'success'],      desc: 'Phone + selfie match vs. KYC.' },
  { id: 'social',     label: 'Social Login',   badge: 'LOW',     badgeClass: 'pill-dim',   steps: ['social_choice', 'success'],                       desc: 'WhatsApp or Google — no selfie, no OTP.' },
];

const cu = customers[0];

export default function CustomerAuth() {
  const [scenarioId, setScenarioId] = useState<ScenarioId>('first');
  const [stepIdx, setStepIdx] = useState(0);
  const [phone, setPhone] = useState('');
  const [selfieOk, setSelfieOk] = useState(false);

  const scenario = scenarios.find(s => s.id === scenarioId)!;
  const step = scenario.steps[stepIdx];

  const reset = () => { setStepIdx(0); setPhone(''); setSelfieOk(false); };
  const switchS = (id: ScenarioId) => { setScenarioId(id); reset(); };
  const advance = () => setStepIdx(i => Math.min(i + 1, scenario.steps.length - 1));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div>
        <h1 style={{ fontFamily: 'Syne', fontSize: 24, fontWeight: 800, color: 'var(--text)', margin: '0 0 4px' }}>Customer Auth</h1>
        <p style={{ fontFamily: 'DM Mono', fontSize: 11, color: 'var(--text-muted)', margin: 0, letterSpacing: '0.03em' }}>Net-new feature — same auth model as clerk, same Incode/Au10tix infra</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '200px 1fr', gap: 16 }}>
        {/* Scenarios */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ fontFamily: 'DM Mono', fontSize: 9, color: 'var(--text-dim)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 4 }}>SCENARIO</div>
          {scenarios.map(s => (
            <button key={s.id} onClick={() => switchS(s.id)} style={{
              background: scenarioId === s.id ? '#001a0a' : 'var(--bg-2)',
              border: scenarioId === s.id ? '1px solid var(--green)' : '1px solid var(--border)',
              borderRadius: 8, padding: '10px 12px', cursor: 'pointer', textAlign: 'left', transition: 'all 0.15s',
              boxShadow: scenarioId === s.id ? '0 0 12px var(--green-dim)' : 'none',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                <span style={{ fontFamily: 'Syne', fontSize: 12, fontWeight: 700, color: 'var(--text)' }}>{s.label}</span>
                <span className={`pill ${s.badgeClass}`} style={{ fontSize: 9 }}>{s.badge}</span>
              </div>
              <div style={{ fontFamily: 'DM Mono', fontSize: 10, color: 'var(--text-dim)', lineHeight: 1.5, letterSpacing: '0.02em' }}>{s.desc}</div>
            </button>
          ))}

          {/* Customer note */}
          <div style={{ marginTop: 8, padding: '10px 12px', background: 'var(--bg-3)', border: '1px solid var(--border)', borderRadius: 8, fontFamily: 'DM Mono', fontSize: 10, color: 'var(--text-dim)', lineHeight: 1.6 }}>
            <div style={{ color: 'var(--text-muted)', marginBottom: 4 }}>Customer scenarios</div>
            {['Active + trusted device', 'Active + new device', 'First-ever login', 'Phone changed', 'Incomplete KYC'].map(s => (
              <div key={s} style={{ display: 'flex', gap: 5, marginBottom: 2 }}>
                <span style={{ color: 'var(--green)' }}>·</span> {s}
              </div>
            ))}
          </div>
        </div>

        {/* Frame */}
        <PhoneFrame title="payjoy — customer portal" onReset={reset} minHeight={420}>
          <div style={{ width: '100%', maxWidth: 320, textAlign: 'center' }} className="fade-up">

            {/* TRUSTED */}
            {step === 'success' && scenarioId === 'trusted' && (
              <div>
                <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'var(--green-dim)', border: '1px solid var(--green-mid)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}>
                  <CheckCircle size={28} color="var(--green)" />
                </div>
                <h2 style={{ fontFamily: 'Syne', fontSize: 20, fontWeight: 800, color: 'var(--text)', margin: '0 0 4px' }}>Welcome back</h2>
                <div style={{ fontFamily: 'DM Mono', fontSize: 13, color: 'var(--green)', marginBottom: 4 }}>{cu.masked}</div>
                <div className="pill pill-green" style={{ display: 'inline-flex', marginBottom: 20 }}>AUTO-LOGIN · 0 STEPS</div>
                {/* Account preview */}
                <div style={{ padding: '14px 16px', background: 'var(--bg-3)', border: '1px solid var(--border)', borderRadius: 10, textAlign: 'left' }}>
                  <div style={{ fontFamily: 'DM Mono', fontSize: 9, color: 'var(--text-dim)', letterSpacing: '0.08em', marginBottom: 10 }}>ACCOUNT SUMMARY</div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 8 }}>
                    <span style={{ fontFamily: 'DM Mono', fontSize: 10, color: 'var(--text-muted)' }}>Loan Balance</span>
                    <span style={{ fontFamily: 'Syne', fontSize: 16, fontWeight: 800, color: 'var(--text)' }}>${cu.balance.toLocaleString()}</span>
                  </div>
                  <div style={{ height: 1, background: 'var(--border)', marginBottom: 8 }} />
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontFamily: 'DM Mono', fontSize: 10, color: 'var(--text-muted)' }}>Next payment</span>
                    <span style={{ fontFamily: 'DM Mono', fontSize: 10, color: 'var(--green)' }}>{cu.nextPayment}</span>
                  </div>
                </div>
              </div>
            )}

            {/* QR */}
            {step === 'qr_scan' && (
              <div>
                <div style={{ fontFamily: 'Syne', fontSize: 18, fontWeight: 700, color: 'var(--text)', marginBottom: 6 }}>Scan from your trusted phone</div>
                <div style={{ fontFamily: 'DM Mono', fontSize: 11, color: 'var(--text-muted)', marginBottom: 20, lineHeight: 1.6 }}>Open PayJoy on your registered device</div>
                <div style={{ width: 140, height: 140, margin: '0 auto 20px', border: '1px dashed var(--border-2)', borderRadius: 10, background: 'var(--bg-3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <div style={{ fontFamily: 'DM Mono', fontSize: 10, color: 'var(--text-dim)' }}>[ QR CODE ]</div>
                </div>
                <button className="btn-primary" onClick={advance}>Simulate: Scan Complete ✓</button>
              </div>
            )}

            {/* PHONE */}
            {step === 'phone' && (
              <div>
                <div style={{ fontFamily: 'Syne', fontSize: 18, fontWeight: 700, color: 'var(--text)', marginBottom: 6 }}>Enter your phone number</div>
                <div style={{ fontFamily: 'DM Mono', fontSize: 11, color: 'var(--text-muted)', marginBottom: 20 }}>We'll find your PayJoy account</div>
                <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+52 55 ···" style={{ textAlign: 'center', fontSize: 16, marginBottom: 16 }} />
                <button className="btn-primary" disabled={phone.length < 6} onClick={advance}>Continue</button>
              </div>
            )}

            {/* NAME CONFIRM */}
            {step === 'name_confirm' && (
              <div>
                <div style={{ fontFamily: 'Syne', fontSize: 18, fontWeight: 700, color: 'var(--text)', marginBottom: 6 }}>Welcome back</div>
                <div style={{ fontFamily: 'DM Mono', fontSize: 11, color: 'var(--text-muted)', marginBottom: 20 }}>Account found</div>
                <div style={{ padding: '18px', background: 'var(--bg-3)', border: '1px solid var(--green-mid)', borderRadius: 10, marginBottom: 8 }}>
                  <div style={{ fontFamily: 'Syne', fontSize: 24, fontWeight: 800, color: 'var(--green)', marginBottom: 4 }}>{cu.masked}</div>
                  <div style={{ fontFamily: 'DM Mono', fontSize: 10, color: 'var(--text-dim)' }}>name partially masked for privacy</div>
                </div>
                <div style={{ padding: '8px 12px', background: '#0f0800', border: '1px solid #f59e0b20', borderRadius: 7, marginBottom: 16, fontFamily: 'DM Mono', fontSize: 10, color: 'var(--amber)', lineHeight: 1.5, textAlign: 'left' }}>
                  Not your name? Your number may have been recycled. Do not proceed.
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button className="btn-primary" onClick={advance}>Yes, that's me</button>
                  <button className="btn-ghost">Not me</button>
                </div>
              </div>
            )}

            {/* SELFIE */}
            {step === 'selfie' && (
              <div>
                <div style={{ fontFamily: 'Syne', fontSize: 18, fontWeight: 700, color: 'var(--text)', marginBottom: 6 }}>Take a selfie</div>
                <div style={{ fontFamily: 'DM Mono', fontSize: 11, color: 'var(--text-muted)', marginBottom: 20 }}>Matched vs. KYC photo on file</div>
                <SelfieCapture onMatch={() => setSelfieOk(true)} />
                {selfieOk && <button className="btn-primary" onClick={advance} style={{ marginTop: 16 }}>Continue →</button>}
              </div>
            )}

            {/* SOCIAL */}
            {step === 'social_choice' && (
              <div>
                <div style={{ fontFamily: 'Syne', fontSize: 18, fontWeight: 700, color: 'var(--text)', marginBottom: 6 }}>Sign in quickly</div>
                <div style={{ fontFamily: 'DM Mono', fontSize: 11, color: 'var(--text-muted)', marginBottom: 20 }}>No camera required</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {[
                    { icon: MessageCircle, label: 'Continue with WhatsApp', sub: 'Recommended — MX / BR', color: '#22c55e' },
                    { icon: Chrome, label: 'Continue with Google', sub: 'Market-specific availability', color: '#3b82f6' },
                  ].map(opt => (
                    <button key={opt.label} onClick={advance} style={{
                      display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px',
                      background: 'var(--bg-3)', border: '1px solid var(--border-2)', borderRadius: 9,
                      cursor: 'pointer', textAlign: 'left', transition: 'border-color 0.15s',
                    }}
                      onMouseEnter={e => (e.currentTarget.style.borderColor = opt.color)}
                      onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border-2)')}
                    >
                      <div style={{ width: 36, height: 36, borderRadius: 8, background: `${opt.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <opt.icon size={18} color={opt.color} />
                      </div>
                      <div>
                        <div style={{ fontFamily: 'Syne', fontSize: 12, fontWeight: 700, color: 'var(--text)' }}>{opt.label}</div>
                        <div style={{ fontFamily: 'DM Mono', fontSize: 10, color: 'var(--text-dim)' }}>{opt.sub}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* SUCCESS non-trusted */}
            {step === 'success' && scenarioId !== 'trusted' && (
              <div>
                <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'var(--green-dim)', border: '1px solid var(--green-mid)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}>
                  <CheckCircle size={28} color="var(--green)" />
                </div>
                <h2 style={{ fontFamily: 'Syne', fontSize: 20, fontWeight: 800, color: 'var(--text)', margin: '0 0 4px' }}>Welcome</h2>
                <div style={{ fontFamily: 'DM Mono', fontSize: 13, color: 'var(--green)', marginBottom: 4 }}>{cu.masked}</div>
                <div className="pill pill-green" style={{ display: 'inline-flex', marginBottom: 20 }}>
                  {scenarioId === 'social' ? 'SOCIAL LOGIN' : 'DEVICE NOW TRUSTED'}
                </div>
                <div style={{ padding: '12px 14px', background: 'var(--bg-3)', border: '1px solid var(--border)', borderRadius: 8 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <span style={{ fontFamily: 'DM Mono', fontSize: 10, color: 'var(--text-dim)' }}>Balance</span>
                    <span style={{ fontFamily: 'DM Mono', fontSize: 10, color: 'var(--text)' }}>${cu.balance.toLocaleString()} MXN</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontFamily: 'DM Mono', fontSize: 10, color: 'var(--text-dim)' }}>Next payment</span>
                    <span style={{ fontFamily: 'DM Mono', fontSize: 10, color: 'var(--green)' }}>{cu.nextPayment}</span>
                  </div>
                </div>
                <button className="btn-ghost" onClick={reset} style={{ width: '100%', marginTop: 12 }}>← Try again</button>
              </div>
            )}
          </div>
        </PhoneFrame>
      </div>
    </div>
  );
}
