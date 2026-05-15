import { Button } from '@/components/ui/button';
import { useAuthStore } from '@/stores/auth';
import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

export default function ProfileTab() {
	const { clearSession } = useAuthStore();

	const handleLogout = () => {
		clearSession();
		router.replace('/(onboarding)');
	};

	return (
		<View style={styles.container}>
			<Button state="error" label="Logout" onPress={handleLogout} />
		</View>
	);
}

const styles = StyleSheet.create({
	container: { flex: 1, justifyContent: 'center', gap: 24, paddingHorizontal: 24 }
});
