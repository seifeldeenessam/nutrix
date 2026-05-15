import type { Session } from '@repo/database/repositories/auth';
import * as SecureStore from 'expo-secure-store';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

interface AuthState {
	access: string | null;
	refresh: string | null;
	user: Session['user'] | null;
	hasSeenOnboarding: boolean;
	hasSeenApproved: boolean;
	_hasHydrated: boolean;

	setSession: (access: string, refresh: string) => void;
	setUser: (user: AuthState['user']) => void;
	markOnboardingSeen: () => void;
	markApprovedSeen: () => void;
	clearSession: () => void;
	setHasHydrated: (value: boolean) => void;
}

const secureStorage = createJSONStorage(() => ({
	getItem: (key: string) => SecureStore.getItemAsync(key),
	setItem: (key: string, value: string) => SecureStore.setItemAsync(key, value),
	removeItem: (key: string) => SecureStore.deleteItemAsync(key)
}));

export const useAuthStore = create<AuthState>()(
	persist(
		(set) => ({
			access: null,
			refresh: null,
			user: null,
			hasSeenOnboarding: false,
			hasSeenApproved: false,
			_hasHydrated: false,

			setSession: (access, refresh) => set({ access, refresh }),
			setUser: (user) => set({ user }),
			markOnboardingSeen: () => set({ hasSeenOnboarding: true }),
			markApprovedSeen: () => set({ hasSeenApproved: true }),
			clearSession: () => set({ access: null, refresh: null, user: null }),
			setHasHydrated: (value) => set({ _hasHydrated: value })
		}),
		{
			name: 'nutrix-auth',
			storage: secureStorage,
			// Only persist tokens and flags — user is always re-fetched on boot
			partialize: (state) => ({
				access: state.access,
				refresh: state.refresh,
				hasSeenOnboarding: state.hasSeenOnboarding,
				hasSeenApproved: state.hasSeenApproved
			}),
			onRehydrateStorage: () => (state) => {
				state?.setHasHydrated(true);
			}
		}
	)
);
