import { colors } from '@/lib/tokens';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
	const [fontsLoaded, fontsError] = useFonts({
		'Manrope-ExtraLight': require('../../assets/fonts/Manrope-ExtraLight.ttf'),
		'Manrope-Light': require('../../assets/fonts/Manrope-Light.ttf'),
		'Manrope-Regular': require('../../assets/fonts/Manrope-Regular.ttf'),
		'Manrope-Medium': require('../../assets/fonts/Manrope-Medium.ttf'),
		'Manrope-SemiBold': require('../../assets/fonts/Manrope-SemiBold.ttf'),
		'Manrope-Bold': require('../../assets/fonts/Manrope-Bold.ttf'),
		'Manrope-ExtraBold': require('../../assets/fonts/Manrope-ExtraBold.ttf')
	});

	useEffect(() => {
		if (fontsLoaded) SplashScreen.hideAsync();
	}, [fontsLoaded]);

	if (!fontsLoaded || fontsError) return null;

	return <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }} />;
}
