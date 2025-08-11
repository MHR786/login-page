export type PortalType = 'home' | 'client' | 'employee' | 'agent' | 'referral';

export interface Portal {
  id: PortalType;
  title: string;
  description: string;
  hasSignup: boolean;
  signupNote?: string;
}