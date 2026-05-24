import { Button } from '@/components/ui/button';
import { Column, Row } from '@/components/ui/layout';
import { Text } from '@/components/ui/text';
import { colors } from '@/lib/tokens';
import { ImageBackground } from 'expo-image';
import { router } from 'expo-router';
import { ArrowRightIcon } from 'lucide-react-native';
import { Pressable, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function OnboardingScreen() {
	const insets = useSafeAreaInsets();

	return (
		<Column flex={1} style={styles.container}>
			<ImageBackground source={require('@/assets/images/onboarding.jpg')} contentFit="cover" style={styles.imageBackground} />

			<Column style={{ ...styles.contentOverlay, paddingTop: insets.top, paddingBottom: insets.bottom }}>
				<Row justify="space-between">
					<Text variant="h3" style={styles.headerLogo}>
						NUTRIX
					</Text>
					<Column style={styles.headerTag}>
						<Text style={styles.headerTagText}>V 1.0</Text>
					</Column>
				</Row>

				<Column flex={1} justify="flex-end" gap={32}>
					<Column gap={16}>
						<Text variant="caption" style={styles.logoText}>
							WELCOME TO NUTRIX
						</Text>
						<Text style={[styles.taglineTitle, {}]}>
							IT'S{'\n'}TIME TO{'\n'}
							<Column style={{ backgroundColor: colors.background, paddingHorizontal: 8 }}>
								<Text style={[styles.taglineTitle, { color: colors.text }]}>CHANGE</Text>
							</Column>
						</Text>
						<Text style={styles.taglineSubtitle}>Track every meal, every set, every step. Your daily plan, built for the work you put in.</Text>
					</Column>

					<Column gap={16} style={styles.actions}>
						<Button variant="tinted" label="Get started" endIcon={ArrowRightIcon} onPress={() => router.push('/(auth)/sign-up')} fullWidth />
						<Row justify="center" gap={4}>
							<Text variant="body-sm" weight="medium" color="muted">
								Already a user?
							</Text>
							<Pressable onPress={() => router.push('/(auth)/sign-in')}>
								<Text variant="body-sm" weight="medium" color="inverse">
									Sign in instead
								</Text>
							</Pressable>
						</Row>
					</Column>
				</Column>
			</Column>
		</Column>
	);
}

const styles = StyleSheet.create({
	container: { backgroundColor: colors.black },
	imageBackground: { flex: 1 },
	contentOverlay: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, padding: 32 },
	headerLogo: { color: colors.background, fontWeight: '800' },
	headerTag: { borderRadius: 999, paddingHorizontal: 12, paddingVertical: 4, borderWidth: 1, borderColor: colors.textMuted },
	headerTagText: { fontSize: 10, fontWeight: '600', color: colors.textMuted },
	logoText: { color: colors.textMuted, fontWeight: '800', letterSpacing: 2 },
	taglineTitle: { color: colors.white, fontSize: 40, fontWeight: '800' },
	taglineSubtitle: { color: colors.gray, fontSize: 14 },
	actions: { width: '100%' }
});
