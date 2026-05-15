import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { colors } from '@/lib/tokens';

export default function LoadingOverlay() {
	return (
		<View style={styles.container}>
			<ActivityIndicator />
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		alignItems: 'center',
		justifyContent: 'center',
		padding: 24,
		gap: 24,
		backgroundColor: colors.background
	}
});
