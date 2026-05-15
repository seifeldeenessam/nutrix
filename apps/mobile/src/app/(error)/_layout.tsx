import { Stack } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function ErrorLayout() {
	const insets = useSafeAreaInsets();

	return <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: 'transparent', paddingTop: insets.top, paddingBottom: insets.bottom, paddingInline: 16 } }} />;
}
