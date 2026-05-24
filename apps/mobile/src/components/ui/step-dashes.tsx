import { colors } from '@/lib/tokens';
import React from 'react';
import { StyleSheet, View } from 'react-native';

interface StepDashesProps {
	total: number;
	current: number;
}

export function StepDashes({ total, current }: StepDashesProps) {
	return (
		<View style={styles.row}>
			{Array.from({ length: total }, (_, i) => (
				<View
					key={i}
					style={[
						styles.dash,
						i <= current ? styles.active : styles.upcoming,
					]}
				/>
			))}
		</View>
	);
}

const styles = StyleSheet.create({
	row: {
		flexDirection: 'row',
		gap: 8,
	},
	dash: {
		width: 28,
		height: 3,
		borderRadius: 2,
	},
	active: {
		backgroundColor: colors.text,
	},
	upcoming: {
		backgroundColor: colors.grayLight,
	},
});
