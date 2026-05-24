import { colors } from '@/lib/tokens';
import { ActivityIcon, DumbbellIcon, FlameIcon, LeafIcon } from 'lucide-react-native';
import { StyleSheet } from 'react-native';

export const PHYSIQUE_GOALS = [
	{ key: 'LOSE_WEIGHT', label: 'Lose weight', description: 'A calorie deficit, paced and protein-led', icon: FlameIcon },
	{ key: 'GAIN_WEIGHT', label: 'Build muscle', description: 'A small surplus, high-protein targets', icon: DumbbellIcon },
	{ key: 'MAINTAIN_WEIGHT', label: 'Maintain', description: 'Hold weight, dial in habits', icon: LeafIcon },
	{ key: 'IMPROVE_ENDURANCE', label: 'Improve endurance', description: 'Carb-forward, recovery-aware', icon: ActivityIcon }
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
