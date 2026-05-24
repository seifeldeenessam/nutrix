import { Column } from '@/components/ui/layout';
import { Button } from '@/components/ui/button';
import { useAuthStore } from '@/stores/auth';
import { router } from 'expo-router';
import { StyleSheet } from 'react-native';

export default function ProfileTab() {
	const { clearSession } = useAuthStore();

	const handleLogout = () => {
		clearSession();
		router.replace('/(onboarding)');
	};

	return (
		<Column flex={1} justify="center" gap={24} style={styles.container}>
			<Button variant="outlined" label="Logout" onPress={handleLogout} />
		</Column>
	);
}

const styles = StyleSheet.create({
	container: { paddingHorizontal: 24 }
});
