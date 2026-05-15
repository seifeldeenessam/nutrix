import { appConfig } from './config';

const BASE_URL = appConfig.apiUrl;

async function request<T>(method: string, path: string, body?: unknown): Promise<T> {
	if (!BASE_URL) throw new Error('API_URL is not defined');

	const { useAuthStore } = await import('@/stores/auth');
	const token = useAuthStore.getState().access;

	const headers: Record<string, string> = { 'Content-Type': 'application/json' };
	if (token) headers['Authorization'] = `Bearer ${token}`;

	const response = await fetch(`${BASE_URL}${path}`, { method, headers, body: body !== undefined ? JSON.stringify(body) : undefined });
	const result = await response.json();

	if (!response.ok) {
		const message = 'error' in result ? result.error.message : result.message || response.statusText;
		throw new Error(message);
	}

	return result as Promise<T>;
}

export const api = {
	get: <T>(path: string) => request<T>('GET', path),
	post: <T>(path: string, body?: unknown) => request<T>('POST', path, body),
	patch: <T>(path: string, body?: unknown) => request<T>('PATCH', path, body),
	delete: <T>(path: string) => request<T>('DELETE', path)
};
