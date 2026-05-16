import { Button } from '@/components/ui/button';
import { PasscodeField } from '@/components/ui/passcode-field';
import { Text } from '@/components/ui/text';
import { colors } from '@/lib/tokens';
import { AuthService } from '@/services/auth';
import { useAuthStore } from '@/stores/auth';
import { Session } from '@repo/database/repositories/auth';
import { router, useLocalSearchParams } from 'expo-router';
import { ChevronLeftIcon } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';

function getRedirectPath(user: Session['user']) {
	let path = '/(onboarding)';

	if (user.customer) {
		path = '/(main-app)';
	} else {
		path = '/(onboarding)/(customer)/gender';
	}

	return path as Parameters<typeof router.replace>[0];
}

export default function OtpScreen() {
	const { setSession, setUser } = useAuthStore();
	const searchParams = useLocalSearchParams<{ verificationId: string; email: string; name?: string }>();

	const [data, setData] = React.useState({ verificationCode: '' });
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const [resendSeconds, setResendSeconds] = useState(60);
	const [verificationId, setVerificationId] = useState<string>(searchParams.verificationId);

	useEffect(() => {
		if (resendSeconds <= 0) return;
		const t = setInterval(() => setResendSeconds((s) => s - 1), 1000);
		return () => clearInterval(t);
	}, [resendSeconds]);

	async function handleSubmit(verificationCode: string) {
		setError(null);

		try {
			const data = { verificationId, email: searchParams.email, name: searchParams.name, verificationCode };
			const { access, refresh, user } = await new AuthService().verify(data);

			setSession(access, refresh);
			setUser(user);

			router.replace(getRedirectPath(user));
		} catch (error) {
			setError((error as Error).message);
			setData({ verificationCode: '' });
		}
	}

	async function handleResend() {
		if (resendSeconds > 0) return;

		setLoading(true);
		setError(null);
		setData({ verificationCode: '' });

		try {
			const { verificationId } = await new AuthService().initiate({ email: searchParams.email });

			setVerificationId(verificationId);
			setResendSeconds(60);
		} catch {
			setError('Failed to resend code. Please try again.');
		} finally {
			setLoading(false);
		}
	}

	return (
		<View style={styles.container}>
			<View style={styles.header}>
				<Button onPress={() => router.back()} variant="ghost" size="icon-md" startIcon={ChevronLeftIcon} />
				<Text weight="semibold" style={styles.headerTitle}>
					VERIFY
				</Text>
			</View>

			<View style={styles.hero}>
				<Text variant="title" style={styles.heroText}>
					CHECK{'\n'}YOUR INBOX
				</Text>
				<Text variant="caption" style={styles.heroSubtitle}>
					We sent a 6-digit code to{'\n'}
					{searchParams.email}
				</Text>
			</View>

			<View style={styles.form}>
				<PasscodeField
					label="Verification Code"
					state={error ? 'error' : 'default'}
					bottomCaption={
						<Button
							variant="link"
							size="sm"
							state={resendSeconds > 0 ? 'disabled' : 'default'}
							label={resendSeconds > 0 ? `Resend in ${resendSeconds}s` : 'Resend Code'}
							onPress={handleResend}
							loading={loading}
						/>
					}
					errorMessage={error}
					value={data.verificationCode}
					onChange={(text) => setData((prev) => ({ ...prev, verificationCode: text }))}
					onComplete={handleSubmit}
				/>
			</View>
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
