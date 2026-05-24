import { useAuthStore } from '@/stores/auth';
import { router } from 'expo-router';

export function useLogout() {
	const { clearSession } = useAuthStore();

	const logout = () => {
		clearSession();
		router.replace('/(onboarding)');
	};

	return { logout };
}
