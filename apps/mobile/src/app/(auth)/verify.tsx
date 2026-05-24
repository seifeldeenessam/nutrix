import { Button } from '@/components/ui/button';
import { Column } from '@/components/ui/layout';
import { PasscodeField } from '@/components/ui/passcode-field';
import { Text } from '@/components/ui/text';
import { AuthService } from '@/services/auth';
import { useAuthStore } from '@/stores/auth';
import { Session } from '@repo/database/repositories/auth';
import { router, useLocalSearchParams } from 'expo-router';
import { ArrowLeftIcon } from 'lucide-react-native';
import { useEffect, useState } from 'react';

function getRedirectPath(user: Session['user']) {
	if (user.customer) return '/(main-app)' as Parameters<typeof router.replace>[0];
	return '/(onboarding)/(customer)' as Parameters<typeof router.replace>[0];
}

export default function OtpScreen() {
	const { setSession, setUser } = useAuthStore();
	const searchParams = useLocalSearchParams<{ verificationId: string; email: string; name?: string }>();

	const [verificationCode, setVerificationCode] = useState('');
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const [resendSeconds, setResendSeconds] = useState(60);
	const [verificationId, setVerificationId] = useState<string>(searchParams.verificationId);

	useEffect(() => {
		if (resendSeconds <= 0) return;
		const t = setInterval(() => setResendSeconds((s) => s - 1), 1000);
		return () => clearInterval(t);
	}, [resendSeconds]);

	async function handleSubmit(code: string) {
		setError(null);
		try {
			const payload = { verificationId, email: searchParams.email, name: searchParams.name, verificationCode: code };
			const { access, refresh, user } = await new AuthService().verify(payload);
			setSession(access, refresh);
			setUser(user);
			router.replace(getRedirectPath(user));
		} catch (error) {
			setError((error as Error).message);
			setVerificationCode('');
		}
	}

	async function handleResend() {
		if (resendSeconds > 0) return;
		setLoading(true);
		setError(null);
		setVerificationCode('');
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
		<Column flex={1} gap={32}>
			<Button onPress={() => router.back()} variant="ghost" size="icon-md" startIcon={ArrowLeftIcon} />

			<Column gap={8} style={{ marginBottom: 16 }}>
				<Text variant="overline" color="subtle">
					CHECK YOUR INBOX
				</Text>
				<Text variant="h1" lineHeight={35}>
					Enter the{'\n'}6-digit code
				</Text>
				<Text variant="body-sm" color="muted">
					Sent to {searchParams.email}
				</Text>
			</Column>

			<Column flex={1} gap={24}>
				<PasscodeField value={verificationCode} error={error ?? undefined} onChange={setVerificationCode} onComplete={handleSubmit} />
				<Button variant="text" size="sm" disabled={resendSeconds > 0} label={resendSeconds > 0 ? `Resend in ${resendSeconds}s` : 'Resend code'} onPress={handleResend} loading={loading} />
			</Column>
		</Column>
	);
}
