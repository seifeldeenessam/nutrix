import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '@/lib/tokens';

interface Props {
	calories: number;
	protein: number;
	carbs: number;
	fats: number;
}

function MacroCell({ label, value, showDivider }: { label: string; value: string; showDivider: boolean }) {
	return (
		<View style={[styles.cell, showDivider && styles.cellDivider]}>
			<Text style={styles.cellLabel}>{label}</Text>
			<Text style={styles.cellValue}>{value}</Text>
		</View>
	);
}

export function CalorieStrip({ calories, protein, carbs, fats }: Props) {
	return (
		<View style={styles.container}>
			<View style={styles.calorieCell}>
				<Text style={styles.cellLabel}>Calories</Text>
				<Text style={styles.calorieValue}>{calories.toLocaleString()}</Text>
			</View>
			<MacroCell label="Protein" value={`${protein}g`} showDivider />
			<MacroCell label="Carbs" value={`${carbs}g`} showDivider />
			<MacroCell label="Fats" value={`${fats}g`} showDivider />
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		backgroundColor: colors.surfaceDark,
		paddingVertical: 16,
		paddingHorizontal: 12,
		flexDirection: 'row',
		alignItems: 'center'
	},
	calorieCell: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 6, paddingHorizontal: 6 },
	calorieValue: { fontFamily: 'body-font', fontWeight: '700', fontSize: 24, color: colors.accent, letterSpacing: 0.48 },
	cell: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 6, paddingHorizontal: 6 },
	cellDivider: { borderLeftWidth: 1, borderLeftColor: 'rgba(255,255,255,0.08)' },
	cellLabel: { fontFamily: 'body-font', fontWeight: '400', fontSize: 14, color: colors.textMuted },
	cellValue: { fontFamily: 'body-font', fontWeight: '700', fontSize: 18, color: colors.white, letterSpacing: 0.36 }
});
