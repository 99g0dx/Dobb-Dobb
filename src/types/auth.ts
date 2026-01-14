export type UserRole = 'admin' | 'client' | 'read_only';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatarUrl?: string;
  organizationId?: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (role?: UserRole) => Promise<void>;
  logout: () => Promise<void>;
}

export const PERMISSIONS = {
  admin: {
    canManageUsers: true,
    canConfigureSystem: true,
    canRunScrapers: true,
    canOverrideScores: true,
    canViewAnalytics: true,
  },
  client: {
    canManageUsers: false,
    canConfigureSystem: false,
    canRunScrapers: true, // Clients can trigger their own scrapes
    canOverrideScores: false,
    canViewAnalytics: true,
  },
  read_only: {
    canManageUsers: false,
    canConfigureSystem: false,
    canRunScrapers: false,
    canOverrideScores: false,
    canViewAnalytics: true,
  },
} as const;
