import { Button } from '@/components/ui/button';
import { Column, Row } from '@/components/ui/layout';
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
		<Column flex={1} gap={24}>
			<Row align="center" gap={16}>
				<Button onPress={handleNegativeAction} variant="outlined" size="icon-sm" startIcon={negativeAction === 'logout' ? LogOutIcon : ArrowLeftIcon} />
				<Row flex={1} gap={6}>
					{Array.from({ length: TOTAL_STEPS }).map((_, i) => (
						<View key={i} style={[styles.progressStep, i <= step && styles.progressStepActive]} />
					))}
				</Row>
				<Button variant="text" size="icon-sm" />
			</Row>

			<Column gap={6}>
				<Text variant="overline" color="subtle">
					STEP {step} OF {TOTAL_STEPS}
				</Text>
				<Text style={styles.heroText}>{STEP_INFO[step].title}</Text>
				{STEP_INFO[step].description && (
					<Text variant="body-sm" color="muted">
						{STEP_INFO[step].description}
					</Text>
				)}
			</Column>

			<Column flex={1} justify="space-between">{children}</Column>

			{!hideCTA && (
				<Column gap={12}>
					<Button label={'Continue'} endIcon={ArrowRightIcon} onPress={onNext} fullWidth />
				</Column>
			)}
		</Column>
	);
}

const styles = StyleSheet.create({
	progressStep: { flex: 1, height: 3, borderRadius: 999, backgroundColor: colors.grayLight },
	progressStepActive: { backgroundColor: colors.text },
	heroText: { fontFamily: 'Manrope', fontWeight: '800', fontSize: 32, letterSpacing: -0.8, color: colors.text },
});
