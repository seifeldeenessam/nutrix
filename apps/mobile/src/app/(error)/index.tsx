import { Column, Row } from '@/components/ui/layout';
import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { colors } from '@/lib/tokens';
import { useAuthStore } from '@/stores/auth';
import { router } from 'expo-router';
import { BugIcon } from 'lucide-react-native';
import { StyleSheet } from 'react-native';

export default function ErrorScreen() {
	const { clearSession } = useAuthStore();

	const handleLogout = () => {
		clearSession();
		router.replace('/(onboarding)');
	};

	return (
		<Column flex={1} align="center" justify="center" gap={24}>
			<Row gap={12}>
				<BugIcon size={32} />
				<Text style={styles.message}>An error occurred. Please try again later.</Text>
			</Row>
			<Button size="sm" onPress={handleLogout} label="Logout" />
		</Column>
	);
}

const styles = StyleSheet.create({
	message: { fontSize: 16, color: colors.textSecondary, maxWidth: 192 }
});
