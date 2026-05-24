import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { useLogout } from '@/lib/hooks';
import { colors } from '@/lib/tokens';
import { ArrowLeftIcon, ArrowRightIcon, LogOutIcon } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, View } from 'react-native';

interface Props {
	step: number;
	onNext: () => void;
	onBack: () => void;
	negativeAction: 'logout' | 'back';
	hideCTA: boolean;
}

const TOTAL_STEPS = 8;

const STEP_INFO = [
	{ title: "What's your primary goal", description: "We'll calibrate daily calories and macros to match" },
	{ title: "What's your gender", description: 'Used to estimate your basal metabolic rate' },
	{ title: 'When were you born', description: 'Used to set age-appropriate targets' },
	{ title: 'How tall are you', description: null },
	{ title: "What's your weight", description: null },
	{ title: 'How active are you, day-to-day', description: "Excluding workouts — we'll add those separately" },
	{ title: 'Where are you', description: 'Optional. Powers nearby gyms, weather forecasts, and outdoor route tracking' },
	{ title: 'You are all set', description: "Here's a summary of your profile." }
];

export default function Layout({ step, onNext, onBack, negativeAction, hideCTA, children }: React.PropsWithChildren<Props>) {
	const { logout } = useLogout();

	const handleNegativeAction = () => {
		if (negativeAction === 'logout') {
			logout();
		} else {
			onBack();
		}
	};

	return (
		<View style={styles.container}>
			<View style={styles.header}>
				<Button onPress={handleNegativeAction} variant="outlined" size="icon-sm" startIcon={negativeAction === 'logout' ? LogOutIcon : ArrowLeftIcon} />
				<View style={styles.progressTrack}>
					{Array.from({ length: TOTAL_STEPS }).map((_, i) => (
						<View key={i} style={[styles.progressStep, i <= step && styles.progressStepActive]} />
					))}
				</View>
				<Button variant="text" size="icon-sm" />
			</View>

			<View style={styles.hero}>
				<Text variant="overline" color="subtle">
					STEP {step} OF {TOTAL_STEPS}
				</Text>
				<Text style={styles.heroText}>{STEP_INFO[step].title}</Text>
				{STEP_INFO[step].description && (
					<Text variant="body-sm" color="muted">
						{STEP_INFO[step].description}
					</Text>
				)}
			</View>

			<View style={styles.content}>{children}</View>

			{!hideCTA && (
				<View style={styles.footer}>
					<Button label={'Continue'} endIcon={ArrowRightIcon} onPress={onNext} fullWidth />
				</View>
			)}
		</View>
	);
}

const styles = StyleSheet.create({
	container: { flex: 1, gap: 24 },
	header: { flexDirection: 'row', alignItems: 'center', gap: 16 },
	progressTrack: { flex: 1, flexDirection: 'row', gap: 6 },
	progressStep: { flex: 1, height: 3, borderRadius: 999, backgroundColor: colors.grayLight },
	progressStepActive: { backgroundColor: colors.text },
	hero: { gap: 6 },
	heroText: { fontFamily: 'Manrope', fontWeight: '800', fontSize: 32, letterSpacing: -0.8, color: colors.text },
	content: { flex: 1, justifyContent: 'space-between' },
	footer: { gap: 12 },
	skipPill: { alignSelf: 'center', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 999, backgroundColor: colors.surface }
});
