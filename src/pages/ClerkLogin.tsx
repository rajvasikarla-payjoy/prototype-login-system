import { useState } from 'react';
import { QrCode, CheckCircle, Store } from 'lucide-react';
import { clerks, merchants } from '../data/mockData';
import { FlowStep } from '../types';
import PhoneFrame from '../components/PhoneFrame';
import SelfieCapture from '../components/SelfieCapture';

type ScenarioId = 'trusted' | 'qr' | 'first';
interface Scenario { id: ScenarioId; label: string; badge: string; badgeClass: string; steps: FlowStep[]; desc: string }

const scenarios: Scenario[] = [
  { id: 'trusted', label: 'Trusted Device',  badge: '~0 SEC',   badgeClass: 'pill-green', steps: ['success'],                                        desc: 'Returning clerk on registered device — auto-login, zero friction.' },
  { id: 'qr',      label: 'New Device',      badge: '~5 SEC',   badgeClass: 'pill-blue',  steps: ['qr_scan', 'merchant_lobby', 'success'],            desc: 'Scan QR code from trusted phone. Trust transfers to new device.' },
  { id: 'first',   label: 'First-Time Clerk',badge: '~15 SEC',  badgeClass: 'pill-amber', steps: ['phone', 'name_confirm', 'selfie', 'merchant_lobby', 'success'], desc: 'Phone + live selfie → device becomes trusted. One-time only.' },
];

const stepLabels: Record<FlowStep, string> = {
  phone: 'Phone', name_confirm: 'Confirm', selfie: 'Selfie',
  merchant_lobby: 'Merchant', qr_scan: 'QR Scan', social_choice: 'Social',
  national_id: 'Nat. ID', new_phone: 'New Phone', otp: 'OTP', success: 'Done',
};

// Hardcode multi-merchant clerk
const MULTI = clerks[1];
const SINGLE = clerks[0];

