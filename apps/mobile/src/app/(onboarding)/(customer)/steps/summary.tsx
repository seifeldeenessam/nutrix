import { Button } from '@/components/ui/button';
import { Column, Row } from '@/components/ui/layout';
import { Text } from '@/components/ui/text';
import { useCustomerOnboarding } from '@/contexts/customer-onboarding';
import { colors } from '@/lib/tokens';
import { RegisterService } from '@/services/register';
import { useAuthStore } from '@/stores/auth';
import { router } from 'expo-router';
import { ArrowRightIcon } from 'lucide-react-native';
import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

const ACTIVITY_LABELS: Record<string, string> = {
	SEDENTARY: 'Sedentary',
	LIGHTLY_ACTIVE: 'Light',
	MODERATELY_ACTIVE: 'Moderate',
	VERY_ACTIVE: 'Very Active'
};

function computeAge(birthdate: Date | null): string {
	if (!birthdate) return '—';
	const age = Math.floor((Date.now() - birthdate.getTime()) / (365.25 * 24 * 3600 * 1000));
	return `${age} yrs`;
}

export default function SummaryStep() {
	const { user, setUser } = useAuthStore();
	const { data } = useCustomerOnboarding();

	const [loading, setLoading] = React.useState(false);
	const [error, setError] = React.useState<string | null>(null);

	const stats = [
		{ label: 'Gender', value: data.gender },
		{ label: 'Age', value: computeAge(data.birthdate) },
		{ label: 'Height', value: `${data.height} cm` },
		{ label: 'Weight', value: `${data.weight.toFixed(1)} kg` },
		{ label: 'BMI', value: `${data.bmi.toFixed(1)}` },
		{ label: 'Activity', value: ACTIVITY_LABELS[data.activityLevel] }
	];

	const targets = [
		{ label: 'Target weight', value: `${75} kg` },
		{ label: 'Calories', value: `${2000} kcal` },
		{ label: 'Protein', value: `${200} gm` },
		{ label: 'Fats', value: `${50} gm` },
		{ label: 'Carbs', value: `${200} gm` }
	];

	async function handleSubmit() {
		if (!user) return;

		setLoading(true);
		setError(null);

		try {
			const customer = await new RegisterService().customer({
				customer: {
					height: data.height,
					weight: data.weight,
					bmi: data.bmi,
					birthdate: data.birthdate.toISOString(),
					gender: data.gender,
					activityLevel: data.activityLevel,
					latitude: data.latitude,
					longitude: data.longitude,
					userId: user.id
				},
				nutrition: { targetCalories: 2000, targetProtein: 200, targetFats: 50, targetCarbohydrates: 200 },
				physique: { kind: data.goal, targetWeight: 75 }
			});
			setUser({ ...user, customer });
			router.replace('/(main-app)/(tabs)');
		} catch (err) {
			setError((err as Error).message);
		} finally {
			setLoading(false);
		}
	}

	return (
		<>
			<Column justify="space-between" flex={1} style={styles.card}>
				<ScrollView>
					<Column gap={8}>
						{stats.map((stat) => (
							<Row key={stat.label} justify="space-between" align="center" gap={4}>
								<Text variant="body-sm" color="muted">
									{stat.label}
								</Text>
								<Text variant="body-sm" color="inverse" weight="semibold">
									{stat.value}
								</Text>
							</Row>
						))}
					</Column>

					<View style={{ height: 1, width: '100%', backgroundColor: colors.gray, marginBlock: 16 }} />

					<Column gap={8}>
						{targets.map((target) => (
							<Row key={target.label} justify="space-between" align="center" gap={4}>
								<Text variant="body-sm" color="muted">
									{target.label}
								</Text>
								<Text variant="body-sm" color="inverse" weight="semibold">
									{target.value}
								</Text>
							</Row>
						))}
					</Column>

					{error && (
						<Text variant="caption" color="error">
							{error}
						</Text>
					)}
				</ScrollView>

				<Button variant="tinted" label={'Finish setup'} endIcon={ArrowRightIcon} onPress={handleSubmit} loading={loading} fullWidth />
			</Column>
		</>
	);
}

const styles = StyleSheet.create({
	card: { backgroundColor: colors.surfaceDark, borderRadius: 32, gap: 16, padding: 16, paddingTop: 32 }
});
