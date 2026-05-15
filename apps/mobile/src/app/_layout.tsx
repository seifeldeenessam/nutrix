import { colors } from '@/lib/tokens';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import React, { useEffect } from 'react';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
	const [fontsLoaded, fontsError] = useFonts({
		'BebasNeue': require('../../assets/fonts/BebasNeue.ttf'),
		'DMSans-Thin': require('../../assets/fonts/DMSans-Thin.ttf'),
		'DMSans-ExtraLight': require('../../assets/fonts/DMSans-ExtraLight.ttf'),
		'DMSans-Light': require('../../assets/fonts/DMSans-Light.ttf'),
		'DMSans-Regular': require('../../assets/fonts/DMSans-Regular.ttf'),
		'DMSans-Medium': require('../../assets/fonts/DMSans-Medium.ttf'),
		'DMSans-SemiBold': require('../../assets/fonts/DMSans-SemiBold.ttf'),
		'DMSans-Bold': require('../../assets/fonts/DMSans-Bold.ttf'),
		'DMSans-ExtraBold': require('../../assets/fonts/DMSans-ExtraBold.ttf'),
		'DMSans-Black': require('../../assets/fonts/DMSans-Black.ttf')
	});

	useEffect(() => {
		if (fontsLoaded) SplashScreen.hideAsync();
	}, [fontsLoaded]);

	if (!fontsLoaded || fontsError) return null;

	return <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }} />;
}
