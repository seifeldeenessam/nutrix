import React from 'react';
import type { ViewStyle } from 'react-native';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '@/lib/tokens';

interface Props {
	current: number;
	total: number;
	unit?: string;
	style?: ViewStyle;
}

export function StepsCounter({ current, total, unit = 'm', style }: Props) {
	const pct = Math.min(100, Math.max(0, (current / total) * 100));

	return (
		<View style={[styles.track, style]}>
			<View style={[styles.fill, { width: `${pct}%` }]}>
				{pct > 20 && (
					<Text style={styles.fillText}>
						{current.toLocaleString()}
						{unit}
					</Text>
				)}
			</View>
			<View style={styles.totalContainer}>
				<Text style={styles.totalText}>
					{total.toLocaleString()}
					{unit}
				</Text>
			</View>
		</View>
	);
}

const styles = StyleSheet.create({
	track: {
		height: 22,
		borderRadius: 9999,
		backgroundColor: colors.surfaceDark,
		overflow: 'hidden'
	},
	fill: {
		position: 'absolute',
		left: 0,
		top: 0,
		bottom: 0,
		backgroundColor: colors.accent,
		borderRadius: 9999,
		justifyContent: 'center',
		paddingLeft: 12
	},
	fillText: { fontFamily: 'body-font', fontWeight: '700', fontSize: 12, color: colors.black },
	totalContainer: { position: 'absolute', right: 12, top: 0, bottom: 0, justifyContent: 'center' },
	totalText: { fontFamily: 'body-font', fontWeight: '700', fontSize: 12, color: colors.textMuted }
});
