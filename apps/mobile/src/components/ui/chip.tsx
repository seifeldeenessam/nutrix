import { colors } from '@/lib/tokens';
import { Pressable, StyleSheet } from 'react-native';
import { Text } from './text';

interface ChipProps {
	label: string;
	selected?: boolean;
	onSelect?: (selected: boolean) => void;
}

export function Chip({ label, selected = false, onSelect }: ChipProps) {
	return (
		<Pressable onPress={() => onSelect?.(!selected)} style={[styles.base, selected ? styles.selected : styles.resting]}>
			<Text variant="body-sm" weight="medium" style={{ color: selected ? colors.white : colors.text }}>
				{label}
			</Text>
		</Pressable>
	);
}

const styles = StyleSheet.create({
	base: { borderRadius: 999, paddingHorizontal: 16, paddingVertical: 8, alignSelf: 'flex-start' },
	resting: { backgroundColor: 'transparent', borderWidth: 1, borderColor: colors.grayLight },
	selected: { backgroundColor: colors.text, borderWidth: 0 }
});
