import { create } from 'zustand';
import { AuthState, User, UserRole } from '../types/auth';

const MOCK_USERS: Record<UserRole, User> = {
  admin: {
    id: 'admin-1',
    email: 'admin@momentum.ai',
    name: 'Admin User',
    role: 'admin',
    avatarUrl: 'https://ui.shadcn.com/avatars/01.png',
  },
  client: {
    id: 'client-1',
    email: 'client@sony.com',
    name: 'Sony Music',
    role: 'client',
    avatarUrl: 'https://ui.shadcn.com/avatars/02.png',
    organizationId: 'org-sony',
  },
  read_only: {
    id: 'viewer-1',
    email: 'viewer@momentum.ai',
    name: 'View Only',
    role: 'read_only',
    avatarUrl: 'https://ui.shadcn.com/avatars/03.png',
  },
};

export const useAuthStore = create<AuthState>((set) => ({
  user: MOCK_USERS.admin, // Default to admin for dev
  isAuthenticated: true,
  isLoading: false,

  login: async (role: UserRole = 'client') => {
    set({ isLoading: true });
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));
    set({ 
      user: MOCK_USERS[role], 
      isAuthenticated: true, 
      isLoading: false 
    });
  },

  logout: async () => {
    set({ isLoading: true });
    await new Promise((resolve) => setTimeout(resolve, 500));
    set({ 
      user: null, 
      isAuthenticated: false, 
      isLoading: false 
    });
  },
}));
