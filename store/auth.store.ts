import { create } from 'zustand';
import type { UserResponseDto } from '@/lib/dto/auth.dto';
import { getCurrentUser } from '@/lib/actions/auth.actions';

interface AuthState {
  user: UserResponseDto | null;
  isLoading: boolean;
  setUser: (user: UserResponseDto | null) => void;
  loadUser: () => Promise<void>;
  clearUser: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isLoading: true,

  setUser: (user) => set({ user }),

  loadUser: async () => {
    set({ isLoading: true });
    try {
      const user = await getCurrentUser();
      set({ user, isLoading: false });
    } catch {
      set({ user: null, isLoading: false });
    }
  },

  clearUser: () => set({ user: null }),
}));
