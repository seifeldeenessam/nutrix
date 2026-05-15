import Constants from 'expo-constants';

interface AppConfig {
	apiUrl: string | undefined;
}

export const appConfig = Constants.expoConfig?.extra as AppConfig;
