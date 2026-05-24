import { colors } from '@/lib/tokens';
import { MoonIcon, SnailIcon, SportShoeIcon, ZapIcon } from 'lucide-react-native';
import { StyleSheet } from 'react-native';

export const MAX_BAR_HEIGHT = 28;
export const TOTAL_BARS = 5;
export const ACTIVITY_LEVELS = [
	{ key: 'SEDENTARY', label: 'Sedentary', description: 'Little or no exercise', icon: MoonIcon },
	{ key: 'LIGHTLY_ACTIVE', label: 'Lightly Active', description: '1-3 days/week', icon: SnailIcon },
	{ key: 'MODERATELY_ACTIVE', label: 'Moderately Active', description: '3-5 days/week', icon: SportShoeIcon },
	{ key: 'VERY_ACTIVE', label: 'Very Active', description: '6-7 days/week', icon: ZapIcon }
];

export const styles = StyleSheet.create({
	form: { gap: 12 },
	card: { backgroundColor: colors.surface, borderWidth: 1, borderColor: 'transparent', borderRadius: 12, padding: 16, flexDirection: 'row', gap: 12, alignItems: 'center' },
	cardSelected: { borderColor: colors.accent },
	iconContainer: { backgroundColor: colors.background, padding: 16, borderRadius: 12 },
	iconContainerSelected: { backgroundColor: colors.accent },
	bar: { width: 4, borderRadius: 2 },
	cardText: { flex: 1, gap: 2 }
});
