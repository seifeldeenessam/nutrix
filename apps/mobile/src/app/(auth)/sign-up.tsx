import { Button } from '@/components/ui/button';
import { Column } from '@/components/ui/layout';
import { Text } from '@/components/ui/text';
import { TextField } from '@/components/ui/text-field';
import { AuthService } from '@/services/auth';
import { router } from 'expo-router';
import { ArrowLeftIcon } from 'lucide-react-native';
import React from 'react';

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
		<Column flex={1} gap={32}>
			<Button onPress={() => router.back()} variant="ghost" size="icon-md" startIcon={ArrowLeftIcon} />

			<Column gap={8} style={{ marginBottom: 16 }}>
				<Text variant="overline" color="subtle">
					NEW ATHLETE
				</Text>
				<Text variant="h1" lineHeight={35}>
					Create your{'\n'}account
				</Text>
				<Text variant="body-sm" color="muted">
					We'll personalize your plan next
				</Text>
			</Column>

			<Column flex={1} gap={16}>
				<TextField placeholder="John Doe" state={error ? 'error' : 'default'} onChangeText={(text) => setData((prev) => ({ ...prev, name: text }))} />
				<TextField placeholder="email@example.com" state={error ? 'error' : 'default'} helperText={error ?? undefined} onChangeText={(text) => setData((prev) => ({ ...prev, email: text }))} />
			</Column>

			<Button onPress={handleSend} label="Continue" loading={loading} fullWidth />
		</Column>
	);
}
