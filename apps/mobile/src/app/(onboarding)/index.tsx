import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { colors } from '@/lib/tokens';
import { ImageBackground } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function OnboardingScreen() {
	const insets = useSafeAreaInsets();

	return (
		<View style={styles.container}>
			<ImageBackground source={require('@/assets/images/onboarding.jpg')} resizeMode="cover" style={styles.imageBackground} />

			<View style={[styles.contentOverlay, { paddingBottom: insets.bottom }]}>
				<LinearGradient colors={['transparent', 'black']} style={StyleSheet.absoluteFillObject} />
				<Text style={styles.logoText}>NUTRIX</Text>
				<View style={styles.taglineContainer}>
					<Text style={styles.taglineTitle}>SUCCESS IS NOT A CHOICE</Text>
					<Text style={styles.taglineSubtitle}>Let's get started on your fitness journey. We'll help you achieve your desired goals.</Text>
				</View>
				<View style={styles.actions}>
					<Button state="accent" label="Get Started" onPress={() => router.push('/(auth)/sign-up')} />
					<View style={styles.signInRow}>
						<Text style={styles.alreadyText}>Already a user?</Text>
						<Button variant="link" size="sm" state="accent" label="Sign in instead" onPress={() => router.push('/(auth)/sign-in')} />
					</View>
				</View>
			</View>
		</View>
	);
}

const styles = StyleSheet.create({
	container: { flex: 1, backgroundColor: colors.black },
	imageBackground: { flex: 1 },
	contentOverlay: {
		position: 'absolute',
		top: 0,
		right: 0,
		bottom: 0,
		left: 0,
		justifyContent: 'flex-end',
		alignItems: 'center',
		gap: 32,
		padding: 32
	},
	logoText: { fontSize: 64, marginTop: 128, marginBottom: 'auto', color: colors.accent, textAlign: 'center', fontFamily: 'BebasNeue' },
	taglineContainer: { alignItems: 'center' },
	taglineTitle: { fontSize: 40, color: colors.white, textAlign: 'center', fontFamily: 'BebasNeue' },
	taglineSubtitle: { color: colors.textMuted, textAlign: 'center' },
	actions: { width: '100%', gap: 16 },
	signInRow: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 4 },
	alreadyText: { color: colors.textSecondary }
});