export default function ClerkLogin() {
  const [scenarioId, setScenarioId] = useState<ScenarioId>('first');
  const [stepIdx, setStepIdx] = useState(0);
  const [isMulti, setIsMulti] = useState(true);
  const [phone, setPhone] = useState('');
  const [selfieOk, setSelfieOk] = useState(false);
  const [selectedMerchant, setSelectedMerchant] = useState('');

  const scenario = scenarios.find(s => s.id === scenarioId)!;
  const step = scenario.steps[stepIdx];
  const clerk = isMulti ? MULTI : SINGLE;
  const clerkMerchants = merchants.filter(m => clerk.merchantIds.includes(m.id));

  const reset = () => { setStepIdx(0); setPhone(''); setSelfieOk(false); setSelectedMerchant(''); };
  const switchScenario = (id: ScenarioId) => { setScenarioId(id); reset(); };
  const advance = () => setStepIdx(i => Math.min(i + 1, scenario.steps.length - 1));

  const activeMerchant = merchants.find(m => m.id === selectedMerchant);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ fontFamily: 'Syne', fontSize: 24, fontWeight: 800, color: 'var(--text)', margin: '0 0 4px' }}>Clerk Login</h1>
          <p style={{ fontFamily: 'DM Mono', fontSize: 11, color: 'var(--text-muted)', margin: 0, letterSpacing: '0.03em' }}>5-step legacy → 0–2 steps</p>
        </div>
        {/* Clerk type toggle */}
        <div style={{ display: 'flex', background: 'var(--bg-3)', borderRadius: 8, padding: 3, border: '1px solid var(--border)', gap: 2 }}>
          {[{ label: 'Single merchant', v: false }, { label: 'Multi merchant', v: true }].map(opt => (
            <button key={String(opt.v)} onClick={() => { setIsMulti(opt.v); reset(); }} style={{
              padding: '6px 12px',
              background: isMulti === opt.v ? 'var(--bg-2)' : 'transparent',
              border: isMulti === opt.v ? '1px solid var(--border-2)' : '1px solid transparent',
              borderRadius: 6, cursor: 'pointer',
              fontFamily: 'DM Mono', fontSize: 11,
              color: isMulti === opt.v ? 'var(--green)' : 'var(--text-dim)',
              transition: 'all 0.15s',
            }}>{opt.label}</button>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '200px 1fr', gap: 16 }}>
        {/* Scenario panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ fontFamily: 'DM Mono', fontSize: 9, color: 'var(--text-dim)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 4 }}>SCENARIO</div>
          {scenarios.map(s => (
            <button key={s.id} onClick={() => switchScenario(s.id)} style={{
              background: scenarioId === s.id ? '#001a0a' : 'var(--bg-2)',
              border: scenarioId === s.id ? '1px solid var(--green)' : '1px solid var(--border)',
              borderRadius: 8, padding: '10px 12px', cursor: 'pointer', textAlign: 'left',
              transition: 'all 0.15s',
              boxShadow: scenarioId === s.id ? '0 0 12px var(--green-dim)' : 'none',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                <span style={{ fontFamily: 'Syne', fontSize: 12, fontWeight: 700, color: 'var(--text)' }}>{s.label}</span>
                <span className={`pill ${s.badgeClass}`} style={{ fontSize: 9 }}>{s.badge}</span>
              </div>
              <div style={{ fontFamily: 'DM Mono', fontSize: 10, color: 'var(--text-dim)', lineHeight: 1.5, letterSpacing: '0.02em' }}>{s.desc}</div>
              {/* Step dots */}
              {scenarioId === s.id && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 8 }}>
                  {s.steps.map((_st, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                      <div className={`step-dot ${i < stepIdx ? 'done' : i === stepIdx ? 'active' : ''}`} />
                      {i < s.steps.length - 1 && <div style={{ width: 8, height: 1, background: 'var(--border-2)' }} />}
                    </div>
                  ))}
                </div>
              )}
            </button>
          ))}

          {/* Step list */}
          {scenarioId !== 'trusted' && (
            <div style={{ marginTop: 8, padding: '10px 12px', background: 'var(--bg-3)', border: '1px solid var(--border)', borderRadius: 8 }}>
              <div style={{ fontFamily: 'DM Mono', fontSize: 9, color: 'var(--text-dim)', letterSpacing: '0.1em', marginBottom: 8 }}>STEPS</div>
              {scenario.steps.map((s, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 5, opacity: i > stepIdx ? 0.35 : 1 }}>
                  <div style={{
                    width: 18, height: 18, borderRadius: '50%', flexShrink: 0,
                    background: i < stepIdx ? 'var(--green-dark)' : i === stepIdx ? 'var(--green)' : 'var(--border-2)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 9, fontFamily: 'DM Mono', color: i <= stepIdx ? '#000' : 'var(--text-dim)',
                    fontWeight: 700,
                  }}>
                    {i < stepIdx ? '✓' : i + 1}
                  </div>
                  <span style={{ fontFamily: 'DM Mono', fontSize: 10, color: i === stepIdx ? 'var(--text)' : 'var(--text-dim)' }}>{stepLabels[s]}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Phone frame */}
        <PhoneFrame title="payjoy — clerk app" onReset={reset} minHeight={440}>
          <div style={{ width: '100%', maxWidth: 340, textAlign: 'center' }} className="fade-up">

            {/* AUTO-LOGIN */}
            {step === 'success' && scenarioId === 'trusted' && (
              <div>
                <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'var(--green-dim)', border: '1px solid var(--green-mid)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                  <CheckCircle size={32} color="var(--green)" />
                </div>
                <h2 style={{ fontFamily: 'Syne', fontSize: 20, fontWeight: 800, color: 'var(--text)', margin: '0 0 6px' }}>Welcome back</h2>
                <div style={{ fontFamily: 'DM Mono', fontSize: 13, color: 'var(--green)', marginBottom: 4 }}>{clerk.masked}</div>
                <div className="pill pill-green" style={{ display: 'inline-flex', marginBottom: 20 }}>TRUSTED DEVICE · AUTO-LOGIN</div>
                {clerkMerchants.length === 1 && (
                  <div style={{ padding: '12px 16px', background: 'var(--bg-3)', border: '1px solid var(--border)', borderRadius: 8, textAlign: 'left', display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 32, height: 32, borderRadius: 8, background: clerkMerchants[0].accent, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, color: '#000', flexShrink: 0 }}>{clerkMerchants[0].initials}</div>
                    <div>
                      <div style={{ fontFamily: 'Syne', fontSize: 12, fontWeight: 700, color: 'var(--text)' }}>{clerkMerchants[0].name}</div>
                      <div style={{ fontFamily: 'DM Mono', fontSize: 10, color: 'var(--text-dim)' }}>auto-assigned</div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* QR SCAN */}
            {step === 'qr_scan' && (
              <div>
                <div style={{ fontFamily: 'Syne', fontSize: 18, fontWeight: 700, color: 'var(--text)', marginBottom: 6 }}>Scan from trusted phone</div>
                <div style={{ fontFamily: 'DM Mono', fontSize: 11, color: 'var(--text-muted)', marginBottom: 20, lineHeight: 1.6 }}>Open PayJoy on your registered device and scan this code</div>
                <div style={{
                  width: 160, height: 160, margin: '0 auto 20px',
                  border: '1px solid var(--border-2)',
                  borderRadius: 12, background: 'var(--bg-3)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  position: 'relative', overflow: 'hidden',
                }}>
                  <div style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(0deg, transparent, transparent 6px, #ffffff05 6px, #ffffff05 7px), repeating-linear-gradient(90deg, transparent, transparent 6px, #ffffff05 6px, #ffffff05 7px)' }} />
                  <QrCode size={80} color="var(--text-muted)" />
                </div>
                <div style={{ fontFamily: 'DM Mono', fontSize: 10, color: 'var(--text-dim)', marginBottom: 16 }}>Refreshes every 30 seconds</div>
                <button className="btn-primary" onClick={advance}>Simulate: QR Scanned ✓</button>
              </div>
            )}

            {/* PHONE */}
            {step === 'phone' && (
              <div>
                <div style={{ fontFamily: 'Syne', fontSize: 18, fontWeight: 700, color: 'var(--text)', marginBottom: 6 }}>Enter your phone number</div>
                <div style={{ fontFamily: 'DM Mono', fontSize: 11, color: 'var(--text-muted)', marginBottom: 20 }}>We'll look up your account</div>
                <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+52 55 ···" style={{ textAlign: 'center', fontSize: 16, marginBottom: 16 }} />
                <button className="btn-primary" disabled={phone.length < 6} onClick={advance}>Continue</button>
              </div>
            )}

            {/* NAME CONFIRM */}
            {step === 'name_confirm' && (
              <div>
                <div style={{ fontFamily: 'Syne', fontSize: 18, fontWeight: 700, color: 'var(--text)', marginBottom: 6 }}>Is this you?</div>
                <div style={{ fontFamily: 'DM Mono', fontSize: 11, color: 'var(--text-muted)', marginBottom: 20 }}>Account found for that number</div>
                <div style={{ padding: '20px', background: 'var(--bg-3)', border: '1px solid var(--green-mid)', borderRadius: 10, marginBottom: 8 }}>
                  <div style={{ fontFamily: 'Syne', fontSize: 26, fontWeight: 800, color: 'var(--green)', marginBottom: 4 }}>{clerk.masked}</div>
                  <div style={{ fontFamily: 'DM Mono', fontSize: 10, color: 'var(--text-dim)' }}>name partially masked for privacy</div>
                </div>
                <div style={{ padding: '8px 12px', background: '#0f0800', border: '1px solid #f59e0b30', borderRadius: 8, marginBottom: 16, fontFamily: 'DM Mono', fontSize: 10, color: 'var(--amber)', lineHeight: 1.6, textAlign: 'left' }}>
                  If you see a different name, your number may have been recycled.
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
                <div style={{ fontFamily: 'DM Mono', fontSize: 11, color: 'var(--text-muted)', marginBottom: 20 }}>Matched vs. your KYC photo on file</div>
                <SelfieCapture onMatch={() => { setSelfieOk(true); }} />
                {selfieOk && (
                  <button className="btn-primary" onClick={advance} style={{ marginTop: 16 }}>
                    Continue — Device will be trusted →
                  </button>
                )}
              </div>
            )}

            {/* MERCHANT LOBBY */}
            {step === 'merchant_lobby' && (
              <div style={{ width: '100%' }}>
                <div style={{ fontFamily: 'Syne', fontSize: 18, fontWeight: 700, color: 'var(--text)', marginBottom: 4 }}>
                  {isMulti ? 'Select your store' : 'One moment…'}
                </div>
                <div style={{ fontFamily: 'DM Mono', fontSize: 11, color: 'var(--text-muted)', marginBottom: 16 }}>
                  {isMulti ? `Authorized at ${clerkMerchants.length} merchants` : 'Single store — auto-assigning'}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 16 }}>
                  {clerkMerchants.map(m => (
                    <button key={m.id} onClick={() => setSelectedMerchant(m.id)} style={{
                      background: selectedMerchant === m.id ? '#001a0a' : 'var(--bg-3)',
                      border: selectedMerchant === m.id ? '1px solid var(--green)' : '1px solid var(--border)',
                      borderRadius: 8, padding: '10px 12px', cursor: 'pointer',
                      display: 'flex', alignItems: 'center', gap: 10, textAlign: 'left',
                      transition: 'all 0.15s',
                    }}>
                      <div style={{ width: 36, height: 36, borderRadius: 8, background: m.accent, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, color: '#000', flexShrink: 0 }}>{m.initials}</div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontFamily: 'Syne', fontSize: 12, fontWeight: 700, color: 'var(--text)' }}>{m.name}</div>
                        <div style={{ fontFamily: 'DM Mono', fontSize: 10, color: 'var(--text-dim)' }}>{m.location}</div>
                      </div>
                      {selectedMerchant === m.id && <CheckCircle size={14} color="var(--green)" />}
                    </button>
                  ))}
                </div>
                <button className="btn-primary" disabled={isMulti && !selectedMerchant} onClick={advance}>
                  <Store size={13} style={{ display: 'inline', marginRight: 7, verticalAlign: 'middle' }} />
                  Enter Store
                </button>
              </div>
            )}

            {/* SUCCESS (non-trusted) */}
            {step === 'success' && scenarioId !== 'trusted' && (
              <div>
                <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'var(--green-dim)', border: '1px solid var(--green-mid)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                  <CheckCircle size={32} color="var(--green)" />
                </div>
                <h2 style={{ fontFamily: 'Syne', fontSize: 20, fontWeight: 800, color: 'var(--text)', margin: '0 0 6px' }}>You're in</h2>
                <div style={{ fontFamily: 'DM Mono', fontSize: 12, color: 'var(--green)', marginBottom: 4 }}>{clerk.masked}</div>
                <div className="pill pill-green" style={{ display: 'inline-flex', marginBottom: 16 }}>
                  {scenario.steps.length - 1} STEP{scenario.steps.length - 2 !== 1 ? 'S' : ''} · DEVICE NOW TRUSTED
                </div>
                {(activeMerchant || clerkMerchants[0]) && (
                  <div style={{ padding: '10px 14px', background: 'var(--bg-3)', border: '1px solid var(--border)', borderRadius: 8, display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                    <div style={{ width: 28, height: 28, borderRadius: 6, background: (activeMerchant || clerkMerchants[0]).accent, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700, color: '#000', flexShrink: 0 }}>
                      {(activeMerchant || clerkMerchants[0]).initials}
                    </div>
                    <div style={{ textAlign: 'left' }}>
                      <div style={{ fontFamily: 'Syne', fontSize: 11, fontWeight: 700, color: 'var(--text)' }}>{(activeMerchant || clerkMerchants[0]).name}</div>
                      <div style={{ fontFamily: 'DM Mono', fontSize: 10, color: 'var(--text-dim)' }}>active session</div>
                    </div>
                  </div>
                )}
                <button className="btn-ghost" onClick={reset} style={{ width: '100%' }}>← Try again</button>
              </div>
            )}
          </div>
        </PhoneFrame>
      </div>

      {/* Before/After */}
      <div className="card" style={{ padding: '20px 24px' }}>
        <div style={{ fontFamily: 'DM Mono', fontSize: 9, color: 'var(--text-dim)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 16 }}>— BEFORE VS AFTER</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          <div>
            <div style={{ fontFamily: 'DM Mono', fontSize: 10, color: 'var(--red)', letterSpacing: '0.06em', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ width: 4, height: 14, background: 'var(--red)', borderRadius: 2, display: 'inline-block' }} />
              LEGACY — 5 STEPS (EVERY LOGIN)
            </div>
            {['Enter merchant username', 'Enter merchant password', 'Scan QR code on POS', 'Enter clerk PIN', 'Take selfie (2FA)'].map((s, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '7px 10px', marginBottom: 5, background: 'var(--red-dim)', border: '1px solid #ef444420', borderRadius: 7 }}>
                <div style={{ width: 18, height: 18, borderRadius: '50%', background: '#ef444430', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'DM Mono', fontSize: 9, fontWeight: 700, color: 'var(--red)', flexShrink: 0 }}>{i + 1}</div>
                <span style={{ fontFamily: 'DM Mono', fontSize: 11, color: 'var(--text-muted)' }}>{s}</span>
              </div>
            ))}
            <div style={{ fontFamily: 'DM Mono', fontSize: 10, color: 'var(--text-dim)', marginTop: 6, paddingLeft: 4 }}>↳ Multi-merchant clerks repeat steps 1–2 to switch stores</div>
          </div>
          <div>
            <div style={{ fontFamily: 'DM Mono', fontSize: 10, color: 'var(--green)', letterSpacing: '0.06em', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ width: 4, height: 14, background: 'var(--green)', borderRadius: 2, display: 'inline-block' }} />
              NEW — 0–2 STEPS
            </div>
            {[
              { label: 'Trusted device', sub: 'Auto-login → select merchant', n: '0 steps' },
              { label: 'New device', sub: 'Scan QR from trusted phone', n: '1 step' },
              { label: 'First-time clerk', sub: 'Phone → selfie → device trusted', n: '2 steps' },
            ].map(r => (
              <div key={r.label} style={{ padding: '8px 12px', marginBottom: 5, background: 'var(--green-dim)', border: '1px solid var(--green-mid)', borderRadius: 7 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 2 }}>
                  <span style={{ fontFamily: 'Syne', fontSize: 12, fontWeight: 700, color: 'var(--text)' }}>{r.label}</span>
                  <span className="pill pill-green" style={{ fontSize: 9 }}>{r.n}</span>
                </div>
                <div style={{ fontFamily: 'DM Mono', fontSize: 10, color: 'var(--text-dim)' }}>{r.sub}</div>
              </div>
            ))}
            <div style={{ fontFamily: 'DM Mono', fontSize: 10, color: 'var(--text-dim)', marginTop: 6, paddingLeft: 4 }}>↳ Multi-merchant clerks tap to switch — no re-auth</div>
          </div>
        </div>
      </div>
    </div>
  );
}
