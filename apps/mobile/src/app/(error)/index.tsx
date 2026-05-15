import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { colors } from '@/lib/tokens';
import { useAuthStore } from '@/stores/auth';
import { router } from 'expo-router';
import { BugIcon } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, View } from 'react-native';

export default function ErrorScreen() {
	const { clearSession } = useAuthStore();

	const handleLogout = () => {
		clearSession();
		router.replace('/(onboarding)');
	};

	return (
		<View style={styles.container}>
			<View style={styles.content}>
				<BugIcon size={32} />
				<Text style={styles.message}>An error occurred. Please try again later.</Text>
			</View>
			<Button size="sm" onPress={handleLogout} label="Logout" />
		</View>
	);
}

const styles = StyleSheet.create({
	container: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 24 },
	content: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 12 },
	message: { fontSize: 16, color: colors.textSecondary, lineHeight: 26, maxWidth: 192 }
});
