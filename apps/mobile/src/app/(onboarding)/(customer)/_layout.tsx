import { CustomerOnboardingProvider } from '@/contexts/customer-onboarding';
import { Stack } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function CustomerOnboardingLayout() {
	const insets = useSafeAreaInsets();

	return (
		<CustomerOnboardingProvider>
			<Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: 'transparent', paddingTop: insets.top, paddingBottom: insets.bottom, paddingInline: 16 } }} />
		</CustomerOnboardingProvider>
	);
}
