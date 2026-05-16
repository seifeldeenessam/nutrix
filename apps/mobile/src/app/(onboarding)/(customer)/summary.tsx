import Layout from '@/components/onboarding/layout';
import { Text } from '@/components/ui/text';
import { useCustomerOnboarding } from '@/contexts/customer-onboarding';
import { colors } from '@/lib/tokens';
import { RegisterService } from '@/services/register';
import { useAuthStore } from '@/stores/auth';
import { router } from 'expo-router';
import React from 'react';
import { StyleSheet, View } from 'react-native';

const ACTIVITY_LABELS: Record<string, string> = {
	SEDENTARY: 'Sedentary',
	LIGHTLY_ACTIVE: 'Light',
	MODERATELY_ACTIVE: 'Moderate',
	VERY_ACTIVE: 'Very Active',
	EXTREMELY_ACTIVE: 'Extreme'
};

function computeAge(birthdate: Date | null): string {
	if (!birthdate) return '—';
	const age = Math.floor((Date.now() - birthdate.getTime()) / (365.25 * 24 * 3600 * 1000));
	return `${age} yrs`;
}

export default function SummaryScreen() {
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

	const rows = [stats.slice(0, 2), stats.slice(2, 4), stats.slice(4, 6)];

	async function handleSubmit() {
		if (!user) return;

		setLoading(true);
		setError(null);

		try {
			const customer = await new RegisterService().customer({ ...data, birthdate: data.birthdate.toISOString(), userId: user.id });

			setUser({ ...user, customer });

			router.replace('/(main-app)/(tabs)');
		} catch (error) {
			setError((error as Error).message);
		} finally {
			setLoading(false);
		}
	}

	return (
		<Layout kicker="ALL DONE" hero={"YOU'RE\nALL SET"} sub="Here's a summary of your profile." buttonLabel="Enter NUTRIX" disabled={false} loading={loading} onSubmit={handleSubmit}>
			<View style={styles.card}>
				{rows.map((row, rowIndex) => (
					<View key={rowIndex} style={styles.row}>
						{row.map((stat) => (
							<View key={stat.label} style={styles.cell}>
								<Text style={styles.cellLabel}>{stat.label}</Text>
								<Text style={styles.cellValue}>{stat.value}</Text>
							</View>
						))}
					</View>
				))}
			</View>

			{error && (
				<Text variant="caption" color="error">
					{error}
				</Text>
			)}
		</Layout>
	);
}

const styles = StyleSheet.create({
	card: { backgroundColor: colors.surfaceDark, borderRadius: 16, padding: 20, gap: 16 },
	row: { flexDirection: 'row', gap: 12 },
	cell: { flex: 1, gap: 4 },
	cellLabel: { fontSize: 11, color: colors.textMuted },
	cellValue: { fontFamily: 'BebasNeue', fontSize: 22, color: colors.white }
});
