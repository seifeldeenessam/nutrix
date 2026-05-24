import { colors } from '@/lib/tokens';
import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';

type CardMode = 'elevated' | 'tinted';

interface CardProps {
	mode?: CardMode;
	children?: React.ReactNode;
	style?: ViewStyle;
}

export function Card({ mode = 'tinted', children, style }: CardProps) {
	return <View style={[styles.base, mode === 'elevated' ? styles.elevated : styles.tinted, style]}>{children}</View>;
}

const styles = StyleSheet.create({
	base: {
		borderRadius: 14,
		padding: 20
	},
	elevated: {
		backgroundColor: colors.white,
		shadowColor: '#0A0A0A',
		shadowOffset: { width: 0, height: 2 },
		shadowOpacity: 0.06,
		shadowRadius: 8,
		elevation: 2
	},
	tinted: {
		backgroundColor: colors.surface
	}
});
