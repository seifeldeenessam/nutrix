import { colors } from '@/lib/tokens';
import { StyleSheet } from 'react-native';

export const MAX_BAR_HEIGHT = 28;
export const TOTAL_BARS = 5;
export const ACTIVITY_LEVELS = [
	{ key: 'SEDENTARY', label: 'Sedentary', desc: 'Little or no exercise', bars: 1 },
	{ key: 'LIGHTLY_ACTIVE', label: 'Lightly Active', desc: '1-3 days/week', bars: 2 },
	{ key: 'MODERATELY_ACTIVE', label: 'Moderately Active', desc: '3-5 days/week', bars: 3 },
	{ key: 'VERY_ACTIVE', label: 'Very Active', desc: '6-7 days/week', bars: 4 },
	{ key: 'EXTREMELY_ACTIVE', label: 'Extremely Active', desc: 'Twice a day', bars: 5 }
];

export const styles = StyleSheet.create({
	form: { gap: 12 },
	card: { backgroundColor: colors.surface, borderRadius: 12, padding: 16, flexDirection: 'row', gap: 12, alignItems: 'center' },
	cardSelected: { backgroundColor: colors.surfaceDark },
	barsContainer: { flexDirection: 'row', alignItems: 'flex-end', gap: 3 },
	bar: { width: 4, borderRadius: 2 },
	cardText: { flex: 1, gap: 2 },
	cardLabel: { fontFamily: 'BebasNeue', fontSize: 18, color: colors.black },
	cardLabelSelected: { color: colors.white },
	cardDesc: { fontSize: 13, color: colors.textSecondary },
	cardDescSelected: { color: 'rgba(255,255,255,0.6)' }
});
