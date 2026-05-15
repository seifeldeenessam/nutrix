import axios, { type AxiosInstance } from 'axios';

declare module 'axios' {
	interface InternalAxiosRequestConfig {
		_isRetry?: boolean;
	}
}

export interface Args {
	accessToken: string | null | undefined;
	baseURL?: string;
	headers?: Record<string, unknown>;
	refreshToken?: string | null | undefined;
	onTokenRefresh?: (newAccessToken: string) => Promise<void>;
	onSignOut?: () => Promise<void>;
}

export function baseApiClient(args: Args) {
	// Mutable so the retry picks up the refreshed token without rebuilding the client.
	let currentAccessToken = args.accessToken;

	// Shared promise so concurrent 401s merge into a single refresh request.
	let refreshPromise: Promise<void> | null = null;

	const instance: AxiosInstance = axios.create({
		baseURL: args.baseURL,
		headers: args.headers as Record<string, string>
	});

	// Attach the current access token to every outgoing request.
	instance.interceptors.request.use((config) => {
		if (currentAccessToken) {
			config.headers.Authorization = `Bearer ${currentAccessToken}`;
		}

		return config;
	});

	// On 401, refresh the token and retry the original request once.
	instance.interceptors.response.use(
		(response) => response,
		async (error) => {
			if (!axios.isAxiosError(error)) throw error;

			const originalRequest = error.config!;

			if (error.response?.status === 401 && !originalRequest._isRetry) {
				originalRequest._isRetry = true;
				await handleTokenRefresh();
				originalRequest.headers.Authorization = `Bearer ${currentAccessToken}`;
				return instance(originalRequest);
			}

			const message = (error.response?.data as { message?: string })?.message ?? error.message;
			throw new Error(message);
		}
	);

	async function handleTokenRefresh(): Promise<void> {
		if (refreshPromise) return refreshPromise;

		refreshPromise = (async () => {
			try {
				if (!args.refreshToken) throw new Error('No refresh token available');
				if (!args.baseURL) throw new Error('No base URL provided');

				const { data } = await axios.post<{ access: string }>(`${args.baseURL}/auth/refresh`, null, {
					headers: { Authorization: `Bearer ${args.refreshToken}` }
				});

				currentAccessToken = data.access;

				try {
					await args.onTokenRefresh?.(data.access);
				} catch {
					// ignore persistence errors
				}
			} catch {
				await args.onSignOut?.();
				throw new Error('Session expired. Please sign in again.');
			} finally {
				refreshPromise = null;
			}
		})();

		return refreshPromise;
	}

	return instance;
}
