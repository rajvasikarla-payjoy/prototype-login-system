import { Merchant, ClerkUser, CustomerUser, AuthLevel } from '../types';

export const merchants: Merchant[] = [
  { id: 'm1', name: 'Tecnología Express', location: 'Insurgentes 423, CDMX', country: 'MX', initials: 'TE', accent: '#00C853' },
  { id: 'm2', name: 'MóvilCenter Reforma', location: 'Paseo de la Reforma 150, CDMX', country: 'MX', initials: 'MC', accent: '#3b82f6' },
  { id: 'm3', name: 'SmartPhone Hub', location: 'Centro Santa Fe, CDMX', country: 'MX', initials: 'SH', accent: '#a855f7' },
  { id: 'm4', name: 'Celulares del Norte', location: 'Monterrey Centro, NL', country: 'MX', initials: 'CN', accent: '#f59e0b' },
];

export const clerks: ClerkUser[] = [
  { id: 'c1', name: 'Maria García López', masked: 'Maria G.', phone: '+52 55 1234 5678', merchantIds: ['m1'], hasKyc: true },
  { id: 'c2', name: 'Carlos Mendoza Ruiz', masked: 'Carlos M.', phone: '+52 55 9876 5432', merchantIds: ['m1', 'm2', 'm3'], hasKyc: true },
  { id: 'c3', name: 'Ana Reyes Torres', masked: 'Ana R.', phone: '+52 81 4567 8901', merchantIds: ['m4'], hasKyc: true },
];

export const customers: CustomerUser[] = [
  { id: 'cu1', name: 'Roberto Silva Pérez', masked: 'Roberto S.', phone: '+52 55 3219 8765', nationalId: 'SILR800611HMCXXX', hasKyc: true, balance: 2400, nextPayment: 'Mar 15, 2026' },
  { id: 'cu2', name: 'Lucia Fernández Cruz', masked: 'Lucia F.', phone: '+52 55 6543 2109', nationalId: 'FERL900215HMCXXX', hasKyc: true, balance: 4800, nextPayment: 'Mar 20, 2026' },
];

export const authLevels: AuthLevel[] = [
  {
    rank: 1,
    label: 'Trusted Device Token',
    when: 'Returning user on registered device',
    friction: 'Zero',
    frictionScore: 0,
    how: 'Cookie auto-authenticates. No user action. Set after first successful selfie.',
    tradeoff: 'Requires prior selfie to bootstrap. Strongest UX possible once set.',
    roles: ['Clerk', 'Customer'],
  },
  {
    rank: 2,
    label: 'QR Scan from Trusted Device',
    when: 'Logging into any new device (PC, tablet, POS terminal)',
    friction: 'Low (~5 sec)',
    frictionScore: 1,
    how: 'New device shows QR code. User scans with trusted phone. Trust transfers.',
    tradeoff: 'Universal bridge between devices. Requires at least one trusted device.',
    roles: ['Clerk', 'Customer'],
  },
  {
    rank: 3,
    label: 'Phone + Live Selfie',
    when: 'First-ever login, or no trusted device anywhere',
    friction: 'Medium (~15 sec)',
    frictionScore: 2,
    how: 'Enter phone → confirm masked name → live selfie matched vs KYC photo (Incode/Au10tix). Device becomes trusted.',
    tradeoff: 'Required for bootstrapping only. After success, never needed again unless all trusted devices lost.',
    roles: ['Clerk', 'Customer'],
  },
  {
    rank: 4,
    label: 'Social Login (WhatsApp / Google)',
    when: 'Devices without a camera. Optional fast-track.',
    friction: 'Low',
    frictionScore: 1,
    how: 'Auth delegated to provider. No selfie, no OTP.',
    tradeoff: 'Weaker than selfie — no biometric match. Market-specific (WhatsApp preferred MX/BR).',
    roles: ['Customer'],
  },
  {
    rank: 5,
    label: 'SMS OTP',
    when: 'No KYC data on file. Emergency last resort only.',
    friction: 'Low (but weak)',
    frictionScore: 1,
    how: 'Phone → OTP via SMS.',
    tradeoff: 'SIM-swappable. ~95% delivery in MX/BR. Heavy phone number churn. Use only when no KYC data exists.',
    roles: ['Clerk', 'Customer'],
  },
];
