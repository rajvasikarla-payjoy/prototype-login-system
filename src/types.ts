export type FlowStep =
  | 'phone'
  | 'name_confirm'
  | 'selfie'
  | 'merchant_lobby'
  | 'qr_scan'
  | 'social_choice'
  | 'national_id'
  | 'new_phone'
  | 'otp'
  | 'success';

export type UserRole = 'clerk' | 'customer';
export type AuthMethod = 'trusted_device' | 'qr_scan' | 'phone_selfie' | 'social' | 'sms_otp';

export interface Merchant {
  id: string;
  name: string;
  location: string;
  country: string;
  initials: string;
  accent: string;
}

export interface ClerkUser {
  id: string;
  name: string;
  masked: string;
  phone: string;
  merchantIds: string[];
  hasKyc: boolean;
}

export interface CustomerUser {
  id: string;
  name: string;
  masked: string;
  phone: string;
  nationalId: string;
  hasKyc: boolean;
  balance: number;
  nextPayment: string;
}

export interface AuthLevel {
  rank: number;
  label: string;
  when: string;
  friction: string;
  frictionScore: number; // 0-4
  how: string;
  tradeoff: string;
  roles: string[];
}
