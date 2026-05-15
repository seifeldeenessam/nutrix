import { Text } from '@/components/ui/text';
import { StyleSheet, View } from 'react-native';

export default function ExploreTab() {
	return (
		<View style={styles.container}>
			<Text variant="heading">Explore</Text>
		</View>
	);
}

const styles = StyleSheet.create({
	container: { flex: 1, alignItems: 'center', justifyContent: 'center' }
});
