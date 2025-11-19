export interface User {
  id: string;
  email: string;
  displayName?: string;
  createdAt: Date;
  subscription: SubscriptionTier;
  preferences: UserPreferences;
}

export interface UserPreferences {
  theme: 'light' | 'dark' | 'system';
  notifications: boolean;
  language: string;
}

export enum SubscriptionTier {
  Free = 'free',
  Premium = 'premium',
  Pro = 'pro',
}
