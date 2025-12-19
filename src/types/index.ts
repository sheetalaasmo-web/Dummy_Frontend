// User & Auth Types
export type UserRole = 'superadmin' | 'admin' | 'subadmin';

export interface User {
  id: string;
  username: string;
  email: string;
  password: string;
  role: UserRole;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}

// Theme Types
export type ThemeMode = 'light' | 'dark';
export type FontFamily = 'Inter' | 'Space Grotesk' | 'JetBrains Mono';
export type FontSize = 'small' | 'normal' | 'large';
export type BerryPreset = 'berry' | 'grape' | 'plum' | 'cherry';

export interface ThemeSettings {
  mode: ThemeMode;
  primaryColor: BerryPreset;
  fontFamily: FontFamily;
  fontSize: FontSize;
  animationsEnabled: boolean;
}

// Module 1 Types - Digit List
export interface DigitEntry {
  id: string;
  value: number;
  createdAt: string;
}

export interface Digit {
  id: string;
  label: string;
  entries: DigitEntry[];
  total: number;
}

export interface Module1Snapshot {
  id: string;
  digits: Digit[];
  grandTotal: number;
  createdAt: string;
  updatedAt: string;
}

// Module 2 Types - 220 Cards
export interface CardPriceEntry {
  id: string;
  price: number;
  createdAt: string;
}

export interface ThreeDigitCard {
  id: string;
  label: string;
  currentPrice: number | null;
  priceHistory: CardPriceEntry[];
  isFavorite: boolean;
}

export interface Module2Snapshot {
  id: string;
  cards: ThreeDigitCard[];
  createdAt: string;
  updatedAt: string;
}

// Module 3 Types - Families
export interface FamilyMember {
  id: string;
  name: string;
  balance: number;
}

export interface BroadcastHistory {
  id: string;
  amount: number;
  membersAffected: string[];
  createdAt: string;
}

export interface Family {
  id: string;
  name: string;
  members: FamilyMember[];
  broadcastHistory: BroadcastHistory[];
  totalBalance: number;
  createdAt: string;
  updatedAt: string;
}

export interface Module3Snapshot {
  id: string;
  families: Family[];
  createdAt: string;
  updatedAt: string;
}

// App State
export interface AppState {
  module1: {
    currentRun: Digit[];
    snapshots: Module1Snapshot[];
  };
  module2: {
    cards: ThreeDigitCard[];
    snapshots: Module2Snapshot[];
  };
  module3: {
    families: Family[];
    snapshots: Module3Snapshot[];
  };
}
