import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AuthState {
  isAuthenticate: boolean;
  setAuthenticate: (v: boolean) => void;
}

interface UserState {
  user: {
    email: string;
    username: string;
  };
  setUser: (v: string | null | undefined) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isAuthenticate: false,
      setAuthenticate: (v) => set({ isAuthenticate: v })
    }),
    {
      name: 'auth-store'
    }
  )
);

export const useUserStore = create<UserState>((set) => ({
  user: {
    email: '',
    username: ''
  },
  setUser: (v) => {
    if (!v) {
      set({ user: { email: '', username: '' } });
      return;
    }
    try {
      const base64Url = v.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split('')
          .map((c) => `%${`00${c.charCodeAt(0).toString(16)}`.slice(-2)}`)
          .join('')
      );

      // Check expiry
      const parsed = JSON.parse(jsonPayload);
      if (Date.now() >= parsed.exp * 1000) return;
      if (parsed) set({ user: { email: parsed.email, username: parsed.username } });
    } catch {}
  }
}));
