import { colors } from '@/lib/tokens';
import { ChevronRight, LucideIcon } from 'lucide-react-native';
import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Text } from './text';

interface ListRowProps {
	icon?: LucideIcon;
	title: string;
	subtitle?: string;
	trailing?: LucideIcon | React.ReactNode;
	onPress?: () => void;
	hideDivider?: boolean;
}

export function ListRow({ icon: Icon, title, subtitle, trailing, onPress, hideDivider = false }: ListRowProps) {
	const TrailingIcon = typeof trailing === 'function' ? (trailing as LucideIcon) : null;
	const trailingNode =
		TrailingIcon ?
			<TrailingIcon size={18} color={colors.textMuted} strokeWidth={1.75} />
		:	((trailing as React.ReactNode) ?? <ChevronRight size={18} color={colors.textMuted} strokeWidth={1.75} />);

	return (
		<View>
			<Pressable style={styles.row} onPress={onPress}>
				{Icon && (
					<View style={styles.iconContainer}>
						<Icon size={18} color={colors.text} strokeWidth={1.75} />
					</View>
				)}
				<View style={styles.body}>
					<Text style={styles.title}>{title}</Text>
					{subtitle && (
						<Text variant="body-sm" color="muted">
							{subtitle}
						</Text>
					)}
				</View>
				{trailingNode}
			</Pressable>
			{!hideDivider && <View style={styles.divider} />}
		</View>
	);
}

const styles = StyleSheet.create({
	row: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: 16,
		paddingHorizontal: 8,
		paddingVertical: 16,
		minHeight: 64
	},
	iconContainer: {
		width: 36,
		height: 36,
		borderRadius: 999,
		backgroundColor: colors.backgroundAlt,
		alignItems: 'center',
		justifyContent: 'center'
	},
	body: { flex: 1, gap: 2 },
	title: {
		fontSize: 15,
		fontWeight: '600',
		color: colors.text
	},
	divider: {
		height: 1,
		backgroundColor: colors.grayLight
	}
});
