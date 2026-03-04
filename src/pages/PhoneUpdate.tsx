import { useState } from 'react';
import { CheckCircle } from 'lucide-react';
import { customers } from '../data/mockData';
import { FlowStep } from '../types';
import PhoneFrame from '../components/PhoneFrame';
import SelfieCapture from '../components/SelfieCapture';

const STEPS: FlowStep[] = ['national_id', 'name_confirm', 'selfie', 'new_phone', 'otp', 'success'];
const STEP_LABELS: Record<FlowStep, string> = {
  national_id: 'National ID', name_confirm: 'Confirm Name', selfie: 'Verify Identity',
  new_phone: 'New Number', otp: 'OTP Verify', success: 'Done',
  phone: 'Phone', qr_scan: 'QR Scan', social_choice: 'Social',
  merchant_lobby: 'Merchant',
};

const cu = customers[1];

export default function PhoneUpdate() {
  const [stepIdx, setStepIdx] = useState(0);
  const [nationalId, setNationalId] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [selfieOk, setSelfieOk] = useState(false);

  const step = STEPS[stepIdx];
  const advance = () => setStepIdx(i => Math.min(i + 1, STEPS.length - 1));
  const reset = () => { setStepIdx(0); setNationalId(''); setNewPhone(''); setOtp(['', '', '', '', '', '']); setSelfieOk(false); };

  const updateOtp = (i: number, v: string) => {
    const next = [...otp];
    next[i] = v.slice(-1);
    setOtp(next);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div>
        <h1 style={{ fontFamily: 'Syne', fontSize: 24, fontWeight: 800, color: 'var(--text)', margin: '0 0 4px' }}>Phone Number Update</h1>
        <p style={{ fontFamily: 'DM Mono', fontSize: 11, color: 'var(--text-muted)', margin: 0, letterSpacing: '0.03em' }}>Self-serve flow — no support agent needed. National ID + selfie = strong enough.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: 16 }}>
        {/* Steps sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div style={{ fontFamily: 'DM Mono', fontSize: 9, color: 'var(--text-dim)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 4 }}>STEPS</div>
          {STEPS.map((s, i) => (
            <div key={s} style={{
              display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px',
              background: i === stepIdx ? '#001a0a' : 'var(--bg-2)',
              border: i === stepIdx ? '1px solid var(--green)' : i < stepIdx ? '1px solid var(--green-dark)' : '1px solid var(--border)',
              borderRadius: 7,
              opacity: i > stepIdx ? 0.35 : 1,
              transition: 'all 0.2s',
            }}>
              <div style={{
                width: 20, height: 20, borderRadius: '50%', flexShrink: 0,
                background: i < stepIdx ? 'var(--green-dark)' : i === stepIdx ? 'var(--green)' : 'var(--border-2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'DM Mono', fontSize: 9, fontWeight: 700,
                color: i <= stepIdx ? '#000' : 'var(--text-dim)',
              }}>{i < stepIdx ? '✓' : i + 1}</div>
              <span style={{ fontFamily: 'DM Mono', fontSize: 11, color: i === stepIdx ? 'var(--text)' : 'var(--text-dim)' }}>{STEP_LABELS[s]}</span>
            </div>
          ))}

          {/* Why self-serve */}
          <div style={{ marginTop: 8, padding: '12px 14px', background: '#000d1a', border: '1px solid #3b82f630', borderRadius: 9 }}>
            <div style={{ fontFamily: 'DM Mono', fontSize: 9, color: 'var(--blue)', letterSpacing: '0.08em', marginBottom: 8 }}>WHY NO SUPPORT AGENT?</div>
            {[
              ['National ID', 'stable KYC identifier'],
              ['Live selfie', 'can\'t be phished or faked'],
              ['OTP to new number', 'proves ownership'],
              ['Together', 'equivalent to full re-KYC'],
            ].map(([term, def]) => (
              <div key={term} style={{ marginBottom: 6 }}>
                <span style={{ fontFamily: 'DM Mono', fontSize: 10, color: 'var(--blue)' }}>{term}:</span>
                <span style={{ fontFamily: 'DM Mono', fontSize: 10, color: 'var(--text-dim)', marginLeft: 5 }}>{def}</span>
              </div>
            ))}
          </div>

          {/* Open decision */}
          <div style={{ padding: '10px 12px', background: '#0f0800', border: '1px solid #f59e0b20', borderRadius: 9 }}>
            <div style={{ fontFamily: 'DM Mono', fontSize: 9, color: 'var(--amber)', letterSpacing: '0.08em', marginBottom: 4 }}>OPEN DECISION</div>
            <div style={{ fontFamily: 'DM Mono', fontSize: 10, color: 'var(--text-dim)', lineHeight: 1.5 }}>
              Require OTP to new number?<br />
              <span style={{ color: 'var(--amber)' }}>PRD default: Yes (verify ownership)</span>
            </div>
          </div>
        </div>

        {/* Frame */}
        <PhoneFrame title="payjoy — phone number update" onReset={reset} minHeight={440}>
          <div style={{ width: '100%', maxWidth: 320, textAlign: 'center' }} className="fade-up">

            {/* NATIONAL ID */}
            {step === 'national_id' && (
              <div>
                <div style={{ fontSize: 40, marginBottom: 12 }}>🪪</div>
                <div style={{ fontFamily: 'Syne', fontSize: 18, fontWeight: 700, color: 'var(--text)', marginBottom: 6 }}>Enter your National ID</div>
                <div style={{ fontFamily: 'DM Mono', fontSize: 11, color: 'var(--text-muted)', marginBottom: 20, lineHeight: 1.6 }}>
                  Your CURP or national ID — stays stable even when your phone number changes
                </div>
                <input type="text" value={nationalId} onChange={e => setNationalId(e.target.value)} placeholder="FERL900215HMCXXX" style={{ textAlign: 'center', fontFamily: 'DM Mono', fontSize: 13, letterSpacing: '0.05em', marginBottom: 16 }} />
                <button className="btn-primary" disabled={nationalId.length < 6} onClick={advance}>Find My Account</button>
              </div>
            )}

            {/* NAME CONFIRM */}
            {step === 'name_confirm' && (
              <div>
                <div style={{ fontFamily: 'Syne', fontSize: 18, fontWeight: 700, color: 'var(--text)', marginBottom: 6 }}>Is this your account?</div>
                <div style={{ fontFamily: 'DM Mono', fontSize: 11, color: 'var(--text-muted)', marginBottom: 20 }}>Found with that National ID</div>
                <div style={{ padding: '18px', background: 'var(--bg-3)', border: '1px solid var(--green-mid)', borderRadius: 10, marginBottom: 16 }}>
                  <div style={{ fontFamily: 'Syne', fontSize: 24, fontWeight: 800, color: 'var(--green)', marginBottom: 4 }}>{cu.masked}</div>
                  <div style={{ fontFamily: 'DM Mono', fontSize: 10, color: 'var(--text-dim)' }}>name partially masked for privacy</div>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button className="btn-primary" onClick={advance}>Yes, continue</button>
                  <button className="btn-ghost">Not me</button>
                </div>
              </div>
            )}

            {/* SELFIE */}
            {step === 'selfie' && (
              <div>
                <div style={{ fontFamily: 'Syne', fontSize: 18, fontWeight: 700, color: 'var(--text)', marginBottom: 6 }}>Verify your identity</div>
                <div style={{ fontFamily: 'DM Mono', fontSize: 11, color: 'var(--text-muted)', marginBottom: 20 }}>Selfie matched vs. KYC photo authorizes the phone swap</div>
                <SelfieCapture onMatch={() => setSelfieOk(true)} label="Authorizes phone number update" />
                {selfieOk && <button className="btn-primary" onClick={advance} style={{ marginTop: 16 }}>Continue →</button>}
              </div>
            )}

            {/* NEW PHONE */}
            {step === 'new_phone' && (
              <div>
                <div style={{ fontSize: 36, marginBottom: 12 }}>📱</div>
                <div style={{ fontFamily: 'Syne', fontSize: 18, fontWeight: 700, color: 'var(--text)', marginBottom: 6 }}>Enter your new number</div>
                <div style={{ fontFamily: 'DM Mono', fontSize: 11, color: 'var(--text-muted)', marginBottom: 20 }}>We'll send a one-time code to verify ownership</div>
                <input type="tel" value={newPhone} onChange={e => setNewPhone(e.target.value)} placeholder="+52 55 new number" style={{ textAlign: 'center', fontSize: 15, marginBottom: 16 }} />
                <button className="btn-primary" disabled={newPhone.length < 6} onClick={advance}>Send OTP →</button>
              </div>
            )}

            {/* OTP */}
            {step === 'otp' && (
              <div>
                <div style={{ fontFamily: 'Syne', fontSize: 18, fontWeight: 700, color: 'var(--text)', marginBottom: 4 }}>Enter code</div>
                <div style={{ fontFamily: 'DM Mono', fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>Sent to {newPhone || 'your new number'}</div>
                <div style={{ fontFamily: 'DM Mono', fontSize: 10, color: 'var(--text-dim)', marginBottom: 20 }}>OTP proves you own the new number</div>
                <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginBottom: 20 }}>
                  {otp.map((digit, i) => (
                    <input
                      key={i}
                      type="text"
                      maxLength={1}
                      value={digit}
                      onChange={e => updateOtp(i, e.target.value)}
                      style={{
                        width: 42, height: 48, textAlign: 'center', fontSize: 18,
                        fontFamily: 'DM Mono', fontWeight: 700, padding: 0,
                        border: digit ? '1px solid var(--green)' : '1px solid var(--border-2)',
                        background: digit ? 'var(--green-dim)' : 'var(--bg-3)',
                        color: 'var(--text)',
                      }}
                    />
                  ))}
                </div>
                <button className="btn-primary" onClick={advance}>
                  Verify &amp; Update Number
                </button>
                <div style={{ fontFamily: 'DM Mono', fontSize: 10, color: 'var(--text-dim)', marginTop: 10 }}>Resend code · Change number</div>
              </div>
            )}

            {/* SUCCESS */}
            {step === 'success' && (
              <div>
                <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'var(--green-dim)', border: '1px solid var(--green-mid)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}>
                  <CheckCircle size={28} color="var(--green)" />
                </div>
                <h2 style={{ fontFamily: 'Syne', fontSize: 20, fontWeight: 800, color: 'var(--text)', margin: '0 0 8px' }}>Phone Updated</h2>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 20, fontFamily: 'DM Mono', fontSize: 12 }}>
                  <span style={{ color: 'var(--red)', textDecoration: 'line-through' }}>{cu.phone}</span>
                  <span style={{ color: 'var(--text-dim)' }}>→</span>
                  <span style={{ color: 'var(--green)' }}>{newPhone || '+52 55 ···'}</span>
                </div>
                <div style={{ padding: '12px 14px', background: 'var(--bg-3)', border: '1px solid var(--border)', borderRadius: 8, textAlign: 'left', marginBottom: 12 }}>
                  {[
                    'Account linked to new number',
                    'This device is now trusted',
                    'Old number unlinked · token invalidated',
                  ].map(msg => (
                    <div key={msg} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6, fontFamily: 'DM Mono', fontSize: 10, color: 'var(--text-muted)' }}>
                      <CheckCircle size={11} color="var(--green)" />
                      {msg}
                    </div>
                  ))}
                </div>
                <button className="btn-ghost" onClick={reset} style={{ width: '100%' }}>← Try again</button>
              </div>
            )}
          </div>
        </PhoneFrame>
      </div>
    </div>
  );
}
