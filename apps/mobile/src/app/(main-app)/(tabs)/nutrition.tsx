import { Text } from '@/components/ui/text';
import { StyleSheet, View } from 'react-native';

export default function NutritionTab() {
	return (
		<View style={styles.container}>
			<Text variant="heading">Nutrition</Text>
		</View>
	);
}

const styles = StyleSheet.create({
	container: { flex: 1, alignItems: 'center', justifyContent: 'center' }
});
