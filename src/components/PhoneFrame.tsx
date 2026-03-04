import { ReactNode } from 'react';
import { RotateCcw } from 'lucide-react';

interface PhoneFrameProps {
  title: string;
  children: ReactNode;
  onReset?: () => void;
  minHeight?: number;
}

export default function PhoneFrame({ title, children, onReset, minHeight = 420 }: PhoneFrameProps) {
  return (
    <div className="card" style={{ overflow: 'hidden' }}>
      {/* Frame header */}
      <div style={{
        padding: '12px 16px',
        borderBottom: '1px solid var(--border)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        background: 'var(--bg-3)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ display: 'flex', gap: 5 }}>
            {['#ef4444', '#f59e0b', '#22c55e'].map(c => (
              <div key={c} style={{ width: 8, height: 8, borderRadius: '50%', background: c, opacity: 0.7 }} />
            ))}
          </div>
          <span style={{ fontFamily: 'DM Mono', fontSize: 11, color: 'var(--text-dim)', marginLeft: 6, letterSpacing: '0.04em' }}>
            {title}
          </span>
        </div>
        {onReset && (
          <button onClick={onReset} style={{
            display: 'flex', alignItems: 'center', gap: 5,
            background: 'transparent', border: 'none',
            color: 'var(--text-dim)', cursor: 'pointer',
            fontFamily: 'DM Mono', fontSize: 11,
            padding: '4px 8px', borderRadius: 5,
            transition: 'color 0.15s',
          }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--text-muted)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-dim)')}
          >
            <RotateCcw size={11} /> reset
          </button>
        )}
      </div>

      {/* Content */}
      <div style={{ minHeight, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '32px 24px' }}>
        {children}
      </div>
    </div>
  );
}
