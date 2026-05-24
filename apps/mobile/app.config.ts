import 'dotenv/config';
import { ConfigContext, ExpoConfig } from 'expo/config';

export default ({ config }: ConfigContext): ExpoConfig => ({
	...config,
	name: 'Nutrix',
	slug: 'nutrix',
	version: '1.0.0',
	orientation: 'portrait',
	icon: './assets/icons/icon.png',
	scheme: 'mobile',
	userInterfaceStyle: 'automatic',
	ios: {
		icon: './assets/expo.icon',
		bundleIdentifier: 'com.urax.nutrix'
	},
	android: {
		adaptiveIcon: {
			backgroundColor: '#E6F4FE',
			foregroundImage: './assets/icons/android-icon-foreground.png',
			backgroundImage: './assets/icons/android-icon-background.png',
			monochromeImage: './assets/icons/android-icon-monochrome.png'
		},
		predictiveBackGestureEnabled: false,
		package: 'com.urax.nutrix'
	},
	plugins: [
		'expo-router',
		[
			'expo-splash-screen',
			{
				backgroundColor: '#208AEF',
				android: {
					image: './assets/icons/splash-icon.png',
					imageWidth: 76
				}
			}
		],
		'expo-font',
		'expo-image',
		'expo-secure-store',
		'expo-web-browser'
	],
	extra: {
		apiUrl: process.env.API_URL
	},
	experiments: {
		typedRoutes: true,
		reactCompiler: true
	}
});
