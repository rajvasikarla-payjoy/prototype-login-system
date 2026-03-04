import { useState } from 'react';
import { Camera, CheckCircle } from 'lucide-react';

interface SelfieCaptureProps {
  onMatch: () => void;
  label?: string;
}

export default function SelfieCapture({ onMatch, label = 'Matched vs. KYC photo (Incode/Au10tix)' }: SelfieCaptureProps) {
  const [state, setState] = useState<'idle' | 'scanning' | 'matched'>('idle');

  const start = () => {
    setState('scanning');
    setTimeout(() => { setState('matched'); onMatch(); }, 2200);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
      {/* Circle */}
      <div style={{
        width: 160, height: 160,
        borderRadius: '50%',
        border: state === 'matched'
          ? '2px solid var(--green)'
          : state === 'scanning'
          ? '2px solid var(--green)'
          : '2px dashed var(--border-2)',
        background: 'var(--bg-3)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        transition: 'border-color 0.3s',
        boxShadow: state !== 'idle' ? '0 0 20px var(--green-dim)' : 'none',
      }}>
        {/* Corner brackets */}
        {['topLeft', 'topRight', 'bottomLeft', 'bottomRight'].map(pos => (
          <div key={pos} style={{
            position: 'absolute',
            width: 16, height: 16,
            top: pos.startsWith('top') ? 12 : 'auto',
            bottom: pos.startsWith('bottom') ? 12 : 'auto',
            left: pos.endsWith('Left') ? 12 : 'auto',
            right: pos.endsWith('Right') ? 12 : 'auto',
            borderTop: pos.startsWith('top') ? '2px solid var(--green)' : 'none',
            borderBottom: pos.startsWith('bottom') ? '2px solid var(--green)' : 'none',
            borderLeft: pos.endsWith('Left') ? '2px solid var(--green)' : 'none',
            borderRight: pos.endsWith('Right') ? '2px solid var(--green)' : 'none',
            opacity: state === 'idle' ? 0.3 : 1,
            transition: 'opacity 0.3s',
          }} />
        ))}

        {/* Scan line */}
        {state === 'scanning' && (
          <div style={{
            position: 'absolute',
            top: 0, left: 0, right: 0,
            height: 2,
            background: 'linear-gradient(90deg, transparent, var(--green), transparent)',
            animation: 'scanDown 1.2s ease-in-out infinite',
          }} />
        )}

        {state === 'idle' && <Camera size={40} color="var(--text-dim)" />}
        {state === 'scanning' && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
            <Camera size={36} color="var(--green)" />
            <span style={{ fontFamily: 'DM Mono', fontSize: 10, color: 'var(--green)', letterSpacing: '0.08em' }}>SCANNING</span>
          </div>
        )}
        {state === 'matched' && <CheckCircle size={48} color="var(--green)" />}
      </div>

      <style>{`
        @keyframes scanDown {
          0%   { top: 10%; }
          50%  { top: 85%; }
          100% { top: 10%; }
        }
      `}</style>

      {state === 'idle' && (
        <button className="btn-primary" onClick={start}>
          <Camera size={13} style={{ display: 'inline', marginRight: 7, verticalAlign: 'middle' }} />
          Take Selfie
        </button>
      )}
      {state === 'scanning' && (
        <span style={{ fontFamily: 'DM Mono', fontSize: 11, color: 'var(--text-muted)', letterSpacing: '0.04em' }}>
          Matching against KYC photo…
        </span>
      )}
      {state === 'matched' && (
        <div style={{ textAlign: 'center' }}>
          <div className="pill pill-green" style={{ marginBottom: 4 }}>✓ IDENTITY VERIFIED</div>
          <div style={{ fontFamily: 'DM Mono', fontSize: 10, color: 'var(--text-dim)', marginTop: 4 }}>{label}</div>
        </div>
      )}
    </div>
  );
}
