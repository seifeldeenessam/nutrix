import { api } from '@/lib/api';
import { InitiatePayload, InitiateResponse, RefreshPayload, Session, VerifyPayload } from '@repo/database/repositories/auth';

export class AuthService {
	async initiate(data: InitiatePayload) {
		return await api.post<InitiateResponse>('/auth/initiate', data);
	}

	async verify(data: VerifyPayload) {
		return await api.post<Session>('/auth/verify', data);
	}

	async refresh(data: RefreshPayload) {
		return await api.post<Session>('/auth/refresh', data);
	}
}
