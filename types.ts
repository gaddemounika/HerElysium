
export enum UserStatus {
  UNAUTHENTICATED = 'unauthenticated',
  GUEST = 'guest',
  AUTHENTICATED = 'authenticated',
  VERIFIED = 'verified'
}

export interface Trip {
  id: string;
  title: string;
  location: string;
  dateRange: string;
  image: string;
  memberCount: number;
  description: string;
  price: string;
  modularActivities: ModularActivity[];
}

export interface ModularActivity {
  id: string;
  title: string;
  description: string;
  price: number;
  isGroup: boolean;
  defaultOptIn: boolean;
}

export interface Member {
  id: string;
  name: string;
  location: string;
  avatar: string;
  tags: string[];
  tripCount: number;
  tier: 'Elite' | 'Founding' | 'Vetted';
}

export interface Message {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}
