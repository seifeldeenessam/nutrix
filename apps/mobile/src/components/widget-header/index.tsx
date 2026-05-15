import React from 'react';
import type { ViewStyle } from 'react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { NutrixIconName } from '../ui/icon';
import { Icon } from '../ui/icon';

interface Props {
	title: string;
	icon?: NutrixIconName;
	onMore?: () => void;
	dark?: boolean;
	style?: ViewStyle;
}

export function WidgetHeader({ title, icon, onMore, dark = false, style }: Props) {
	const color = dark ? '#FFFFFF' : '#131515';

	return (
		<View style={[styles.container, style]}>
			{icon && <Icon name={icon} size={24} color={color} />}
			<Text style={[styles.title, { color }]}>{title}</Text>
			<View style={styles.spacer} />
			{onMore && (
				<Pressable onPress={onMore} hitSlop={8}>
					<Icon name="caret-right" size={24} color={color} />
				</Pressable>
			)}
		</View>
	);
}

const styles = StyleSheet.create({
	container: { flexDirection: 'row', alignItems: 'center', gap: 6 },
	title: { fontFamily: 'body-font', fontWeight: '700', fontSize: 16, lineHeight: 16 },
	spacer: { flex: 1 }
});
