import LoadingOverlay from '@/components/loading-overlay';
import { UserService } from '@/services/user';
import { useAuthStore } from '@/stores/auth';
import { User } from '@repo/database/repositories/user';
import { Redirect } from 'expo-router';
import React from 'react';

interface DataState {
	loading: boolean;
	error: string | null;
	user: User | null;
}

export default function BootScreen() {
	const { access, user, setUser } = useAuthStore();

	const [data, setData] = React.useState<DataState>({ loading: !!access, error: null, user: null });

	React.useEffect(() => {
		const getUser = async () => {
			setData((prev) => ({ ...prev, loading: true }));

			try {
				const user = await new UserService().get();
				setData((prev) => ({ ...prev, loading: false, user }));
				setUser(user);
			} catch (error) {
				setData((prev) => ({ ...prev, loading: false, error: (error as Error).message, user: null }));
			}
		};

		if (access) getUser();
	}, [access, setUser]);

	if (data.loading) return <LoadingOverlay />;

	if (!access || !user || data.error) {
		return <Redirect href="/(onboarding)" />;
	}

	if (data.user?.role === 'CUSTOMER') {
		if (user?.customer) return <Redirect href="/(main-app)/(tabs)" />;
		else return <Redirect href="/(onboarding)/(customer)" />;
	}

	return <Redirect href="/(error)" />;
}
