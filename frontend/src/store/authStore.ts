import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface User {
    id: string;
    email: string;
    name: string;
    role: string;
}

interface AuthState {
    token: string | null;
    user: User | null;
    setAuth: (token: string, user: User) => void;
    logout: () => void;
    checkAuth: () => void;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            token: null,
            user: null,
            setAuth: (token, user) => set({ token, user }),
            logout: () => set({ token: null, user: null }),
            checkAuth: () => {
                const stored = localStorage.getItem('auth-storage');
                if (stored) {
                    try {
                        const { state } = JSON.parse(stored);
                        if (state.token) {
                            set({ token: state.token, user: state.user });
                        }
                    } catch (error) {
                        console.error('Failed to parse auth state:', error);
                    }
                }
            },
        }),
        {
            name: 'auth-storage',
        }
    )
);
