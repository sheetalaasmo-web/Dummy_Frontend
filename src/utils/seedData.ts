import { User, Digit, ThreeDigitCard, Family } from '@/types';

// Generate unique ID
export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

// Seed Users
export const seedUsers: User[] = [
  {
    id: 'user-superadmin',
    username: 'superadmin',
    email: 'superadmin@berrycasino.com',
    password: 'super123',
    role: 'superadmin',
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'user-admin',
    username: 'admin',
    email: 'admin@berrycasino.com',
    password: 'admin123',
    role: 'admin',
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'user-subadmin',
    username: 'subadmin',
    email: 'subadmin@berrycasino.com',
    password: 'sub123',
    role: 'subadmin',
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

// Seed Digits (0-9)
export const seedDigits: Digit[] = Array.from({ length: 10 }, (_, i) => ({
  id: `digit-${i}`,
  label: i.toString(),
  entries: [],
  total: 0,
}));

// Generate 220 unique three-digit cards
export const generateThreeDigitCards = (): ThreeDigitCard[] => {
  const cards: ThreeDigitCard[] = [];
  const usedLabels = new Set<string>();
  
  // Start with sequential patterns
  for (let i = 0; i < 10 && cards.length < 220; i++) {
    for (let j = 0; j < 10 && cards.length < 220; j++) {
      for (let k = 0; k < 10 && cards.length < 220; k++) {
        const label = `${i}${j}${k}`;
        if (!usedLabels.has(label)) {
          usedLabels.add(label);
          cards.push({
            id: `card-${label}`,
            label,
            currentPrice: null,
            priceHistory: [],
            isFavorite: false,
          });
        }
        if (cards.length >= 220) break;
      }
      if (cards.length >= 220) break;
    }
    if (cards.length >= 220) break;
  }
  
  return cards;
};

// Seed Families
export const seedFamilies: Family[] = [
  {
    id: 'family-1',
    name: 'Royal Berry Family',
    members: Array.from({ length: 8 }, (_, i) => ({
      id: `member-1-${i}`,
      name: `Member ${i + 1}`,
      balance: 0,
    })),
    broadcastHistory: [],
    totalBalance: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'family-2',
    name: 'Diamond Kings',
    members: Array.from({ length: 8 }, (_, i) => ({
      id: `member-2-${i}`,
      name: `Player ${i + 1}`,
      balance: 0,
    })),
    broadcastHistory: [],
    totalBalance: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

// Initialize data in localStorage if not present
export const initializeSeedData = () => {
  if (!localStorage.getItem('berry_users')) {
    localStorage.setItem('berry_users', JSON.stringify(seedUsers));
  }
  
  if (!localStorage.getItem('berry_module1')) {
    localStorage.setItem('berry_module1', JSON.stringify({
      currentRun: seedDigits,
      snapshots: [],
    }));
  }
  
  if (!localStorage.getItem('berry_module2')) {
    localStorage.setItem('berry_module2', JSON.stringify({
      cards: generateThreeDigitCards(),
      snapshots: [],
    }));
  }
  
  if (!localStorage.getItem('berry_module3')) {
    localStorage.setItem('berry_module3', JSON.stringify({
      families: seedFamilies,
      snapshots: [],
    }));
  }
};

// Export all data as JSON
export const exportAllData = (): string => {
  const data = {
    users: JSON.parse(localStorage.getItem('berry_users') || '[]'),
    module1: JSON.parse(localStorage.getItem('berry_module1') || '{}'),
    module2: JSON.parse(localStorage.getItem('berry_module2') || '{}'),
    module3: JSON.parse(localStorage.getItem('berry_module3') || '{}'),
    themeSettings: JSON.parse(localStorage.getItem('berry_theme') || '{}'),
    exportedAt: new Date().toISOString(),
  };
  return JSON.stringify(data, null, 2);
};

// Import data from JSON
export const importData = (jsonString: string): boolean => {
  try {
    const data = JSON.parse(jsonString);
    if (data.users) localStorage.setItem('berry_users', JSON.stringify(data.users));
    if (data.module1) localStorage.setItem('berry_module1', JSON.stringify(data.module1));
    if (data.module2) localStorage.setItem('berry_module2', JSON.stringify(data.module2));
    if (data.module3) localStorage.setItem('berry_module3', JSON.stringify(data.module3));
    if (data.themeSettings) localStorage.setItem('berry_theme', JSON.stringify(data.themeSettings));
    return true;
  } catch (e) {
    console.error('Import failed:', e);
    return false;
  }
};

// Clear all data
export const clearAllData = () => {
  localStorage.removeItem('berry_users');
  localStorage.removeItem('berry_module1');
  localStorage.removeItem('berry_module2');
  localStorage.removeItem('berry_module3');
  localStorage.removeItem('berry_theme');
  localStorage.removeItem('berry_auth');
};
