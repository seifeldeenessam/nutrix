import React from 'react';
import type { ViewStyle } from 'react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NutrixIconName } from '../ui/icon';
import { Icon } from '../ui/icon';

interface Props {
	title: string;
	onBack?: () => void;
	trailingIcon?: NutrixIconName;
	onTrailing?: () => void;
	dark?: boolean;
	style?: ViewStyle;
}

export function AppBar({ title, onBack, trailingIcon, onTrailing, dark = false, style }: Props) {
	const insets = useSafeAreaInsets();
	const color = dark ? '#FFFFFF' : '#131515';

	return (
		<View style={[styles.root, { paddingTop: insets.top }, style]}>
			<View style={styles.bar}>
				<View style={styles.leading}>
					{onBack && (
						<Pressable onPress={onBack} style={styles.backButton} hitSlop={8}>
							<Icon name="caret-left" size={28} color={color} />
						</Pressable>
					)}
					<Text style={[styles.title, { color }]}>{title}</Text>
				</View>
				{trailingIcon && (
					<Pressable onPress={onTrailing} hitSlop={8}>
						<Icon name={trailingIcon} size={24} color={color} />
					</Pressable>
				)}
			</View>
		</View>
	);
}

const styles = StyleSheet.create({
	root: { width: '100%' },
	bar: {
		height: 56,
		paddingHorizontal: 24,
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between'
	},
	leading: { flexDirection: 'row', alignItems: 'center', gap: 8 },
	backButton: { padding: 4, marginLeft: -4 },
	title: {
		fontFamily: 'body-font',
		fontWeight: '700',
		fontSize: 24,
		lineHeight: 24,
		textTransform: 'uppercase',
		letterSpacing: 0.24
	}
});
