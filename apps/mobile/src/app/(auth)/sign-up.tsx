import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { TextField } from '@/components/ui/text-field';
import { colors } from '@/lib/tokens';
import { AuthService } from '@/services/auth';
import { router } from 'expo-router';
import { ChevronLeftIcon } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, View } from 'react-native';

export default function SignUpScreen() {
	const [data, setData] = React.useState({ email: '', name: '' });
	const [loading, setLoading] = React.useState(false);
	const [error, setError] = React.useState<string | null>(null);

	async function handleSend() {
		if (loading) return;

		setLoading(true);
		setError(null);

		try {
			const { verificationId } = await new AuthService().initiate({ email: data.email });

			router.push({ pathname: '/(auth)/verify', params: { verificationId, email: data.email, name: data.name } });
		} catch (error) {
			setError((error as Error).message);
		} finally {
			setLoading(false);
		}
	}

	return (
		<View style={styles.container}>
			<View style={styles.header}>
				<Button onPress={() => router.back()} variant="ghost" size="icon-md" startIcon={ChevronLeftIcon} />
				<Text weight="semibold" style={styles.headerTitle}>
					SIGN UP
				</Text>
			</View>

			<View style={styles.hero}>
				<Text variant="title" style={styles.heroText}>
					GET{'\n'}STARTED
				</Text>
				<Text variant="caption" style={styles.heroSubtitle}>
					Tell us who you are. We'll send a 6-digit code{'\n'}to verify your email.
				</Text>
			</View>

			<View style={styles.form}>
				<TextField label="Name" placeholder="John Doe" state={error ? 'error' : 'default'} errorMessage={error} onChangeText={(text) => setData((prev) => ({ ...prev, name: text }))} />
				<TextField
					label="Email"
					placeholder="email@example.com"
					state={error ? 'error' : 'default'}
					errorMessage={error}
					onChangeText={(text) => setData((prev) => ({ ...prev, email: text }))}
				/>
			</View>

			<Button onPress={handleSend} label="Continue" loading={loading} />
		</View>
	);
}

const styles = StyleSheet.create({
	container: { flex: 1, gap: 32 },
	header: { flexDirection: 'row', alignItems: 'center', gap: 4 },
	headerTitle: { fontWeight: '600' },
	hero: { gap: 8, marginVertical: 16 },
	heroText: { fontWeight: '700', color: colors.black },
	heroSubtitle: { color: colors.textSecondary },
	form: { flex: 1, gap: 16 },
	errorText: { color: colors.error, marginTop: 4 }
});
